/**
 * Standalone business API engine.
 * All endpoints are served locally from the embedded JSON database;
 * no requests ever leave this server.
 */
const { uuid } = require("./db");
const { decryptAes, signToken, getToken, createCaptcha, checkCaptcha } = require("./auth");

const STRING_RESPONSE = new Set([
    "CheckAdminPwd", "UpdateAdminPwd", "CheckTeacherPwd", "UpdateTeacherPwd",
    "UpdateTeacher", "ResetTeacherPassWord", "GetTeacher", "GetTeacherList",
    "DeleteTeacher", "ImportTeacher", "GetClass", "GetClassList",
    "GetStudentList", "ResetStudentPassWord", "UpdateStudent", "DeleteStudent",
    "GetStudent", "ImportStu", "GetClassReportInfo"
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
    const body = STRING_RESPONSE.has(method) ? JSON.stringify(JSON.stringify(data == null ? {} : data)) : JSON.stringify(data == null ? {} : data);
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*"
    });
    res.end(body);
}

function paginate(items, params) {
    const total = items.length;
    const pageIndex = Math.max(1, parseInt(params.pageIndex || 1, 10) || 1);
    const pageSize = Math.max(1, parseInt(params.pageSize || 10, 10) || 10);
    return { TotalNum: total, Items: items.slice((pageIndex - 1) * pageSize, pageIndex * pageSize), PageIndex: pageIndex, PageSize: pageSize };
}

function likeFilter(items, params, keys) {
    const keyword = String(params.userName || params.keyWord || params.keyword || params.name || params.ClassName || "").trim();
    if (!keyword) return items;
    return items.filter((item) => keys.some((k) => String(item[k] || "").toLowerCase().includes(keyword.toLowerCase())));
}

