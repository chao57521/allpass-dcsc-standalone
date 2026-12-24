/**
 * Data-link layer between the administration back-office and the student portal.
 * - derives student practice module lists from the live task tables
 *   (taskMains / taskDatas / tasks) so back-office edits reach students instantly
 * - stores student learning records (submissions / reset) and exposes them to
 *   the back-office (learning records page, exam progress, score views)
 * - keeps the student/teacher tables synchronized with login accounts
 */
const { uuid } = require("./db");

const SKILL_NAMES = {
    1: "商品描述模板设计", 2: "软文营销", 3: "网店推广", 4: "客户服务与管理",
    5: "新媒体营销", 6: "直播营销", 7: "网店营销策划方案", 8: "短视频营销",
    9: "农产品电商运营", 10: "跨境电商运营", 11: "电子商务物流", 12: "直播销售"
};

const PRACTICE_NAMES = {
    "8ebb1adb-87bd-45c8-b478-9b350a14d432": "网店美工（练习）",
    "82b8bb0c-0d80-41a5-82b0-12e7649816e7": "网店运营（练习）",
    "7e9eb945-894a-4613-a34f-1c504b2cb068": "网店推广（练习）",
    "6e3bd455-3177-4653-b12f-a9593819bf62": "新媒体营销（练习）",
    "b7d971d7-9044-44a8-bcc1-533546e3c9a1": "客服与物流（练习）"
};

function now19() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}
const sameId = (a, b) => String(a == null ? "" : a).toLowerCase() === String(b == null ? "" : b).toLowerCase();

/* ---------- assignment derivation (experiment -> modules -> taskData) ---------- */

function deriveAssignments(practice) {
    const out = {};
    for (const [eid, mods] of Object.entries(practice || {})) {
        if (!Array.isArray(mods)) continue;
        out[eid] = mods.map((m) => {
            const taskDataIDs = [];
            (m.TaskList || []).forEach((t) => {
                if (t && t.TaskDataID && !taskDataIDs.includes(t.TaskDataID)) taskDataIDs.push(t.TaskDataID);
            });
            return {
                SkillsModule: Number(m.SkillsModule),
                TaskDataID: taskDataIDs[0] || "",
                TaskDataIDs: taskDataIDs,
                BaseData: m.BaseData || "{}",
                ModuleScore: m.ModuleScore || 100
            };
        }).filter((x) => x.TaskDataIDs.length);
    }
    return out;
}

/* ---------- account synchronization ---------- */

