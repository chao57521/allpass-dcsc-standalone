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
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var lbbroadcast = /** @class */ (function (_super) {
            __extends(lbbroadcast, _super);
            function lbbroadcast(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.value1 = "";
                _this.activityName = "";
                /* 查询条件 */
                _this.seachEntity = {
                    TaskDataID: loginEntity.taskDataID,
                    ExperimentID: loginEntity.experimentID,
                };
                // 选择营销活动策划
                _this.chooseMarketingPlanEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    // 活动类型：1、优惠券，2、抽奖，3、秒杀
                    MarketingType: 0
                };
                _this.saveEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    MarketingPlanEntitys: []
                };
                _this.list = [];
                //营销活动
                _this.marketingTypeList = [1, 2, 3];
                //选择的营销活动
                _this.chooseMarketingTypeList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            lbbroadcast.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            lbbroadcast.prototype.renderData = function () {
                var self = lbbroadcastself;
                self.rightsidebar.taskSort = ap.common.commonenum.LivebroadcastTaskName.直播营销;
                self.action("/getMarketingPlan/seachEntity");
            };
            /*查询结束回调函数*/
            lbbroadcast.prototype.on_getMarketingPlan = function (data) {
                var self = lbbroadcastself;
                self.list = data;
                self.list.forEach(function (item) {
                    if (item.IsShow == 1) {
                        self.chooseMarketingTypeList.push(item.MarketingType);
                        if (item.MarketingType == ap.common.commonenum.MarketingType.优惠券) {
                            //说明没有保存过，保存过有验证
                            if (item.MarketingName) {
                                item.Amount = item.Amount.toFixed(2);
                                if (item.ConditionType == ap.common.commonenum.ConditionType.满或单人限购) {
                                    item.ConditionValue == item.ConditionValue.toFixed();
                                }
                                item.PeriodValidityDate = [item.PeriodValidityStartDate, item.PeriodValidityEndDate];
                            }
                            else {
                                item.Amount = '';
                                item.ConditionValue == '';
                                item.PeriodValidityDate = [];
                            }
                        }
                        if (item.MarketingType == ap.common.commonenum.MarketingType.抽奖) {
                            //说明没有保存过，保存过有验证
                            if (item.MarketingName) {
                                item.FiveRedPackeCount = item.FiveRedPackeCount.toFixed();
                                item.TenRedPackeCount = item.TenRedPackeCount.toFixed();
                                item.FifteenRedPackeCount = item.FifteenRedPackeCount.toFixed();
                                item.TwentyRedPackeCount = item.TwentyRedPackeCount.toFixed();
                            }
                            else {
                                item.FiveRedPackeCount = '0';
                                item.TenRedPackeCount = '0';
                                item.FifteenRedPackeCount = '0';
                                item.TwentyRedPackeCount = '0';
                            }
                        }
                        if (item.MarketingType == ap.common.commonenum.MarketingType.秒杀) {
                            //说明没有保存过，保存过有验证
                            if (item.MarketingName) {
                                item.Amount = item.Amount.toFixed(2);
                                if (item.ConditionType == ap.common.commonenum.ConditionType.满或单人限购) {
                                    item.ConditionValue == item.ConditionValue.toFixed();
                                }
                            }
                            else {
                                item.Amount = '';
                                item.ConditionValue == '';
                            }
                        }
                    }
                });
            };
            /*页面js,css加载完成，相当于window.onload()*/
            lbbroadcast.prototype.initAtComplete = function () {
                var self = lbbroadcastself;
            };
            /*初始化动态数据*/
            lbbroadcast.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            lbbroadcast.prototype.getMarketingTypeName = function (marketingType) {
                return ap.common.commonenum.MarketingType[marketingType];
            };
            lbbroadcast.prototype.isCheck = function (marketingType) {
                var self = lbbroadcastself;
                var index = self.chooseMarketingTypeList.indexOf(marketingType);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            lbbroadcast.prototype.check = function (marketingType) {
                var self = lbbroadcastself;
                self.chooseMarketingPlanEntity.MarketingType = marketingType;
                if (self.isSave) {
                    return;
                }
                ap.ui.widget.Validate.RemoveAllTips();
                self.isSave = true;
                self.action("/chooseMarketingPlan/chooseMarketingPlanEntity");
            };
            lbbroadcast.prototype.on_chooseMarketingPlan = function (data) {
                var self = lbbroadcastself;
                self.isSave = false;
                if (data.flag == -3) {
                    Dialog.Alert("系统异常", 8);
                    return;
                }
                if (data.flag == 1) {
                    var currentIndex = -1;
                    self.list.forEach(function (item, index, array) {
                        if (item.MarketingType == self.chooseMarketingPlanEntity.MarketingType) {
                            currentIndex = index;
                        }
                    });
                    if (self.isCheck(self.chooseMarketingPlanEntity.MarketingType)) {
                        var index = self.chooseMarketingTypeList.indexOf(self.chooseMarketingPlanEntity.MarketingType);
                        self.chooseMarketingTypeList.splice(index, 1);
                    }
                    else {
                        self.chooseMarketingTypeList.push(self.chooseMarketingPlanEntity.MarketingType);
                        //直接隐藏掉
                        if (currentIndex != -1) {
                            //放到最后并且显示出来
                            var entity = self.list[currentIndex];
                            self.list.splice(currentIndex, 1);
                            self.list.push(entity);
                        }
                        else {
                            //直接push出来
                            self.list.push({ MarketingName: '', MarketingType: self.chooseMarketingPlanEntity.MarketingType, PeriodValidityDate: [], Amount: null, ConditionType: 0, ConditionValue: null, FiveRedPackeCount: null, TenRedPackeCount: null, FifteenRedPackeCount: null, TwentyRedPackeCount: null });
                        }
                    }
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            lbbroadcast.prototype.CheckConditionType = function (conditionType, index) {
                var self = lbbroadcastself;
                if (self.list[index].ConditionType == conditionType) {
                    return;
                }
                self.list[index].ConditionType = conditionType;
                if (conditionType == ap.common.commonenum.ConditionType.不限制) {
                    self.list[index].ConditionValue = "";
                }
                ap.ui.widget.Validate.RemoveAllTips();
            };
            //保存
            lbbroadcast.prototype.save = function () {
                var self = lbbroadcastself;
                if (!$('.ap-tableform').validate()) {
                    return;
                }
                var isValidataDate = true;
                var isValidatacouduConditionType = true;
                var isValidataseckill = true;
                self.list.forEach(function (item) {
                    if (self.isCheck(item.MarketingType)) {
                        if (item.MarketingType == ap.common.commonenum.MarketingType.优惠券) {
                            if (item.PeriodValidityDate == null || item.PeriodValidityDate.length < 2 || item.PeriodValidityDate[0] == '' || item.PeriodValidityDate[1] == '') {
                                isValidataDate = false;
                            }
                            if (item.ConditionType != ap.common.commonenum.ConditionType.不限制 && item.ConditionType != ap.common.commonenum.ConditionType.满或单人限购) {
                                isValidatacouduConditionType = false;
                            }
                        }
                        if (item.MarketingType == ap.common.commonenum.MarketingType.秒杀) {
                            //说明没有保存过，保存过有验证
                            if (item.ConditionType != ap.common.commonenum.ConditionType.不限制 && item.ConditionType != ap.common.commonenum.ConditionType.满或单人限购) {
                                isValidataseckill = false;
                            }
                        }
                    }
                });
                if (!isValidataDate) {
                    Dialog.Alert("请选择有效期", 8);
                    return;
                }
                if (!isValidatacouduConditionType) {
                    Dialog.Alert("请选择使用条件", 8);
                    return;
                }
                if (!isValidataseckill) {
                    Dialog.Alert("请选择秒杀条件", 8);
                    return;
                }
                if (self.isSave) {
                    return;
                }
                var list = JSON.parse(JSON.stringify(self.list));
                var data = [];
                list.forEach(function (item) {
                    if (self.isCheck(item.MarketingType)) {
                        if (item.MarketingType == ap.common.commonenum.MarketingType.优惠券) {
                            item.PeriodValidityStartDate = item.PeriodValidityDate[0];
                            item.PeriodValidityEndDate = item.PeriodValidityDate[1];
                            item.Amount = parseFloat(item.Amount);
                            if (item.ConditionType == ap.common.commonenum.ConditionType.不限制) {
                                item.ConditionValue = null;
                            }
                            else {
                                item.ConditionValue = parseFloat(item.ConditionValue);
                            }
                            item.PeriodValidityStartDate = item.PeriodValidityDate[0];
                            item.PeriodValidityEndDate = item.PeriodValidityDate[1];
                            data.push(item);
                        }
                        if (item.MarketingType == ap.common.commonenum.MarketingType.抽奖) {
                            //说明没有保存过，保存过有验证
                            item.FiveRedPackeCount = parseInt(item.FiveRedPackeCount);
                            item.TenRedPackeCount = parseInt(item.TenRedPackeCount);
                            item.FifteenRedPackeCount = parseInt(item.FifteenRedPackeCount);
                            item.TwentyRedPackeCount = parseInt(item.TwentyRedPackeCount);
                            data.push(item);
                        }
                        if (item.MarketingType == ap.common.commonenum.MarketingType.秒杀) {
                            //说明没有保存过，保存过有验证
                            item.Amount = parseFloat(item.Amount);
                            if (item.ConditionType == ap.common.commonenum.ConditionType.不限制) {
                                item.ConditionValue = null;
                            }
                            else {
                                item.ConditionValue = parseFloat(item.ConditionValue);
                            }
                            data.push(item);
                        }
                    }
                });
                if (data.length <= 0) {
                    Dialog.Alert("请至少选择一个营销活动", 8);
                    return;
                }
                self.isSave = true;
                self.saveEntity.MarketingPlanEntitys = data;
                self.action("/saveMarketingPlan/saveEntity");
            };
            lbbroadcast.prototype.on_saveMarketingPlan = function (data) {
                var self = lbbroadcastself;
                self.isSave = false;
                if (data.flag == -3) {
                    Dialog.Alert("系统异常", 8);
                    return;
                }
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    commonFunction.Delay1000(function () {
                        window.location.href = "../views/livedevops.html";
                    });
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            return lbbroadcast;
        }(ap.core.page));
        live.lbbroadcast = lbbroadcast;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var lbbroadcastself = new allpasshve.live.lbbroadcast("../workers/livebll.js");
