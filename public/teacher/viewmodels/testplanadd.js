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
** 创建日期: 2022年08月31日
** 描 述: 管理员
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var testplanadd = /** @class */ (function (_super) {
            __extends(testplanadd, _super);
            function testplanadd(businessName) {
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
            testplanadd.prototype.initAtInteractive = function () {
                var self = this;
                self.butSave = new ap.ui.widget.button("butSave");
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.selType = new ap.ui.widget.select("selType");
            };
            /*初始化静态数据*/
            testplanadd.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.考试管理;
                self.action("/getTestBatchList/");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            testplanadd.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            testplanadd.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询所有考生批次
             * @param data
             */
            testplanadd.prototype.on_getTestBatchList = function (data) {
                var self = testplanaddself;
                if (data) {
                    self.testBatchAll = data;
                }
                //获取任务书列表和对应的考题
                self.action("/getTaskMainListAndTaskData/");
            };
            testplanadd.prototype.on_getTaskMainListAndTaskData = function (data) {
                var self = testplanaddself;
                if (data) {
                    self.taskMainListAndTaskData = data;
                    if (self.planID) {
                        self.action("/getPlanOneDetail/" + self.planID);
                    }
                    else {
                        self.initPlanDetailList();
                    }
                }
            };
            /*查询结束回调函数*/
            testplanadd.prototype.on_getPlanOneDetail = function (data) {
                var self = this;
                if (data) {
                    self.saveEntity.planID = data.PlanID;
                    self.saveEntity.planName = data.PlanName;
                    self.testBatch = data.TestBatch;
                    self.testBatchAll.forEach(function (value) {
                        if (self.testBatch.indexOf(value.ClassID) > -1) {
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
                            //初始化任务
                            var taskMainData = [];
                            self.taskMainListAndTaskData.forEach(function (taskitem) {
                                if (taskitem.SkillsModule == subitem.SkillsModule) {
                                    taskMainData.push({ text: taskitem.TaskMainName, value: taskitem.TaskMainID, commonTaskDataDBs: taskitem.commonTaskDataDBs });
                                }
                            });
                            //根据value值设置任务集合
                            var taskData = [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }];
                            taskMainData.forEach(function (taskitem) {
                                if (taskitem.value == subitem.TaskMainID) {
                                    taskitem.commonTaskDataDBs.forEach(function (taskDataItem) {
                                        taskData.push({ TaskDataID: taskDataItem.TaskDataID, ExaminationName: taskDataItem.ExaminationName });
                                    });
                                }
                            });
                            var taskDataID = acbbTips.EmptyGUID;
                            if (subitem.TaskDataType == ap.common.commonenum.TaskDataType.指定) {
                                taskDataID = subitem.TaskDataID;
                            }
                            experimentModuleEntities.push({
                                taskList: taskMainData,
                                skillsModule: subitem.SkillsModule,
                                moduleScore: subitem.ModuleScore,
                                taskMainID: subitem.TaskMainID,
                                taskDataType: subitem.TaskDataType,
                                taskData: taskData,
                                taskDataID: taskDataID,
                                systemScore: subitem.SystemScore.toString()
                            });
                        });
                        var time = [];
                        time.push(commonFunction.dateparse(item.StartTime));
                        time.push(commonFunction.dateparse(item.EndTime));
                        self.experimentEntities.push({
                            experimentName: item.ExperimentName,
                            time: time,
                            experimentModuleEntities: experimentModuleEntities
                        });
                    });
                    // if (self.experimentEntities.length <= 1) {
                    //     var experimentModuleEntities = []
                    //     //模块列表
                    //     for (var j = 0; j < 1; j++) {
                    //         experimentModuleEntities.push({
                    //             skillsModule: "",
                    //             moduleScore: "",
                    //             taskMainID: "",
                    //             taskList: [],
                    //             taskDataType: ap.common.commonenum.TaskDataType.随机,
                    //             taskDataID: acbbTips.EmptyGUID,
                    //             taskData: [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }],
                    //             systemScore: ""
                    //         })
                    //     }
                    //     var time = [];
                    //     self.experimentEntities.push({
                    //         experimentName: '',
                    //         time: time,
                    //         experimentModuleEntities: experimentModuleEntities
                    //     })
                    // }
                }
            };
            /**
             * 初始化技能详情
             */
            testplanadd.prototype.initPlanDetailList = function () {
                var self = testplanaddself;
                var experimentModuleEntities = [];
                experimentModuleEntities.push({
                    skillsModule: "",
                    moduleScore: 100,
                    taskMainID: "",
                    taskList: [],
                    taskDataType: ap.common.commonenum.TaskDataType.随机,
                    taskDataID: acbbTips.EmptyGUID,
                    taskData: [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }],
                    systemScore: ""
                });
                var time = [];
                self.experimentEntities.push({
                    experimentName: '',
                    time: time,
                    experimentModuleEntities: experimentModuleEntities
                });
                //初始化详情数据
                // for (var i = 0; i < 1; i++) {
                //     var experimentModuleEntities = []
                //     //模块列表
                //     for (var j = 0; j < 2; j++) {
                //         experimentModuleEntities.push({
                //             skillsModule: "",
                //             moduleScore: 100,
                //             taskMainID: "",
                //             taskList: [],
                //             taskDataType: ap.common.commonenum.TaskDataType.随机,
                //             taskDataID: acbbTips.EmptyGUID,
                //             taskData: [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }],
                //             systemScore: ""
                //         })
                //     }
                //     var time = [];
                //     self.experimentEntities.push({
                //         experimentName: '',
                //         time: time,
                //         experimentModuleEntities: experimentModuleEntities
                //     })
                // }
            };
            testplanadd.prototype.btnAddPlanModule = function () {
                var self = testplanaddself;
                if (self.experimentEntities[0].experimentModuleEntities.length >= 4) {
                    Dialog.Alert("最多添加4个实验模块", 8);
                    return;
                }
                self.experimentEntities[0].experimentModuleEntities.push({
                    skillsModule: "",
                    moduleScore: 100,
                    taskMainID: "",
                    taskList: [],
                    taskDataType: ap.common.commonenum.TaskDataType.随机,
                    taskDataID: acbbTips.EmptyGUID,
                    taskData: [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }],
                    systemScore: ""
                });
            };
            /**
             * 添加实验详情
             */
            testplanadd.prototype.AddPlanDetailList = function () {
                var self = testplanaddself;
                //初始化详情数据
                if (self.experimentEntities.length <= 1) {
                    var experimentModuleEntities = [];
                    //模块列表
                    for (var j = 0; j < 2; j++) {
                        experimentModuleEntities.push({
                            skillsModule: "",
                            moduleScore: "",
                            taskMainID: "",
                            taskList: [],
                            taskDataType: ap.common.commonenum.TaskDataType.随机,
                            taskDataID: acbbTips.EmptyGUID,
                            taskData: [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }],
                            systemScore: ""
                        });
                    }
                    var time = [];
                    self.experimentEntities.push({
                        experimentName: '',
                        time: time,
                        experimentModuleEntities: experimentModuleEntities
                    });
                }
            };
            /**
             * 修改技能模块
             * @param index 索引
             * @param subindex 子索引
             * @param value 选中的值
             */
            testplanadd.prototype.changeSkillsModule = function (index, subindex, value) {
                var self = testplanaddself;
                //根据value值设置任务集合
                var taskMainData = [];
                self.taskMainListAndTaskData.forEach(function (item) {
                    if (item.SkillsModule == value) {
                        taskMainData.push({ text: item.TaskMainName, value: item.TaskMainID, commonTaskDataDBs: item.commonTaskDataDBs });
                    }
                });
                self.experimentEntities[index].experimentModuleEntities[subindex].taskList = taskMainData;
                //初始化数据
                self.experimentEntities[index].experimentModuleEntities[subindex].taskMainID = "";
                self.experimentEntities[index].experimentModuleEntities[subindex].taskData = { TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' };
                self.experimentEntities[index].experimentModuleEntities[subindex].taskDataID = acbbTips.EmptyGUID;
                if (!self.getIsExaminerScore(value)) {
                    self.experimentEntities[index].experimentModuleEntities[subindex].systemScore = "100";
                }
                else {
                    self.experimentEntities[index].experimentModuleEntities[subindex].systemScore = "";
                }
                // setTimeout(() => {
                //     $('#hidskillsModule' + index + subindex).blur()
                // }, 1);
                ap.ui.widget.Validate.RemoveAllTips();
            };
            /**
             * 修改任务
             * @param index 索引
             * @param subindex 子索引
             * @param value 选中的值
             */
            testplanadd.prototype.changeTaskMain = function (index, subindex, value) {
                var self = testplanaddself;
                //根据value值设置任务集合
                var taskData = [{ TaskDataID: acbbTips.EmptyGUID, ExaminationName: '考题随机' }];
                self.experimentEntities[index].experimentModuleEntities[subindex].taskList.forEach(function (item) {
                    if (item.value == value) {
                        item.commonTaskDataDBs.forEach(function (subitem) {
                            taskData.push({ TaskDataID: subitem.TaskDataID, ExaminationName: subitem.ExaminationName });
                        });
                    }
                });
                self.experimentEntities[index].experimentModuleEntities[subindex].taskData = taskData;
                self.experimentEntities[index].experimentModuleEntities[subindex].taskDataID = acbbTips.EmptyGUID;
                setTimeout(function () {
                    $('#hidtaskList' + index + subindex).blur();
                }, 1);
            };
            /**
             * 开启关闭
             * @param value
             */
            testplanadd.prototype.switch = function (value) {
                var self = testplanaddself;
                if (!value) {
                    self.AddPlanDetailList();
                    new ap.ui.widget.Validate.RemoveAllTips();
                }
            };
            /**
             * 移除考生批次
             * @param index 索引
             */
            testplanadd.prototype.removeTestBatch = function (index) {
                var self = testplanaddself;
                self.testBatch.splice(index, 1);
                self.testBatchArray.splice(index, 1);
                if (self.testBatchArray.length > 0) {
                    self.testBatchArrayStr = "1";
                }
                else {
                    self.testBatchArrayStr = "";
                }
                new ap.ui.widget.Validate.RemoveAllTips();
            };
            /**
             * 弹窗 添加考生批次
             */
            testplanadd.prototype.addClick = function () {
                Dialog.Iframe("添加", 800, 500, 'addcandidatebatch.html');
            };
            /**
             * 获取阅卷人得分
             * @param systemScore
             */
            testplanadd.prototype.getJudgeScore = function (systemScore) {
                var self = testplanaddself;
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
            testplanadd.prototype.getTimeDis = function (index) {
                var self = testplanaddself;
                if (!self.experimentEntities[index].time) {
                    return "---";
                }
                if (self.experimentEntities[index].time.length <= 0) {
                    return "---";
                }
                var startTime = self.experimentEntities[index].time[0];
                var endTime = self.experimentEntities[index].time[1];
                var time_dis = commonFunction.time_dis(startTime, endTime);
                return time_dis;
            };
            /**
             * 选择考生批次
             * @param ids
             */
            testplanadd.prototype.setTestBatch = function (ids) {
                var self = testplanaddself;
                self.testBatch = ids;
                self.testBatchArray = [];
                self.testBatchAll.forEach(function (value) {
                    if (self.testBatch.indexOf(value.ClassID) > -1) {
                        self.testBatchArray.push(value);
                    }
                });
                if (self.testBatchArray.length > 0) {
                    self.testBatchArrayStr = "1";
                }
                else {
                    self.testBatchArrayStr = "";
                }
                debugger;
                new ap.ui.widget.Validate.RemoveAllTips();
            };
            testplanadd.prototype.save = function () {
                var self = testplanaddself;
                if (!$(".ap-contentbox").validate()) {
                    return false;
                }
                var isTimeChoose = true;
                var experimentEntities = [];
                //验证详情
                self.experimentEntities.forEach(function (value, index, array) {
                    if (self.switchValue || index == 0) {
                        if (!value.time || value.time.length <= 0) {
                            isTimeChoose = false;
                        }
                    }
                });
                if (!isTimeChoose) {
                    Dialog.Alert("请选择时间", 8);
                    return;
                }
                var isSameskillsModule = false;
                var isTotalScoreRight = true;
                //验证详情
                self.experimentEntities.forEach(function (value, index, array) {
                    if ((self.switchValue || index == 0) && !isSameskillsModule) {
                        var experimentModuleEntities = [];
                        var skillsModule = "";
                        var totalScore = 0;
                        value.experimentModuleEntities.forEach(function (subvalue, subindex, subarray) {
                            if (subvalue.skillsModule == skillsModule) {
                                isSameskillsModule = true;
                            }
                            var taskDataType = ap.common.commonenum.TaskDataType.指定;
                            if (subvalue.taskDataID == acbbTips.EmptyGUID) {
                                taskDataType = ap.common.commonenum.TaskDataType.随机;
                            }
                            totalScore += parseInt(subvalue.moduleScore);
                            var experimentModuleEntitie = {
                                skillsModule: subvalue.skillsModule,
                                moduleScore: parseInt(subvalue.moduleScore),
                                taskMainID: subvalue.taskMainID,
                                taskDataType: taskDataType,
                                taskDataID: subvalue.taskDataID,
                                systemScore: parseInt(subvalue.systemScore),
                                judgeScore: 100 - parseInt(subvalue.systemScore)
                            };
                            experimentModuleEntities.push(experimentModuleEntitie);
                            skillsModule = subvalue.skillsModule;
                        });
                        // if (totalScore != 230) {
                        //     isTotalScoreRight = false;
                        // }
                        value.time;
                        var experimentEntitie = {
                            //experimentName: value.experimentName,
                            experimentName: self.saveEntity.planName,
                            startTime: commonFunction.dateToReplyAll(value.time[0]),
                            endTime: commonFunction.dateToReplyAll(value.time[1]),
                            PlanStatus: 1,
                            experimentModuleEntities: experimentModuleEntities
                        };
                        experimentEntities.push(experimentEntitie);
                    }
                });
                if (isSameskillsModule) {
                    Dialog.Alert("同一场实验不允许添加相同的模块", 8);
                    return;
                }
                // if (!isTotalScoreRight) {
                //     Dialog.Alert("同一场考试模块总分必须为230", 8);
                //     return;
                // }
                self.saveEntity.testBatch = self.testBatch;
                self.saveEntity.experimentEntities = experimentEntities;
                self.action("/savePlan/saveEntity");
            };
            testplanadd.prototype.on_savePlan = function (data) {
                var self = testplanaddself;
                if (data.flag == -1) {
                    Dialog.Alert("实验计划名称已存在", 8);
                    return false;
                }
                else if (data.flag == -2) {
                    Dialog.Alert("开始时间必须要大于当前时间", 8);
                    return false;
                }
                else if (data.flag == -3) {
                    Dialog.Alert("结束时间必须要大于开始时间", 8);
                    return false;
                }
                else if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    commonFunction.Delay2000(function () {
                        window.location.href = "testplan.html";
                    });
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return false;
                }
            };
            /**
             * 是否有阅卷评分
             */
            testplanadd.prototype.getIsExaminerScore = function (skillsModule) {
                if (!skillsModule || skillsModule == "") {
                    return true;
                }
                var isExaminer = new ap.common.commonjson().skillsModuleArray[skillsModule - 1].isExaminer;
                if (isExaminer == 1) {
                    return true;
                }
                return false;
            };
            /**
             * 删除模块
             * @param index
             * @param subIndex
             */
            testplanadd.prototype.btnDelMoudle = function (index, subIndex) {
                var self = testplanaddself;
                self.experimentEntities[index].experimentModuleEntities.splice(subIndex, 1);
                ap.ui.widget.Validate.RemoveAllTips();
            };
            return testplanadd;
        }(ap.core.page));
        admin.testplanadd = testplanadd;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var testplanaddself = new allpassdcsc.admin.testplanadd("../workers/testplanbll.js");