function syncAccounts(data) {
    let changed = false;
    if (!Array.isArray(data.users)) { data.users = []; changed = true; }
    const users = data.users;

    const students = (data.students || []).filter((s) => s && s.IsDelete !== 1);
    for (const s of students) {
        const login = String(s.StudentNumber || "").trim();
        if (!login) continue;
        let u = users.find((x) => x.UserRole === 1 && (x.StudentID === s.StudentID || (!x.StudentID && x.LoginName === login)));
        if (!u) {
            users.push({
                UserID: uuid(), LoginName: login, LoginPassword: s.LoginPassword || "1",
                RealName: s.RealName || login, UserRole: 1, StudentID: s.StudentID,
                SexType: s.SexType || 1, Phone: s.Phone || "", Enabled: true,
                CreatedAt: now19(), LinkSource: "student"
            });
            changed = true;
        } else {
            if (u.StudentID !== s.StudentID) { u.StudentID = s.StudentID; changed = true; }
            if (u.LinkSource !== "student") { u.LinkSource = "student"; changed = true; }
            if (s.RealName && u.RealName !== s.RealName) { u.RealName = s.RealName; changed = true; }
            if (s.LoginPassword && u.LoginPassword !== s.LoginPassword) { u.LoginPassword = s.LoginPassword; changed = true; }
        }
    }

    const teachers = (data.teachers || []).filter((t) => t && t.IsDelete !== 1);
    for (const t of teachers) {
        const login = String(t.TeacherNumber || "").trim();
        if (!login) continue;
        let u = users.find((x) => x.UserRole === 2 && (x.TeacherID === t.TeacherID || (!x.TeacherID && x.LoginName === login)));
        if (!u) {
            users.push({
                UserID: uuid(), LoginName: login, LoginPassword: t.LoginPassword || "123456",
                RealName: t.RealName || login, UserRole: 2, TeacherID: t.TeacherID,
                SexType: t.SexType || 1, Phone: t.Phone || "", Enabled: true,
                CreatedAt: now19(), LinkSource: "teacher"
            });
            changed = true;
        } else {
            if (u.TeacherID !== t.TeacherID) { u.TeacherID = t.TeacherID; changed = true; }
            if (u.LinkSource !== "teacher") { u.LinkSource = "teacher"; changed = true; }
            if (t.RealName && u.RealName !== t.RealName) { u.RealName = t.RealName; changed = true; }
            if (t.LoginPassword && u.LoginPassword !== t.LoginPassword) { u.LoginPassword = t.LoginPassword; changed = true; }
        }
    }

    const sIds = new Set(students.map((s) => s.StudentID));
    const tIds = new Set(teachers.map((t) => t.TeacherID));
    const before = users.length;
    data.users = users.filter((u) => {
        if (u.LinkSource === "student") return sIds.has(u.StudentID);
        if (u.LinkSource === "teacher") return tIds.has(u.TeacherID);
        return true;
    });
    if (data.users.length !== before) changed = true;
    return changed;
}

/* ---------- idempotent bootstrap on every database ---------- */

function ensureLinked(db) {
    const data = db.data;
    let changed = false;
    if (!Array.isArray(data.studentRecords)) { data.studentRecords = []; changed = true; }
    if (!data.studentRecords.length && Array.isArray(data.experimentStudents) && data.experimentStudents.length) {
        const seeded = [];
        data.experimentStudents.forEach((es, idx) => {
            for (let sk = 1; sk <= 12; sk++) {
                const entered = (idx + sk) % 6 !== 5;
                const submitted = entered && (idx + sk) % 4 !== 3;
                const scored = submitted && (idx + sk) % 2 === 0;
                const base = es.StartTime || "2026-12-20T09:00:00";
                const end = es.EndTime || "2026-12-20T11:30:00";
                seeded.push({
                    RecordID: uuid(), OwnerID: es.StudentID, StudentID: es.StudentID, StudentName: es.StudentName, LoginName: es.LoginName, RealName: es.StudentName,
                    ExperimentID: es.ExperimentID, SkillsModule: sk,
                    TaskID: uuid(), TaskName: (SKILL_NAMES[sk] || ("技能模块" + sk)) + "综合任务",
                    Status: scored ? 3 : submitted ? 2 : 1,
                    Score: submitted ? 72 + ((idx * 7 + sk * 11) % 26) : 0,
                    BeginTime: base, CreateTime: base,
                    EndTime: submitted ? end : "", UpdateTime: end
                });
            }
        });
        data.studentRecords = seeded;
        changed = true;
    }
    if (!Array.isArray(data.operationLogs)) { data.operationLogs = []; changed = true; }
    if (!data.practiceAssign || typeof data.practiceAssign !== "object") {
        data.practiceAssign = deriveAssignments(data.studentPractice);
        changed = true;
    } else {
        // make sure every experiment captured in studentPractice has an assignment list
        const derived = deriveAssignments(data.studentPractice);
        for (const eid of Object.keys(derived)) {
            const exists = Object.keys(data.practiceAssign).some((k) => sameId(k, eid));
            if (!exists) { data.practiceAssign[eid] = derived[eid]; changed = true; }
        }
    }
    if (syncAccounts(data)) changed = true;
    if (changed && typeof db.save === "function") db.save();
    return data;
}

/* ---------- experiment / module resolution ---------- */

