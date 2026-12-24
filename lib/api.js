/**
 * Standalone business API engine.
 * All endpoints are served locally from the embedded JSON database (seeded
 * with the complete original content); no requests ever leave this server.
 */
const fs = require("fs");
const path = require("path");
const { uuid } = require("./db");
const { decryptAes, signToken, getToken, createCaptcha, checkCaptcha } = require("./auth");
const L = require("./link");
const M = require("./modules");

const RECORD_FILE = path.join(__dirname, "..", "seed", "api_recordings.json");
let recordedCache = null;
function loadRecordings() {
    if (recordedCache) return recordedCache;
    recordedCache = {};
    try {
        if (fs.existsSync(RECORD_FILE)) recordedCache = JSON.parse(fs.readFileSync(RECORD_FILE, "utf8"));
    } catch (e) {
        console.warn("[api] recordings load failed:", e.message);
    }
    return recordedCache;
}
function recordingKey(prefix, method, params) {
    const keys = Object.keys(params || {})
        .filter((k) => k !== "v" && params[k] !== undefined && params[k] !== null && params[k] !== "")
        .sort();
    const qs = keys.map((k) => k + "=" + String(params[k])).join("&");
    return "/api/" + prefix + "/" + method + (qs ? "?" + qs : "");
}
let recordingPathIndex = null;
function findRecording(prefix, method, params) {
    // Replay only read-only module queries recorded from the original student pages.
    if (!/^(get|query|search|list|find|load)/i.test(method)) return undefined;
    if (/^(admin|teacher|jury|base|login|account|experiment)$/i.test(prefix)) return undefined;
    if (M.isHandled(method) && /^(ruralcommerce|crossstore|lb|logistics|livebroadcast|onlinepromotion)$/i.test(prefix)) return undefined;
    const recs = loadRecordings();
    const exact = recs[recordingKey(prefix, method, params)];
    if (exact !== undefined) return exact;
    if (!recordingPathIndex) {
        recordingPathIndex = {};
        for (const k of Object.keys(recs)) {
            const p = k.split("?")[0];
            (recordingPathIndex[p] = recordingPathIndex[p] || []).push(k);
        }
    }
    const list = recordingPathIndex["/api/" + prefix + "/" + method];
    if (list && list.length === 1) return recs[list[0]];
    return undefined;
}

const STRING_RESPONSE = new Set([
    "CheckAdminPwd", "UpdateAdminPwd", "CheckTeacherPwd", "UpdateTeacherPwd",
    "UpdateTeacher", "ResetTeacherPassWord", "GetTeacher", "GetTeacherList",
    "DeleteTeacher", "ImportTeacher", "GetClass", "GetClassList",
    "GetStudentList", "getStudentList", "ResetStudentPassWord", "UpdateStudent",
    "DeleteStudent", "deleteStudent", "GetStudent", "getStudent",
    "GetTeacher", "getTeacher", "ImportStu", "importStu", "GetClassReportInfo",
    // endpoints whose client workers call JSON.parse(response.data) themselves
    "SubmitStudentExperimentTask", "EnterStudentExperimentTaskTwo", "GetTaskInfo"
]);

function parseBody(req) {
    return new Promise((resolve) => {
        if (req.method === "GET" || req.method === "HEAD") return resolve({});
        const chunks = [];
        let size = 0;
        req.on("data", (c) => {
            size += c.length;
            if (size < 20 * 1024 * 1024) chunks.push(c);
        });
        req.on("end", () => {
            const raw = Buffer.concat(chunks).toString("utf8");
            if (!raw) return resolve({});
            try { return resolve(JSON.parse(raw)); } catch (e) { /* form encoded */ }
            const out = {};
            new URLSearchParams(raw).forEach((v, k) => { out[k] = v; });
            resolve(out);
        });
        req.on("error", () => resolve({}));
    });
}

