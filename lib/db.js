/**
 * Embedded JSON database with automatic seeding and atomic writes.
 * No external dependencies; persists into ./data/db.json.
 */
const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const SEED_FILE = path.join(__dirname, "..", "seed", "db.json");

const MODULE_NAMES = [
    "商品描述模板设计", "软文营销", "网店推广", "客户服务与管理",
    "新媒体营销", "直播营销", "网店营销策划方案", "短视频营销",
    "农产品电商运营", "跨境电商运营", "电子商务物流", "直播销售"
];

function uuid() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0;
        return (c === "x" ? r : (r & 0x3 | 0x8)).toString(16);
    });
}

function seed() {
    const adminId = "00000000-0000-0000-0000-000000000001";
    const teacherId = uuid();
    const studentId = uuid();

    const users = [
        { UserID: adminId, LoginName: "admin", LoginPassword: "admin123", RealName: "系统管理员", UserRole: 3, SexType: 1, Phone: "13800000001", Enabled: true, CreatedAt: "2026-01-01 00:00:00" },
        { UserID: teacherId, LoginName: "teacher", LoginPassword: "teacher123", RealName: "张老师", UserRole: 2, SexType: 1, Phone: "13800000002", Enabled: true, CreatedAt: "2026-01-01 00:00:00" },
        { UserID: studentId, LoginName: "student", LoginPassword: "student123", RealName: "李同学", UserRole: 1, SexType: 2, Phone: "13800000003", Enabled: true, CreatedAt: "2026-01-01 00:00:00" }
    ];

    const classes = [
        { ClassID: uuid(), ClassName: "电商2201班", TeacherID: teacherId, TeacherName: "张老师", StudentCount: 3, CreateTime: "2026-01-01 00:00:00" },
        { ClassID: uuid(), ClassName: "电商2202班", TeacherID: teacherId, TeacherName: "张老师", StudentCount: 2, CreateTime: "2026-01-01 00:00:00" }
    ];

    const students = [
        { StudentID: uuid(), StudentName: "李同学", StudentNumber: "20220101", LoginName: "student", LoginPassword: "student123", SexType: 2, ClassID: classes[0].ClassID, ClassName: classes[0].ClassName, Phone: "13800000003" },
        { StudentID: uuid(), StudentName: "王小明", StudentNumber: "20220102", LoginName: "stu002", LoginPassword: "123456", SexType: 1, ClassID: classes[0].ClassID, ClassName: classes[0].ClassName, Phone: "13800000004" },
        { StudentID: uuid(), StudentName: "陈思思", StudentNumber: "20220103", LoginName: "stu003", LoginPassword: "123456", SexType: 2, ClassID: classes[0].ClassID, ClassName: classes[0].ClassName, Phone: "13800000005" },
        { StudentID: uuid(), StudentName: "赵宇", StudentNumber: "20220201", LoginName: "stu004", LoginPassword: "123456", SexType: 1, ClassID: classes[1].ClassID, ClassName: classes[1].ClassName, Phone: "13800000006" },
        { StudentID: uuid(), StudentName: "林悦", StudentNumber: "20220202", LoginName: "stu005", LoginPassword: "123456", SexType: 2, ClassID: classes[1].ClassID, ClassName: classes[1].ClassName, Phone: "13800000007" }
    ];

    const teachers = [
        { TeacherID: teacherId, RealName: "张老师", SexType: 1, TeacherNumber: "teacher", LoginPassword: "teacher123", Phone: "13800000002", ClassName: "电商2201班,电商2202班", UserID: teacherId },
        { TeacherID: uuid(), RealName: "王老师", SexType: 2, TeacherNumber: "wanglaoshi", LoginPassword: "123456", Phone: "13800000011", ClassName: "", UserID: uuid() },
        { TeacherID: uuid(), RealName: "刘老师", SexType: 1, TeacherNumber: "liulaoshi", LoginPassword: "123456", Phone: "13800000012", ClassName: "", UserID: uuid() }
    ];

    const taskMains = [];
    const taskDatas = [];
    const tasks = [];
    MODULE_NAMES.forEach((name, idx) => {
        const skill = idx + 1;
        const count = 2 + (idx % 3);
        for (let i = 1; i <= count; i++) {
            const tmId = uuid();
            taskMains.push({
                TaskMainID: tmId,
                SkillsModule: skill,
                TaskMainName: `${name}任务书${i}`,
                TaskMainDesc: `围绕「${name}」模块开展的综合实训任务，涵盖背景分析、方案设计与执行评价。`,
                Background: `${name}是数字商务核心技能之一。请结合真实企业案例完成本模块任务。`,
                Requirement: "1. 完成背景调研与数据分析；2. 制定可执行方案；3. 提交成果并进行团队互评。",
                CreateTime: "2026-01-10 09:00:00",
                IsEnable: true
            });
            const tdId = uuid();
            taskDatas.push({
                TaskDataID: tdId,
                TaskMainID: tmId,
                TaskDataName: `${name}任务书${i}-子任务1`,
                SkillsModule: skill,
                Score: 100,
                CreateTime: "2026-01-10 09:00:00"
            });
            tasks.push({
                TaskID: uuid(),
                TaskDataID: tdId,
                TaskMainID: tmId,
                TaskName: `${name}实训任务一`,
                TaskContent: `完成${name}相关业务流程操作与结果提交。`,
                TaskScore: 100,
                TaskType: 1
            });
        }
    });

    const scoreFunctions = MODULE_NAMES.map((name, idx) => ({
        ScoreFunctionID: uuid(),
        SkillsModule: idx + 1,
        ModuleName: name,
        Score: 100,
        IsEnable: true,
        Description: `${name}评分标准`
    }));

    const judgeScores = [];
    MODULE_NAMES.forEach((name, idx) => {
        for (let i = 1; i <= 3; i++) {
            judgeScores.push({
                JudgeScoreID: uuid(),
                SkillsModule: idx + 1,
                Name: `${name}评分项${i}`,
                Score: [30, 40, 30][i - 1],
                Sort: i,
                Description: `${name}能力维度${i}评价`
            });
        }
    });

    return {
        _version: 1,
        users,
        teachers,
        classes,
        students,
        taskMains,
        taskDatas,
        tasks,
        scoreFunctions,
        judgeScores,
        copyright: {
            CopyRightID: "61f8a4d6-5390-482b-b014-23ff4de3644b",
            LogoPath: "033f3e3dc9464ba98d1e07683a59ffde.png",
            FrontTitle: "数字商务技能综合实训软件",
            BackTitle: "数字商务技能综合实训软件",
            CopyRightName: "版权所有V1.100",
            SupportUnit: "独立部署版",
            IsDefault: 2,
            PlatformUrl: "/",
            LiveVersion: 1.0,
            minioConfig: {}
        },
        examSetting: {
            ExamSettingID: uuid(),
            ExamName: "数字商务综合实训考核",
            ExamTime: 120,
            PassScore: 60,
            IsOpen: true,
            StartTime: "2026-01-01 00:00:00",
            EndTime: "2027-12-31 23:59:59"
        },
        collections: {},
        studentPractice: {}
    };
}

