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
** 创建日期: 2022-09-10
** 描 述: 推广单元列表
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var promoplanandunit = /** @class */ (function (_super) {
            __extends(promoplanandunit, _super);
            function promoplanandunit(businessName) {
                var _this = _super.call(this, businessName) || this;
                //头部
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.plan = '';
                _this.xeTpe = -1;
                _this.isSave = false;
                _this.promoplanInfoEntity = {
                    PromotionUnitsID: "",
                    Title: "",
                    Price: "",
                    Image: "",
                    ZxIndex: "",
                    ClickRate: "",
                    InvertRate: "",
                    Spend: "",
                    Amount: "",
                    Output: "",
                    Type: 0,
                    Status: "暂停"
                };
                _this.promoplanInfoList = [];
                _this.MarketDescribeRequest = {
                    ModuleName: 1,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.searchEntity = {
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                _this.saveEntity = {
                    PlanName: "商品推广计划",
                    LimitType: 0,
                    LimitQuota: ""
                };
                _this.hideStatu = false;
                _this.udpStatus = {
                    platstatus: false,
                    timestatus: false,
                    regionstatus: false,
                    limitstatus: false
                };
                _this.delPromotionUnitEntity = {
                    ExperimentID: loginEntity.experimentID,
                    PromotionUnitsID: "",
                    ProductID: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            promoplanandunit.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            promoplanandunit.prototype.renderData = function () {
                var self = promoplanandunitself;
                self.rightsidebar.taskSort = ap.common.commonenum.OnlinepromotionTaskName.推广计划与推广单元设置;
                self.action("/getOnlinePlanInfo/searchEntity");
            };
            /**
             * 初始化查询
             */
            promoplanandunit.prototype.GetRenderData = function () {
                var self = promoplanandunitself;
                self.promoplanInfoList = [];
                self.action("/getOnlinePlanInfo/searchEntity");
            };
            /**
             * 基础数据回调
             * @param data
             */
            promoplanandunit.prototype.on_getOnlinePlanInfo = function (data) {
                var self = promoplanandunitself;
                if (data.Table.length > 0) {
                    self.saveEntity.PlanName = data.Table[0].PlanName == null ? "" : data.Table[0].PlanName;
                    self.saveEntity.LimitType = data.Table[0].LimitType;
                    self.saveEntity.LimitQuota = data.Table[0].LimitQuota;
                    self.plan = data.Table[0].LimitQuota;
                    self.udpStatus.platstatus = data.Table[0].PlamtScore != null ? true : false;
                    self.udpStatus.timestatus = data.Table[0].TimeScore != null ? true : false;
                    self.udpStatus.regionstatus = data.Table[0].RegionalScore != null ? true : false;
                    self.udpStatus.limitstatus = (data.Table[0].LimitType != null && data.Table[0].LimitType != 0) ? true : false;
                }
                if (data.Table1.length > 0) {
                    data.Table1.forEach(function (item, index) {
                        self.promoplanInfoEntity = {};
                        self.promoplanInfoEntity.PromotionUnitsID = item.PromotionUnitsID;
                        self.promoplanInfoEntity.ProductID = item.ProductID;
                        self.promoplanInfoEntity.Title = item.Title;
                        self.promoplanInfoEntity.Price = item.Price;
                        self.promoplanInfoEntity.Image = item.Image;
                        self.promoplanInfoEntity.ZxIndex = item.ZxIndex == null ? "-" : item.ZxIndex;
                        self.promoplanInfoEntity.ClickRate = item.ClickRate == null ? "-" : item.ClickRate;
                        self.promoplanInfoEntity.InvertRate = item.InvertRate == null ? "-" : item.InvertRate;
                        self.promoplanInfoEntity.Spend = item.Spend == null ? "-" : item.Spend;
                        self.promoplanInfoEntity.Amount = item.Amount == null ? "-" : item.Amount;
                        self.promoplanInfoEntity.Output = item.Output == null ? "-" : item.Output;
                        self.promoplanInfoEntity.Status = item.Status == 2 ? "暂停" : "";
                        self.promoplanInfoEntity.Type = item.Type;
                        self.promoplanInfoList.push(self.promoplanInfoEntity);
                    });
                }
                self.hideStatu = true;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            promoplanandunit.prototype.initAtComplete = function () {
                var self = promoplanandunitself;
            };
            /*初始化动态数据*/
            promoplanandunit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 设置文字更改
             * @param type
             */
            promoplanandunit.prototype.setStatus = function (type) {
                var self = promoplanandunitself;
                if (type == 1) {
                    self.udpStatus.platstatus = "修改";
                }
                else if (type == 2) {
                    self.udpStatus.regionstatus = "修改";
                }
                else if (type == 3) {
                    self.udpStatus.timestatus = "修改";
                }
                else if (type == 4) {
                    self.udpStatus.limitstatus = "修改";
                }
            };
            /**
             * 推广单元管理
             * @param type 是否内置数据
             * @param PromotionUnitsID
             */
            promoplanandunit.prototype.promomanage = function (type, PromotionUnitsID) {
                window.location.href = "promomanage.html?Type=" + type + "&PromotionUnitsID=" + PromotionUnitsID;
            };
            /**
             * 新建推广单元
             */
            promoplanandunit.prototype.addpromogoods = function () {
                Dialog.Iframe("新建推广单元", 900, 600, 'addpromogoods.html');
            };
            /**
             * 删除推广单元
             * @param promotionUnitsID
             */
            promoplanandunit.prototype.btnDelPromotionUnit = function (promotionUnitsID, productID) {
                var self = promoplanandunitself;
                self.delPromotionUnitEntity.PromotionUnitsID = promotionUnitsID;
                self.delPromotionUnitEntity.ProductID = productID;
                Dialog.DeleteMsg("推广单元", self.deleteData);
            };
            /**
             * 执行删除
             */
            promoplanandunit.prototype.deleteData = function () {
                var self = promoplanandunitself;
                self.action("/deleletPromotionUnits/delPromotionUnitEntity");
            };
            /**
             * 删除回调
             * @param data
             */
            promoplanandunit.prototype.on_deleletPromotionUnits = function (data) {
                var self = promoplanandunitself;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.GetRenderData();
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
            };
            return promoplanandunit;
        }(ap.core.page));
        onlinestore.promoplanandunit = promoplanandunit;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var promoplanandunitself = new AllpassHVE.onlinestore.promoplanandunit("../workers/onlinepromotionbll.js");
