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
        var marketanalysis = /** @class */ (function (_super) {
            __extends(marketanalysis, _super);
            function marketanalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                //主营商品数据
                _this.productList = [];
                _this.mainCommodityList = [];
                _this.mainCommoditySelList = [];
                //产品
                _this.productDetailList = [];
                //市场情报
                _this.marketPotent = [];
                _this.totalFund = 0;
                //Swot
                _this.swotList = [{ title: "S（优势）", name: "S", data: [] },
                    { title: "W（劣势）", name: "W", data: [] },
                    { title: "O（机会）", name: "O", data: [] },
                    { title: "T（威胁）", name: "T", data: [] }];
                //市场SWOT分析基础数据
                _this.swotAnalysisList = [];
                // private compeStatusOption = new ap.common.commonjson().compeStatusOption;
                _this.shopCategoryList = new ap.common.commonjson().ShopType;
                //主营商品保存结果
                _this.budgetList = [];
                _this.totalBudget = "";
                _this.MarketDescribeRequest = {
                    ModuleName: ap.common.commonenum.StorePlanSaveModuleName.市场环境分析,
                    ExperimentID: loginentity.experimentID,
                    UserID: "",
                    TaskDataID: loginentity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.saveEntity = {
                    ShopID: acbbTips.GetValue("EmptyGUID"),
                    ShopName: "",
                    BusinessCategory: "",
                    ShopCategory: "",
                    MainCommodity: "",
                    BudgetInfo: "",
                    MediaPreference: "",
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                //swot保存实体
                _this.saveSwotEntity = {
                    SwotInfo: "",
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
            marketanalysis.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.selBusinessCategory = new ap.ui.widget.select("selBusinessCategory");
            };
            /*初始化静态数据*/
            marketanalysis.prototype.renderData = function () {
                var self = marketanalysisself;
                self.rightsidebar.taskSort = ap.common.commonenum.StoreplanTaskName.网店营销策划方案;
                self.action("/getMaketPlaceList/searchEntity");
                self.selBusinessCategory.options = new ap.common.commonjson().storeplanSelType;
                //self.header.step = 1;
            };
            /**
             * 查询回调
             * @param data
             */
            marketanalysis.prototype.on_getMaketPlaceList = function (data) {
                var self = marketanalysisself;
                if (data.SWOTList != null && data.SWOTList != "") {
                    //self.mainCommodityList = data.SWOTList.MainProductInfo.split(',');
                    self.mainCommodityList = data.SWOTList.MainProductInfo.split(',').sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); }); //乱序排列
                    self.swotAnalysisList = data.SWOTList.SwotList;
                    self.totalFund = parseFloat(data.SWOTList.TotalFund);
                }
                if (data.ShopEntity != null && data.ShopEntity != "") {
                    var shopInfo = data.ShopEntity;
                    if (shopInfo.ShopName != null && shopInfo.ShopName != "") {
                        self.saveEntity.ShopName = shopInfo.ShopName;
                        self.selBusinessCategory.text = shopInfo.BusinessCategory;
                        self.saveEntity.BusinessCategory = shopInfo.BusinessCategory;
                        self.saveEntity.MainCommodity = shopInfo.MainCommodity;
                        self.saveEntity.ShopCategory = shopInfo.ShopCategory;
                        self.mainCommoditySelList = self.saveEntity.MainCommodity.split(',');
                    }
                    else {
                        self.selBusinessCategory.text = new ap.common.commonjson().projectDefalutOption[0].text;
                    }
                    self.saveEntity.ShopID = shopInfo.ShopID;
                    //self.swotList = JSON.parse(shopInfo.SwotInfo);
                    if (shopInfo.SwotInfo != null && shopInfo.SwotInfo != '') {
                        self.swotList = JSON.parse(shopInfo.SwotInfo);
                    }
                    if (shopInfo.BudgetInfo != null && shopInfo.BudgetInfo != "") {
                        self.budgetList = JSON.parse(shopInfo.BudgetInfo);
                    }
                    else {
                        //初始化资金基础规划
                        self.budgetList = [
                            {
                                BudgetName: "采购预算",
                                FeeRate: "",
                                EstimatedFee: ""
                            },
                            {
                                //BudgetName: "网店预算",
                                BudgetName: "开店预算",
                                FeeRate: "",
                                EstimatedFee: ""
                            },
                            {
                                BudgetName: "推广预算",
                                FeeRate: "",
                                EstimatedFee: ""
                            },
                            {
                                BudgetName: "其他预算",
                                FeeRate: "",
                                EstimatedFee: ""
                            }
                        ];
                    }
                    //计算预算总额
                    self.bindBudgetScore();
                }
                else {
                    self.selBusinessCategory.text = new ap.common.commonjson().projectDefalutOption[0].text;
                    //初始化资金基础规划
                    self.budgetList = [
                        {
                            BudgetName: "采购预算",
                            FeeRate: "",
                            EstimatedFee: ""
                        },
                        {
                            BudgetName: "开店预算",
                            FeeRate: "",
                            EstimatedFee: ""
                        },
                        {
                            BudgetName: "推广预算",
                            FeeRate: "",
                            EstimatedFee: ""
                        },
                        {
                            BudgetName: "其他预算",
                            FeeRate: "",
                            EstimatedFee: ""
                        }
                    ];
                }
            };
            /**
             * 保存数据查询
             */
            marketanalysis.prototype.getrenderData = function () {
                var self = marketanalysisself;
                self.action("/getStorePlanInfoByUser/searchEntity");
            };
            /**
             * 获取产品信息
             */
            marketanalysis.prototype.getProductsInfo = function () {
                var self = marketanalysisself;
                self.action("/getStorePlanProductsInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            marketanalysis.prototype.initAtComplete = function () {
                var self = marketanalysisself;
            };
            /*初始化动态数据*/
            marketanalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 经营类目
             * @param text
             */
            marketanalysis.prototype.btnBusinessCategory = function (text) {
                var self = marketanalysisself;
                self.saveEntity.BusinessCategory = text;
                Vue.nextTick(function () {
                    $("#hidBusinessCategory").validate();
                });
            };
            /**
             * 网店类别-选择
             * @param value 选中的值
             */
            marketanalysis.prototype.btnShopCategory = function (value) {
                var self = marketanalysisself;
                self.saveEntity.ShopCategory = value;
                Vue.nextTick(function () {
                    $("#hidShopCategory").validate();
                });
            };
            /**
             * 主营商品-多选
             * @param value
             */
            marketanalysis.prototype.btnMainCommodity = function (value) {
                var self = marketanalysisself;
                var index = self.mainCommoditySelList.indexOf(value);
                if (index > -1) {
                    self.mainCommoditySelList.splice(index, 1);
                }
                else {
                    self.mainCommoditySelList.push(value);
                }
                self.saveEntity.MainCommodity = self.mainCommoditySelList.toString();
                Vue.nextTick(function () {
                    $("#hidMainCommodity").validate();
                });
            };
            /**
             * 预算累计计算
             */
            marketanalysis.prototype.bindBudgetScore = function () {
                var self = marketanalysisself;
                //self.totalBudget = 0;
                var totalBudget = 0;
                self.budgetList.forEach(function (item) {
                    var estimatedFee = parseFloat(item.FeeRate) * self.totalFund / 100;
                    if (item.FeeRate.trim() != "" && !isNaN(item.FeeRate.trim())) {
                        totalBudget += estimatedFee;
                        item.EstimatedFee = estimatedFee.toFixed(2);
                    }
                    else {
                        item.EstimatedFee = "";
                    }
                });
                self.totalBudget = totalBudget.toFixed(2);
            };
            /**
             * 添加SWOT分析
             * @param index
             */
            marketanalysis.prototype.btnSwotAnalysis = function (index) {
                Dialog.Iframe("SWOT分析", 600, 430, "swotanalysis.html?index=" + index);
            };
            /**
             * 删除SWOT分析
             * @param index swot索引
             * @param vindex 数据索引
             */
            marketanalysis.prototype.btnDelSwot = function (index, vindex) {
                var self = this;
                self.swotList[index].data.splice(vindex, 1);
                self.btnSaveSwot();
            };
            /**
             * 保存swot
             */
            marketanalysis.prototype.btnSaveSwot = function () {
                var self = marketanalysisself;
                if (!self.isSave) {
                    self.saveSwotEntity.SwotInfo = JSON.stringify(self.swotList);
                    self.isSave = true;
                    self.action("/updateSwotInfo/saveSwotEntity");
                }
                else {
                    Dialog.Alert("操作太频繁，请稍后再试", 8);
                }
            };
            /**
             * swot保存回调
             * @param data
             */
            marketanalysis.prototype.on_updateSwotInfo = function (data) {
                var self = marketanalysisself;
                self.isSave = false;
            };
            /**
             * 保存
             * @returns
             */
            marketanalysis.prototype.btnSave = function () {
                var self = marketanalysisself;
                if (!$("#tbForm").validate()) {
                    return false;
                }
                self.saveEntity.BusinessCategory = self.selBusinessCategory.text;
                self.saveEntity.BudgetInfo = JSON.stringify(self.budgetList);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateMarketPlaceInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            marketanalysis.prototype.on_updateMarketPlaceInfo = function (data) {
                var self = marketanalysisself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    self.isSave = false;
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            /**
             * 保存并下一步
             * @returns
             */
            marketanalysis.prototype.btnSaveNext = function () {
                var self = marketanalysisself;
                if (!$("#tbForm").validate()) {
                    return false;
                }
                var count = 0;
                self.swotList.forEach(function (item) {
                    count += item.data.length;
                });
                if (count == 0) {
                    Dialog.Alert("市场SWOT分析未完成", 8);
                    return;
                }
                self.saveEntity.BusinessCategory = self.selBusinessCategory.text;
                self.saveEntity.BudgetInfo = JSON.stringify(self.budgetList);
                // let tempSwot=[];
                // self.swotList.forEach(x=>{
                //     tempSwot.push({Key:x.Name,Value:x.data});
                // });
                //self.saveEntity.SwotInfo = JSON.stringify(self.swotList);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateMarketPlaceInfoNext/saveEntity");
                }
            };
            /**
             * 保存并下一步-回调
             * @param data
             */
            marketanalysis.prototype.on_updateMarketPlaceInfoNext = function (data) {
                var self = marketanalysisself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "productcapacityanalysis.html";
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return marketanalysis;
        }(ap.core.page));
        marketplan.marketanalysis = marketanalysis;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var marketanalysisself = new allpasshve.marketplan.marketanalysis("../workers/marketplanbll.js");
