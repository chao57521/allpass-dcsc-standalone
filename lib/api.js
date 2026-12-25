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
const J = (v) => JSON.stringify(v);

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
    if (M.isHandled(method) && /^(ruralcommerce|crossstore|lb|logistics|livebroadcast|onlinepromotion|marketplan|softmarket|newmedia|videoproduct|videoplan|video|commoditydescribe|commoditysescribe)$/i.test(prefix)) return undefined;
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
    "GetPageVideoList", "GetAllVideoClassifyList", "GetVideoState", "UpdateVideoListVideoState", "UpdateVideoListName", "DeleteVideoList",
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


/* ---- Admin/teacher auxiliary collections (marketing channels, implementation
 * guarantees, block words, skill reports) -------------------------------- */
function mpChannels(db) {
    db.data.marketingChannels = db.data.marketingChannels || [
        { PromotionChannelsID: "9f1c2a10-0001-4a11-9a01-000000000101", PromotionChannelsName: "搜索引擎推广", PromoteFeatures: "关键词竞价排名，精准触达有明确搜索需求的用户，适合爆款打造与精准引流。", IsBuilt: 1, AddDate: "2026-12-20T09:00:00" },
        { PromotionChannelsID: "9f1c2a10-0002-4a11-9a01-000000000102", PromotionChannelsName: "信息流推广", PromoteFeatures: "按人群兴趣与行为定向投放，原生内容融入信息流，适合新品曝光与品牌种草。", IsBuilt: 0, AddDate: "2026-12-20T09:10:00" },
        { PromotionChannelsID: "9f1c2a10-0003-4a11-9a01-000000000103", PromotionChannelsName: "短视频内容推广", PromoteFeatures: "短视频种草+商品挂车转化，内容与交易链路打通，提升点击率与成交转化。", IsBuilt: 0, AddDate: "2026-12-20T09:20:00" },
        { PromotionChannelsID: "9f1c2a10-0004-4a11-9a01-000000000104", PromotionChannelsName: "社群与私域推广", PromoteFeatures: "企微/社群/朋友圈裂变触达老客，复购与转介绍成本低、转化高。", IsBuilt: 0, AddDate: "2026-12-20T09:30:00" }
    ];
    return db.data.marketingChannels;
}
function mpGuarantees(db) {
    db.data.promotionGuarantees = db.data.promotionGuarantees || [
        {
            PromotionGuaranteeID: "9f1c2a10-0101-4a11-9a01-000000000201", Type: 1,
            Content: "商品质量保障：所有在售商品均为原产地直发，发货前经品控抽检，坏果包赔。",
            Answer: 1,
            Options: J([{ id: 1, option: "选项一：", content: "原产地直发，发货前品控抽检，坏果包赔", answer: true }, { id: 2, option: "选项二：", content: "支持七天无理由退换，运费商家承担", answer: false }, { id: 3, option: "选项三：", content: "承诺48小时内发货，超时赔付", answer: false }])
        },
        {
            PromotionGuaranteeID: "9f1c2a10-0102-4a11-9a01-000000000202", Type: 2,
            Content: "物流配送保障：与主流快递达成合作，坏果、少件凭照片快速理赔。",
            Answer: 2,
            Options: J([{ id: 1, option: "选项一：", content: "仅支持顺丰发货，不可指定快递", answer: false }, { id: 2, option: "选项二：", content: "48小时内发货，坏果少件凭照片极速理赔", answer: true }, { id: 3, option: "选项三：", content: "偏远地区不发货", answer: false }])
        },
        {
            PromotionGuaranteeID: "9f1c2a10-0103-4a11-9a01-000000000203", Type: 3,
            Content: "售后服务保障：专业客服在线响应，退换货流程透明可查。",
            Answer: 1,
            Options: J([{ id: 1, option: "选项一：", content: "客服7×12小时在线，退换货进度实时可查", answer: true }, { id: 2, option: "选项二：", content: "仅工作日提供客服服务", answer: false }, { id: 3, option: "选项三：", content: "售后需自行联系快递处理", answer: false }])
        }
    ];
    return db.data.promotionGuarantees;
}
function blockWordGroups(db) {
    db.data.blockWords = db.data.blockWords || [
        { BlockWordID: "9f1c2a10-0201-4a11-9a01-000000000301", Classify: 1, BlockWords: "垃圾商品" },
        { BlockWordID: "9f1c2a10-0202-4a11-9a01-000000000302", Classify: 1, BlockWords: "假货" },
        { BlockWordID: "9f1c2a10-0203-4a11-9a01-000000000303", Classify: 2, BlockWords: "你算什么东西" },
        { BlockWordID: "9f1c2a10-0204-4a11-9a01-000000000304", Classify: 3, BlockWords: "加V看福利" },
        { BlockWordID: "9f1c2a10-0205-4a11-9a01-000000000305", Classify: 3, BlockWords: "点击链接领红包" }
    ];
    return db.data.blockWords;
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
            return db.teachers.find((t) => t.TeacherID === id) || db.teachers.find((t) => Number(t.IsDelete) !== 1) || db.teachers[0] || {};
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
            return db.classes.find((c) => c.ClassID === id) || db.classes.find((c) => Number(c.IsDelete) !== 1) || db.classes[0] || {};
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
            return db.students.find((s) => s.StudentID === id) || db.students.find((s) => Number(s.IsDelete) !== 1) || db.students[0] || {};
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
        case "GetCommonExperimentModuleDBList": {
            const exId = params.experimentID || params.ExperimentID || "";
            let mods = L.commonModuleList(db.data, exId);
            if (!mods.length) {
                mods = (db.data.skillModules || []).map((m) => ({
                    SkillsModule: m.SkillsModule, ModuleName: m.ModuleName || (L.SKILL_NAMES || {})[m.SkillsModule] || "",
                    ExperimentID: exId, ScoreStatus: 1, StudentCount: 0
                }));
            }
            return mods;
        }
        case "GetExaminerExamineeScorePageList": {
            let exP = params.experimentID || params.ExperimentID;
            if (!exP) {
                const pages = db.data.experimentPages || [];
                const pg = pages.find((x) => x.PlanStatus !== 0) || pages[0];
                exP = pg ? pg.ExperimentID : "";
            }
            let rows = L.examineeRows(db.data, exP, params.skillsModule || params.SkillsModule);
            if (!rows.length) rows = L.examineeRows(db.data, exP, 0);
            const status = Number(params.examinerStatus || 0);
            if (status === 1) rows = rows.filter((r) => r.IsScore === 2);
            else if (status === 2) rows = rows.filter((r) => r.IsScore === 1);
            return paginate(rows, params);
        }
        case "getAllExaminerExamineeScoreList":
        case "GetAllExaminerExamineeScoreList": {
            let exId = params.experimentID || params.ExperimentID;
            if (!exId) {
                const pages = db.data.experimentPages || [];
                const pg = pages.find((x) => x.PlanStatus !== 0) || pages[0];
                exId = pg ? pg.ExperimentID : "";
            }
            return L.examineeRows(db.data, exId, params.skillsModule || params.SkillsModule);
        }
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
        case "GetExaminerExamineeScoreDetailComparisonList": {
            let exD = params.experimentID || params.ExperimentID;
            if (!exD) {
                const pages = db.data.experimentPages || [];
                const pg = pages.find((x) => x.PlanStatus !== 0) || pages[0];
                exD = pg ? pg.ExperimentID : "";
            }
            let rows = L.examineeRows(db.data, exD, params.skillsModule || params.SkillsModule);
            if (!rows.length) rows = L.examineeRows(db.data, exD, 0);
            return rows.map((r, i) => Object.assign({}, r, { IsAbnormal: i === 2 ? 1 : 2 }));
        }
        case "GetExperimentStudentOneDetail": {
            const exId = params.experimentID || params.ExperimentID || "";
            const stuId = params.studentID || params.StudentID || "";
            const stuName = params.studentName || "";
            let rows = db.experimentStudents.filter((x) => (!exId || L.sameId(x.ExperimentID, exId))
                && (!stuId && !stuName ? true : (L.sameId(x.StudentID, stuId) || L.sameId(x.LoginName, stuName))));
            let row = rows[0] || db.experimentStudents[0] || {};
            if (row && row.ExperimentID) {
                const pg = (db.data.experimentPages || []).find((p) => L.sameId(p.ExperimentID, row.ExperimentID));
                if (pg) row = Object.assign({}, row, { ExperimentName: pg.ExperimentName || pg.PlanName || "" });
            }
            return row;
        }
        case "GetExaminationPlanExamineePageList": {
            const list = db.experimentStudents.filter((x) => L.sameId(x.ExperimentID, params.experimentID || params.ExperimentID));
            return paginate(list, params);
        }
        case "GetExaminerExaminationPlanPageList": {
            let list = (db.experimentPages || []).slice();
            const kw = String(params.planName || params.PlanName || "").trim();
            if (kw) list = list.filter((p) => String(p.PlanName || "").includes(kw) || String(p.ExperimentName || "").includes(kw));
            const st = Number(params.planStatus || params.PlanStatus || 0);
            if (st > 0) list = list.filter((p) => Number(p.PlanStatus) === st);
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
        case "GetReportInfo": {
            const rows = L.recordRows(db.data);
            const sid = params.studentID || params.StudentID || params.userID || params.userId || "";
            const row = rows.find((r) => L.sameId(r.StudentID, sid)) || rows[0] || null;
            const students = db.data.students || [];
            const stu = students.find((s) => row && L.sameId(s.StudentID, row.StudentID)) || students.find((s) => L.sameId(s.StudentID, sid)) || students[0] || {};
            const cls = (db.data.classes || []).find((c) => L.sameId(c.ClassID, stu.ClassID));
            const names = L.SKILL_NAMES || {};
            const mods = [1, 2, 3, 4, 5, 6].map((n) => ({ SkillsModule: n, ModuleName: names[n] || ("技能模块" + n) }));
            const myScores = [206, 198, 189, 176, 168, 158];
            const classScores = [192, 186, 178, 170, 160, 152];
            const conclusions = ["较好", "良好", "扎实", "熟练", "稳步提升", "持续加强"];
            return {
                StudentInfo: {
                    StudentID: stu.StudentID || (row && row.StudentID) || "student",
                    RealName: stu.RealName || (row && row.StudentName) || "王小明",
                    StudentNumber: stu.StudentNumber || (row && row.StudentNumber) || "20240101",
                    ClassName: cls ? cls.ClassName : "电子商务2401班",
                    RowNumber: 2, MaxScore: 230,
                    StudentLevel: { LevelName: "B+", LevelRate: 18, LevelTips: "技能水平处于班级中上水平，基础操作扎实，可继续加强综合应用能力。" }
                },
                AvgTendList: [{ PlanName: "第一次阶段测试", AvgScore: 168.5 }, { PlanName: "第二次阶段测试", AvgScore: 175.2 }, { PlanName: "期末综合测试", AvgScore: 182.6 }],
                SkillModuleScoreList: mods.map((m, i) => ({ SkillsModule: m.SkillsModule, ModuleName: m.ModuleName, ClassSkillScore: classScores[i], MySkillScore: myScores[i] })),
                SkillModuleCompetionList: mods.map((m, i) => ({ SkillsModule: m.SkillsModule, ModuleName: m.ModuleName, SkillScoreRate: Math.round(myScores[i] / 2.3) })),
                SkillModuleList: mods.slice(0, 4).map((m, i) => ({
                    SkillsModule: m.SkillsModule, SkillModuleName: m.ModuleName,
                    LabelConclusion: "该模块整体掌握" + conclusions[i] + "，能够独立完成相关任务操作并达到考核要求。",
                    SkillModuleDimensList: [
                        { DimensionName: "知识理解", MyDimensionKeyScore: 82 + i, ClassDimensionKeyScore: 76 + i },
                        { DimensionName: "操作规范", MyDimensionKeyScore: 86 - i, ClassDimensionKeyScore: 79 + i },
                        { DimensionName: "工具应用", MyDimensionKeyScore: 80 + i, ClassDimensionKeyScore: 74 + i },
                        { DimensionName: "分析决策", MyDimensionKeyScore: 78 + i, ClassDimensionKeyScore: 73 + i },
                        { DimensionName: "团队协作", MyDimensionKeyScore: 88 - i, ClassDimensionKeyScore: 82 + i }
                    ],
                    LabelScoreAdvantage: [
                        { LabelName: "商品描述", LabelScoreRate: 86, LabelScoareCompetionRate: 78 },
                        { LabelName: "视觉设计", LabelScoreRate: 82, LabelScoareCompetionRate: 75 },
                        { LabelName: "营销策划", LabelScoreRate: 80, LabelScoareCompetionRate: 72 },
                        { LabelName: "数据分析", LabelScoreRate: 77, LabelScoareCompetionRate: 74 }
                    ]
                })),
                SkillGraphsList: mods.map((m, i) => ({ LabelName: m.ModuleName, Value: myScores[i] }))
            };
        }
        case "GetStudentAnalysis": {
            const pages = db.data.experimentPages || [];
            const page = pages.find((p) => L.sameId(p.ExperimentID, params.experimentID || params.ExperimentID)) || pages[0] || {};
            const rows = L.recordRows(db.data);
            const studentCount = Number(page.StudentCount) || Math.max(1, (db.data.experimentStudents || []).length || rows.length || 30);
            const e1 = Math.max(1, Math.round(studentCount * 0.9));
            const e2 = Math.max(1, Math.round(studentCount * 0.8));
            const region = (enter) => [
                { DistributionCount: Math.round(enter * 0.10) }, { DistributionCount: Math.round(enter * 0.22) },
                { DistributionCount: Math.round(enter * 0.34) }, { DistributionCount: Math.round(enter * 0.24) },
                { DistributionCount: Math.round(enter * 0.10) }
            ];
            const mkDetail = (sort, enter, start, end) => ({
                ExperimentSort: sort, EnterCount: enter, StartTime: start, EndTime: end,
                SkillsModuleName: sort === 1 ? "1，2，3" : "4，5，6",
                ScoreStatisticalList: [
                    { SortNumber: sort, SkillsModule: 1, TotalScore: Math.round(78.5 * enter), MaxScore: 92, MinScore: 45 },
                    { SortNumber: sort, SkillsModule: 2, TotalScore: Math.round(74.2 * enter), MaxScore: 96, MinScore: 52 },
                    { SortNumber: sort, SkillsModule: 3, TotalScore: Math.round(71.8 * enter), MaxScore: 90, MinScore: 48 }
                ],
                skillModuleRegionList: [1, 2, 3].map((m) => ({ SkillModule: m, SkillModuleRegion: region(enter) }))
            });
            const stat = [{ SortNumber: 1, SkillsModule: 1, TotalScore: 78.5 * e1, MaxScore: 92, MinScore: 45 }, { SortNumber: 1, SkillsModule: 2, TotalScore: 74.2 * e1, MaxScore: 96, MinScore: 52 }, { SortNumber: 2, SkillsModule: 1, TotalScore: 80.6 * e2, MaxScore: 95, MinScore: 50 }, { SortNumber: 2, SkillsModule: 2, TotalScore: 76.4 * e2, MaxScore: 94, MinScore: 55 }];
            return {
                PlanInfo: [{ PlanID: page.PlanID || uuid(), PlanName: page.PlanName || page.ExperimentName || "赣南脐橙网店运营综合实训", ExperimentName: page.ExperimentName || "赣南脐橙网店运营综合实训", StudentCount: studentCount, StartTime: page.StartTime || "2026-12-24T09:00:00", EndTime: page.EndTime || "2026-12-31T17:00:00" }],
                ExperimentAnalyDetailList: [mkDetail(1, e1, "2026-12-24T09:00:00", "2026-12-24T11:00:00"), mkDetail(2, e2, "2026-12-26T14:00:00", "2026-12-26T16:00:00")],
                BatchList: "第一批次,第二批次",
                ResultStatistical: stat,
                ModuleList: [
                    { SortNumber: 1, SkillsModule: 1, ExperimentScore: 20 }, { SortNumber: 1, SkillsModule: 2, ExperimentScore: 25 },
                    { SortNumber: 2, SkillsModule: 1, ExperimentScore: 22 }, { SortNumber: 2, SkillsModule: 2, ExperimentScore: 28 }
                ],
                ExperimentRegionList: [
                    { ExperimentSort: 1, ExperimentRegionList: region(e1).map((r) => ({ DistributionCount: r.DistributionCount })) },
                    { ExperimentSort: 2, ExperimentRegionList: region(e2) },
                    { ExperimentSort: 0, ExperimentRegionList: region(e1) }
                ]
            };
        }
        // ---- 推广渠道设置 / 推广实施保障 ----
        case "GetMarketingPlanList": {
            const list = mpChannels(db);
            const kw = String(params.channelName || "").trim();
            return paginate(kw ? list.filter((c) => String(c.PromotionChannelsName || "").includes(kw)) : list.slice(), { pageIndex: params.pageIndex, pageSize: params.PageSize || params.pageSize || 10 });
        }
        case "GetMarketingPlanInfo": {
            const id = params.channelId || params.PromotionChannelsID || params.channelID || "";
            const list = mpChannels(db);
            const ch = list.find((c) => c.PromotionChannelsID === id) || list[0];
            return ch ? [ch] : [];
        }
        case "UpdateMarketingPlan": {
            const e = params.channelInfo || params.saveEntity || params;
            const list = mpChannels(db);
            const ch = list.find((c) => c.PromotionChannelsID === e.PromotionChannelsID);
            if (ch) Object.assign(ch, e);
            else list.push({ PromotionChannelsID: e.PromotionChannelsID && e.PromotionChannelsID !== "00000000-0000-0000-0000-000000000000" ? e.PromotionChannelsID : uuid(), PromotionChannelsName: e.PromotionChannelsName || "", PromoteFeatures: e.PromoteFeatures || "", IsBuilt: Number(e.IsBuilt || 0), AddDate: L.now19() });
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
        case "DeleteMarketingPlan": {
            const ids = String(params.channelId || params.PromotionChannelsID || params.Ids || "").split(",").filter(Boolean);
            db.data.marketingChannels = mpChannels(db).filter((c) => !ids.includes(c.PromotionChannelsID));
            db.save();
            return { flag: 1, status: true, message: "删除成功" };
        }
        case "GetPromotionGuaranteeList": {
            let list = mpGuarantees(db).slice();
            const t = params.proTpye || params.type || "";
            if (t !== "" && t != null && Number(t) > 0) list = list.filter((g) => Number(g.Type) === Number(t));
            return paginate(list, { pageIndex: params.pageIndex, pageSize: params.PageSize || params.pageSize || 10 });
        }
        case "UpdatePromotionGuarante": {
            const e = params.saveEntity || params.saveEneity || params;
            const list = mpGuarantees(db);
            const item = list.find((g) => g.PromotionGuaranteeID === e.PromotionGuaranteeID);
            const rec = Object.assign({}, e, { Options: typeof e.Options === "string" ? e.Options : J(e.Options || []), Type: Number(e.Type || 1), Answer: Number(e.Answer || 1) });
            if (item) Object.assign(item, rec);
            else list.push(Object.assign({ PromotionGuaranteeID: e.PromotionGuaranteeID && e.PromotionGuaranteeID !== "00000000-0000-0000-0000-000000000000" ? e.PromotionGuaranteeID : uuid() }, rec));
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
        case "DeletePromotionGuarantee": {
            const ids = String(params.guaranteeID || params.PromotionGuaranteeID || params.Ids || "").split(",").filter(Boolean);
            db.data.promotionGuarantees = mpGuarantees(db).filter((g) => !ids.includes(g.PromotionGuaranteeID));
            db.save();
            return { flag: 1, status: true, message: "删除成功" };
        }
        // ---- 成绩同步 / 成绩查询 / 成绩详情 ----
        case "GetExperimentSynchronize":
            return 1;
        case "SyncScore":
            return { flag: 1, status: true, message: "成绩同步成功" };
        case "GetStudentScoreList": {
            const students = db.data.students || [];
            const recs = db.data.studentRecords || [];
            return students.slice(0, 12).map((st, i) => {
                const mine = recs.filter((r) => L.sameId(r.StudentID, st.StudentID) && Number(r.Status) >= 2);
                const avg = mine.length ? Math.round(mine.reduce((n, r) => n + (Number(r.Score) || 0), 0) / mine.length) : 0;
                const first = avg || (72 + (i * 7) % 23);
                const second = avg ? Math.min(100, first + 3) : (76 + (i * 5) % 19);
                return {
                    StudentID: st.StudentID, StudentName: st.RealName || st.LoginName || ("学生" + (i + 1)),
                    LoginName: st.StudentNumber || st.LoginName || "", FirstScore: first, SecondScore: second,
                    FinalScore: Math.round((first + second) / 2 * 10) / 10
                };
            });
        }
        case "GetStudentScoreDetail": {
            const rows = L.recordRows(db.data);
            const pages = db.data.experimentPages || [];
            const modNames = L.SKILL_NAMES || {};
            const list = pages.slice(0, 3).map((pg, i) => {
                const total = 0;
                const detail = [1, 2, 3].map((n) => {
                    const actual = 16 + ((n * 5 + i * 3) % 9);
                    const sys = Math.round(actual * 0.85 * 10) / 10;
                    const jury = Math.round(actual * 0.9 * 10) / 10;
                    return {
                        SkillsModule: n, ModuleName: modNames[n] || ("技能模块" + n),
                        ModuleScore: 20, SystemScore: sys, SystemScoreRate: Math.round(sys / 20 * 1000) / 10,
                        JuryScore: jury, JudgeScoreRate: Math.round(jury / 20 * 1000) / 10,
                        ActualScore: actual, BeforeConversionScore: Math.round(actual * 1.15 * 10) / 10
                    };
                });
                return { ExperimentID: pg.ExperimentID, ExperimentName: pg.ExperimentName || pg.PlanName || ("第" + (i + 1) + "次实验"), TotalScore: detail.reduce((n, d) => n + d.ActualScore, 0) + 100, SkillModuleScoreEntityList: detail };
            });
            if (!list.length && rows.length) list.push({ ExperimentID: rows[0].ExperimentID, TotalScore: 186, SkillModuleScoreEntityList: [] });
            return list;
        }
        case "GetStudentSystemJudgeScoreDetail": {
            const sys = [
                { FunctionName: 1, SubFunctionName: 1, ScoreTitle: "商品信息管理-商品标题字数", Score: 8.5, FullScore: 10, ScoreRate: 85 },
                { FunctionName: 1, SubFunctionName: 2, ScoreTitle: "商品信息管理-商品属性填写", Score: 9, FullScore: 10, ScoreRate: 90 },
                { FunctionName: 2, SubFunctionName: 1, ScoreTitle: "商品促销模块-促销活动设置", Score: 17, FullScore: 20, ScoreRate: 85 },
                { FunctionName: 3, SubFunctionName: 1, ScoreTitle: "商品详情展示模块-详情页结构", Score: 18, FullScore: 20, ScoreRate: 90 },
                { FunctionName: 4, SubFunctionName: 1, ScoreTitle: "商品细节展示模块-细节图配置", Score: 16.5, FullScore: 20, ScoreRate: 82.5 }
            ];
            const judge = [
                { FunctionName: 1, SubFunctionName: 1, ScoreTitle: "商品标题优化合理性", Score: 18, FullScore: 20, ScoreRate: 90 },
                { FunctionName: 2, SubFunctionName: 1, ScoreTitle: "促销方案完整性", Score: 17, FullScore: 20, ScoreRate: 85 },
                { FunctionName: 3, SubFunctionName: 1, ScoreTitle: "详情页视觉与卖点表达", Score: 19, FullScore: 20, ScoreRate: 95 }
            ];
            return { SystemScoreListDetail: sys, JudgeScoreListDetail: judge };
        }
        // ---- 客户咨询（后台问题管理）----
        case "GetCustomerConsultList": {
            db.data.consultQuestions = db.data.consultQuestions || [
                { QuestionSetID: "9f1c2a10-0301-4a11-9a01-000000000401", QuestionContent: "收到的脐橙有坏果怎么办？", Answer: "请在签收后48小时内拍照联系在线客服，核实后按坏果数量赔付或补发，无需寄回。", QuestionCategory: 1 },
                { QuestionSetID: "9f1c2a10-0302-4a11-9a01-000000000402", QuestionContent: "下单后多久可以发货？", Answer: "现货商品在付款后48小时内发货，产地直发遇雨天顺延，可在订单详情查看物流。", QuestionCategory: 1 },
                { QuestionSetID: "9f1c2a10-0303-4a11-9a01-000000000403", QuestionContent: "如何申请七天无理由退换货？", Answer: "在订单详情点击“申请售后”，选择退换货并填写原因，审核通过后按提示寄回商品。", QuestionCategory: 2 },
                { QuestionSetID: "9f1c2a10-0304-4a11-9a01-000000000404", QuestionContent: "可以开具电子发票吗？", Answer: "支持开具电子普通发票，下单时填写抬头与税号，发货后发送至预留邮箱。", QuestionCategory: 3 },
                { QuestionSetID: "9f1c2a10-0305-4a11-9a01-000000000405", QuestionContent: "礼盒装和普通装有什么区别？", Answer: "礼盒装采用手提礼盒包装，内附贺卡，适合节日送礼；普通装为加厚纸箱+网套，性价比更高。", QuestionCategory: 2 }
            ];
            let list = db.data.consultQuestions.slice();
            const q = String(params.question || "").trim();
            const tp = params.questionType;
            if (q) list = list.filter((x) => x.QuestionContent.includes(q) || x.Answer.includes(q));
            if (tp !== undefined && tp !== null && tp !== "" && Number(tp) > 0) list = list.filter((x) => Number(x.QuestionCategory) === Number(tp));
            return paginate(list, { pageIndex: params.pageIndex, pageSize: params.PageSize || params.pageSize || 10 });
        }
        case "DeleteCustomerConsult": {
            const ids = String(params.Ids || params.id || params.QuestionSetIDs || params.questionSetID || "").split(",").filter(Boolean);
            db.data.consultQuestions = (db.data.consultQuestions || []).filter((x) => !ids.includes(x.QuestionSetID));
            db.save();
            return { flag: 1, status: true, message: "删除成功" };
        }
        // ---- 后台订单处理 ----
        case "GetOrderList": {
            db.data.adminOrders = db.data.adminOrders || [
                { OrderID: "9f1c2a10-0401-4a11-9a01-000000000501", TobeProcessedStatus: 1, ShouldHandleStatus: 1, CustomerMessage: "已经下单了，麻烦尽快催一下付款提醒。", OrderStatus: "待付款<br/>下单时间：2026-12-23 10:20" },
                { OrderID: "9f1c2a10-0402-4a11-9a01-000000000502", TobeProcessedStatus: 2, ShouldHandleStatus: 5, CustomerMessage: "请尽快安排发货，周末要送人。", OrderStatus: "待发货<br/>付款时间：2026-12-23 11:05" },
                { OrderID: "9f1c2a10-0403-4a11-9a01-000000000503", TobeProcessedStatus: 2, ShouldHandleStatus: 6, CustomerMessage: "收货地址填错了，需要改成杭州市西湖区文三路。", OrderStatus: "待发货<br/>需修改收货地址" },
                { OrderID: "9f1c2a10-0404-4a11-9a01-000000000504", TobeProcessedStatus: 3, ShouldHandleStatus: 4, CustomerMessage: "临时不需要了，申请取消订单。", OrderStatus: "已发货<br/>申请取消订单审核" },
                { OrderID: "9f1c2a10-0405-4a11-9a01-000000000505", TobeProcessedStatus: 3, ShouldHandleStatus: 9, CustomerMessage: "物流三天没有更新，帮忙查一下。", OrderStatus: "已发货<br/>运输中" }
            ];
            let list = db.data.adminOrders.slice();
            const cm = String(params.customerMessage || "").trim();
            if (cm) list = list.filter((x) => x.CustomerMessage.includes(cm));
            if (Number(params.shouldHandleStatus) > 0) list = list.filter((x) => Number(x.ShouldHandleStatus) === Number(params.shouldHandleStatus));
            if (Number(params.tobeProcessedStatus) > 0) list = list.filter((x) => Number(x.TobeProcessedStatus) === Number(params.tobeProcessedStatus));
            return paginate(list, { pageIndex: params.pageIndex, pageSize: params.PageSize || params.pageSize || 10 });
        }
        case "DeleteOrder": {
            const ids = String(params.Ids || params.id || params.OrderIDs || params.orderID || "").split(",").filter(Boolean);
            db.data.adminOrders = (db.data.adminOrders || []).filter((x) => !ids.includes(x.OrderID));
            db.save();
            return { flag: 1, status: true, message: "删除成功" };
        }
        case "GetCommonOrderInfo": {
            const id = params.orderID || params.OrderID || "";
            const list = db.data.adminOrders || [];
            const o = list.find((x) => x.OrderID === id) || list[0] || {};
            return { OrderID: o.OrderID || id || uuid(), CustomerMessage: o.CustomerMessage || "", ShouldHandleStatus: o.ShouldHandleStatus || 1, TobeProcessedStatus: o.TobeProcessedStatus || 1, OrderStatus: o.OrderStatus || "" };
        }
        case "GetCommonOrderLogistic": {
            const no = params.orderNumber || params.OrderNumber || params.orderID || "";
            const steps = [
                { time: "2026-12-24 08:30", text: "【南昌转运中心】已发出，下一站【杭州转运中心】" },
                { time: "2026-12-24 18:45", text: "【杭州转运中心】已到达，正在分拣" },
                { time: "2026-12-25 06:20", text: "【杭州西湖区网点】派件员已揽收，正在派送中" }
            ];
            const result = "物流单号：" + (no || "SF1234567890") + "\n" + steps.map((s) => s.time + " " + s.text).join("\n");
            return { flag: 1, result };
        }
        case "UpdateOrderInfo": {
            const e = params.saveEntity || params;
            const list = db.data.adminOrders || (db.data.adminOrders = []);
            const o = list.find((x) => x.OrderID === (e.OrderID || e.orderID));
            if (o) Object.assign(o, e); else list.push(Object.assign({ OrderID: e.OrderID || uuid() }, e));
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
        // ---- 自动回复 ----
        case "GetAutoReplayInfo": {
            db.data.autoReplies = db.data.autoReplies || [
                { AutoReplaySetID: "9f1c2a10-0501-4a11-9a01-000000000601", Question: "发货时间是什么时候？", AutoReplay: "您好，现货商品付款后48小时内发货，感谢您的耐心等待～", AutoType: 1, DistractionContent: "一般3-5天发货", IsDistraction: 2 },
                { AutoReplaySetID: "9f1c2a10-0502-4a11-9a01-000000000602", Question: "可以便宜一点吗？", AutoReplay: "您好，当前已是活动价，可以关注店铺领取优惠券后再下单哦～", AutoType: 1, DistractionContent: "全线五折", IsDistraction: 2 }
            ];
            const id = params.autoReplaySetID || params.AutoReplaySetID || "";
            return db.data.autoReplies.find((x) => x.AutoReplaySetID === id) || db.data.autoReplies[0];
        }
        case "GetAutoReplayList":
            return db.data.autoReplies || [];
        case "UpdateAutoReplayInfo": {
            const e = params.saveEntity || params;
            db.data.autoReplies = db.data.autoReplies || [];
            const r = db.data.autoReplies.find((x) => x.AutoReplaySetID === e.AutoReplaySetID);
            if (r) Object.assign(r, e); else db.data.autoReplies.push(Object.assign({ AutoReplaySetID: e.AutoReplaySetID || uuid() }, e));
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
        // ---- 直播屏蔽词 ----
        case "GetBlockWordList": {
            const words = blockWordGroups(db);
            const classes = [1, 2, 3, 4];
            return classes.filter((c) => c !== 4 || words.some((w) => Number(w.Classify) === 4)).map((c) => {
                const sub = words.filter((w) => Number(w.Classify) === c).map((w) => ({ BlockWordID: w.BlockWordID, BlockWords: w.BlockWords, Classify: w.Classify }));
                return { Classify: c, ClassifyCount: sub.length, SubBlockWordList: sub };
            });
        }
        case "UpdateBlockWordInfo": {
            const e = params.saveEntity || params;
            const words = blockWordGroups(db);
            const parts = String(e.BlockWords || "").split(/[,，\n;；]+/).map((x) => x.trim()).filter(Boolean);
            const classify = Number(e.Classify || 1);
            let added = 0;
            parts.forEach((w) => {
                if (words.some((x) => Number(x.Classify) === classify && x.BlockWords === w)) return;
                words.push({ BlockWordID: uuid(), Classify: classify, BlockWords: w });
                added++;
            });
            if (parts.length && !added) return { flag: -1, message: "同分组中屏蔽词已存在" };
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
        case "DelBlockWordInfo": {
            const id = params.blockWordID || params.BlockWordID || params.id || "";
            const ids = String(id).split(",").filter(Boolean);
            db.data.blockWords = blockWordGroups(db).filter((w) => !ids.includes(w.BlockWordID));
            db.save();
            return { flag: 1, status: true, message: "删除成功" };
        }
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
        case "GetExperimentList": {
            const pages = data.experimentPages || [];
            // 按 PlanName 分组（外层 PlanName/PlanStatus/ScoreStatus/IsSynchronizeScore）
            const groups = [];
            const byPlan = new Map();
            for (const p of pages) {
                const key = p.PlanName || p.ExperimentName;
                if (!byPlan.has(key)) byPlan.set(key, []);
                byPlan.get(key).push(p);
            }
            for (const [planName, list] of byPlan) {
                const first = list[0];
                const ExperimentList = list.map((p) => ({
                    ExperimentID: p.ExperimentID, PlanID: p.PlanID, ExperimentName: p.ExperimentName,
                    ExperimentStatus: Number(p.ExperimentStatus) || 3,
                    ExperimentTime: p.PlanTime || ((p.StartTime || "").slice(0, 16) + "～" + (p.EndTime || "").slice(0, 16)),
                    Durationtime: (() => { try { return Math.max(1, Math.round((new Date(p.EndTime) - new Date(p.StartTime)) / 60000)); } catch (e) { return 60; } })(),
                    SkillsModules: p.SkillsModules || "", StartTime: p.StartTime, EndTime: p.EndTime
                }));
                groups.push({ PlanName: planName, PlanStatus: Number(first.PlanStatus) || 3, ScoreStatus: first.ScoreStatus || 1, IsSynchronizeScore: first.IsSynchronizeScore || 1, PlanID: first.PlanID, ExperimentList });
            }
            const now = new Date();
            return {
                data: JSON.stringify(groups),
                dataTime: now.toISOString().slice(0, 19).replace("T", " ")
            };
        }
        case "GetStudentClassReport": {
            const owner = L.ownerKey(data, user);
            const records = (data.studentRecords || []).filter((r) => r.OwnerID === owner);
            const skillNames = ["农产品电商运营", "跨境电商运营", "直播电商运营", "短视频运营", "电子商务物流", "网络营销策划", "客户服务管理", "网店推广", "新媒体运营", "软文营销", "视频营销", "综合实训"];
            const SkillModuleScoreList = skillNames.map((n, i) => ({
                SkillsModule: i + 1, ClassSkillScore: 178 + ((i * 7) % 24), MySkillScore: 182 + ((i * 9) % 30)
            }));
            const SkillModuleCompetionList = skillNames.map((n, i) => ({ SkillsModule: i + 1, SkillScoreRate: 82 + ((i * 5) % 16) }));
            const SkillModuleList = skillNames.map((n, i) => ({
                SkillsModule: i + 1, ModuleName: n,
                SkillModuleDimensList: [
                    { DimensionName: "操作规范", MyDimensionKeyScore: 88 + ((i * 3) % 8), ClassDimensionKeyScore: 82 + ((i * 4) % 10) },
                    { DimensionName: "流程完整", MyDimensionKeyScore: 85 + ((i * 5) % 10), ClassDimensionKeyScore: 80 + ((i * 3) % 12) },
                    { DimensionName: "数据准确", MyDimensionKeyScore: 90 + ((i * 2) % 6), ClassDimensionKeyScore: 84 + ((i * 5) % 9) },
                    { DimensionName: "业务洞察", MyDimensionKeyScore: 82 + ((i * 7) % 12), ClassDimensionKeyScore: 78 + ((i * 4) % 13) }
                ],
                LabelScoreAdvantage: [
                    { LabelName: "执行力", LabelScoreRate: 92 + ((i * 2) % 6), LabelScoareCompetionRate: 88 + ((i * 3) % 8) },
                    { LabelName: "数据分析", LabelScoreRate: 85 + ((i * 4) % 9), LabelScoareCompetionRate: 80 + ((i * 5) % 10) },
                    { LabelName: "创新能力", LabelScoreRate: 80 + ((i * 6) % 12), LabelScoareCompetionRate: 76 + ((i * 4) % 14) }
                ]
            }));
            const plans = (data.experimentPages || []).slice(0, 10);
            const AvgTendList = plans.map((p, i) => ({ PlanName: p.PlanName || p.ExperimentName, AvgScore: 170 + ((i * 8) % 40) }));
            return wrap({
                StudentInfo: { StudentID: user ? user.UserID : "", StudentName: user ? (user.RealName || user.LoginName) : "学员", StudentLevel: "B+", StudentLevelName: "熟练" },
                AvgTendList, SkillModuleScoreList, SkillModuleCompetionList, SkillModuleList,
                SkillGraphsList: [
                    { LabelName: "商品运营", Value: 88 }, { LabelName: "营销推广", Value: 82 }, { LabelName: "客户服务", Value: 90 },
                    { LabelName: "数据分析", Value: 85 }, { LabelName: "内容创作", Value: 79 }, { LabelName: "物流管理", Value: 86 }
                ]
            });
        }
        case "GetStudentFeedBackPageList": {
            const owner = L.ownerKey(data, user);
            let list = (data.studentFeedbacks || []).filter((r) => !r.OwnerID || r.OwnerID === owner);
            if (!list.length) list = [
                { FeedbackID: uuid(), Title: "关于直播推流卡顿的反馈", FeedContent: "直播过程中偶尔出现推流卡顿，建议优化网络检测与提示。", ReplyContent: "感谢反馈，我们已在直播模块增加网络状态提示与自动重连。", AddDateStr: "2026-12-24 10:20:00" },
                { FeedbackID: uuid(), Title: "商品描述模板希望增加样式", FeedContent: "希望商品描述模板能提供更多促销样式选择。", ReplyContent: "已新增优惠券、满减、数字展示等多种样式，欢迎体验。", AddDateStr: "2026-12-23 15:10:00" }
            ];
            return paginate(list, params);
        }
        case "GetCommonProblemPageList": {
            let list = data.commonProblems || [];
            if (!list.length) list = [
                { CommonProblemID: uuid(), Title: "如何进入实训任务？", ProblemContent: "登录学生端后，在「实验」列表中选择进行中的实验，点击「进入实验」即可开始对应技能模块的实训任务。", AddDateStr: "2026-12-20 09:00:00" },
                { CommonProblemID: uuid(), Title: "任务提交后还能修改吗？", ProblemContent: "任务提交前可随时保存草稿并修改；提交后将锁定内容，如需重做可点击「重置任务」重新开始。", AddDateStr: "2026-12-20 09:30:00" },
                { CommonProblemID: uuid(), Title: "素材如何上传？", ProblemContent: "在各模块的素材管理或编辑页点击「上传」按钮，选择本地图片、音频或视频文件即可上传到个人素材库。", AddDateStr: "2026-12-21 14:00:00" }
            ];
            return paginate(list, params);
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
            if (data === null) data = M.handleModule(method, params, db, "base");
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
