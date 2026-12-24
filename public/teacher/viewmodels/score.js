var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 陈坚
** 创建日期: 2022年09月27日
** 描 述: 教师端-实验管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var teacherscore = /** @class */ (function (_super) {
            __extends(teacherscore, _super);
            function teacherscore(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                _this.planID = new ap.scripts.common.acbbcommon().getQueryString("planID");
                _this.list = [];
                _this.isRender = false;
                _this.moduleList = [];
                _this.currentPage = 0;
                _this.searchEntity = {
                    experimentID: _this.experimentID,
                    skillsModule: 0,
                    examinerStatus: { isVue: true, refid: "selStatus", key: "value" },
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 10,
                };
                _this.examinerStatus = ap.common.commonenum.ExaminerStatus.已提交;
                _this.saveEntity = {
                    experimentID: _this.experimentID,
                    skillsModule: 0,
                };
                _this.skillsModule = parseInt(new ap.scripts.common.acbbcommon().getQueryString("skillsModule"));
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            teacherscore.prototype.initAtInteractive = function () {
                var self = teacherscoreself;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.selStatus = new ap.ui.widget.select("selStatus");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /*初始化静态数据*/
            teacherscore.prototype.renderData = function () {
                var self = teacherscoreself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.成绩管理;
                //select
                self.selStatus.options = [
                    { value: 0, text: "请选择" },
                    { value: 1, text: "未评分" },
                    { value: 2, text: "已评分" },
                    { value: 3, text: "实验未参与" }
                ];
                this.selStatus.text = self.selStatus.options[0].text;
                this.selStatus.value = self.selStatus.options[0].value;
                self.pager.callback = function () {
                    self.action("/getExaminerExamineeScorePageList/searchEntity");
                };
                self.action("/getCommonExperimentModuleDBList/" + self.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            teacherscore.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            teacherscore.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取阅卷模块回调
             * @param data
             */
            teacherscore.prototype.on_getCommonExperimentModuleDBList = function (data) {
                var self = teacherscoreself;
                self.moduleList = data;
                if (!self.skillsModule) {
                    self.changeModule(data[0].SkillsModule);
                }
                else {
                    self.changeModule(self.skillsModule);
                }
            };
            teacherscore.prototype.search = function () {
                var self = teacherscoreself;
                self.pager.currentPage = 1;
                self.searchEntity.skillsModule = self.skillsModule;
                self.action("/getExaminerExamineeScorePageList/searchEntity");
            };
            // 阅卷审核
            teacherscore.prototype.examineClick = function () {
                var self = teacherscoreself;
                Dialog.Iframe("学生列表", 800, 400, 'examine.html?experimentID=' + self.experimentID + '&skillsModule=' + self.skillsModule);
            };
            /**
             * 更改技能模块
             * @param SkillsModule
             */
            teacherscore.prototype.changeModule = function (skillsModule) {
                var self = teacherscoreself;
                self.skillsModule = skillsModule;
                self.moduleList.forEach(function (value) {
                    if (value.SkillsModule == self.skillsModule) {
                        self.examinerStatus = value.ScoreStatus;
                    }
                });
                self.search();
            };
            /**
             * 获取技能模块名称
             * @param skillsModule 技能模块
             */
            teacherscore.prototype.getModuleName = function (skillsModule) {
                return ap.common.commonenum.SkillsModule[skillsModule];
            };
            /**
             * 查询回调
             * @param data
             */
            teacherscore.prototype.on_getExaminerExamineeScorePageList = function (data) {
                var self = teacherscoreself;
                self.list = data.Items;
                self.currentPage = data.CurrentPage;
                self.pager.pageCount = data.TotalPageCount;
                // self.pager.pageTotalNum = data.TotalNum;
                self.isRender = true;
            };
            /**
             * 跳转到评分页面
             * @param isScore 是否有评分
             * @param isEnter 是否进入
             * @param studentID 学生编号
             */
            teacherscore.prototype.goToScore = function (isScore, isEnter, studentID) {
                var self = teacherscoreself;
                if (isEnter == ap.common.commonenum.IsEnter.否) {
                    return;
                }
                var url = "../views/grade.html?experimentID=" + self.experimentID + '&planID=' + self.planID + '&studentID=' + studentID + '&skillsModule=' + self.skillsModule;
                window.location.href = url;
            };
            //submit
            teacherscore.prototype.submit = function () {
                var self = teacherscoreself;
                self.saveEntity.skillsModule = self.skillsModule;
                Dialog.SubmitScore("提示", function () {
                    self.action("/saveExaminerExperimentSubmit/saveEntity");
                });
            };
            /**
             * 阅卷人提交回调
             * @param data 返回值
             */
            teacherscore.prototype.on_saveExaminerExperimentSubmit = function (data) {
                var self = teacherscoreself;
                if (data.flag == -1) {
                    Dialog.Alert("还有考生未评分", 8);
                    return;
                }
                Dialog.Alert(acbbTips.GetValue("SubmitSuccess"), 1);
                self.examinerStatus = ap.common.commonenum.ExaminerStatus.已提交;
            };
            return teacherscore;
        }(ap.core.page));
        teacher.teacherscore = teacherscore;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var teacherscoreself = new allpassdcsc.teacher.teacherscore("../workers/examinermanagebll.js");
