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
** 创建人: 崔学全
** 创建日期: 2022-09-08
** 描 述: 投放时间
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var setlaunchtime = /** @class */ (function (_super) {
            __extends(setlaunchtime, _super);
            function setlaunchtime(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.timeLine = ["00:00 - 06:00", "06:00 - 12:00", "12:00 - 18:00", "18:00 - 24:00"];
                _this.hour = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
                //流量数据
                _this.DeliveryDate = [];
                _this.myChartData = [];
                //表格数据
                _this.daysList = [];
                _this.daysListIndex = -1;
                //选中的项
                _this.selectDaysList = [];
                _this.seletType = 0;
                _this.timeAreasMessage = "";
                _this.timeflow = {
                    week: "",
                    time: "",
                    type: 0,
                    xasis: 0,
                    yaxis: 0,
                    text: ""
                };
                _this.isTxtShow = true;
                _this.isTimeFlowShow = false;
                _this.setTimeFlow = false;
                _this.MarketDescribeRequest = {
                    ModuleName: 4,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                //保存勾选不投放和自定义的结果
                _this.daysHaveDiscount = [];
                return _this;
            }
            Object.defineProperty(setlaunchtime.prototype, "sethour", {
                //表格构建
                get: function () {
                    var self = setlaunchtimeself;
                    self.daysList = [];
                    for (var i = 1; i <= 7; i++) {
                        var day = { week: '', hours: [], isActive: false };
                        var hourList = [];
                        for (var y = 0; y < 24; y++) {
                            var hourdemo = {
                                yaxis: 0,
                                value: { type: 0, text: "" },
                                ischeck: false
                            };
                            hourdemo.yaxis = y;
                            hourdemo.value.type = 0; //0无折扣 1 自定义 2 有折扣
                            hourdemo.value.text = "";
                            hourList.push(hourdemo);
                        }
                        switch (i) {
                            case 1:
                                day.week = "星期一";
                                day.isActive = true;
                                break;
                            case 2:
                                day.week = "星期二";
                                break;
                            case 3:
                                day.week = "星期三";
                                break;
                            case 4:
                                day.week = "星期四";
                                break;
                            case 5:
                                day.week = "星期五";
                                break;
                            case 6:
                                day.week = "星期六";
                                break;
                            case 7:
                                day.week = "星期日";
                                break;
                        }
                        day.hours = hourList;
                        self.daysList.push(day);
                    }
                    return self.daysList;
                },
                enumerable: false,
                configurable: true
            });
            /*页面开始交互 用于注册初始化Vue组件*/
            setlaunchtime.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            setlaunchtime.prototype.renderData = function () {
                var self = setlaunchtimeself;
                //构建表格
                self.action("/getOnlinePlanSetUpBasicInfo/" + loginEntity.taskDataID);
            };
            /**
             * 获取保存结果
             * @param data
             */
            setlaunchtime.prototype.on_getOnlinePlanDBInfo = function (data) {
                var self = setlaunchtimeself;
                self.daysList = [];
                self.sethour;
                if (data != null) {
                    if (data.TimeForm != null && data.TimeForm.length > 0) {
                        var TimeList = JSON.parse(data.TimeForm);
                        TimeList.forEach(function (ele) {
                            ele.week = ele.xasis + 1;
                            self.daysList[ele.xasis].hours[ele.yasis].value.type = ele.type;
                            self.daysList[ele.xasis].hours[ele.yasis].value.text = ele.text.toString();
                        });
                    }
                }
            };
            /**
             * 获取基础数据回调
             * @param data
             */
            setlaunchtime.prototype.on_getOnlinePlanSetUpBasicInfo = function (data) {
                var self = setlaunchtimeself;
                if (data.length > 0) {
                    self.DeliveryDate = JSON.parse(data[0].DeliveryDate);
                    self.myChartData = self.DeliveryDate[0].value;
                    self.action("/getOnlinePlanDBInfo/" + loginEntity.experimentID);
                }
            };
            /**
             * 改变星期查看数据
             * @param index
             */
            setlaunchtime.prototype.changeWeek = function (index) {
                var self = setlaunchtimeself;
                self.daysListIndex = index;
                self.daysList.forEach(function (p) { return p.isActive = false; });
                self.daysList[index].isActive = true;
                self.myChartData = self.DeliveryDate[index].value;
                //时间流量
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    color: [' #9180ff'],
                    tooltip: {
                        trigger: 'axis',
                    },
                    yAxis: {
                        type: 'value',
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: ['0:00', '1:00', '2:00', '3:00', '4:00', '5:00', '6:00', '7:00', '8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00',],
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        }
                    },
                    grid: {
                        bottom: '5%',
                        right: '10%',
                        left: '3%',
                        containLabel: true
                    },
                    series: [{
                            name: '',
                            data: self.myChartData,
                            type: 'line',
                            smooth: true,
                            barWidth: '8px',
                            label: {
                                show: true,
                                formatter: "{c}",
                                position: 'top',
                                valueAnimation: true
                            }
                        }]
                };
                myChartA.setOption(optionA);
            };
            /**
             * 按钮取消
             */
            setlaunchtime.prototype.cancelBut = function () {
                commonFunction.removeInputTipsByID("timeflowId");
                window.parent.Dialog.Close();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            setlaunchtime.prototype.initAtComplete = function () {
                var self = setlaunchtimeself;
            };
            /*初始化动态数据*/
            setlaunchtime.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查看时间流量
             */
            setlaunchtime.prototype.viewTimeFlow = function () {
                var self = this;
                //self.changeWeek(0);
                self.isTimeFlowShow = !self.isTimeFlowShow;
                self.isTxtShow = !self.isTxtShow;
                if (self.daysListIndex == -1) {
                    self.changeWeek(0);
                }
                else {
                    if (self.isTimeFlowShow && self.daysListIndex != -1) {
                        Vue.nextTick(function () {
                            setlaunchtimeself.changeWeek(self.daysListIndex);
                        });
                    }
                }
            };
            /**
             * 折扣保存
             * @returns
             */
            setlaunchtime.prototype.saveTime = function () {
                var self = setlaunchtimeself;
                if (!$(".m-stubox").validate()) {
                    return false;
                }
                self.selectDaysList.forEach(function (item) {
                    self.daysList[item.xasis].hours[item.yaxis].value.type = self.timeflow.type;
                    if (self.timeflow.type == 1) {
                        self.daysList[item.xasis].hours[item.yaxis].value.text = self.timeflow.text;
                    }
                    else {
                        self.daysList[item.xasis].hours[item.yaxis].value.text = "";
                    }
                    self.daysList[item.xasis].hours[item.yaxis].ischeck = false;
                });
                self.setTimeFlow = !self.setTimeFlow;
                self.btnSave();
            };
            /**
             * 选择时间段
             * @param item
             * @param index
             */
            setlaunchtime.prototype.btnSelectTime = function (item, index) {
                var self = setlaunchtimeself;
                //初始化
                var tempTimeflow = {
                    week: "",
                    time: "",
                    type: 0,
                    xasis: 0,
                    yaxis: 0,
                    text: ""
                };
                tempTimeflow.time = item.yaxis + ":00:00" + "~" + item.yaxis + ":59:59";
                tempTimeflow.type = item.value.type;
                // tempTimeflow.text = item.value.text == 0 ? 110 : item.value.text.toString();
                self.timeflow.text = item.value.text == 0 ? "" : item.value.text.toString();
                // tempTimeflow.week = self.daysList[index].week;
                tempTimeflow.week = self.daysList[index].week;
                tempTimeflow.xasis = index;
                tempTimeflow.yaxis = item.yaxis;
                var temp = self.selectDaysList.filter(function (p) { return p.xasis == index && p.yaxis == item.yaxis; });
                var flag = -1;
                for (var i = 0; i < self.selectDaysList.length; i++) {
                    var obj = self.selectDaysList[i];
                    if (obj.xasis == index && obj.yaxis == item.yaxis) {
                        flag = i;
                        break;
                    }
                }
                if (flag == -1) {
                    item.ischeck = true;
                    self.selectDaysList.push(tempTimeflow);
                }
                else {
                    item.ischeck = false;
                    self.selectDaysList.splice(flag, 1);
                }
                if (self.selectDaysList.length > 0) {
                    self.timeAreasMessage = self.selectDaysList[0].week + ',' + self.selectDaysList[0].time;
                    if (self.selectDaysList.length > 1) {
                        self.timeAreasMessage += "等";
                    }
                }
            };
            /**
             * 弹出-设置时间折扣页
             */
            setlaunchtime.prototype.btnSetTime = function () {
                var self = setlaunchtimeself;
                if (self.selectDaysList.length > 0) {
                    self.setTimeFlow = !self.setTimeFlow;
                }
                else {
                    Dialog.Alert("请至少选择一个时间段", -1);
                }
            };
            /**
             * 折扣选择
             * @param index
             */
            setlaunchtime.prototype.setCrow = function (index) {
                var self = setlaunchtimeself;
                self.timeflow.type = index;
                if (index != 1) {
                    self.timeflow.text = "";
                }
                commonFunction.removeInputTipsByID("timeflowId");
            };
            /**
             * 关闭折扣弹窗
             */
            setlaunchtime.prototype.setTimeOff = function () {
                var self = setlaunchtimeself;
                commonFunction.removeInputTipsByID("timeflowId");
                self.setTimeFlow = !self.setTimeFlow;
            };
            /**
             * 保存事件
             * @returns
             */
            setlaunchtime.prototype.btnSave = function () {
                var self = setlaunchtimeself;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.daysHaveDiscount = [];
                self.daysList.forEach(function (item, index) {
                    //debugger;
                    var yhour = item.hours.filter(function (p) { return p.value.type > 0; });
                    if (yhour.length > 0) {
                        yhour.forEach(function (ele) {
                            var HaveDiscount = {
                                xasis: 0, yasis: 0, type: 1, text: 0
                            };
                            HaveDiscount.xasis = index;
                            HaveDiscount.yasis = ele.yaxis;
                            HaveDiscount.type = ele.value.type;
                            HaveDiscount.text = Number(ele.value.text);
                            self.daysHaveDiscount.push(HaveDiscount);
                        });
                    }
                });
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.daysHaveDiscount);
                self.action("/updateOnlinePlanBasic/MarketDescribeRequest");
            };
            /**
             * 保存回调
             * @param data
             */
            setlaunchtime.prototype.on_updateOnlinePlanBasic = function (data) {
                var self = setlaunchtimeself;
                self.isSave = false;
                self.selectDaysList = [];
                self.timeflow.type = 0;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.selectDaysList = [];
                    window.parent.promoplanandunitself.setStatus(3);
                    // setTimeout(function () {
                    //     self.cancelBut();
                    // }, 1000)
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return setlaunchtime;
        }(ap.core.page));
        onlinestore.setlaunchtime = setlaunchtime;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var setlaunchtimeself = new AllpassHVE.onlinestore.setlaunchtime("../workers/onlinepromotionbll.js");