function upsert(arr, obj, idKey) {
    const id = obj[idKey];
    const idx = arr.findIndex((x) => x[idKey] === id);
    if (idx >= 0) Object.assign(arr[idx], obj);
    else arr.unshift(Object.assign({}, obj, { [idKey]: id || uuid() }));
    return arr[idx >= 0 ? idx : 0];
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
    if (method === "GetCopyRight") {
        return db.copyright;
    }
    if (method === "createCheckCodeImage" || method === "CreateCheckCodeImage") {
        return createCaptcha();
    }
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
    // Account self-service endpoints (standalone extension)
    if (method === "me") {
        return getToken(req) || { error: "unauthorized" };
    }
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
        case "GetSkillModule": {
            const map = new Map();
            for (const t of db.table("taskMains")) {
                map.set(t.SkillsModule, (map.get(t.SkillsModule) || 0) + 1);
            }
            return Array.from({ length: 12 }, (_, i) => ({ SkillsModule: i + 1, TaskMainCount: map.get(i + 1) || 0 }));
        }
        case "GetTaskMainList": {
            let list = db.table("taskMains").slice();
            if (params.skillsModule != null && params.skillsModule !== "") {
                list = list.filter((t) => Number(t.SkillsModule) === Number(params.skillsModule));
            }
            if (params.TaskMainName) list = list.filter((t) => String(t.TaskMainName).includes(params.TaskMainName));
            return list;
        }
        case "GetTaskDataListByTaskMainID":
            return db.table("taskDatas").filter((t) => String(t.TaskMainID) === String(params.taskMainID || params.TaskMainID));
        case "GetTaskListByTaskDataID":
            return db.table("tasks").filter((t) => String(t.TaskDataID) === String(params.taskDataID || params.TaskDataID));
        case "GetSystemScoreFunctionList": {
            const skill = Number(params.skillsModule || params.SkillsModule || 0);
            return skill ? db.scoreFunctions.filter((s) => s.SkillsModule === skill) : db.scoreFunctions;
        }
        case "GetJudgeScoreSetList":
        case "GetAllJudgeScoreSetList": {
            const skill = Number(params.skillsModule || params.SkillsModule || 0);
            return skill ? db.judgeScores.filter((s) => s.SkillsModule === skill) : db.judgeScores;
        }
        case "UpdateTaskBackGroundInfo":
        case "UpdateTaskInfo": {
            const id = params.TaskMainID || params.taskMainID;
            const item = db.table("taskMains").find((t) => t.TaskMainID === id);
            if (item) Object.assign(item, params);
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
        case "UpdateJudgeScoreInfo": {
            const id = params.JudgeScoreID || params.judgeScoreID;
            if (id) upsert(db.judgeScores, Object.assign({}, params, { JudgeScoreID: id }), "JudgeScoreID");
            db.save();
            return { flag: 1, status: true, message: "保存成功" };
        }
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
        case "GetTeacher": {
            const id = params.id || params.TeacherID || params.teacherID;
            return db.teachers.find((t) => t.TeacherID === id) || {};
        }
        case "UpdateTeacher": {
            const t = upsert(db.teachers, params, "TeacherID");
            db.save();
            return { flag: 1, data: t };
        }
        case "DeleteTeacher": {
            const ids = String(params.Ids || params.TeacherID || params.id || "").split(",").filter(Boolean);
            db.data.teachers = db.teachers.filter((t) => !ids.includes(t.TeacherID));
            db.save();
            return { flag: 1 };
        }
        case "ResetTeacherPassWord": {
            const t = db.teachers.find((x) => x.TeacherID === (params.TeacherID || params.id));
            if (t) { t.LoginPassword = params.PassWord || params.password || "123456"; db.save(); return { flag: 1 }; }
            return { flag: 0 };
        }
        case "ImportTeacher": {
            const rows = Array.isArray(params.items) ? params.items : [params];
            rows.forEach((r) => upsert(db.teachers, Object.assign({ TeacherID: uuid(), SexType: 1, ClassName: "" }, r), "TeacherID"));
            db.save();
            return { flag: 1, count: rows.length };
        }
        case "GetExamSetting":
            return db.examSetting;
        case "UpdateExamSetting":
            Object.assign(db.examSetting, params);
            db.save();
            return db.examSetting;
        case "GetClass": {
            const id = params.id || params.ClassID || params.classID;
            return db.classes.find((c) => c.ClassID === id) || {};
        }
        case "GetClassList": {
            let list = db.classes.slice();
            if (params.TeacherID) list = list.filter((c) => c.TeacherID === params.TeacherID);
            return paginate(list, params);
        }
        case "UpdateClass": {
            const c = upsert(db.classes, Object.assign({ StudentCount: 0 }, params), "ClassID");
            db.save();
            return { flag: 1, data: c };
        }
        case "deleteClass": {
            const ids = String(params.Ids || params.ClassID || params.id || "").split(",").filter(Boolean);
            db.data.classes = db.classes.filter((c) => !ids.includes(c.ClassID));
            db.save();
            return { flag: 1 };
        }
        case "getStudent": {
            const id = params.id || params.StudentID || params.studentID;
            return db.students.find((s) => s.StudentID === id) || {};
        }
        case "getStudentList": {
            let list = likeFilter(db.students.slice(), params, ["StudentName", "StudentNumber", "ClassName"]);
            if (params.ClassID) list = list.filter((s) => s.ClassID === params.ClassID);
            return paginate(list, params);
        }
        case "UpdateStudent": {
            const s = upsert(db.students, params, "StudentID");
            db.save();
            return { flag: 1, data: s };
        }
        case "deleteStudent": {
            const ids = String(params.Ids || params.StudentID || params.id || "").split(",").filter(Boolean);
            db.data.students = db.students.filter((s) => !ids.includes(s.StudentID));
            db.save();
            return { flag: 1 };
        }
        case "ResetStudentPassWord": {
            const s = db.students.find((x) => x.StudentID === (params.StudentID || params.id));
            if (s) { s.LoginPassword = params.PassWord || params.password || "123456"; db.save(); return { flag: 1 }; }
            return { flag: 0 };
        }
        case "importStu": {
            const rows = Array.isArray(params.items) ? params.items : [params];
            rows.forEach((r) => upsert(db.students, Object.assign({ StudentID: uuid(), SexType: 1 }, r), "StudentID"));
            db.save();
            return { flag: 1, count: rows.length };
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
        if (/pagelist|page/i.test(method)) return { TotalNum: 0, Items: [] };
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
    let data;
    if (prefix === "login" || prefix === "account") {
        data = handleLogin(method, params, db, req);
    } else {
        data = handleCore(method, params, db, req);
        if (data === null) data = handleGeneric(method, params, db);
    }
    return send(res, data, method);
}

module.exports = { handleApi, parseBody, send };