function findRecordForTask(data, user, taskID) {
    const owner = ownerKey(data, user);
    return (data.studentRecords || []).find((r) => r.OwnerID === owner && sameId(r.TaskID, taskID)) || null;
}

function findExperimentByTaskData(data, taskDataID) {
    for (const [eid, list] of Object.entries(data.practiceAssign || {})) {
        for (const a of list || []) {
            const ids = a.TaskDataIDs && a.TaskDataIDs.length ? a.TaskDataIDs : [a.TaskDataID];
            if (ids.some((id) => sameId(id, taskDataID))) return eid;
        }
    }
    return "";
}

function assignmentsFor(data, experimentID) {
    const assign = data.practiceAssign || {};
    const key = Object.keys(assign).find((k) => sameId(k, experimentID));
    if (key) return assign[key];
    const page = (data.experimentPages || []).find((p) => sameId(p.ExperimentID, experimentID) || sameId(p.PlanID, experimentID));
    if (!page) return [];
    const skills = String(page.SkillsModules || "").split(",").map((s) => Number(String(s).trim())).filter((n) => n > 0);
    const seen = {};
    const result = [];
    for (const mods of Object.values(assign)) {
        for (const m of mods) {
            const sk = Number(m.SkillsModule);
            if (skills.includes(sk) && !seen[sk]) { seen[sk] = true; result.push(m); }
        }
    }
    result.sort((a, b) => a.SkillsModule - b.SkillsModule);
    return result;
}

function ownerKey(data, user) {
    if (!user) return "";
    const students = data.students || [];
    const s = students.find((x) => x.IsDelete !== 1 && (
        String(x.StudentNumber || "") === String(user.LoginName || "") || sameId(x.StudentID, user.StudentID)
    )) || students.find((x) => x.IsDelete !== 1 && x.RealName && x.RealName === user.RealName);
    return s ? "s:" + s.StudentID : "u:" + user.UserID;
}

function findStudentRow(data, user) {
    if (!user) return null;
    const students = data.students || [];
    return students.find((x) => x.IsDelete !== 1 && (
        String(x.StudentNumber || "") === String(user.LoginName || "") || sameId(x.StudentID, user.StudentID)
    )) || students.find((x) => x.IsDelete !== 1 && x.RealName && x.RealName === user.RealName) || null;
}

function experimentName(data, experimentID) {
    const lower = String(experimentID || "").toLowerCase();
    if (PRACTICE_NAMES[lower]) return PRACTICE_NAMES[lower];
    const page = (data.experimentPages || []).find((p) => sameId(p.ExperimentID, experimentID));
    if (page) return page.ExperimentName || page.PlanName || experimentID;
    return experimentID || "";
}

function buildModules(data, experimentID, user) {
    const list = assignmentsFor(data, experimentID);
    const records = data.studentRecords || [];
    const owner = ownerKey(data, user);
    const out = [];
    for (const a of list) {
        const tdIds = a.TaskDataIDs && a.TaskDataIDs.length ? a.TaskDataIDs : [a.TaskDataID];
        const td = (data.taskDatas || []).find((x) => tdIds.some((id) => sameId(id, x.TaskDataID)));
        if (!td) continue;                                   // removed in back-office -> module disappears
        const tm = (data.taskMains || []).find((x) => sameId(x.TaskMainID, td.TaskMainID));
        if (tm && (Number(tm.IsDelete) === 1 || Number(tm.IsPublish) === 0)) continue;
        let tasks = (data.tasks || []).filter((t) => tdIds.some((id) => sameId(id, t.TaskDataID)));
        if (!tasks.length) continue;
        tasks = tasks.slice().sort((x, y) => (Number(x.TotalOrder) || 0) - (Number(y.TotalOrder) || 0));
        const skillsModule = Number(a.SkillsModule) || (tm ? Number(tm.SkillsModule) : 0);
        const TaskList = tasks.map((t, i) => {
            const rec = records.find((r) => r.OwnerID === owner && sameId(r.ExperimentID, experimentID) && sameId(r.TaskID, t.TaskID));
            return {
                TaskID: t.TaskID, TaskMainID: t.TaskMainID || td.TaskMainID || "",
                TaskDataID: t.TaskDataID, TaskName: t.TaskName || "",
                TotalOrder: Number(t.TotalOrder) || (i + 1),
                IsComplete: rec && Number(rec.Status) >= 2 ? 1 : 2
            };
        });
        out.push({
            SkillsModule: skillsModule,
            ModuleScore: a.ModuleScore || 100,
            BaseData: a.BaseData || "{}",
            ExaminationName: td.ExaminationName || "",
            TaskList
        });
    }
    return out;
}

