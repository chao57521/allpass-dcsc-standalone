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
        var creativecrowdfund = /** @class */ (function (_super) {
            __extends(creativecrowdfund, _super);
            function creativecrowdfund(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.isSave = false;
                _this.limitNum = "";
                _this.activeDate = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    productID: _this.productID
                };
                _this.crowdPrice = "";
                _this.deliveryFee = "";
                _this.deliveryDate = "";
                _this.saveEntity = {
                    CrowdFundID: acbbTips.GetValue("EmptyGUID"),
                    ProductID: _this.productID,
                    CrowdPrice: 0,
                    Introduce: "",
                    LimitType: 0,
                    LimitNum: 0,
                    ActiveBeginDate: "",
                    ActiveEndDate: "",
                    ProductReturn: "",
                    ProductReturnInfo: "",
                    DeliveryType: 0,
                    DeliveryFee: 0,
                    DeliveryDate: 0,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            creativecrowdfund.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.selProduct = new ap.ui.widget.select("selProduct");
            };
            /*初始化静态数据*/
            creativecrowdfund.prototype.renderData = function () {
                var self = creativecrowdfundself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.创意营销;
                self.action("/getCreativeFundProductList/searchEntity/");
            };
            /**
             * 获取众筹信息-产品回报列表
             * @param data
             */
            creativecrowdfund.prototype.on_getCreativeFundProductList = function (data) {
                var self = creativecrowdfundself;
                self.selProduct.options = data;
                self.action("/getCreativeCrowdFund/searchEntity/");
            };
            /**
             * 获取众筹信息-回调
             * @param data
             */
            creativecrowdfund.prototype.on_getCreativeCrowdFund = function (data) {
                var self = creativecrowdfundself;
                if (data != null && data != "") {
                    self.saveEntity = data;
                    self.crowdPrice = self.saveEntity.CrowdPrice;
                    if (self.saveEntity.LimitType == 2) {
                        self.limitNum = self.saveEntity.LimitNum;
                    }
                    self.activeDate.push(commonFunction.dateparse(self.saveEntity.ActiveBeginDate));
                    self.activeDate.push(commonFunction.dateparse(self.saveEntity.ActiveEndDate));
                    var obj = self.selProduct.options.filter(function (x) { return x.value == self.saveEntity.ProductReturn; });
                    if (obj != null && obj.length > 0) {
                        self.selProduct.value = self.saveEntity.ProductReturn;
                        self.selProduct.text = self.selProduct.options.filter(function (x) { return x.value == self.saveEntity.ProductReturn; })[0].text;
                    }
                    else {
                        self.selProduct.value = acbbTips.GetValue("EmptyGUID");
                        self.selProduct.text = "请选择";
                    }
                    if (self.saveEntity.DeliveryType == 3) {
                        self.deliveryFee = self.saveEntity.DeliveryFee;
                    }
                    self.deliveryDate = self.saveEntity.DeliveryDate;
                }
                else {
                    self.selProduct.value = acbbTips.GetValue("EmptyGUID");
                    self.selProduct.text = "请选择";
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            creativecrowdfund.prototype.initAtComplete = function () {
                var self = creativecrowdfundself;
            };
            /*初始化动态数据*/
            creativecrowdfund.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            creativecrowdfund.prototype.addProductClick = function () {
                Dialog.Iframe("选择活动商品", 600, 400, 'productedit.html');
            };
            creativecrowdfund.prototype.handleChange = function (value) {
                console.log(value);
            };
            /**
             * 限购数量
             * @param value
             */
            creativecrowdfund.prototype.btnLimitType = function (value) {
                var self = creativecrowdfundself;
                self.saveEntity.LimitType = value;
                commonFunction.removeInputTipsByID("txtLimitNum");
                if (value == 1) {
                    self.limitNum = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidLimitType"));
                });
            };
            /**
             * 配送方式
             * @param value
             */
            creativecrowdfund.prototype.btnDeliveryType = function (value) {
                var self = creativecrowdfundself;
                self.saveEntity.DeliveryType = value;
                commonFunction.removeInputTipsByID("txtDeliveryType");
                if (value != 3) {
                    self.deliveryFee = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidDeliveryType"));
                });
            };
            /**
             * 日期选择
             */
            creativecrowdfund.prototype.btnTime = function () {
                Vue.nextTick(function () {
                    $("#hidReduceFullTime").validate();
                });
            };
            /**
             * 产品回报-选择
             */
            creativecrowdfund.prototype.btnProductReturn = function () {
                var self = creativecrowdfundself;
                self.saveEntity.ProductReturn = self.selProduct.value;
                Vue.nextTick(function () {
                    $("#hidProduct").validate();
                });
            };
            /**
             * 保存
             */
            creativecrowdfund.prototype.btnSave = function () {
                var self = creativecrowdfundself;
                if (!$("#tbCreativeFund").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.saveEntity.CrowdPrice = parseFloat(self.crowdPrice);
                    if (self.saveEntity.LimitType == 2) {
                        self.saveEntity.LimitNum = parseInt(self.limitNum);
                    }
                    else {
                        self.saveEntity.LimitNum = 0;
                    }
                    self.saveEntity.ProductReturn = self.selProduct.value;
                    self.saveEntity.ActiveBeginDate = commonFunction.dateToReplyAll(self.activeDate[0]);
                    self.saveEntity.ActiveEndDate = commonFunction.dateToReplyAll(self.activeDate[1]);
                    if (self.saveEntity.DeliveryType == 3) {
                        self.saveEntity.DeliveryFee = parseFloat(self.deliveryFee);
                    }
                    self.saveEntity.DeliveryDate = parseInt(self.deliveryDate);
                    self.action("/updateCreativeCrowdFundInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            creativecrowdfund.prototype.on_updateCreativeCrowdFundInfo = function (data) {
                var self = creativecrowdfundself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        self.btnReturn();
                    }, 500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            /**
             * 返回
             */
            creativecrowdfund.prototype.btnReturn = function () {
                var self = creativecrowdfundself;
                window.location.href = "creativeproduct.html?innovationType=" + ap.common.commonenum.InnovationType.众筹;
            };
            return creativecrowdfund;
        }(ap.core.page));
        ruralcommerce.creativecrowdfund = creativecrowdfund;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var creativecrowdfundself = new allpassdcsc.ruralcommerce.creativecrowdfund("../workers/creativebll.js");
