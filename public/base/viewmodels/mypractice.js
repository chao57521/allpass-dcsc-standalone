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
** 创建人: 杜梦婕
** 创建日期: 2018年5月3日 09时00分
** 描 述: 班级管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var base;
    (function (base) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var mypractice = /** @class */ (function (_super) {
            __extends(mypractice, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function mypractice(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.moduleTaskList = [];
                _this.gotoUrl = "";
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    studentID: loginEntity.userID
                };
                //重置任务
                _this.resetEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    SkillsModule: 0,
                    TaskID: "",
                    TotalOrder: 0,
                    MainPoint: 0
                };
                //练习模式-进入任务中
                _this.enterEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskID: ""
                };
                /**
                 * 自动生成基础数据实体
                 */
                _this.loadEntity = {
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            mypractice.prototype.initAtInteractive = function () {
                var self = mypracticeself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
            };
            /**
             * 初始化静态数据
             */
            mypractice.prototype.renderData = function () {
                var self = mypracticeself;
                loginEntity.experimentType = ap.common.commonenum.experimentType.练习模式;
                ap.scripts.common.loginentity.instance.setLoginEntity(loginEntity);
                self.action("/enterPracticeExperiment/loadEntity/");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            mypractice.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            mypractice.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            mypractice.prototype.on_enterPracticeExperiment = function (data) {
                var self = mypracticeself;
                self.action("/getExperimentModuleList/searchEntity");
            };
            /**
             * 查询回调
             * @param data 模块任务列表
             */
            mypractice.prototype.on_getExperimentModuleList = function (data) {
                var self = mypracticeself;
                self.moduleTaskList = data;
            };
            /**
             * 返回模块名称
             * @param moduleSkill 模块key值
             */
            mypractice.prototype.bindModuleSkillName = function (moduleSkill) {
                return ap.common.commonenum.SkillsModule[moduleSkill];
            };
            /**
             * 页面跳转
             * @param index 模块索引
             * @param row 任务索引
             * @param moduleSkill 模块
             */
            mypractice.prototype.btnGotoUrl = function (moduleIndex, taskIndex, moduleSkill) {
                var self = mypracticeself;
                var taskEntity = self.moduleTaskList[moduleIndex].TaskList[taskIndex];
                var taskUrlArr = commonFunction.getStudentTaskMenu();
                self.gotoUrl = taskUrlArr[moduleSkill - 1].href[taskIndex];
                loginEntity.taskMainID = taskEntity.TaskMainID;
                loginEntity.taskDataID = taskEntity.TaskDataID;
                loginEntity.skillsModule = moduleSkill;
                //赋值随机生成的数据
                switch (moduleSkill) {
                    case ap.common.commonenum.SkillsModule.客户服务与管理:
                        loginEntity.basicData = JSON.parse(self.moduleTaskList[moduleIndex].BaseData);
                        break;
                    case ap.common.commonenum.SkillsModule.直播营销:
                        loginEntity.examinationName = self.moduleTaskList[moduleIndex].ExaminationName;
                        loginEntity.basicData = JSON.parse(self.moduleTaskList[moduleIndex].BaseData);
                        break;
                    case ap.common.commonenum.SkillsModule.新媒体营销:
                        loginEntity.basicData = JSON.parse(self.moduleTaskList[moduleIndex].BaseData);
                        break;
                    case ap.common.commonenum.SkillsModule.网店营销策划方案:
                        loginEntity.basicData = JSON.parse(self.moduleTaskList[moduleIndex].BaseData);
                        break;
                    case ap.common.commonenum.SkillsModule.电子商务物流:
                        loginEntity.basicData = JSON.parse(self.moduleTaskList[moduleIndex].BaseData);
                        break;
                }
                loginEntity.examinationName = self.moduleTaskList[moduleIndex].ExaminationName;
                ap.scripts.common.loginentity.instance.setLoginEntity(loginEntity);
                self.enterEntity.TaskID = taskEntity.TaskID;
                self.action("/enterStudentExperimentTask/enterEntity");
            };
            /**
             * 进入任务-回调
             * @param data
             */
            mypractice.prototype.on_enterStudentExperimentTask = function (data) {
                var self = mypracticeself;
                window.location.href = "../../" + self.gotoUrl;
            };
            /**
             * 重置
             */
            mypractice.prototype.btnReset = function (moduleSkill, totalOrder, taskID, mainPoint) {
                var self = mypracticeself;
                self.resetEntity.SkillsModule = moduleSkill;
                self.resetEntity.TotalOrder = totalOrder;
                self.resetEntity.TaskID = taskID;
                self.resetEntity.MainPoint = mainPoint;
                Dialog.ResetExpMsg("", function () {
                    self.action("/resetTask/resetEntity");
                });
            };
            /**
             * 重置-回调
             */
            mypractice.prototype.on_resetTask = function (data) {
                var self = mypracticeself;
                if (data == 1) {
                    Dialog.Alert("重置成功", 1);
                    self.action("/getExperimentModuleList/searchEntity");
                }
                else {
                    Dialog.Alert("重置失败", 5);
                }
            };
            /**
             * 操作详情
             * @param moduleSkill 模块key值
             */
            mypractice.prototype.btnOperateDetail = function (moduleSkill, mainPoint) {
                Dialog.Iframe("操作详情", 500, 280, 'operationdetail.html?skillsModule=' + moduleSkill + "&mainPoint=" + mainPoint);
            };
            /**
             * 统计
             */
            mypractice.prototype.btnStatic = function (taskID) {
                Dialog.Iframe("统计", 600, 600, 'mypracticestatic.html?taskID=' + taskID);
            };
            return mypractice;
        }(ap.core.page));
        base.mypractice = mypractice;
    })(base = allpassdcsc.base || (allpassdcsc.base = {}));
})(allpassdcsc || (allpassdcsc = {}));
var mypracticeself = new allpassdcsc.base.mypractice("../workers/taskbll.js");