/* ---------- learning records ---------- */

function logOperation(data, user, fields) {
    const row = Object.assign({
        LogID: uuid(), OwnerID: ownerKey(data, user), UserID: user ? user.UserID : "",
        LoginName: user ? user.LoginName : "", RealName: user ? user.RealName : "",
        CreateTime: now19()
    }, fields || {});
    data.operationLogs.unshift(row);
    if (data.operationLogs.length > 5000) data.operationLogs.length = 5000;
    return row;
}

function ensureRecord(data, user, experimentID, task, skillsModule) {
    const owner = ownerKey(data, user);
    let rec = data.studentRecords.find((r) => r.OwnerID === owner && sameId(r.ExperimentID, experimentID) && sameId(r.TaskID, task.TaskID));
    if (!rec) {
        const student = findStudentRow(data, user);
        rec = {
            RecordID: uuid(), OwnerID: owner, UserID: user.UserID, LoginName: user.LoginName,
            RealName: user.RealName, StudentID: student ? student.StudentID : "",
            ExperimentID: experimentID, SkillsModule: skillsModule,
            TaskID: task.TaskID, TaskMainID: task.TaskMainID, TaskDataID: task.TaskDataID,
            TaskName: task.TaskName, TotalOrder: task.TotalOrder,
            Status: 1, IsComplete: 2, Score: 0, PracticeScore: 0,
            BeginTime: now19(), EndTime: "", CreateTime: now19(), UpdateTime: now19()
        };
        data.studentRecords.unshift(rec);
    } else {
        rec.UserID = user.UserID; rec.LoginName = user.LoginName; rec.RealName = user.RealName;
        rec.TaskName = task.TaskName; rec.SkillsModule = skillsModule;
        rec.UpdateTime = now19();
    }
    return rec;
}

/** Refresh experimentStudents progress rows from student records. */
function refreshProgress(data, experimentID) {
    const rows = (data.experimentStudents || []).filter((x) => sameId(x.ExperimentID, experimentID));
    if (!rows.length) return;
    const total = buildModules(data, experimentID, null).reduce((n, m) => n + m.TaskList.length, 0);
    for (const row of rows) {
        const records = (data.studentRecords || []).filter((r) => sameId(r.ExperimentID, experimentID)
            && (sameId(r.StudentID, row.StudentID) || sameId(r.LoginName, row.LoginName)));
        const done = records.filter((r) => Number(r.Status) >= 2).length;
        row.TotalTaskCount = total || row.TotalTaskCount || 0;
        row.CompleteTaskCount = done;
        row.Progress = `${done}/${row.TotalTaskCount || 0}`;
    }
}