function send(res, data, method, status = 200) {
    const body = STRING_RESPONSE.has(method)
        ? JSON.stringify(JSON.stringify(data == null ? {} : data))
        : JSON.stringify(data == null ? {} : data);
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*"
    });
    res.end(body);
}

function pageParams(params) {
    const pageIndex = Math.max(1, parseInt(params.pageIndex || params.currentpage || 1, 10) || 1);
    const pageSize = Math.max(1, parseInt(params.pageSize || 10, 10) || 10);
    return { pageIndex, pageSize };
}

function paginate(items, params) {
    const { pageIndex, pageSize } = pageParams(params);
    return {
        TotalNum: items.length,
        Items: items.slice((pageIndex - 1) * pageSize, pageIndex * pageSize),
        CurrentPage: pageIndex,
        TotalPageCount: Math.max(1, Math.ceil(items.length / pageSize))
    };
}

function likeFilter(items, params, keys) {
    const keyword = String(params.userName || params.studentContent || params.keyWord
        || params.keyword || params.name || params.ClassName || params.TaskMainName || "").trim();
    if (!keyword) return items;
    return items.filter((item) => keys.some((k) => String(item[k] == null ? "" : item[k]).toLowerCase().includes(keyword.toLowerCase())));
}

function upsert(arr, obj, idKey) {
    const id = obj[idKey];
    const idx = arr.findIndex((x) => x[idKey] === id);
    if (idx >= 0) Object.assign(arr[idx], obj);
    else arr.unshift(Object.assign({}, obj, { [idKey]: id || uuid() }));
    return arr[idx >= 0 ? idx : 0];
}

function currentUser(db, req) {
    const token = getToken(req);
    if (!token || !token.UserID) return null;
    return db.table("users").find((u) => u.UserID === token.UserID) || null;
}

function loginResult(db, user) {
    const payload = {
        UserID: user.UserID,
        LoginName: user.LoginName,
        RealName: user.RealName,
        UserRole: user.UserRole
    };
    const token = signToken(payload);
    return {
        flag: 1,
        result: JSON.stringify(payload),
        token: { accessToken: token, refreshToken: token },
        UserID: user.UserID,
        LoginName: user.LoginName,
        RealName: user.RealName,
        UserRole: user.UserRole
    };
}

function handleLogin(method, params, db, req) {
    if (method === "GetCopyRight") return db.copyright;
    if (method === "createCheckCodeImage" || method === "CreateCheckCodeImage") return createCaptcha();
    if (["GetUserByLogin", "AdminLogin", "StudentLogin", "TeacherLogin"].includes(method)) {
        const loginName = decryptAes(params.loginName).trim();
        const loginPassword = decryptAes(params.loginPassword).trim();
        const captcha = checkCaptcha(params.imageKey, params.imageValue == null ? params.code || "" : params.imageValue);
        if (captcha !== 1) return { flag: captcha };
        const user = db.table("users").find((u) => u.LoginName === loginName && u.LoginPassword === loginPassword && u.Enabled !== false);
        if (!user) return { flag: -1 };
        if (method === "AdminLogin" && ![2, 3].includes(user.UserRole)) return { flag: -1 };
        if (method === "StudentLogin" && user.UserRole !== 1) return { flag: -1 };
        if (method === "TeacherLogin" && user.UserRole !== 2) return { flag: -1 };
        return loginResult(db, user);
    }
    if (method === "me") return getToken(req) || { error: "unauthorized" };
    if (method === "register") {
        const name = String(params.loginName || "").trim();
        const pwd = String(params.loginPassword || "").trim();
        if (!name || !pwd) return { flag: 0, message: "账号和密码不能为空" };
        if (db.table("users").some((u) => u.LoginName === name)) return { flag: 0, message: "账号已存在" };
        const user = {
            UserID: uuid(), LoginName: name, LoginPassword: pwd,
            RealName: String(params.realName || name).trim(),
            UserRole: [1, 2, 3].includes(Number(params.userRole)) ? Number(params.userRole) : 1,
            SexType: Number(params.sexType || 1), Phone: String(params.phone || ""),
            Enabled: true, CreatedAt: new Date().toISOString().slice(0, 19).replace("T", " ")
        };
        db.table("users").unshift(user);
        db.save();
        return Object.assign({ flag: 1 }, loginResult(db, user));
    }
    if (method === "changePassword") {
        const token = getToken(req);
        const user = token && db.table("users").find((u) => u.UserID === token.UserID);
        if (!user) return { flag: 0, message: "未登录" };
        if (user.LoginPassword !== String(params.oldPassword || "")) return { flag: 0, message: "原密码错误" };
        user.LoginPassword = String(params.newPassword || "");
        db.save();
        return { flag: 1 };
    }
    if (method === "list") {
        return db.table("users").map((u) => Object.assign({}, u, { LoginPassword: undefined }));
    }
    return { flag: 0, message: "unknown login method: " + method };
}

