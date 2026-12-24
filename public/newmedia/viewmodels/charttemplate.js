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
    var newmedia;
    (function (newmedia) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var charttemplate = /** @class */ (function (_super) {
            __extends(charttemplate, _super);
            function charttemplate(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.analysisType = new ap.scripts.common.acbbcommon().getQueryString("analysisType");
                _this.reportList = [
                    { value: 1, text: "性别" },
                    { value: 2, text: "年龄" },
                    { value: 3, text: "消费水平" },
                    { value: 4, text: "消费地域" },
                    { value: 5, text: "消费对象" },
                    { value: 6, text: "消费场景" }
                ];
                _this.data_title = [];
                _this.data_content = [];
                _this.myChartInit = "";
                _this.pieData = [];
                _this.dataIndex = 0;
                _this.dataIndexList = [];
                _this.chartType = 0;
                _this.step = 1;
                _this.titleName = "";
                _this.contentName = "";
                _this.parentObj = "";
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.BasicData = {
                    SexProfile: [],
                    AgeProfile: [],
                    SpendArea: [],
                    SpendScene: [],
                    SpendPower: [],
                    SpendObject: [] //消费对象分析
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            charttemplate.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.prevBtn = new ap.ui.widget.button("prevBtn");
                self.nextBtn = new ap.ui.widget.button("nextBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            charttemplate.prototype.renderData = function () {
                var self = this;
                self.action("/getNewMediaBasicData/searchEntity");
            };
            /**
             * 获取新媒体基础数据回调
             * @param data
             */
            charttemplate.prototype.on_getNewMediaBasicData = function (data) {
                var self = charttemplateself;
                self.parentObj = parent["nmmarketingself"];
                if (data.length > 0) {
                    self.BasicData.SexProfile = JSON.parse(data[0].SexProfile);
                    self.BasicData.AgeProfile = JSON.parse(data[0].AgeProfile);
                    self.BasicData.SpendArea = JSON.parse(data[0].SpendArea);
                    self.BasicData.SpendScene = JSON.parse(data[0].SpendScene);
                    self.BasicData.SpendPower = JSON.parse(data[0].SpendPower);
                    self.BasicData.SpendObject = JSON.parse(data[0].SpendObject);
                    self.BasicData.SpendArea = JSON.parse(data[0].SpendArea);
                    self.BasicData.SpendScene = JSON.parse(data[0].SpendScene);
                }
                var flag = false;
                if (self.parentObj && self.parentObj.echartList) {
                    self.parentObj.echartList.forEach(function (item, index) {
                        if (item.AnalysisType == self.analysisType) {
                            self.dataIndex = item.DataIndex;
                            self.chartType = item.ChartType;
                            self.btnRadio(item.DataIndex);
                            self.bindChart(item.ChartType);
                            flag = true;
                        }
                    });
                }
                if (!flag) {
                    self.dataIndex = 1;
                    self.chartType = 1;
                    self.btnRadio(self.dataIndex);
                    self.bindChart(self.chartType);
                }
            };
            /**
             * 单选框选中
             * @param titleName 字段
             * @param value 值
             */
            charttemplate.prototype.btnRadio = function (value) {
                var self = charttemplateself;
                self.dataIndex = value;
                self.bindDataIndex(self.dataIndex);
                self.btnChartType(self.chartType);
            };
            /**
             * 绑定制表
             * @param value
             */
            charttemplate.prototype.bindDataIndex = function (value) {
                var self = charttemplateself;
                self.dataIndexList = [];
                self.data_title = [];
                self.data_content = [];
                self.pieData = [];
                if (self.dataIndex == 2 || self.dataIndex == 3) {
                    self.contentName = "人群指数";
                }
                else {
                    self.contentName = "占比（%）";
                }
                switch (value) {
                    case 1: //性别
                        self.titleName = '性别';
                        self.pieData = self.BasicData.SexProfile;
                        break;
                    case 2: //年龄
                        self.titleName = '年龄';
                        self.pieData = self.BasicData.AgeProfile;
                        break;
                    case 3: //消费水平
                        self.titleName = '消费水平';
                        self.pieData = self.BasicData.SpendPower;
                        break;
                    case 4: //消费地域
                        self.titleName = '消费地域';
                        self.pieData = self.BasicData.SpendArea;
                        break;
                    case 5: //消费对象
                        self.titleName = '消费对象';
                        self.pieData = self.BasicData.SpendObject;
                        break;
                    case 6: //消费场景
                        self.titleName = '消费场景';
                        self.pieData = self.BasicData.SpendScene;
                        break;
                }
                self.pieData.forEach(function (item) {
                    self.dataIndexList.push(item.name);
                    self.data_title.push(item.name);
                    self.data_content.push(item.value);
                });
            };
            /*页面js,css加载完成，相当于window.onload()*/
            charttemplate.prototype.initAtComplete = function () {
                var self = charttemplateself;
            };
            /*初始化动态数据*/
            charttemplate.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            charttemplate.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            charttemplate.prototype.nextBut = function (index) {
                var self = charttemplateself;
                self.step = index + 1;
            };
            charttemplate.prototype.prevBut = function (index) {
                var self = charttemplateself;
                self.step = index - 1;
            };
            charttemplate.prototype.btnChartType = function (index) {
                var self = charttemplateself;
                self.chartType = index;
                self.bindChart(self.chartType);
            };
            /**
             * 绑定报表
             */
            charttemplate.prototype.bindChart = function (index) {
                var self = charttemplateself;
                document.getElementById("echartIndex").innerHTML = "";
                if (document.getElementById("echartIndex").getAttribute("_echarts_instance_") != "") {
                    document.getElementById("echartIndex").removeAttribute("_echarts_instance_");
                }
                switch (index) {
                    case 1:
                        self.bindHistogram();
                        break;
                    case 2:
                        self.bindLineChat();
                        break;
                    case 3:
                        self.bindPieChat();
                        break;
                    case 4:
                        self.bindReverseHistogram();
                        break;
                }
            };
            /**
             * 保存
             * @param val
             */
            charttemplate.prototype.Confrim = function () {
                var self = this;
                var flag = 0;
                self.parentObj.echartList.forEach(function (item, index) {
                    if (item.AnalysisType == self.analysisType) {
                        item.DataIndex = self.dataIndex;
                        item.ChartType = self.chartType;
                        flag = 1;
                    }
                });
                if (flag == 0) {
                    self.parentObj.echartList.push({
                        AnalysisType: parseInt(self.analysisType),
                        DataIndex: parseInt(self.dataIndex),
                        ChartType: parseInt(self.chartType)
                    });
                }
                ;
                self.parentObj.bindEchart();
                setTimeout(function () {
                    window.parent.Dialog.Close();
                }, 100);
            };
            charttemplate.prototype.isPercent = function () {
                var self = this;
                if (self.dataIndex == 2 || self.dataIndex == 3) {
                    return "";
                }
                return "%";
            };
            charttemplate.prototype.TopName = function () {
                var self = this;
                if (self.dataIndex == 2 || self.dataIndex == 3) {
                    return "人群指数";
                }
                return "占比";
            };
            /**
             * 柱状图
             */
            charttemplate.prototype.bindHistogram = function () {
                var self = charttemplateself;
                self.myChartInit = echarts.init(document.getElementById('echartIndex'));
                var optionAge = {
                    color: ['#6983fd'],
                    title: {
                        subtext: self.TopName(),
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        formatter: '{b}：{c}' + self.isPercent(),
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: self.data_title,
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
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
                            name: '',
                            data: self.data_content,
                            type: 'bar',
                            barWidth: '25px',
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}" + self.isPercent()
                            }
                        }]
                };
                self.myChartInit.setOption(optionAge);
            };
            /**
             * 反向柱状图
             */
            charttemplate.prototype.bindReverseHistogram = function () {
                var self = charttemplateself;
                self.myChartInit = echarts.init(document.getElementById('echartIndex'));
                var optionCons = {
                    color: ['#6983fd'],
                    yAxis: {
                        type: 'category',
                        data: self.data_title,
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
                        top: '8%',
                        bottom: '8%',
                        right: '15%',
                        left: '2%',
                        containLabel: true
                    },
                    series: [{
                            name: '',
                            data: this.data_content,
                            type: 'bar',
                            barWidth: '15px',
                            label: {
                                show: true,
                                position: 'right',
                                valueAnimation: true,
                                formatter: "{c}" + self.isPercent()
                            }
                        }]
                };
                self.myChartInit.setOption(optionCons);
            };
            /**
             * 折线图
             */
            charttemplate.prototype.bindLineChat = function () {
                var self = charttemplateself;
                self.myChartInit = echarts.init(document.getElementById('echartIndex'));
                var optionObj = {
                    color: ['#6983fd'],
                    title: {
                        subtext: self.TopName(),
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        formatter: '{b}：{c}' + self.isPercent(),
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: self.data_title,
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
                            name: '年龄分布',
                            data: self.data_content,
                            type: 'line',
                            barWidth: '15px',
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}" + self.isPercent()
                            }
                        }]
                };
                self.myChartInit.setOption(optionObj);
            };
            /**
             * 饼图
             */
            charttemplate.prototype.bindPieChat = function () {
                var self = charttemplateself;
                self.myChartInit = echarts.init(document.getElementById('echartIndex'));
                var c = ["#86D560", "#AF89D6", "#59ADF3", "#FF999A", "#FFCC67", "#0E7CE2", "#FF8352", "#E271DE", "#F8456B", "#00FFFF", "#4AEAB0"];
                c = c.splice(0, self.pieData.length);
                var optionSex = {
                    color: c,
                    tooltip: {
                        formatter: '{b}:{c}' + self.isPercent()
                    },
                    xAxis: [{
                            show: false
                        }],
                    legend: {
                        orient: 'vertical',
                        x: 'left',
                        icon: 'circle',
                        top: 80,
                        selectedMode: false
                    },
                    series: [
                        {
                            name: '',
                            type: 'pie',
                            center: ['55%', '55%'],
                            radius: [60, 80],
                            data: self.pieData,
                            label: {
                                show: true,
                                position: "outside",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{c}' + self.isPercent(),
                            },
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            }
                        }
                    ]
                };
                self.myChartInit.setOption(optionSex);
            };
            charttemplate.prototype.formatTypeName = function () {
                var self = this;
                if (self.dataIndex == 1) {
                    return "性别分布";
                }
                else if (self.dataIndex == 2) {
                    return "年龄分布";
                }
                else if (self.dataIndex == 3) {
                    return "消费水平分布";
                }
                else if (self.dataIndex == 4) {
                    return "消费地域分布";
                }
                else if (self.dataIndex == 5) {
                    return "消费对象分布";
                }
                else if (self.dataIndex == 6) {
                    return "消费场景分布";
                }
            };
            return charttemplate;
        }(ap.core.page));
        newmedia.charttemplate = charttemplate;
    })(newmedia = allpasshve.newmedia || (allpasshve.newmedia = {}));
})(allpasshve || (allpasshve = {}));
var charttemplateself = new allpasshve.newmedia.charttemplate("../workers/newmediabll.js");