class Database {
    constructor() {
        this.data = this.load();
        this.saveTimer = null;
        return new Proxy(this, {
            get(target, prop) {
                if (prop in target) return target[prop];
                return target.data[prop];
            },
            set(target, prop, value) {
                if (prop in target) target[prop] = value;
                else target.data[prop] = value;
                return true;
            }
        });
    }

    load() {
        let initial = null;
        try {
            if (fs.existsSync(SEED_FILE)) {
                initial = JSON.parse(fs.readFileSync(SEED_FILE, "utf8"));
            }
        } catch (e) {
            console.warn("[db] seed load failed:", e.message);
        }
        try {
            if (fs.existsSync(DB_FILE)) {
                const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
                if (parsed && parsed.users && parsed._version >= 2) {
                    if (parsed._version < 3 && initial) {
                        if (initial.studentPractice) parsed.studentPractice = initial.studentPractice;
                        parsed._version = 3;
                        this.persist(parsed);
                    }
                    return parsed;
                }
                // Upgrade legacy demo database while preserving local accounts/changes
                if (parsed && parsed.users && initial) {
                    const seedByLogin = new Map(initial.users.map((u) => [u.LoginName, u]));
                    const merged = parsed.users.map((u) => seedByLogin.get(u.LoginName) || u);
                    const existing = new Set(parsed.users.map((u) => u.LoginName));
                    for (const u of initial.users) if (!existing.has(u.LoginName)) merged.push(u);
                    initial.users = merged;
                    initial.collections = parsed.collections || {};
                    initial.copyright = Object.assign({}, initial.copyright, parsed.copyright || {});
                    this.persist(initial);
                    return initial;
                }
            }
        } catch (e) {
            console.warn("[db] load failed, reseeding:", e.message);
        }
        if (!initial) initial = seed();
        this.persist(initial);
        return initial;
    }

    persist(data = this.data) {
        try {
            fs.mkdirSync(DATA_DIR, { recursive: true });
            const tmp = DB_FILE + ".tmp";
            fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
            fs.renameSync(tmp, DB_FILE);
        } catch (e) {
            console.warn("[db] persist skipped:", e.message);
        }
    }

    save() {
        if (this.saveTimer) return;
        this.saveTimer = setTimeout(() => {
            this.saveTimer = null;
            this.persist();
        }, 80);
    }

    table(name) {
        if (!Array.isArray(this.data[name])) this.data[name] = [];
        return this.data[name];
    }

    collection(name) {
        if (!this.data.collections[name]) this.data.collections[name] = [];
        return this.data.collections[name];
    }
}

module.exports = { Database, uuid, MODULE_NAMES, DATA_DIR };