function submitTask(data, user, params) {
    if (!user) return { flag: 0, message: "未登录" };
    const experimentID = String(params.ExperimentID || params.experimentID || "");
    const taskDataID = String(params.TaskDataID || params.taskDataID || "");
    const order = Number(params.TotalOrder || params.totalOrder || 0);
    if (!experimentID) return { flag: 0, message: "缺少实验编号" };
    const mods = buildModules(data, experimentID, user);
    let targets = [];
    for (const m of mods) {
        if (taskDataID && !m.TaskList.some((t) => sameId(t.TaskDataID, taskDataID))) continue;
        let list = m.TaskList;
        if (order > 0 && taskDataID) {
            const exact = list.filter((t) => Number(t.TotalOrder) === order);
            if (exact.length) list = exact;
        }
        targets = targets.concat(list.map((t) => ({ task: t, skillsModule: m.SkillsModule })));
    }
    if (!targets.length) return { flag: 0, message: "未找到对应任务" };
    const score = params.Score != null && params.Score !== "" ? Number(params.Score) : 100;
    const ts = now19();
    for (const { task, skillsModule } of targets) {
        const rec = ensureRecord(data, user, experimentID, task, skillsModule);
        rec.Status = Math.max(Number(rec.Status) || 0, 2);
        rec.IsComplete = 1;
        if (rec.Status === 2 || !rec.Score) { rec.Score = score; rec.PracticeScore = score; }
        rec.EndTime = ts;
        rec.UpdateTime = ts;
        if (params.Data !== undefined) rec.Data = params.Data;
        const TaskName = task.TaskName;
        logOperation(data, user, {
            ExperimentID: experimentID, SkillsModule: skillsModule, TaskID: task.TaskID,
            TaskDataID: task.TaskDataID, TaskName, Action: "submit", ActionText: "提交任务"
        });
    }
    refreshProgress(data, experimentID);
    // also refresh practice rows of the experiment student list when present
    return { flag: 1, message: "提交成功" };
}

function resetTask(data, user, params) {
    if (!user) return 0;
    const owner = ownerKey(data, user);
    const taskID = String(params.TaskID || params.taskID || params.TaskId || "");
    let removed = 0;
    if (taskID) {
        const before = data.studentRecords.length;
        data.studentRecords = data.studentRecords.filter((r) => !(r.OwnerID === owner && sameId(r.TaskID, taskID)));
        removed = before - data.studentRecords.length;
        const recs = data.studentRecords.filter((r) => r.OwnerID === owner && sameId(r.TaskID, taskID));
        void recs;
    } else {
        const skill = Number(params.SkillsModule || params.skillsModule || 0);
        const before = data.studentRecords.length;
        data.studentRecords = data.studentRecords.filter((r) => !(r.OwnerID === owner && (!skill || Number(r.SkillsModule) === skill)));
        removed = before - data.studentRecords.length;
    }
    if (removed) {
        logOperation(data, user, {
            SkillsModule: Number(params.SkillsModule || 0), TaskID: taskID,
            Action: "reset", ActionText: "重置任务"
        });
        for (const eid of new Set(data.studentRecords.map((r) => r.ExperimentID))) refreshProgress(data, eid);
    }
    return removed > 0 ? 1 : 0;
}

function operationList(data, user, params) {
    const owner = ownerKey(data, user);
    const skill = Number(params.skillsModule || params.SkillsModule || 0);
    const recs = (data.studentRecords || []).filter((r) => r.OwnerID === owner && (!skill || Number(r.SkillsModule) === skill));
    // one row per task of the module (status whether submitted)
    return recs.map((r) => ({
        Point: Number(r.TotalOrder) || 1, MainPoint: Number(r.TotalOrder) || 1,
        OperateStatus: Number(r.Status) >= 2 ? 1 : 0, TaskName: r.TaskName, PointName: r.TaskName
    }));
}

function practiceList(data, user, params) {
    const owner = ownerKey(data, user);
    const taskID = String(params.taskID || params.TaskID || "");
    let list = (data.studentRecords || []).filter((r) => r.OwnerID === owner && Number(r.Status) >= 2);
    if (taskID) list = list.filter((r) => sameId(r.TaskID, taskID));
    else if (params.experimentID) list = list.filter((r) => sameId(r.ExperimentID, params.experimentID));
    return list.map((r) => ({
        BeginTime: r.BeginTime || r.CreateTime, EndTime: r.EndTime || r.UpdateTime,
        PracticeScore: Number(r.PracticeScore != null ? r.PracticeScore : r.Score) || 0,
        TaskName: r.TaskName, ExperimentID: r.ExperimentID
    }));
}

