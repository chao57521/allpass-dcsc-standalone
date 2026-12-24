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
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var selection = /** @class */ (function (_super) {
            __extends(selection, _super);
            function selection(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.selType = 1;
                _this.classfyType = 1;
                _this.ruralCategoryList = [];
                _this.marketdayList = [];
                _this.category1 = "";
                _this.category2 = "";
                _this.category3 = "";
                _this.dimensionList = [];
                _this.isSave = false;
                _this.saveCategory = "";
                _this.saveEntity = {
                    SelectionID: acbbTips.GetValue("EmptyGUID"),
                    Category: "",
                    PriceAnalysis: "",
                    TimeAnalysis: "",
                    Temperature: "",
                    Storagetime: "",
                    HotSearchAnalysis: "",
                    Dimension: "",
                    SelectionResult: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            selection.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.selClasfy = new ap.ui.widget.select("selClasfy");
            };
            /*初始化静态数据*/
            selection.prototype.renderData = function () {
                var self = selectionself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品选品;
                selectionself.selClasfy.options = commonFunction.enumToOptions(ap.common.commonenum.RuralCategory, "");
                self.ruralCategoryList = new ap.common.commonjson().RuralCategoryList;
                self.action("/getSelectionInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            selection.prototype.initAtComplete = function () {
                var self = selectionself;
            };
            /*初始化动态数据*/
            selection.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            selection.prototype.on_getSelectionInfo = function (data) {
                var self = selectionself;
                if (data != null && data != "") {
                    self.saveEntity.SelectionID = data.SelectionID;
                    self.saveEntity.Category = data.Category;
                    self.saveCategory = data.Category;
                    self.saveEntity.PriceAnalysis = data.PriceAnalysis;
                    if (data.TimeAnalysis != null && data.TimeAnalysis != '') {
                        self.saveEntity.TimeAnalysis = data.TimeAnalysis;
                    }
                    if (data.Temperature != null && data.Temperature != '') {
                        self.saveEntity.Temperature = data.Temperature;
                    }
                    if (data.Storagetime != null && data.Storagetime != '') {
                        self.saveEntity.Storagetime = data.Storagetime;
                    }
                    if (data.HotSearchAnalysis != null && data.HotSearchAnalysis != '') {
                        self.saveEntity.HotSearchAnalysis = data.HotSearchAnalysis;
                    }
                    self.saveEntity.Dimension = data.Dimension;
                    self.saveEntity.SelectionResult = data.SelectionResult;
                    // self.saveEntity.Dimension = data.Dimension + ",";
                    self.selClasfy.text = data.Category;
                    self.selClasfy.value = ap.common.commonenum.RuralCategory[data.Category];
                    self.classfyType = self.selClasfy.value;
                    var priceAnalysisList = data.PriceAnalysis.split(',');
                    if (priceAnalysisList.length == 3) {
                        self.category1 = priceAnalysisList[0];
                        self.category2 = priceAnalysisList[1];
                        self.category3 = priceAnalysisList[2];
                    }
                }
                else {
                    selectionself.selClasfy.value = ap.common.commonenum.RuralCategory.水果;
                    selectionself.selClasfy.text = ap.common.commonenum.RuralCategory[ap.common.commonenum.RuralCategory.水果];
                }
                self.bindData();
            };
            /**
             * 绑定左侧数据
             */
            selection.prototype.bindData = function () {
                var self = selectionself;
                var price_x = [];
                var price_y = [];
                var search_y = [];
                var currentCategoryObj = self.ruralCategoryList[parseInt(selectionself.selClasfy.value) - 1];
                currentCategoryObj.data.forEach(function (item) {
                    price_x.push(item.name);
                    price_y.push(item.price);
                    if (self.classfyType > 2) {
                        search_y.push(item.searchNum);
                    }
                });
                self.marketdayList = currentCategoryObj.data;
                self.echartA(price_x, price_y, currentCategoryObj.unitName);
                if (self.classfyType > 2) {
                    self.echartB(price_x, search_y);
                }
                self.dimensionList = [];
                if (self.classfyType <= 2) {
                    self.dimensionList.push("供应价格", "销售时间", "常温储存", "耐储存");
                }
                else if (self.classfyType > 2 && self.classfyType <= 4) {
                    self.dimensionList.push("供应价格", "销售时间", "搜索热度");
                }
                else {
                    self.dimensionList.push("供应价格", "搜索热度");
                }
            };
            /**
             * 重置文本
             */
            selection.prototype.bindClear = function () {
                var self = selectionself;
                self.saveEntity.Category = "";
                self.saveEntity.PriceAnalysis = "";
                self.saveEntity.TimeAnalysis = "";
                self.saveEntity.Temperature = "";
                self.saveEntity.Storagetime = "";
                self.saveEntity.HotSearchAnalysis = "";
                self.saveEntity.Dimension = "";
                self.saveEntity.SelectionResult = "";
                self.category1 = "";
                self.category2 = "";
                self.category3 = "";
            };
            selection.prototype.echartA = function (price_x, price_y, unitName) {
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    color: ['#6983fd'],
                    tooltip: {
                        formatter: '{b}：{c}' + unitName,
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    yAxis: {
                        type: 'category',
                        data: price_x,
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
                            // rotate:20,
                            interval: 0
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
                        bottom: '5%',
                        right: '8%',
                        left: '3%',
                        containLabel: true
                    },
                    series: [{
                            name: '价格',
                            data: price_y,
                            type: 'bar',
                            barWidth: '15px',
                            itemStyle: {
                                emphasis: {
                                    barBorderRadius: 20
                                },
                                normal: {
                                    //柱形图圆角，初始化效果
                                    barBorderRadius: [0, 8, 8, 0]
                                }
                            },
                            label: {
                                show: true,
                                position: 'right',
                                valueAnimation: true,
                                formatter: "{c}" + unitName
                            }
                        }]
                };
                myChartA.setOption(optionA);
            };
            selection.prototype.echartB = function (search_x, search_y) {
                var myChartB = echarts.init(document.getElementById('echartB'));
                var optionB = {
                    color: ['#6983fd'],
                    tooltip: {
                        formatter: '{b}：{c}',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    yAxis: {
                        type: 'category',
                        data: search_x,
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
                            // rotate:20,
                            interval: 0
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
                        bottom: '5%',
                        right: '8%',
                        left: '3%',
                        containLabel: true
                    },
                    series: [{
                            name: '搜索量',
                            data: search_y,
                            type: 'bar',
                            barWidth: '15px',
                            itemStyle: {
                                emphasis: {
                                    barBorderRadius: 20
                                },
                                normal: {
                                    //柱形图圆角，初始化效果
                                    barBorderRadius: [0, 8, 8, 0]
                                }
                            },
                            label: {
                                show: true,
                                position: 'right',
                                valueAnimation: true,
                                formatter: "{c}"
                            }
                        }]
                };
                myChartB.setOption(optionB);
            };
            /**
             * 选品维度-选择
             * @param value
             */
            selection.prototype.btnCheck = function (value) {
                var self = selectionself;
                if (self.saveEntity.Dimension.indexOf(value) < 0) {
                    if (self.saveEntity.Dimension.split(',').length > 2) {
                        Dialog.Alert("请选择两项选品维度", 8);
                        return;
                    }
                    self.saveEntity.Dimension += value + ',';
                }
                else {
                    self.saveEntity.Dimension = self.saveEntity.Dimension.replace(value + ',', '');
                }
                Vue.nextTick(function () {
                    $("#hidDimension").validate();
                });
            };
            /**
             * 基础数据多标签查看-切换
             * @param index
             */
            selection.prototype.selClick = function (index) {
                var self = selectionself;
                self.selType = index;
            };
            //类目选择
            selection.prototype.selClassfyClick = function () {
                var self = selectionself;
                self.classfyType = self.selClasfy.value;
                self.selType = 1;
                commonFunction.removeAllDomTips();
                self.bindClear();
                self.bindData();
                if (self.selClasfy.text == self.saveCategory) {
                    self.action("/getSelectionInfo/" + loginEntity.experimentID);
                }
            };
            /**
             * 保存
             */
            selection.prototype.btnSave = function () {
                var self = selectionself;
                if (!$("#tableform").validate()) {
                    return;
                }
                var dimensionLength = self.saveEntity.Dimension.split(',').length;
                if (dimensionLength != 3) {
                    Dialog.Alert("选品维度只能选择两项", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.PriceAnalysis = self.category1 + ',' + self.category2 + ',' + self.category3;
                    self.saveEntity.Category = self.selClasfy.text;
                    self.action("/updateSelectionInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            selection.prototype.on_updateSelectionInfo = function (data) {
                var self = selectionself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.SelectionID = data.result;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return selection;
        }(ap.core.page));
        ruralcommerce.selection = selection;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var selectionself = new allpassdcsc.ruralcommerce.selection("../workers/selectbll.js");
