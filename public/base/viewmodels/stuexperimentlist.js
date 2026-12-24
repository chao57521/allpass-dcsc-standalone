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
** 创建人:   cj
** 创建日期: 2022年10月14日
** 描 述:   实验模块
**-----------------------------------------------------------------
******************************************************************/
var allpasslecx;
(function (allpasslecx) {
    var base;
    (function (base) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var stuexperimentlist = /** @class */ (function (_super) {
            __extends(stuexperimentlist, _super);
            function stuexperimentlist(businessName) {
                var _this = _super.call(this, businessName) || this;
                //头部
                _this.title = loginEntity.backTitle;
                _this.realName = loginEntity.realName;
                _this.logoPath = loginEntity.logoPath;
                _this.loginName = loginEntity.loginName;
                _this.list = [];
                _this.isRender = false;
                //考试技能模块
                _this.skillsModuleArray = new ap.common.commonjson().skillsModuleArray;
                //服务器和本地时间差值
                _this.minuSeconds = 0;
                _this.endTime = "";
                _this.enterEntity = {
                    experimentID: ''
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            stuexperimentlist.prototype.initAtInteractive = function () {
                var self = this;
                //清空实验编号
                loginEntity.experimentID = null;
                loginEntity.taskDataID = null;
                loginEntity.endTime = null;
                loginEntity.minuSeconds = null;
                loginEntity.experimentType = 0;
                ap.scripts.common.loginentity.instance.setLoginEntity(loginEntity);
                //初始化头部
                self.header = new ap.ui.com.header("header");
            };
            /*初始化静态数据*/
            stuexperimentlist.prototype.renderData = function () {
                var self = stuexperimentlistself;
                self.action("/getExperimentList/");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            stuexperimentlist.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            stuexperimentlist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            stuexperimentlist.prototype.on_getExperimentList = function (data) {
                var self = stuexperimentlistself;
                self.list = JSON.parse(data.data);
                //var toatlSeconds = data;
                //获取当前时间
                var myDate = new Date();
                //获取服务器当前时间
                var currentDate = commonFunction.dateparse(data.dataTime);
                //获取服务器当前时间和本地当前时间的差值
                var minuSeconds = (currentDate.getTime() - myDate.getTime()) / 1000;
                self.minuSeconds = minuSeconds;
                //已开始
                self.isRender = true;
                self.getSecond(myDate, minuSeconds);
            };
            stuexperimentlist.prototype.getSecond = function (myDate, minuSeconds, lastDate) {
                var self = stuexperimentlistself;
                var flag = false;
                //防止学生修改时间
                if (lastDate && ((myDate.getTime() - lastDate.getTime()) / 1000 > 5 || (lastDate.getTime() - myDate.getTime()) / 1000 > 5)) {
                    window.location.reload();
                }
                self.list.forEach(function (row) {
                    row.ExperimentList.forEach(function (item, index) {
                        //实验未开始
                        if (item.ExperimentStatus == ap.common.commonenum.PlanStatus.未开始) {
                            var toatlSeconds = (commonFunction.dateparse(item.StartTime).getTime() - myDate.getTime()) / 1000 - minuSeconds;
                            if (toatlSeconds < 0) {
                                item.ExperimentStatus = ap.common.commonenum.PlanStatus.进行中;
                            }
                        }
                        //实验已经开始
                        if (item.ExperimentStatus == ap.common.commonenum.PlanStatus.进行中) {
                            var toatlSeconds = (commonFunction.dateparse(item.EndTime).getTime() - myDate.getTime()) / 1000 - minuSeconds;
                            if (toatlSeconds < 0) {
                                item.ExperimentStatus = ap.common.commonenum.PlanStatus.已结束;
                            }
                        }
                        if (item.ExperimentStatus == ap.common.commonenum.PlanStatus.未开始 || item.ExperimentStatus == ap.common.commonenum.PlanStatus.进行中) {
                            flag = true;
                        }
                    });
                });
                if (flag) {
                    setTimeout(function () {
                        self.getSecond(new Date(), minuSeconds, myDate);
                    }, 1000);
                }
            };
            /**
             * 绑定多个模块
             * @param skillModules 模块集合
             */
            stuexperimentlist.prototype.bindSkillModuleMulti = function (skillModules) {
                var skillModuleList = skillModules.split(',');
                var moduleNames = "";
                skillModuleList.forEach(function (item, index) {
                    if (index == (skillModuleList.length - 1)) {
                        moduleNames += ap.common.commonenum.SkillsModule[item];
                    }
                    else {
                        moduleNames += ap.common.commonenum.SkillsModule[item] + '、';
                    }
                });
                return moduleNames;
            };
            /**
             * 点击进入按钮
             * @param experimentID 实验编号
             * @param experimentStatus 实验状态
             */
            stuexperimentlist.prototype.enterExamClick = function (experimentID, experimentStatus, startTime, endTime) {
                var self = stuexperimentlistself;
                if (experimentStatus != ap.common.commonenum.PlanStatus.进行中) {
                    return;
                }
                self.endTime = endTime;
                self.enterEntity.experimentID = experimentID;
                self.action("/enterExperiment/enterEntity/");
            };
            /**
             * 进入实验回调
             * @param data 返回值
             */
            stuexperimentlist.prototype.on_enterExperiment = function (data) {
                var self = stuexperimentlistself;
                if (data.flag == -1) {
                    Dialog.Alert("实验不存在", 8);
                    return;
                }
                if (data.flag == -2) {
                    Dialog.Alert("实验已结束", 8);
                    return;
                }
                loginEntity.experimentID = self.enterEntity.experimentID;
                loginEntity.minuSeconds = self.minuSeconds;
                loginEntity.endTime = self.endTime;
                loginEntity.experimentType = ap.common.commonenum.experimentType.考试模式;
                ap.scripts.common.loginentity.instance.setLoginEntity(loginEntity);
                setTimeout(function () {
                    window.location.href = "../../base/views/tasklist.html";
                }, 100);
            };
            /**
             * 成绩详情
             */
            stuexperimentlist.prototype.btnDetail = function (planID) {
                window.location.href = 'studentscoredetail.html?&planID=' + planID;
            };
            return stuexperimentlist;
        }(ap.core.page));
        base.stuexperimentlist = stuexperimentlist;
    })(base = allpasslecx.base || (allpasslecx.base = {}));
})(allpasslecx || (allpasslecx = {}));
var stuexperimentlistself = new allpasslecx.base.stuexperimentlist("../workers/stuexperimentlistbll.js");