/* ---------- back-office views over student records ---------- */

function recordRows(data) {
    const recs = data.studentRecords || [];
    const students = data.students || [];
    return recs
        .filter((r) => Number(r.Status) >= 2)
        .map((r) => {
            const st = students.find((s) => sameId(s.StudentID, r.StudentID));
            const cls = st ? (data.classes || []).find((c) => sameId(c.ClassID, st.ClassID)) : null;
            return {
                RecordID: r.RecordID,
                StudentID: r.StudentID || "",
                StudentName: st ? (st.RealName || r.RealName || r.LoginName) : (r.RealName || r.LoginName || ""),
                StudentNumber: st ? st.StudentNumber : r.LoginName,
                ClassName: cls ? cls.ClassName : "",
                ExperimentID: r.ExperimentID,
                ExperimentName: experimentName(data, r.ExperimentID),
                SkillsModule: r.SkillsModule,
                ModuleName: SKILL_NAMES[Number(r.SkillsModule)] || "",
                TaskName: r.TaskName || "",
                Status: r.Status,
                StatusText: Number(r.Status) >= 3 ? "已批阅" : "已提交",
                Score: Number(r.Score) || 0,
                SubmitTime: r.EndTime || r.UpdateTime,
                BeginTime: r.BeginTime || r.CreateTime
            };
        })
        .sort((a, b) => String(b.SubmitTime || "").localeCompare(String(a.SubmitTime || "")));
}

function practiceRecordPage(data, params) {
    let rows = recordRows(data);
    const kw = String(params.keyWord || params.keyword || params.studentName || params.userName || params.name || "").trim().toLowerCase();
    if (kw) rows = rows.filter((r) => [r.StudentName, r.StudentNumber, r.ClassName, r.TaskName, r.ModuleName, r.ExperimentName]
        .some((v) => String(v || "").toLowerCase().includes(kw)));
    if (params.skillsModule && Number(params.skillsModule) > 0) rows = rows.filter((r) => Number(r.SkillsModule) === Number(params.skillsModule));
    const pageIndex = Math.max(1, parseInt(params.pageIndex || params.currentpage || 1, 10) || 1);
    const pageSize = Math.max(1, parseInt(params.pageSize || 20, 10) || 20);
    return {
        TotalNum: rows.length,
        Items: rows.slice((pageIndex - 1) * pageSize, pageIndex * pageSize),
        CurrentPage: pageIndex,
        TotalPageCount: Math.max(1, Math.ceil(rows.length / pageSize))
    };
}

/* ---------- module / score views used by the teacher back-office ---------- */

function commonModuleList(data, experimentID) {
    const skills = assignmentsFor(data, experimentID).map((a) => Number(a.SkillsModule));
    const page = (data.experimentPages || []).find((p) => sameId(p.ExperimentID, experimentID));
    let list = skills;
    if (!list.length && page) {
        list = String(page.SkillsModules || "").split(",").map((s) => Number(s)).filter((n) => n > 0);
    }
    return list.map((sk) => {
        const recs = (data.studentRecords || []).filter((r) => sameId(r.ExperimentID, experimentID) && Number(r.SkillsModule) === Number(sk));
        return {
            SkillsModule: sk, ModuleName: SKILL_NAMES[sk] || "", ExperimentID: experimentID,
            ScoreStatus: recs.length && recs.every((r) => Number(r.Status) >= 3) ? 2 : 1,
            StudentCount: recs.filter((r) => Number(r.Status) >= 2).length
        };
    });
}

