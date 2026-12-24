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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var crossselection = /** @class */ (function (_super) {
            __extends(crossselection, _super);
            function crossselection(businessName) {
                var _this = _super.call(this, businessName) || this;
                //搜索热度
                _this.hotSearch1 = "";
                _this.hotSearch2 = "";
                _this.hotSearch3 = "";
                _this.hotSearch4 = "";
                _this.hotSearch5 = "";
                //商品销售市场分析
                _this.saleMarket1 = "";
                _this.saleMarket2 = "";
                _this.saleMarket3 = "";
                _this.saleMarket4 = "";
                _this.saleMarket5 = "";
                //选品结果
                _this.selectionResult1 = "";
                _this.selectionResult2 = "";
                _this.selectionResult3 = "";
                _this.isSave = false;
                _this.currentHotConutry = "俄罗斯";
                _this.currentSaleContry = "俄罗斯";
                _this.countryList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.saveEntity = {
                    SelectionID: acbbTips.GetValue("EmptyGUID"),
                    HotSearch: "",
                    SaleMarket: "",
                    SelectionResult: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                _this.searchData = [];
                //private productData = [];
                _this.productList = [];
                _this.productData = [];
                //销售市场
                _this.maketList = [];
                _this.plantCap = [];
                _this.datalist = [
                    [56, 48], [35, 80], [20, 43], [83, 30], [30, 20], [64, 10],
                    [75, 75], [98, 62], [0, 12], [55, 85], [98, 22], [12, 83],
                    [0, 53], [92, 83], [45, 21]
                ];
                _this.datas = [];
                _this.newPlantCap = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            crossselection.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            crossselection.prototype.renderData = function () {
                var self = crossselectionself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺选品;
                self.action("/getGetSelectionList/searchEntity");
                // self.drawCircle(0);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            crossselection.prototype.initAtComplete = function () {
                var self = crossselectionself;
            };
            /*初始化动态数据*/
            crossselection.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            crossselection.prototype.on_getGetSelectionList = function (data) {
                var self = crossselectionself;
                if (data.SelectionEntity != null && data.SelectionEntity != "") {
                    var selectionObj = data.SelectionEntity;
                    self.saveEntity.SelectionID = selectionObj.SelectionID;
                    if (selectionObj.HotSearch != "" && selectionObj.HotSearch != null) {
                        var hotSearchList = selectionObj.HotSearch.split(",");
                        hotSearchList.forEach(function (item, index) {
                            self["hotSearch" + (index + 1)] = item;
                        });
                    }
                    if (selectionObj.SaleMarket != "" && selectionObj.SaleMarket != null) {
                        var saleMarketList = selectionObj.SaleMarket.split(",");
                        saleMarketList.forEach(function (item, index) {
                            self["saleMarket" + (index + 1)] = item;
                        });
                    }
                    if (selectionObj.SelectionResult != "" && selectionObj.SelectionResult != null) {
                        var selectionResultList = selectionObj.SelectionResult.split(",");
                        selectionResultList.forEach(function (item, index) {
                            self["selectionResult" + (index + 1)] = item;
                        });
                    }
                }
                if (data.ContryInfo != null && data.ContryInfo != "") {
                    self.countryList = data.ContryInfo;
                    // data.ContryInfo.forEach(item => {
                    //     self.maketList = self.maketList.concat(JSON.parse(item.SaleMarket))
                    // });
                    self.bindSearchHotChart();
                    self.btnSaleMarket(self.currentSaleContry);
                }
            };
            /**
             * 绑定商品搜索热度分析
             */
            crossselection.prototype.bindSearchHotChart = function () {
                var self = crossselectionself;
                self.productList = [];
                self.productData = [];
                var temContryInfo = self.countryList.filter(function (x) { return x.CountryName == self.currentHotConutry; });
                if (temContryInfo != null) {
                    var tempDataList = JSON.parse(temContryInfo[0].HotSearch).sort(self.compareDesc("value"));
                    tempDataList.forEach(function (item) {
                        self.productList.push(item.name);
                        self.productData.push(item.value);
                    });
                    self.echartA();
                }
            };
            /**
            * 排序 ASC
            * @param sortName
            */
            crossselection.prototype.compareDesc = function (sortName) {
                return function (a, b) {
                    var value1 = parseFloat(a[sortName]);
                    var value2 = parseFloat(b[sortName]);
                    if (value1 > value2) {
                        return -1;
                    }
                    else if (value1 < value2) {
                        return 1;
                    }
                    else {
                        return 0;
                    }
                };
            };
            /**
             * 商品搜索热度分析切换
             * @param index
             */
            crossselection.prototype.btnSearchHot = function (index) {
                var self = crossselectionself;
                self.currentHotConutry = index;
                self.bindSearchHotChart();
            };
            //saleMarketClick
            /**
             * 销售市场分析切换
             * @param index
             */
            crossselection.prototype.btnSaleMarket = function (index) {
                var self = crossselectionself;
                self.currentSaleContry = index;
                var currentCountryDataList = self.countryList.filter(function (x) { return x.CountryName == self.currentSaleContry; });
                self.newPlantCap = JSON.parse(currentCountryDataList[0].SaleMarket);
                self.drawCircle(index);
                self.echartB();
                self.datas = []; //清空数据
            };
            /**
             * 报表-商品搜索热度分析
             */
            crossselection.prototype.echartA = function () {
                var myChartA = echarts.init(document.getElementById('echartA'));
                var self = this;
                var optionA = {
                    color: ['#6983fd'],
                    tooltip: {
                        formatter: '{b}：{c}',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    yAxis: {
                        type: 'category',
                        data: self.productList,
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
                        top: '5%',
                        bottom: '5%',
                        right: '10%',
                        left: '3%',
                        containLabel: true
                    },
                    series: [{
                            name: '搜索指数',
                            data: self.productData,
                            type: 'bar',
                            barWidth: '10px',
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
                myChartA.setOption(optionA);
            };
            /**
             * 报表-商品销售市场分析
             */
            crossselection.prototype.echartB = function () {
                var myChartB = echarts.init(document.getElementById('echartB'));
                var self = this;
                var optionB = {
                    tooltip: {
                        trigger: 'item',
                        formatter: function (params) {
                            console.log("params", params.data);
                            var text = params.data.productName
                                + "<br>销售指数：" + params.data.saleindex
                                + "<br>竞争指数：" + params.data.competionindex;
                            return text;
                        },
                    },
                    grid: {
                        show: false,
                        top: 10,
                        bottom: 10,
                    },
                    xAxis: [
                        {
                            gridIndex: 0,
                            type: "value",
                            show: false,
                            nameLocation: "middle",
                            nameGap: 5,
                        },
                    ],
                    yAxis: [
                        {
                            gridIndex: 0,
                            min: 0,
                            show: false,
                            nameLocation: "middle",
                        },
                    ],
                    series: [
                        {
                            type: "scatter",
                            symbol: "circle",
                            symbolSize: function (params) {
                                console.log(params);
                            },
                            label: {
                                normal: {
                                    show: true,
                                    formatter: function (params) {
                                        return params.data.productName;
                                    },
                                    color: "#333",
                                    textStyle: {
                                        fontSize: "12",
                                    },
                                },
                            },
                            itemStyle: {
                                normal: {
                                    color: function (params) {
                                        return params.data.symbolColor;
                                    }
                                },
                            },
                            data: self.datas,
                        },
                    ],
                };
                myChartB.setOption(optionB);
            };
            /**
             * 圈圈划分颜色
             * @param index
             */
            crossselection.prototype.drawCircle = function (index) {
                var self = crossselectionself;
                self.newPlantCap = self.newPlantCap.sort(self.AttrCompare("saleindex"));
                self.newPlantCap.forEach(function (item, index) {
                    var symbolSize;
                    if (index >= 0 && index <= 2) {
                        console.log(item);
                        symbolSize = 90;
                    }
                    else if (index >= 3 && index <= 5) {
                        symbolSize = 80;
                    }
                    else if (index >= 6 && index <= 8) {
                        symbolSize = 70;
                    }
                    else if (index >= 9 && index <= 11) {
                        symbolSize = 60;
                    }
                    else if (index >= 12 && index <= 14) {
                        symbolSize = 50;
                    }
                    item.value = self.datalist[index];
                    item.productName = item.name;
                    item.saleCompete = item.saleCompete;
                    item.saleIndex = item.salesIndex;
                    item.competeIndex = item.competeIndex;
                    item.symbolColor = "";
                    item.symbolSize = symbolSize;
                });
                self.newPlantCap = self.newPlantCap.sort(self.AttrCompare("competionindex"));
                self.newPlantCap.forEach(function (item, index) {
                    var symbolColor;
                    var colorList = ['#4e92bf', '#6bb9ed', '#c8c7c7', '#d57577', '#bd1a1d'];
                    if (index >= 0 && index <= 2) {
                        symbolColor = colorList[4];
                    }
                    else if (index >= 3 && index <= 5) {
                        symbolColor = colorList[3];
                    }
                    else if (index >= 6 && index <= 8) {
                        symbolColor = colorList[2];
                    }
                    else if (index >= 9 && index <= 11) {
                        symbolColor = colorList[1];
                    }
                    else if (index >= 12 && index <= 14) {
                        symbolColor = colorList[0];
                    }
                    item.symbolColor = symbolColor;
                });
                self.datas = self.newPlantCap;
            };
            crossselection.prototype.AttrCompare = function (property) {
                return function (a, b) {
                    var value1 = parseFloat(a[property]);
                    var value2 = parseFloat(b[property]);
                    return value2 - value1;
                };
            };
            /**
             * 下载
             */
            crossselection.prototype.btnDownLoad = function () {
                var url = "http://" + acbbBasicConfig.webapi_IP + "/api/crossstore/ExportSelection?v=" + Math.random() + '&taskDataID=' + loginEntity.taskDataID;
                window.open(url);
            };
            /**
           * 保存
           */
            crossselection.prototype.btnSave = function () {
                var self = crossselectionself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.HotSearch = self.hotSearch1 + ',' + self.hotSearch2 + ',' + self.hotSearch3 + ',' + self.hotSearch4 + ',' + self.hotSearch5;
                    self.saveEntity.SaleMarket = self.saleMarket1 + ',' + self.saleMarket2 + ',' + self.saleMarket3 + ',' + self.saleMarket4 + ',' + self.saleMarket5;
                    self.saveEntity.SelectionResult = self.selectionResult1 + "," + self.selectionResult2 + "," + self.selectionResult3;
                    self.action("/updateSelectionInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            crossselection.prototype.on_updateSelectionInfo = function (data) {
                var self = crossselectionself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.SelectionID = data.result;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return crossselection;
        }(ap.core.page));
        crossstore.crossselection = crossselection;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var crossselectionself = new allpassdcsc.crossstore.crossselection("../workers/selectionbll.js");
