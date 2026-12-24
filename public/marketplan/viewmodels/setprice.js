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
        var setprice = /** @class */ (function (_super) {
            __extends(setprice, _super);
            function setprice(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = "";
                _this.productName = "";
                _this.competPriceRange = "";
                _this.priceRangeList = [];
                _this.isSave = false;
                _this.index = new ap.scripts.common.acbbcommon().getQueryString("index");
                _this.searchEntity = {
                    experimentID: loginentity.experimentID,
                    taskDataID: loginentity.taskDataID,
                    productID: ""
                };
                _this.costEstimation = "";
                _this.priceCeiling = "";
                _this.priceFloor = "";
                _this.marketHotMap = "";
                _this.marketCompetionStatus = "";
                _this.saveEntity = {
                    ProductID: "",
                    CostEstimation: 0,
                    Pricing: "",
                    PriceCeiling: 0,
                    PriceFloor: 0,
                    PriceRemark: "",
                    ExperimentID: loginentity.experimentID,
                    taskDataID: loginentity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            setprice.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                self.selPricingMethods = new ap.ui.widget.select("selPricingMethods");
            };
            /*初始化静态数据*/
            setprice.prototype.renderData = function () {
                var self = priceself;
                var pList = (window.parent && window.parent !== window && parent["promotiondesignself"] && parent["promotiondesignself"].productList) || [];
                var idx = parseInt(self.index);
                if (isNaN(idx) || idx < 0) { idx = 0; }
                var parentObj = pList[idx] || {
                    ProductID: "", ProductName: "赣南脐橙", CompetPriceRange: "25-35元", MarketHotMap: "高", MarketCompetionStatus: "激烈",
                    BasicPriceRange: JSON.stringify([{ Key: "25元以下", KeyValue: 12 }, { Key: "25-35元", KeyValue: 38 }, { Key: "35-50元", KeyValue: 32 }, { Key: "50-70元", KeyValue: 12 }, { Key: "70元以上", KeyValue: 6 }])
                };
                self.productID = parentObj.ProductID || "";
                self.productName = parentObj.ProductName || "赣南脐橙";
                self.competPriceRange = parentObj.CompetPriceRange || "25-35元";
                self.marketHotMap = (parentObj.MarketHotMap == '' || parentObj.MarketHotMap == null) ? '--' : parentObj.MarketHotMap;
                self.marketCompetionStatus = (parentObj.MarketCompetionStatus == '' || parentObj.MarketCompetionStatus == null) ? '--' : parentObj.MarketCompetionStatus;
                try { self.priceRangeList = JSON.parse(parentObj.BasicPriceRange || "[]"); } catch (e) { self.priceRangeList = []; }
                var data_x = [];
                var data_y = [];
                self.priceRangeList.forEach(function (x) {
                    data_x.push(x.Key);
                    data_y.push(x.KeyValue);
                });
                self.bindEchart(data_x, data_y); //品类价格分析
                self.selPricingMethods.options = [
                    { value: "1", text: "成本加成定价法" },
                    { value: "2", text: "市场定价法" },
                    { value: "3", text: "低价法" },
                    { value: "4", text: "跟随法" }
                ];
                self.searchEntity.productID = self.productID;
                self.action("/getMarketProductInfo/searchEntity");
            };
            /**
             * 查询回调
             * @param data
             */
            setprice.prototype.on_getMarketProductInfo = function (data) {
                var self = priceself;
                if (data != null && data != "") {
                    if (data.Pricing != null && data.Pricing != "") {
                        self.saveEntity.ProductID = data.ProductID;
                        self.saveEntity.CostEstimation = data.CostEstimation;
                        self.saveEntity.Pricing = data.Pricing;
                        self.saveEntity.PriceCeiling = data.PriceCeiling;
                        self.saveEntity.PriceFloor = data.PriceFloor;
                        self.saveEntity.PriceRemark = data.PriceRemark;
                        self.costEstimation = data.CostEstimation;
                        self.priceCeiling = data.PriceCeiling;
                        self.priceFloor = data.PriceFloor;
                        self.costEstimation = data.CostEstimation;
                        self.selPricingMethods.text = data.Pricing;
                    }
                    else {
                        self.selPricingMethods.text = "请选择";
                    }
                }
                else {
                    self.selPricingMethods.text = "请选择";
                }
            };
            //品类价格分析
            setprice.prototype.bindEchart = function (data_x, data_y) {
                var myChart = echarts.init(document.getElementById('echartA'));
                var option = {
                    color: ['#2779ff'],
                    tooltip: {
                        formatter: '{b}：{c}%',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    title: {
                        subtext: '用户偏好价格人数占比分布',
                        left: '0',
                        top: "8px"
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
                            rotate: 20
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
                            name: '',
                            data: data_y,
                            type: 'bar',
                            barWidth: '25px',
                            label: {
                                show: true,
                                position: 'top',
                                formatter: '{c}%',
                                valueAnimation: true
                            }
                        }]
                };
                myChart.setOption(option);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            setprice.prototype.initAtComplete = function () {
                var self = priceself;
            };
            /*初始化动态数据*/
            setprice.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            setprice.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            //选择定价法
            setprice.prototype.btnPricing = function () {
                var self = priceself;
                if (self.selPricingMethods.text == "请选择") {
                    self.saveEntity.Pricing = "";
                }
                else {
                    self.saveEntity.Pricing = self.selPricingMethods.text;
                }
                Vue.nextTick(function () {
                    $("#hidPricing").validate();
                });
            };
            setprice.prototype.btnConfirm = function () {
                var self = priceself;
                if (!$("#tbTable").validate()) {
                    return false;
                }
                self.saveEntity.ProductID = self.productID;
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.PriceCeiling = parseFloat(self.priceCeiling);
                    self.saveEntity.PriceFloor = parseFloat(self.priceFloor);
                    // if (self.saveEntity.PriceCeiling < self.saveEntity.PriceFloor) {
                    //     Dialog.Alert("建议价格上限大于建议价格下限", 8);
                    //     self.isSave = false;
                    //     return;
                    // }
                    self.saveEntity.CostEstimation = parseFloat(self.costEstimation);
                    self.action("/updateProductPricingInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            setprice.prototype.on_updateProductPricingInfo = function (data) {
                var self = priceself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent["promotiondesignself"].reLoad();
                        window.parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return setprice;
        }(ap.core.page));
        marketplan.setprice = setprice;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var priceself = new allpasshve.marketplan.setprice("../workers/marketplanbll.js");
