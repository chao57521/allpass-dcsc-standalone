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
var allpasshve;
(function (allpasshve) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var limitpurchase = /** @class */ (function (_super) {
            __extends(limitpurchase, _super);
            function limitpurchase(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productList = [];
                _this.productGroupPriceList = [];
                //选择ID集合
                _this.ids = [];
                //删除的id
                _this.delIDS = "";
                _this.isRender = false;
                _this.isSave = false;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.searchEntity = {
                    basicMarketingID: acbbTips.GetValue("EmptyGUID"),
                    marketType: ap.common.commonenum.MarketType.限时限量购,
                    couponType: 0,
                    experimentID: loginEntity.experimentID,
                };
                _this.saveEntity = {
                    BasicMarketingID: acbbTips.GetValue("EmptyGUID"),
                    CouponType: 0,
                    MarketType: ap.common.commonenum.MarketType.限时限量购,
                    MarketInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    ProductIDs: ""
                };
                _this.marketInfo = {
                    LimitInfo: "",
                    ProductIDs: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            limitpurchase.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            limitpurchase.prototype.renderData = function () {
                var self = limitpurchaseself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.基础促销;
                self.action("/getBasicMarketingList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            limitpurchase.prototype.initAtComplete = function () {
                var self = limitpurchaseself;
            };
            /*初始化动态数据*/
            limitpurchase.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 查询回调
            * @param data
            */
            limitpurchase.prototype.on_getBasicMarketingList = function (data) {
                var self = limitpurchaseself;
                self.isRender = true;
                if (data[0] != null && data[0] != "") {
                    var obj = data[0];
                    if (obj.BasicMarketingID != null) {
                        var marketEntity = JSON.parse(obj.MarketInfo);
                        self.saveEntity.BasicMarketingID = obj.BasicMarketingID;
                        self.productList = JSON.parse(marketEntity.LimitInfo);
                        self.productGroupPriceList = JSON.parse(marketEntity.LimitInfo);
                    }
                }
            };
            /**
             * 添加商品
             */
            limitpurchase.prototype.addProductClick = function () {
                var self = limitpurchaseself;
                var ids = self.bindProductIDs();
                Dialog.Iframe("选择活动商品", 600, 400, "productedit.html?basicMarketingID=" + self.saveEntity.BasicMarketingID + "&parentObj=limitpurchaseself&productIDs=" + ids);
            };
            /**
             * 绑定选中商品编号
             */
            limitpurchase.prototype.bindProductIDs = function () {
                var self = limitpurchaseself;
                var ids = [];
                self.productList.forEach(function (item) {
                    ids.push(item.ProductID);
                });
                return ids;
            };
            /**
            * 删除
            */
            limitpurchase.prototype.btnDel = function (id) {
                //获取选中的任务ID
                var self = limitpurchaseself;
                self.delIDS = id;
                var index = self.productGroupPriceList.findIndex(function (item) { return item.ProductID == id; });
                if (index > -1) {
                    Dialog.DeleteMsg("商品", self.deleteData);
                }
                else {
                    var index_1 = self.productList.findIndex(function (item) { return item.ProductID == self.delIDS; });
                    self.productList.splice(index_1, 1);
                    commonFunction.removeAllDomTips();
                }
            };
            /**
             * 执行删除方法
             */
            limitpurchase.prototype.deleteData = function () {
                var self = limitpurchaseself;
                var index = self.productList.findIndex(function (item) { return item.ProductID == self.delIDS; });
                self.productList.splice(index, 1);
                var productIDs = "";
                self.productList.forEach(function (item, index) {
                    if (index == self.productList.length - 1) {
                        productIDs += item.ProductID;
                    }
                    else {
                        productIDs += item.ProductID + ",";
                    }
                });
                self.marketInfo.ProductIDs = productIDs;
                self.marketInfo.LimitInfo = JSON.stringify(self.productList);
                self.saveEntity.MarketInfo = JSON.stringify(self.marketInfo);
                self.saveEntity.ProductIDs = productIDs;
                self.action("/delMaketingInfo/saveEntity");
            };
            /**
             * 删除回调
             * @param data 返回值
             */
            limitpurchase.prototype.on_delMaketingInfo = function (data) {
                var self = limitpurchaseself;
                if (data.flag > 0) {
                    self.ids = [];
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    setTimeout(function () {
                        self.action("/getBasicMarketingList/searchEntity");
                    }, 500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            /**
             * 开始时间验证
             * @param tag
             */
            limitpurchase.prototype.btnChangeBeginTime = function (tag) {
                Vue.nextTick(function () {
                    $("#hidBeginDate" + tag).validate();
                });
            };
            /**
             * 截止时间验证
             * @param tag
             */
            limitpurchase.prototype.btnChangeEndTime = function (tag) {
                Vue.nextTick(function () {
                    $("#hidEndDate" + tag).validate();
                });
            };
            /**
            * 保存
            */
            limitpurchase.prototype.btnSave = function () {
                var self = limitpurchaseself;
                if (!$("#tbLimit").validate()) {
                    return;
                }
                if (self.productList.length == 0) {
                    Dialog.Alert("请至少选择1个商品", 8);
                    return;
                }
                var productIDs = "";
                var timeFlag = true;
                self.productList.forEach(function (item, index) {
                    if (index == self.productList.length - 1) {
                        if (item.BeginDate > item.EndDate) {
                            timeFlag = false;
                            Dialog.Alert("开始时间不得晚于截止时间", 8);
                            return;
                        }
                        productIDs += item.ProductID;
                    }
                    else {
                        productIDs += item.ProductID + ",";
                    }
                });
                if (!timeFlag) {
                    Dialog.Alert("截止时间不得早于开始时间", 8);
                    return;
                }
                self.marketInfo.ProductIDs = productIDs;
                self.marketInfo.LimitInfo = JSON.stringify(self.productList);
                self.saveEntity.MarketInfo = JSON.stringify(self.marketInfo);
                self.saveEntity.ProductIDs = productIDs;
                self.action("/updateMaketingInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            limitpurchase.prototype.on_updateMaketingInfo = function (data) {
                var self = limitpurchaseself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        self.action("/getBasicMarketingList/searchEntity");
                    }, 500);
                }
                else if (data.flag == -1) {
                    Dialog.AlertTime("有选中的商品已添加促销，请勿重复设置促销", 8, 2000);
                    return;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return limitpurchase;
        }(ap.core.page));
        ruralcommerce.limitpurchase = limitpurchase;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var limitpurchaseself = new allpasshve.ruralcommerce.limitpurchase("../workers/shopbll.js");
