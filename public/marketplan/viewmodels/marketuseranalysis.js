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
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var marketuseranalysis = /** @class */ (function (_super) {
            __extends(marketuseranalysis, _super);
            function marketuseranalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                //查询实体
                _this.searchEntity = {
                    taskDataID: loginentity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            marketuseranalysis.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
            };
            /*初始化静态数据*/
            marketuseranalysis.prototype.renderData = function () {
                var self = this;
                self.action("/getUserCrowdList/searchEntity");
            };
            /**
             * 查询回调
             * @param data
             */
            marketuseranalysis.prototype.on_getUserCrowdList = function (data) {
                var self = marketuseranalysisself;
                if (data != null && data != "" && data.length > 0) {
                    var obj = data[0];
                    //年龄分布
                    self.bindPieChart(JSON.parse(obj.AgeInfo), "年龄", "divAge");
                    //用户购买力分布
                    self.bindPieChart(JSON.parse(obj.PurchaseInfo), "购买力", "divPurchase");
                    //职业分布
                    self.bindPieChart(JSON.parse(obj.OccupationInfo), "职业", "divOccupation");
                    //性别分布
                    self.bindPieChart(JSON.parse(obj.SexInfo), "性别", "divSex");
                    //用户媒介使用偏好分布
                    self.bindPieChart(JSON.parse(obj.MediaPreference), "媒介使用偏好", "divMediaPreference");
                    //兴趣分布
                    var data_x_1 = [];
                    var data_y_1 = [];
                    JSON.parse(obj.InterestInfo).forEach(function (item) {
                        data_x_1.push(item.name);
                        data_y_1.push(item.value);
                    });
                    self.bindBarChart(data_x_1, data_y_1);
                }
            };
            /**
             * 饼图
             * @param dataList 饼图数据
             * @param tagName 模块
             * @param divContainer 模块div
             */
            marketuseranalysis.prototype.bindPieChart = function (dataList, tagName, divContainer) {
                var myPieChart = echarts.init(document.getElementById(divContainer));
                var piechartOption = {
                    color: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#6983fd'],
                    legend: {
                        icon: 'circle',
                        itemHeight: 4,
                        itemWidth: 4,
                        itemGap: 8,
                        left: 'center',
                        bottom: '0',
                        align: 'left',
                        selectedMode: false
                    },
                    tooltip: {
                        formatter: '{b}:{c}%'
                    },
                    series: [
                        {
                            name: tagName,
                            type: 'pie',
                            center: ['50%', '45%'],
                            radius: "70%",
                            data: dataList,
                            label: {
                                show: true,
                                formatter: '{b}:{c}%',
                            }
                        }
                    ]
                };
                myPieChart.setOption(piechartOption);
            };
            /**
             * 用户兴趣分布
             * @param data_x
             * @param data_y
             */
            marketuseranalysis.prototype.bindBarChart = function (data_x, data_y) {
                var myBarchart = echarts.init(document.getElementById('divInterest'));
                var barOption = {
                    color: ['#6983fd'],
                    title: {
                        subtext: '占比',
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        formatter: '{b}：{c}%',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: data_x,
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
                    grid: {
                        bottom: '5%',
                        right: '3%',
                        left: '3%',
                        containLabel: true
                    },
                    series: [{
                            name: '兴趣分布',
                            data: data_y,
                            type: 'bar',
                            barWidth: '15px',
                            itemStyle: {
                                emphasis: {
                                    barBorderRadius: 20
                                },
                                normal: {
                                    //柱形图圆角，初始化效果
                                    barBorderRadius: [8, 8, 0, 0]
                                }
                            },
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}%"
                            }
                        }]
                };
                myBarchart.setOption(barOption);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            marketuseranalysis.prototype.initAtComplete = function () {
                var self = marketuseranalysisself;
            };
            /*初始化动态数据*/
            marketuseranalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 关闭
             */
            marketuseranalysis.prototype.btnClose = function () {
                window.close();
            };
            return marketuseranalysis;
        }(ap.core.page));
        marketplan.marketuseranalysis = marketuseranalysis;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var marketuseranalysisself = new allpasshve.marketplan.marketuseranalysis("../workers/marketplanbll.js");
