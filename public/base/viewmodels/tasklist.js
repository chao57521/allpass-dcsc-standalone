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
** 创建人:
** 创建日期: 2020年14月14日
** 描 述: 实验模块
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var base;
    (function (base) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var tasklist = /** @class */ (function (_super) {
            __extends(tasklist, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function tasklist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.moduleTaskList = [];
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    studentID: loginEntity.userID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            tasklist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
            };
            /**
             * 初始化静态数据
             */
            tasklist.prototype.renderData = function () {
                var self = stutasklistself;
                self.action("/getExperimentModuleList/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            tasklist.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            tasklist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data 模块任务列表
             */
            tasklist.prototype.on_getExperimentModuleList = function (data) {
                var self = stutasklistself;
                self.moduleTaskList = data;
            };
            /**
             * 返回模块名称
             * @param moduleSkill 模块key值
             */
            tasklist.prototype.bindModuleSkillName = function (moduleSkill) {
                return ap.common.commonenum.SkillsModule[moduleSkill];
            };
            /**
             * 页面跳转
             * @param index 模块索引
             * @param row 任务索引
             * @param moduleSkill 模块
             */
            tasklist.prototype.btnGotoUrl = function (moduleIndex, taskIndex, moduleSkill) {
                var self = stutasklistself;
                var taskEntity = self.moduleTaskList[moduleIndex].TaskList[taskIndex];
                var taskUrlArr = commonFunction.getStudentTaskMenu();
                var gotoUrl = taskUrlArr[moduleSkill - 1].href[taskIndex];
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
                window.location.href = "../../" + gotoUrl;
            };
            /**
             * 操作详情
             * @param moduleSkill 模块key值
             */
            tasklist.prototype.btnOperateDetail = function (moduleSkill, mainPoint) {
                Dialog.Iframe("操作详情", 500, 280, 'operationdetail.html?skillsModule=' + moduleSkill + "&mainPoint=" + mainPoint);
            };
            return tasklist;
        }(ap.core.page));
        base.tasklist = tasklist;
    })(base = allpasshve.base || (allpasshve.base = {}));
})(allpasshve || (allpasshve = {}));
var stutasklistself = new allpasshve.base.tasklist("../workers/taskbll.js");