function handleCore(method, params, db, req) {
    switch (method) {
        // ---- 技能模块与任务书 / 考题 / 任务内容（原站真实数据）----
        case "GetSkillModule": {
            const map = new Map();
            for (const t of db.taskMains) {
                if (t.IsDelete === 1) continue;
                map.set(t.SkillsModule, (map.get(t.SkillsModule) || 0) + 1);
            }
            const base = db.skillModules && db.skillModules.length ? db.skillModules : Array.from({ length: 12 }, (_, i) => ({ SkillsModule: i + 1, TaskMainCount: 0 }));
            return base.map((m) => Object.assign({}, m, { TaskMainCount: map.get(m.SkillsModule) || 0 }));
        }
        case "GetTaskMainList": {
            let list = db.taskMains.slice();
            if (params.skillsModule != null && params.skillsModule !== "") {
                list = list.filter((t) => Number(t.SkillsModule) === Number(params.skillsModule));
            }
            if (params.TaskMainName) list = list.filter((t) => String(t.TaskMainName || "").includes(params.TaskMainName));
            return list.map((t) => Object.assign({}, t, {
                TaskDataCount: db.taskDatas.filter((d) => d.TaskMainID === t.TaskMainID).length
            }));
        }
        case "GetTaskMainListAndTaskData": {
            const skill = Number(params.skillsModule || 0);
            return (db.taskMainTree || []).filter((t) => !skill || Number(t.SkillsModule) === skill);
        }
        case "GetTaskDataListByTaskMainID": {
            const id = params.taskMainID || params.TaskMainID || params.taskMainId;
            return db.taskDatas.filter((t) => String(t.TaskMainID) === String(id));
        }
        case "GetTaskListByTaskDataID": {
            const id = params.taskDataID || params.TaskDataID || params.taskDataId;
            return db.tasks.filter((t) => String(t.TaskDataID) === String(id));
        }
        case "GetSystemScoreFunctionList": {
            const skill = Number(params.skillsModule || params.SkillsModule || 0);
            return skill ? db.scoreFunctions.filter((s) => Number(s.SkillsModule) === skill) : db.scoreFunctions;
        }
        case "GetJudgeScoreSetList":
        case "GetAllJudgeScoreSetList": {
            const skill = Number(params.skillsModule || params.SkillsModule || 0);
            return skill ? db.judgeScores.filter((s) => Number(s.SkillsModule) === skill) : db.judgeScores;
        }
        case "UpdateTaskBackGroundInfo":
        case "UpdateTaskInfo": {
            const id = params.TaskID || params.taskID || params.TaskMainID || params.taskMainID;
            const coll = params.TaskID || params.taskID ? db.tasks : db.taskMains;
            const key = params.TaskID || params.taskID ? "TaskID" : "TaskMainID";
            const item = coll.find((t) => t[key] === id);
            if (item) Object.assign(item, params);
            else coll.unshift(Object.assign({}, params, { [key]: id || uuid() }));
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
        case "UpdateJudgeScoreInfo": {
            const id = params.ScoreSetID || params.JudgeScoreID || params.judgeScoreID;
            if (id) upsert(db.judgeScores, Object.assign({}, params, { ScoreSetID: id }), "ScoreSetID");
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }

        // ---- 版权与账号管理 ----
        case "GetCopyRight":
            return db.copyright;
        case "UpdateCopyrightInfo": {
            Object.assign(db.copyright, params.CopyRightID ? params : Object.assign({}, params, { CopyRightID: db.copyright.CopyRightID }));
            db.save();
            return db.copyright;
        }
        case "CheckAdminPwd": {
            const pwd = String(params.passWord || params.oldPwd || params.PassWord || "");
            const admin = db.table("users").find((u) => u.UserRole === 3);
            return { result: admin && admin.LoginPassword === pwd ? 0 : 1 };
        }
        case "CheckTeacherPwd": {
            const pwd = String(params.passWord || params.oldPwd || params.PassWord || "");
            const token = getToken(req);
            const user = token && db.table("users").find((u) => u.UserID === token.UserID);
            return { result: user && user.LoginPassword === pwd ? 0 : 1 };
        }
        case "UpdateAdminPwd": {
            const pwd = String(params.passWord || params.newPwd || params.NewPwd || "");
            const admin = db.table("users").find((u) => u.UserRole === 3);
            if (admin && pwd) { admin.LoginPassword = pwd; db.save(); return { flag: 1 }; }
            return { flag: 0 };
        }
        case "UpdateTeacherPwd": {
            const id = params.TeacherID || params.teacherID;
            const pwd = String(params.passWord || params.newPwd || "");
            const t = db.teachers.find((x) => x.TeacherID === id);
            if (t && pwd) { t.LoginPassword = pwd; db.save(); return { flag: 1 }; }
            return { flag: 0 };
        }
        case "GetTeacherList": {
            let list = likeFilter(db.teachers.slice(), params, ["RealName", "TeacherNumber", "ClassName"]);
            return paginate(list, params);
        }
        case "getTeacher":
        case "GetTeacher": {
            const id = params.id || params.TeacherID || params.teacherID;
            return db.teachers.find((t) => t.TeacherID === id) || {};
        }
        case "UpdateTeacher": {
            const t = upsert(db.teachers, params, "TeacherID");
            L.syncAccounts(db.data);
            db.save();
            return { flag: 1, data: t };
        }
        case "DeleteTeacher": {
            const ids = String(params.Ids || params.TeacherID || params.id || "").split(",").filter(Boolean);
            db.data.teachers = db.teachers.filter((t) => !ids.includes(t.TeacherID));
            L.syncAccounts(db.data);
            db.save();
            return { flag: 1 };
        }
        case "ResetTeacherPassWord": {
            const t = db.teachers.find((x) => x.TeacherID === (params.TeacherID || params.id));
            if (t) { t.LoginPassword = params.PassWord || params.password || "123456"; L.syncAccounts(db.data); db.save(); return { flag: 1 }; }
            return { flag: 0 };
        }
        case "ImportTeacher": {
            const rows = Array.isArray(params.items) ? params.items : [params];
            rows.forEach((r) => upsert(db.teachers, Object.assign({ TeacherID: uuid(), SexType: 1, ClassName: "" }, r), "TeacherID"));
            L.syncAccounts(db.data);
            db.save();
            return { flag: 1, count: rows.length };
        }
        case "GetExamSetting":
            return db.examSetting;
        case "UpdateExamSetting":
            Object.assign(db.examSetting, params);
            db.save();
            return db.examSetting;

        // ---- 班级与学生（原站真实数据）----
        case "GetClass": {
            const id = params.id || params.ClassID || params.classID;
            return db.classes.find((c) => c.ClassID === id) || {};
        }
        case "GetClassList": {
            let list = db.classes.slice();
            if (params.TeacherID) list = list.filter((c) => c.TeacherID === params.TeacherID);
            return list;
        }
        case "UpdateClass": {
            const c = upsert(db.classes, Object.assign({ ClassCount: 0 }, params), "ClassID");
            db.save();
            return { flag: 1, data: c };
        }
        case "deleteClass": {
            const ids = String(params.Ids || params.ClassID || params.classID || params.id || "").split(",").filter(Boolean);
            db.data.classes = db.classes.filter((c) => !ids.includes(c.ClassID));
            db.save();
            return { flag: 1 };
        }
        case "getStudent":
        case "GetStudent": {
            const id = params.id || params.StudentID || params.studentID;
            return db.students.find((s) => s.StudentID === id) || {};
        }
        case "getStudentList":
        case "GetStudentList": {
            let list = db.students.slice();
            const cid = params.classID || params.ClassID;
            if (cid && cid !== "00000000-0000-0000-0000-000000000000") {
                list = list.filter((s) => s.ClassID === cid);
            }
            list = likeFilter(list, params, ["StudentNumber", "RealName", "ClassName"]);
            return paginate(list, params);
        }
        case "UpdateStudent": {
            const s = upsert(db.students, params, "StudentID");
            L.syncAccounts(db.data);
            db.save();
            return { flag: 1, data: s };
        }
        case "deleteStudent":
        case "DeleteStudent": {
            const ids = String(params.Ids || params.Ids || params.studentIDs || params.StudentID || params.studentID || params.id || "").split(",").filter(Boolean);
            db.data.students = db.students.filter((s) => !ids.includes(s.StudentID));
            L.syncAccounts(db.data);
            db.save();
            return { flag: 1 };
        }
        case "ResetStudentPassWord": {
            const s = db.students.find((x) => x.StudentID === (params.StudentID || params.studentID || params.id));
            if (s) { s.LoginPassword = params.PassWord || params.password || "1"; L.syncAccounts(db.data); db.save(); return { flag: 1 }; }
            return { flag: 0 };
        }
        case "importStu":
        case "ImportStu": {
            const rows = Array.isArray(params.items) ? params.items : [params];
            rows.forEach((r) => upsert(db.students, Object.assign({ StudentID: uuid(), SexType: 1 }, r), "StudentID"));
            L.syncAccounts(db.data);
            db.save();
            return { flag: 1, count: rows.length };
        }

        // ---- 考核计划 / 实验 / 学生进度（原站真实数据）----
        case "GetExperimentPageList":
            return paginate(db.experimentPages.slice(), params);
        case "GetTestBatchList":
            return db.testBatches;
        case "GetTestBatchPageList":
            return paginate(db.testBatches.slice(), params);
        case "GetExperimentStudentPageList": {
            let list = db.experimentStudents.slice();
            if (params.experimentID || params.ExperimentID) {
                const id = params.experimentID || params.ExperimentID;
                list = list.filter((x) => x.ExperimentID === id);
            }
            return paginate(list, params);
        }
        case "GetExperimentOneDetail":
        case "GetPlanOneDetail": {
            const id = params.experimentID || params.ExperimentID || params.planID || params.PlanID;
            return db.experimentPages.find((x) => x.ExperimentID === id || x.PlanID === id) || {};
        }
        case "GetTestExperimentClassList":
            return db.classes;

        // ---- 前后台数据关联：任务要求 / 学习记录 / 成绩 / 计划 ----
        case "GetTaskInfo": {
            const tdId = params.TaskDataID || params.taskDataID || "";
            const sort = Number(params.TaskSort || params.TotalOrder || 0);
            const list = db.tasks.filter((t) => L.sameId(t.TaskDataID, tdId));
            return list.find((t) => Number(t.TotalOrder) === sort) || list[0] || {};
        }
        case "GetPracticeRecordPageList":
            return L.practiceRecordPage(db.data, params);
        case "GetCommonExperimentModuleDBList":
            return L.commonModuleList(db.data, params.experimentID || params.ExperimentID);
        case "GetExaminerExamineeScorePageList": {
            let rows = L.examineeRows(db.data, params.experimentID || params.ExperimentID, params.skillsModule || params.SkillsModule);
            const status = Number(params.examinerStatus || 0);
            if (status === 1) rows = rows.filter((r) => r.IsScore === 2);
            else if (status === 2) rows = rows.filter((r) => r.IsScore === 1);
            return paginate(rows, params);
        }
        case "getAllExaminerExamineeScoreList":
        case "GetAllExaminerExamineeScoreList":
            return L.examineeRows(db.data, params.experimentID || params.ExperimentID, params.skillsModule || params.SkillsModule);
        case "GetStudentWorks":
            return L.studentWorks(db.data, params);
        case "SaveStudentScore": {
            const result = L.saveStudentScore(db.data, params);
            db.save();
            return result;
        }
        case "SaveExaminerExperimentSubmit":
            return { flag: 1 };
        case "StartScore":
        case "DeleteExaminationPlanExaminer":
            return { flag: 1 };
        case "GetExaminerExamineeScoreDetailComparisonList":
            return [];
        case "GetExperimentStudentOneDetail": {
            const rows = db.experimentStudents.filter((x) => L.sameId(x.ExperimentID, params.experimentID || params.ExperimentID)
                && (L.sameId(x.StudentID, params.studentID || params.StudentID) || L.sameId(x.LoginName, params.studentName)));
            return rows[0] || {};
        }
        case "GetExaminationPlanExamineePageList": {
            const list = db.experimentStudents.filter((x) => L.sameId(x.ExperimentID, params.experimentID || params.ExperimentID));
            return paginate(list, params);
        }
        case "GetExaminationPlanExaminerPageList":
            return paginate([], params);
        case "ChangePlanEndTime": {
            const id = params.experimentID || params.ExperimentID || params.PlanID || params.planID;
            db.experimentPages.forEach((e) => {
                if (L.sameId(e.ExperimentID, id) || L.sameId(e.PlanID, id)) e.EndTime = params.endTime || params.EndTime || e.EndTime;
            });
            db.save();
            return { flag: 1 };
        }
        case "ChangePlanStudentEndTime": {
            db.experimentStudents.forEach((x) => {
                if ((!params.experimentID || L.sameId(x.ExperimentID, params.experimentID)) && (!params.studentID || L.sameId(x.StudentID, params.studentID)))
                    x.EndTime = params.endTime || params.EndTime || x.EndTime;
            });
            db.save();
            return { flag: 1 };
        }
        case "SavePlan": {
            const ts = L.now19();
            const expId = params.ExperimentID || params.experimentID || uuid();
            const planId = params.PlanID || params.planID || uuid();
            const existing = db.experimentPages.find((e) => L.sameId(e.ExperimentID, expId) || L.sameId(e.PlanID, planId));
            const rec = Object.assign({
                ExperimentID: expId, PlanID: planId, ExperimentName: params.ExperimentName || params.planName || "实验",
                PlanName: params.PlanName || params.planName || "计划", SkillsModules: params.SkillsModules || "1,",
                StudentCount: Number(params.StudentCount || 0), PlanStatus: 1, ExperimentStatus: 1,
                TestBatch: "", TestBatchName: "", PlanTime: params.PlanTime || ts,
                StartTime: params.StartTime || ts, EndTime: params.EndTime || "", ScoreStatus: 1, NeedJudgeCount: 0, MarkingMode: 1
            }, params);
            if (existing) Object.assign(existing, rec); else db.experimentPages.push(rec);
            db.save();
            return { flag: 1, ExperimentID: expId, PlanID: planId };
        }
        case "DeletePlan": {
            const ids = String(params.PlanIDs || params.PlanID || params.Ids || params.id || "").split(",").filter(Boolean);
            db.data.experimentPages = db.experimentPages.filter((e) => !ids.some((id) => L.sameId(e.PlanID, id)));
            db.save();
            return { flag: 1 };
        }
        case "DeleteExperiment": {
            const ids = String(params.ExperimentIDs || params.ExperimentID || params.Ids || params.id || "").split(",").filter(Boolean);
            db.data.experimentPages = db.experimentPages.filter((e) => !ids.some((id) => L.sameId(e.ExperimentID, id)));
            db.data.experimentStudents = db.experimentStudents.filter((x) => !ids.some((id) => L.sameId(x.ExperimentID, id)));
            db.save();
            return { flag: 1 };
        }
        case "GetStudentReportList":
            return paginate(L.recordRows(db.data), params);
        case "GetReportInfo":
            return { Items: L.recordRows(db.data) };
        case "GetStudentAnalysis":
            return { Total: L.recordRows(db.data).length, Items: L.recordRows(db.data) };
        default:
            return null;
    }
}

function handleBase(method, params, db, req) {
    const wrap = (data) => ({ AccessToken: null, RefreshToken: null, Data: data == null ? [] : data });
    let user = currentUser(db, req);
    if (!user) {
        const sid = params.StudentID || params.studentID || "";
        if (sid) user = db.table("users").find((u) => u.UserID === sid || u.StudentID === sid) || null;
    }
    const data = db.data;
    switch (method) {
        // ---- 学生端：岗位技能训练 / 我的练习（数据实时取自后台任务库） ----
        case "GetExperimentModuleList":
            return wrap(L.buildModules(data, params.experimentID || params.ExperimentID, user));
        case "EnterPracticeExperiment":
            L.logOperation(data, user, { ExperimentID: params.ExperimentID || params.experimentID || "", Action: "enter_practice", ActionText: "进入练习实验" });
            db.save();
            return wrap(1);
        case "EnterStudentExperimentTask": {
            const taskID = params.TaskID || params.taskID || "";
            const task = (data.tasks || []).find((t) => L.sameId(t.TaskID, taskID));
            const expID = params.ExperimentID || params.experimentID || L.findExperimentByTaskData(data, task ? task.TaskDataID : "") || "";
            if (task && user) {
                L.logOperation(data, user, {
                    ExperimentID: expID, TaskID: task.TaskID, TaskDataID: task.TaskDataID,
                    TaskMainID: task.TaskMainID, TaskName: task.TaskName,
                    Action: "enter_task", ActionText: "进入任务"
                });
                const rec = L.findRecordForTask(data, user, taskID);
                if (rec) { if (!rec.BeginTime) rec.BeginTime = L.now19(); rec.UpdateTime = L.now19(); }
                db.save();
            }
            return wrap(1);
        }
        case "EnterStudentExperimentTaskTwo": {
            if (user) {
                const task = (data.tasks || []).find((t) => L.sameId(t.TaskDataID, params.TaskDataID) && Number(t.TotalOrder) === Number(params.TotalOrder));
                L.logOperation(data, user, {
                    ExperimentID: params.ExperimentID || "", TaskID: task ? task.TaskID : "",
                    TaskDataID: params.TaskDataID || "", TaskName: task ? task.TaskName : "",
                    Action: "enter_task", ActionText: "进入任务"
                });
                db.save();
            }
            return wrap({ flag: 1 });
        }
        case "SubmitStudentExperimentTask": {
            const result = L.submitTask(data, user, params);
            if (result.flag === 1) db.save();
            return result;
        }
        case "ResetTask": {
            const removed = L.resetTask(data, user, params);
            db.save();
            return removed;
        }
        case "GetOperationlist":
            return wrap(L.operationList(data, user, params));
        case "GetPracticeList":
            return wrap(L.practiceList(data, user, params));
        case "GetExperimentModulePracticeList":
            return wrap(L.buildModules(data, params.experimentID || params.ExperimentID, user));
        case "GetStudentReportCount": {
            const owner = L.ownerKey(data, user);
            const count = (data.studentRecords || []).filter((r) => r.OwnerID === owner && Number(r.Status) >= 2).length;
            return count > 0 ? 1 : 0;
        }
        case "GetStudentExperimentState": {
            const owner = L.ownerKey(data, user);
            const list = (data.studentRecords || []).filter((r) => r.OwnerID === owner && L.sameId(r.ExperimentID, params.experimentID || params.ExperimentID));
            return wrap(list.length ? { State: 2, Count: list.length } : 0);
        }
        default:
            return null;
    }
}

function handleGeneric(method, params, db) {
    const lower = method.toLowerCase();
    const coll = db.collection(method);
    const idKeys = ["ID", "Id", "Guid", "Code"];

    if (lower.startsWith("get") || lower.startsWith("query") || lower.startsWith("search")) {
        if (coll.length) {
            if (/pagelist|pager/i.test(method) || params.pageIndex != null) return paginate(coll.slice(), params);
            return coll;
        }
        if (/oneprofile|onedetail|info|setting|detail$/i.test(method)) return {};
        if (/pagelist|page/i.test(method)) return { Items: [], TotalNum: 0, CurrentPage: 1, TotalPageCount: 1 };
        return [];
    }
    if (/^(update|save|add|insert|create|change|start|reset|import|delete|del|submit|check)/i.test(method)) {
        if (/^(delete|del)/i.test(method)) {
            const ids = String(params.Ids || params.id || params.ID || "").split(",").filter(Boolean);
            db.data.collections[method] = coll.filter((x) => !ids.some((id) => idKeys.some((k) => x[k] === id)));
            db.save();
            return { flag: 1, status: true, message: "操作成功" };
        }
        const idKey = idKeys.find((k) => params[k] != null);
        if (idKey) upsert(coll, params, idKey);
        else coll.unshift(Object.assign({ ID: uuid(), CreateTime: new Date().toISOString().slice(0, 19).replace("T", " ") }, params));
        db.save();
        return Object.assign({ flag: 1, status: true, message: "保存成功" }, params);
    }
    return { flag: 1, status: true };
}

async function handleApi(req, res, urlObj, db) {
    const pathname = urlObj.pathname.replace(/^\/+/, "");
    const parts = pathname.split("/");
    const prefix = parts[1] || "";
    const method = decodeURIComponent(parts[2] || "");
    const params = Object.assign({}, Object.fromEntries(urlObj.searchParams.entries()), await parseBody(req));

    if (!method) return send(res, { message: "missing api method" }, method, 400);
    // Replay real responses recorded from the original site (student skill modules)
    if (prefix !== "login" && prefix !== "account") {
        const rec = findRecording(prefix, method, params);
        if (rec !== undefined) {
            res.writeHead(200, {
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "no-store",
                "Access-Control-Allow-Origin": "*"
            });
            return res.end(rec);
        }
    }
    try {
        L.ensureLinked(db);
        let data;
        if (prefix === "login" || prefix === "account") {
            data = handleLogin(method, params, db, req);
        } else if (prefix === "base") {
            data = handleBase(method, params, db, req);
            if (data === null) data = handleGeneric(method, params, db);
        } else {
            data = M.handleModule(method, params, db, prefix);
            if (data === null) data = handleCore(method, params, db, req);
            if (data === null) data = handleGeneric(method, params, db);
        }
        return send(res, data, method);
    } catch (e) {
        console.error("[api] " + prefix + "/" + method + " failed:", e && e.stack || e);
        return send(res, { flag: 0, message: "服务内部错误", error: String(e && e.message || e) }, method, 500);
    }
}

module.exports = { handleApi, parseBody, send };
