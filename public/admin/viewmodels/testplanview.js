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
** 创建人: cj
** 创建日期: 2022年04月26日
** 描 述: 管理员
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var testplanview = /** @class */ (function (_super) {
            __extends(testplanview, _super);
            function testplanview(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.planID = new ap.scripts.common.acbbcommon().getQueryString("planID");
                _this.switchValue = true;
                _this.isSave = false;
                _this.taskMainListAndTaskData = [];
                //考试技能模块
                _this.skillsModuleArray = new ap.common.commonjson().skillsModuleArray;
                //考试批次
                _this.testBatch = [];
                _this.testBatchArray = [];
                _this.testBatchArrayStr = "";
                _this.testBatchAll = [];
                //考试详情
                _this.experimentEntities = [];
                _this.saveEntity = {
                    planID: acbbTips.EmptyGUID,
                    planName: '',
                    testBatch: [],
                    experimentEntities: [],
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            testplanview.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
            };
            /*初始化静态数据*/
            testplanview.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.考试计划;
                self.action("/getTestBatchList/");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            testplanview.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            testplanview.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询所有考生批次
             * @param data
             */
            testplanview.prototype.on_getTestBatchList = function (data) {
                var self = testplanviewself;
                if (data) {
                    self.testBatchAll = data;
                }
                //获取任务书列表和对应的考题
                self.action("/getTaskMainListAndTaskData/");
            };
            testplanview.prototype.on_getTaskMainListAndTaskData = function (data) {
                var self = testplanviewself;
                if (data) {
                    self.taskMainListAndTaskData = data;
                    if (self.planID) {
                        self.action("/getPlanOneDetail/" + self.planID);
                    }
                }
            };
            /*查询结束回调函数*/
            testplanview.prototype.on_getPlanOneDetail = function (data) {
                var self = this;
                if (data) {
                    self.saveEntity.planID = data.PlanID;
                    self.saveEntity.planName = data.PlanName;
                    self.testBatch = data.TestBatch;
                    self.testBatchAll.forEach(function (value) {
                        if (self.testBatch.indexOf(value.TestBatchID) > -1) {
                            self.testBatchArray.push(value);
                        }
                    });
                    if (self.testBatchArray.length > 0) {
                        self.testBatchArrayStr = "1";
                    }
                    else {
                        self.testBatchArrayStr = "";
                    }
                    self.experimentEntities = [];
                    if (data.experimentEntities.length <= 1) {
                        self.switchValue = false;
                    }
                    //实验详情
                    data.experimentEntities.forEach(function (item) {
                        var experimentModuleEntities = [];
                        //模块列表
                        item.experimentModuleEntities.forEach(function (subitem) {
                            var skillsModuleName = '';
                            self.skillsModuleArray.forEach(function (skillsModuleitem) {
                                if (skillsModuleitem.value == subitem.SkillsModule) {
                                    skillsModuleName = skillsModuleitem.text;
                                }
                            });
                            //初始化任务
                            var taskMainData = [];
                            self.taskMainListAndTaskData.forEach(function (taskitem) {
                                if (taskitem.SkillsModule == subitem.SkillsModule) {
                                    taskMainData.push({ text: taskitem.TaskMainName, value: taskitem.TaskMainID, commonTaskDataDBs: taskitem.commonTaskDataDBs });
                                }
                            });
                            var taskMainName = "";
                            //根据value值设置任务集合
                            var taskData = [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }];
                            taskMainData.forEach(function (taskitem) {
                                if (taskitem.value == subitem.TaskMainID) {
                                    taskMainName = taskitem.text;
                                    taskitem.commonTaskDataDBs.forEach(function (taskDataItem) {
                                        taskData.push({ TaskDataID: taskDataItem.TaskDataID, ExaminationName: taskDataItem.ExaminationName });
                                    });
                                }
                            });
                            var taskDataName = "";
                            taskData.forEach(function (taskDataItem) {
                                if (taskDataItem.TaskDataID == subitem.TaskDataID) {
                                    taskDataName = taskDataItem.ExaminationName;
                                }
                            });
                            experimentModuleEntities.push({
                                taskList: taskMainData,
                                skillsModuleName: skillsModuleName,
                                skillsModule: subitem.SkillsModule,
                                moduleScore: subitem.ModuleScore,
                                taskMainName: taskMainName,
                                taskMainID: subitem.TaskMainID,
                                taskDataName: taskDataName,
                                taskDataType: subitem.TaskDataType,
                                taskData: taskData,
                                taskDataID: subitem.TaskDataID,
                                systemScore: subitem.SystemScore.toString()
                            });
                        });
                        var time = [];
                        time.push(commonFunction.dateparse(item.StartTime));
                        time.push(commonFunction.dateparse(item.EndTime));
                        self.experimentEntities.push({
                            experimentName: item.ExperimentName,
                            time: time,
                            StartTime: item.StartTime,
                            EndTime: item.EndTime,
                            experimentModuleEntities: experimentModuleEntities
                        });
                    });
                }
            };
            /**
             * 获取阅卷人得分
             * @param systemScore
             */
            testplanview.prototype.getJudgeScore = function (systemScore) {
                var self = testplanviewself;
                //判断正整数/[1−9]+[0−9]∗]∗/
                var re = /^[1-9]*[1-9][0-9]*$/; //
                if (!re.test(systemScore)) {
                    return 100;
                }
                if (parseInt(systemScore) > 100) {
                    return 0;
                }
                ;
                if (parseInt(systemScore) < 0) {
                    return 100;
                }
                ;
                return 100 - parseInt(systemScore);
            };
            /**
             * 获取当前竞赛详情的分钟数
             * @param index 索引
             */
            testplanview.prototype.getTimeDis = function (index) {
                var self = testplanviewself;
                if (self.experimentEntities[index].time.length <= 0) {
                    return "---";
                }
                var startTime = self.experimentEntities[index].time[0];
                var endTime = self.experimentEntities[index].time[1];
                var time_dis = commonFunction.time_dis(startTime, endTime);
                return time_dis;
            };
            return testplanview;
        }(ap.core.page));
        admin.testplanview = testplanview;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var testplanviewself = new allpasshve.admin.testplanview("../workers/testplanbll.js");
