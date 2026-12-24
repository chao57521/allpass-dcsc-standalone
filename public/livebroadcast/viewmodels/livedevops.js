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
** 创建人:   刘淑
** 创建日期: 2022年09月16日 14时00分
** 描 述:    直播营销-直播运维
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var livedevops = /** @class */ (function (_super) {
            __extends(livedevops, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function livedevops(businessName) {
                var _this = _super.call(this, businessName) || this;
                //是否保存
                _this.isSave = true;
                _this.historySpokesmanRate = "";
                _this.barrageProductRate = "";
                //热词
                _this.hotWordsList = [
                    { WordsRate: "" },
                    { WordsRate: "" },
                    { WordsRate: "" }
                ];
                //商品
                _this.productTopList = [
                    { ProductName: "" },
                    { ProductName: "" },
                    { ProductName: "" },
                    { ProductName: "" },
                    { ProductName: "" },
                    { ProductName: "" }
                ];
                _this.coupleList = [];
                _this.barrageTypeList = [];
                _this.cloudList = [];
                _this.productNeedList = [];
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskMainID: loginEntity.taskMainID
                };
                //保存订单实体
                _this.saveOrderEntity = {
                    OrderID: "",
                    MeasureStatus: "",
                    ExperimentID: loginEntity.experimentID
                };
                //保存弹幕数据分析实体
                _this.saveEntity = {
                    HistorySpokesmanRate: 0,
                    BarrageProductRate: 0,
                    HotWordsTop: "",
                    ProductTop: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskMainID: loginEntity.taskMainID
                };
                //订单列表
                _this.orderlist = [];
                //下拉选项
                _this.optionList = [];
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            livedevops.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /**
             * 初始化静态数据
             */
            livedevops.prototype.renderData = function () {
                var self = livedevopsself;
                self.rightsidebar.taskSort = ap.common.commonenum.LivebroadcastTaskName.直播营销;
                self.action("/getLiveOperation/searchEntity");
                self.optionList = commonFunction.enumToOptions(ap.common.commonenum.OrderStatus, "请选择");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            livedevops.prototype.initAtComplete = function () {
                var self = livedevopsself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            livedevops.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 绑定饼图
             * @param container div容器
             * @param data 饼图数据
             */
            livedevops.prototype.bindPieChat = function (containerID, data) {
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    grid: {
                        top: '5%',
                        bottom: '5%',
                        left: '5%',
                        right: "5%"
                    },
                    tooltip: {
                        trigger: 'item',
                        formatter: '{d}%'
                    },
                    legend: {
                        top: '5%',
                        left: 'center'
                    },
                    color: ['#3a58e3', '#fdd56a', '#fdb36a', '#fd866a', '#ad94ff', '#73ddff', '#22c4ff'],
                    series: [
                        {
                            type: 'pie',
                            radius: '60%',
                            data: data,
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            label: {
                                show: true,
                                formatter: '{d}%',
                                position: "inside"
                            }
                        }
                    ]
                };
                myChart.setOption(option);
            };
            /**
             * 绑定词云
             * @param containerID div容器
             * @param data 词云数据
             */
            livedevops.prototype.bindCloudChat = function (containerID, data) {
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    tooltip: {
                        show: true
                    },
                    series: [{
                            name: '弹幕词云',
                            type: 'wordCloud',
                            //文本旋转范围，文本将通过rotationStep45在[-90,90]范围内随机旋转
                            sizeRange: [16, 40],
                            rotationRange: [-45, 90],
                            rotationStep: 45,
                            textRotation: [0, 45, 90, -45],
                            width: 500,
                            height: 300,
                            //形状
                            shape: 'circle',
                            textStyle: {
                                normal: {
                                    color: function () {
                                        return 'rgb(' + [
                                            Math.round(Math.random() * 250),
                                            Math.round(Math.random() * 250),
                                            Math.round(Math.random() * 250)
                                        ].join(',') + ')';
                                    }
                                },
                                //悬停上去的字体的阴影设置
                                emphasis: {
                                    shadowBlur: 10,
                                    shadowColor: '#333'
                                }
                            },
                            data: data
                        }]
                };
                myChart.setOption(option);
            };
            /**
             * 柱状图
             */
            livedevops.prototype.bindHistogram = function (containerID, data) {
                var myChart = echarts.init(document.getElementById(containerID));
                var dataX = [];
                var dataY = [];
                data.forEach(function (item) {
                    dataX.push(item.productName);
                    dataY.push(item.mentions);
                });
                var option = {
                    grid: {
                        top: '15%',
                        bottom: '20%',
                        left: '6%',
                        right: "6%"
                    },
                    color: [' #3a58e3', ' #999'],
                    tooltip: {
                        formatter: '{b}：{c}次',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    legend: {},
                    xAxis: {
                        type: 'category',
                        data: dataX,
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLabel: {
                            rotate: 20,
                            interval: 0
                        }
                    },
                    yAxis: {
                        //name: '占比%',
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
                    series: [
                        {
                            name: '提及次数',
                            data: dataY,
                            type: 'bar',
                            barWidth: 15,
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true
                            }
                        },
                    ]
                };
                myChart.setOption(option);
            };
            /**
             * 获取直播运维数据信息-回调
             * @param data 订单处理列表、弹幕数据分析
             */
            livedevops.prototype.on_getLiveOperation = function (data) {
                var self = livedevopsself;
                self.orderlist = data.OrderList;
                self.coupleList = JSON.parse(data.FansList[0].CoupleInfo);
                self.barrageTypeList = JSON.parse(data.FansList[0].BarrageTypeInfo);
                self.cloudList = JSON.parse(data.FansList[0].CloudWordInfo);
                self.productNeedList = JSON.parse(data.FansList[0].ProductNeedInfo);
                if (data.AnalysisInfo != null && data.AnalysisInfo != "") {
                    var analysisEntity = data.AnalysisInfo[0];
                    self.historySpokesmanRate = analysisEntity.HistorySpokesmanRate;
                    self.barrageProductRate = analysisEntity.BarrageProductRate;
                    self.hotWordsList = JSON.parse(analysisEntity.HotWordsTop);
                    self.productTopList = JSON.parse(analysisEntity.ProductTop);
                }
                self.bindPieChat("echartA", self.coupleList);
                self.bindPieChat("echartB", self.barrageTypeList);
                self.bindCloudChat("echartC", self.cloudList);
                self.bindHistogram("echartD", self.productNeedList);
            };
            /**
             * 下拉框选择
             * @param $event 点击对象
             * @param index 数组索引
             */
            livedevops.prototype.btnOrderDeal = function ($event, index) {
                var self = livedevopsself;
                for (var i = 0; i < $event.currentTarget.options.length; i++) {
                    if ($event.currentTarget.options[i].selected) {
                        if ($event.currentTarget.options[i].value == "请选择") {
                            self.orderlist[index].MeasureStatus = "";
                        }
                        else {
                            self.orderlist[index].MeasureStatus = $event.currentTarget.options[i].text;
                        }
                        if (self.isSave) {
                            self.isSave = false;
                            self.saveOrderEntity.OrderID = self.orderlist[index].OrderID;
                            self.saveOrderEntity.MeasureStatus = $event.currentTarget.options[i].text;
                            self.action("/updateOrderDeal/saveOrderEntity");
                        }
                        return;
                    }
                }
            };
            /**
             * 保存订单处理-回调
             * @param data
             */
            livedevops.prototype.on_updateOrderDeal = function (data) {
                var self = livedevopsself;
                self.isSave = true;
                if (data.flag > 0) {
                    // Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 保存弹幕数据分析
             */
            livedevops.prototype.btnSave = function () {
                var self = livedevopsself;
                if (!$("#divConfirmOrder").validate()) {
                    return;
                }
                self.saveEntity.HistorySpokesmanRate = parseFloat(self.historySpokesmanRate);
                self.saveEntity.BarrageProductRate = parseFloat(self.barrageProductRate);
                self.saveEntity.HotWordsTop = JSON.stringify(self.hotWordsList);
                self.saveEntity.ProductTop = JSON.stringify(self.productTopList);
                if (self.isSave) {
                    self.isSave = false;
                    self.action("/updateLiveOperation/saveEntity");
                }
            };
            /**
             * 保存弹幕数据分析-回调
             * @param data 保存结果
             */
            livedevops.prototype.on_updateLiveOperation = function (data) {
                var self = livedevopsself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 上一步
             */
            livedevops.prototype.btnBefore = function () {
                live.liveplan;
                window.location.href = "livebroadcast.html";
            };
            return livedevops;
        }(ap.core.page));
        live.livedevops = livedevops;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var livedevopsself = new allpasshve.live.livedevops("../workers/livebll.js");
