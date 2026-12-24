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
** 创建日期: 20220926
** 描 述: 市场环境分析
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var productcapacityanalysis = /** @class */ (function (_super) {
            __extends(productcapacityanalysis, _super);
            function productcapacityanalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.needOption = [
                    { value: 1, text: "市场需求旺盛" },
                    { value: 2, text: "市场需求一般" }
                ];
                _this.compeStatusOption = [
                    { value: 1, text: "市场竞争激烈" },
                    { value: 2, text: "市场竞争一般" }
                ];
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                _this.competGoodsList = [];
                _this.marketGoodsList = [];
                //目标市场定位分析
                _this.sexList = new ap.common.commonjson().marketSex;
                _this.ageList = new ap.common.commonjson().storeplanAge;
                _this.occupationList = new ap.common.commonjson().storeplanOccupationNew;
                _this.purchaseList = new ap.common.commonjson().storeplanPurchasingPowerNew;
                _this.interestList = new ap.common.commonjson().storeplanUserInterestsNew;
                _this.marketSexList = new ap.common.commonjson().marketSex;
                _this.mediaPreferenceList = new ap.common.commonjson().mediaPreference;
                _this.defaultText = "市场需求旺盛";
                //保存竞品分析实体
                _this.saveCompetGoodsEntity = {
                    CompetGoodsID: "",
                    PriceRange: "",
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                //保存市场潜力分析实体
                _this.saveMarketGoodsEntity = {
                    MarketGoodsID: "",
                    MarketHotMap: "",
                    MarketCompetionStatus: "",
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                //目标市场定位分析
                _this.saveCrowdEntity = {
                    ShopID: acbbTips.GetValue("EmptyGUID"),
                    Age: "",
                    Occupation: "",
                    Purchase: "",
                    Interest: "",
                    Sex: "",
                    MediaPreference: "",
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                _this.searchEntity = {
                    experimentID: loginentity.experimentID,
                    taskDataID: loginentity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productcapacityanalysis.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            productcapacityanalysis.prototype.renderData = function () {
                var self = productcapacityanalysisself;
                self.rightsidebar.taskSort = ap.common.commonenum.StoreplanTaskName.网店营销策划方案;
                self.action("/getCapacityList/searchEntity");
            };
            /**
             * 查询回调
             * @param data
             */
            productcapacityanalysis.prototype.on_getCapacityList = function (data) {
                var self = productcapacityanalysisself;
                var tempProductList = [];
                //商品基本信息
                var productBasicList = data.Table;
                self.competGoodsList = data.Table;
                self.marketGoodsList = data.Table1;
                self.competGoodsList.forEach(function (item) {
                    item.AvgPriceOption = JSON.parse(item.AvgPriceOption);
                    // item.AvgPriceOption.unshift("请选择");
                    item.ShopInfo = JSON.parse(item.ShopInfo);
                });
                if (data.Table2 != null && data.Table2.length > 0) {
                    var crowdObj = data.Table2[0];
                    if (crowdObj.Sex != null && crowdObj.Sex != "") {
                        self.saveCrowdEntity.Sex = crowdObj.Sex;
                        self.saveCrowdEntity.Age = crowdObj.Age + ",";
                        self.saveCrowdEntity.Occupation = crowdObj.Occupation + ",";
                        self.saveCrowdEntity.Purchase = crowdObj.Purchase + ",";
                        self.saveCrowdEntity.Interest = crowdObj.Interest + ",";
                        self.saveCrowdEntity.MediaPreference = crowdObj.MediaPreference + ",";
                    }
                }
            };
            /**
             * 竞品均价区间-选择
             * @param $event
             * @param index
             */
            productcapacityanalysis.prototype.btnShopPrice = function ($event, index) {
                var self = productcapacityanalysisself;
                for (var i = 0; i < $event.currentTarget.options.length; i++) {
                    if ($event.currentTarget.options[i].selected) {
                        if ($event.currentTarget.options[i].value == "请选择") {
                            self.competGoodsList[index].PriceRange = "";
                        }
                        else {
                            self.competGoodsList[index].PriceRange = $event.currentTarget.options[i].text;
                            // Vue.nextTick(function () {
                            //     ap.ui.widget.Validate.validInput(document.querySelector("#hidPriceRange" + (index + 1)));
                            // });
                        }
                        if (!self.isSave) {
                            self.isSave = true;
                            self.saveCompetGoodsEntity.PriceRange = self.competGoodsList[index].PriceRange;
                            self.saveCompetGoodsEntity.CompetGoodsID = self.competGoodsList[index].CompetGoodsID;
                            self.action("/updateCompetionProductInfo/saveCompetGoodsEntity");
                        }
                        return;
                    }
                }
                // Vue.nextTick(() => {
                //     $("#hidPriceRange" + (index + 1)).validate();
                // });
            };
            /**
             * 保存竞品分析信息-回调
             * @param data
             */
            productcapacityanalysis.prototype.on_updateCompetionProductInfo = function (data) {
                var self = productcapacityanalysisself;
                self.isSave = false;
            };
            /**
             * 市场热度
             * @param $event
             * @param index
             */
            productcapacityanalysis.prototype.btnMarketHot = function ($event, index) {
                var self = productcapacityanalysisself;
                for (var i = 0; i < $event.currentTarget.options.length; i++) {
                    if ($event.currentTarget.options[i].selected) {
                        if ($event.currentTarget.options[i].value == "请选择") {
                            self.marketGoodsList[index].MarketHotMap = "";
                        }
                        else {
                            self.marketGoodsList[index].MarketHotMap = $event.currentTarget.options[i].text;
                        }
                        if (!self.isSave) {
                            self.isSave = true;
                            var marketObj = self.marketGoodsList[index];
                            self.saveMarketGoodsEntity.MarketGoodsID = marketObj.MarketGoodsID;
                            self.saveMarketGoodsEntity.MarketHotMap = self.marketGoodsList[index].MarketHotMap;
                            self.saveMarketGoodsEntity.MarketCompetionStatus = (marketObj.MarketCompetionStatus == "请选择" ? "" : marketObj.MarketCompetionStatus);
                            self.action("/updateMarketProductInfo/saveMarketGoodsEntity");
                        }
                        return;
                    }
                }
            };
            /**
             * 竞争状态
             * @param $event
             * @param index
             */
            productcapacityanalysis.prototype.btnMarketCompetition = function ($event, index) {
                var self = productcapacityanalysisself;
                for (var i = 0; i < $event.currentTarget.options.length; i++) {
                    if ($event.currentTarget.options[i].selected) {
                        if ($event.currentTarget.options[i].value == "请选择") {
                            self.marketGoodsList[index].MarketCompetionStatus = "";
                        }
                        else {
                            self.marketGoodsList[index].MarketCompetionStatus = $event.currentTarget.options[i].text;
                        }
                        if (!self.isSave) {
                            self.isSave = true;
                            var marketObj = self.marketGoodsList[index];
                            self.saveMarketGoodsEntity.MarketGoodsID = marketObj.MarketGoodsID;
                            self.saveMarketGoodsEntity.MarketHotMap = (marketObj.MarketHotMap == "请选择" ? "" : marketObj.MarketHotMap);
                            self.saveMarketGoodsEntity.MarketCompetionStatus = self.marketGoodsList[index].MarketCompetionStatus;
                            self.action("/updateMarketProductInfo/saveMarketGoodsEntity");
                        }
                        return;
                    }
                }
            };
            /**
             * 保存市场潜力分析信息-回调
             * @param data
             */
            productcapacityanalysis.prototype.on_updateMarketProductInfo = function (data) {
                var self = productcapacityanalysisself;
                self.isSave = false;
            };
            /**
            * 复选框选中/取消
            * @param titleName 字段
            * @param index 值
            */
            productcapacityanalysis.prototype.btnCheck = function (titleName, value) {
                var self = productcapacityanalysisself;
                self.saveCrowdEntity[titleName] = commonFunction.getMultipleChoiceResult(self.saveCrowdEntity[titleName], value);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 单选框选中
             * @param titleName 字段
             * @param value 值
             */
            productcapacityanalysis.prototype.btnRadio = function (titleName, value) {
                var self = productcapacityanalysisself;
                self.saveCrowdEntity[titleName] = value;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 保存数据查询
             */
            productcapacityanalysis.prototype.getrenderData = function () {
                var self = productcapacityanalysisself;
                self.action("/getStorePlanInfoByUser/searchEntity");
            };
            /**
             * 获取产品信息
             */
            productcapacityanalysis.prototype.getProductsInfo = function () {
                var self = productcapacityanalysisself;
                self.action("/getStorePlanProductsInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productcapacityanalysis.prototype.initAtComplete = function () {
                var self = productcapacityanalysisself;
            };
            /*初始化动态数据*/
            productcapacityanalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 用户情报分析
             */
            productcapacityanalysis.prototype.btnUserAnalysis = function () {
                // Dialog.Iframe("用户情报分析", 1000, 670, "useranalysis.html");
                window.open('marketuseranalysis.html', '_blank');
            };
            /**
             * 商品情报分析
             */
            productcapacityanalysis.prototype.btnMarketProductAnalysis = function () {
                Dialog.Iframe("商品情报分析", 800, 400, "marketproductanalysis.html");
            };
            /**
             * 确认下一步
             * @returns
             */
            productcapacityanalysis.prototype.btnSave = function () {
                var self = productcapacityanalysisself;
                if (!$("#tbForm").validate()) {
                    return false;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateTargetCrowdInfo/saveCrowdEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            productcapacityanalysis.prototype.on_updateTargetCrowdInfo = function (data) {
                var self = productcapacityanalysisself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "promotiondesign.html";
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return productcapacityanalysis;
        }(ap.core.page));
        marketplan.productcapacityanalysis = productcapacityanalysis;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var productcapacityanalysisself = new allpasshve.marketplan.productcapacityanalysis("../workers/marketplanbll.js");