function examineeRows(data, experimentID, skillsModule) {
    const rows = (data.experimentStudents || []).filter((x) => sameId(x.ExperimentID, experimentID));
    const recs = data.studentRecords || [];
    return rows.map((row) => {
        const mine = recs.filter((r) => sameId(r.ExperimentID, experimentID)
            && (sameId(r.StudentID, row.StudentID) || sameId(r.LoginName, row.LoginName))
            && (!skillsModule || Number(r.SkillsModule) === Number(skillsModule)));
        const entered = mine.some((r) => Number(r.Status) >= 1);
        const submitted = mine.filter((r) => Number(r.Status) >= 2);
        const scored = submitted.length > 0 && submitted.some((r) => Number(r.Status) >= 3);
        const score = submitted.reduce((n, r) => n + (Number(r.Score) || 0), 0);
        return {
            StudentID: row.StudentID, StudentName: row.StudentName, LoginName: row.LoginName,
            SkillsModule: Number(skillsModule) || 0,
            IsEnter: entered ? 1 : 2,
            IsScore: scored ? 1 : 2,
            ModelScore: scored ? Math.round((score / Math.max(1, submitted.length)) * 100) / 100 : 0,
            ModeScoreDetail: "[]",
            Progress: row.Progress, CompleteTaskCount: row.CompleteTaskCount, TotalTaskCount: row.TotalTaskCount,
            ExperimentID: experimentID
        };
    }).filter((r) => r.IsEnter === 1);
}

function studentWorks(data, params) {
    const studentID = String(params.studentID || params.StudentID || "");
    const experimentID = String(params.experimentID || params.ExperimentID || "");
    const skill = Number(params.skillsModule || params.SkillsModule || 0);
    const recs = (data.studentRecords || []).filter((r) => sameId(r.StudentID, studentID)
        && (!experimentID || sameId(r.ExperimentID, experimentID))
        && (!skill || Number(r.SkillsModule) === skill)
        && Number(r.Status) >= 2);
    const st = (data.students || []).find((s) => sameId(s.StudentID, studentID));
    const latest = recs.slice().sort((a, b) => String(b.EndTime || "").localeCompare(String(a.EndTime || "")))[0];
    return {
        StudentID: studentID, StudentName: st ? st.RealName : "",
        TitleContent: recs.map((r) => r.TaskName).filter(Boolean).join("、"),
        SubmitTime: latest ? latest.EndTime : "",
        VideoUrl: "", commodityDescriptionTemplateDB: "{}", com: "{}", SubmitData: "{}",
        Records: recs.map((r) => ({
            TaskName: r.TaskName, SkillsModule: r.SkillsModule, Score: r.Score,
            SubmitTime: r.EndTime, ExperimentID: r.ExperimentID
        }))
    };
}

function saveStudentScore(data, params) {
    const studentID = String(params.studentID || params.StudentID || "");
    const experimentID = String(params.experimentID || params.ExperimentID || "");
    const skill = Number(params.skillsModule || params.SkillsModule || 0);
    let detail = params.modelScoreDetail;
    if (typeof detail === "string") { try { detail = JSON.parse(detail); } catch (e) { detail = []; } }
    const total = Array.isArray(detail) ? detail.reduce((n, x) => n + (Number(x) || 0), 0) : Number(params.score || 0);
    let count = 0;
    for (const r of data.studentRecords || []) {
        if (sameId(r.StudentID, studentID) && sameId(r.ExperimentID, experimentID)
            && (!skill || Number(r.SkillsModule) === skill) && Number(r.Status) >= 2) {
            r.Score = total; r.PracticeScore = total; r.Status = 3;
            r.TeacherScoreDetail = Array.isArray(detail) ? detail : []; r.UpdateTime = now19();
            count++;
        }
    }
    return { flag: count > 0 ? 1 : 0, score: total, count };
}

module.exports = {
    SKILL_NAMES, PRACTICE_NAMES, now19, sameId,
    deriveAssignments, syncAccounts, ensureLinked,
    buildModules, assignmentsFor, experimentName, ownerKey, findStudentRow,
    findRecordForTask, findExperimentByTaskData,
    logOperation, ensureRecord, refreshProgress,
    submitTask, resetTask, operationList, practiceList,
    recordRows, practiceRecordPage, commonModuleList, examineeRows, studentWorks, saveStudentScore
};
