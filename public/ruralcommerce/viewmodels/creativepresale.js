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
        var creativepresale = /** @class */ (function (_super) {
            __extends(creativepresale, _super);
            function creativepresale(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.preSaleID = new ap.scripts.common.acbbcommon().getQueryString("preSaleID");
                _this.isSave = false;
                _this.depositWayRate = "";
                _this.depositWayMoney = "";
                _this.deliveryTypeDate = "";
                _this.deliveryTypeDay = "";
                _this.limitNum = "";
                _this.openGroupNum = "";
                _this.joinGroupNum = "";
                _this.balance = [];
                _this.deposit = [];
                _this.limitUserTypeList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    productID: _this.productID
                };
                _this.saveEntity = {
                    PreSaleID: acbbBasicConfig.user_Empty_ID,
                    ProductID: _this.productID,
                    DepositWay: 0,
                    DepositPrice: 0,
                    DepositBeginDate: "",
                    DepositEndDate: "",
                    BalanceBeginDate: "",
                    BalanceEndDate: "",
                    DeliveryType: 0,
                    DeliveryDate: "",
                    DeliveryDay: 0,
                    LimitNum: 0,
                    LimitUserType: 0,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            creativepresale.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            creativepresale.prototype.renderData = function () {
                var self = creativepresaleself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                self.limitUserTypeList = commonFunction.enumArrayValue(ap.common.commonenum.LimitUserType, "", 0);
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.创意营销;
                if (self.preSaleID != acbbTips.GetValue("EmptyGUID")) {
                    self.action("/getCreativePreSale/searchEntity/");
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            creativepresale.prototype.initAtComplete = function () {
                var self = creativepresaleself;
            };
            /*初始化动态数据*/
            creativepresale.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            creativepresale.prototype.addProductClick = function () {
                Dialog.Iframe("选择活动商品", 600, 400, 'productedit.html');
            };
            /**
             * 查询-回调
             * @param data
             */
            creativepresale.prototype.on_getCreativePreSale = function (data) {
                var self = creativepresaleself;
                if (data != null && data != "") {
                    self.saveEntity = data;
                    if (self.saveEntity.DepositWay == 1) {
                        self.depositWayRate = self.saveEntity.DepositPrice.toString();
                    }
                    else {
                        self.depositWayMoney = self.saveEntity.DepositPrice.toString();
                    }
                    if (self.saveEntity.DeliveryType == 1) {
                        self.deliveryTypeDate = commonFunction.dateparse(self.saveEntity.DeliveryDate);
                    }
                    else {
                        self.deliveryTypeDay = self.saveEntity.DeliveryDay;
                    }
                    self.limitNum = self.saveEntity.LimitNum;
                    self.deposit.push(commonFunction.dateparse(self.saveEntity.DepositBeginDate));
                    self.deposit.push(commonFunction.dateparse(self.saveEntity.DepositEndDate));
                    self.balance.push(commonFunction.dateparse(self.saveEntity.BalanceBeginDate));
                    self.balance.push(commonFunction.dateparse(self.saveEntity.BalanceEndDate));
                }
            };
            /**
             * 定金收取方式
             * @param depositWay
             */
            creativepresale.prototype.btnDepositWay = function (depositWay) {
                var self = creativepresaleself;
                self.saveEntity.DepositWay = depositWay;
                if (depositWay == 1) {
                    self.depositWayMoney = "";
                }
                else {
                    self.depositWayRate = "";
                }
                commonFunction.removeInputTipsByID("txtRate");
                commonFunction.removeInputTipsByID("txtMoney");
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidDepositWay"));
                });
            };
            /**
             * 发货时间选择
             * @param deliveryType
             */
            creativepresale.prototype.btnDeliveryType = function (deliveryType) {
                var self = creativepresaleself;
                self.saveEntity.DeliveryType = deliveryType;
                if (deliveryType == 1) {
                    self.deliveryTypeDate = "";
                }
                else {
                    self.deliveryTypeDay = "";
                }
                commonFunction.removeInputTipsByID("hidDeliveryTypeDay");
                commonFunction.removeDomTipsByID("elDeliveryTypeDate");
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidDeliveryType"));
                });
            };
            /**
             * 单选框选择
             * @param key 选中的key
             * @param tag 标记
             */
            creativepresale.prototype.btnRadio = function (key, tag) {
                var self = creativepresaleself;
                self.saveEntity[tag] = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                });
            };
            /**
             * 时间选择
             * @param tagName
             */
            creativepresale.prototype.btnChangeTime = function (tagName) {
                Vue.nextTick(function () {
                    $("#" + tagName).validate();
                });
            };
            /**
             * 保存
             */
            creativepresale.prototype.btnSave = function () {
                var self = creativepresaleself;
                if (!$("#tbCreativePresale").validate()) {
                    return;
                }
                if (!self.isSave) {
                    if (self.saveEntity.DepositWay == 1) {
                        self.saveEntity.DepositPrice = parseFloat(self.depositWayRate);
                    }
                    else {
                        self.saveEntity.DepositPrice = parseFloat(self.depositWayMoney);
                    }
                    if (self.balance[0] < self.deposit[1]) {
                        Dialog.AlertTime("尾款支付时间不得早于定金支付时间", 8, 2000);
                        return;
                    }
                    self.saveEntity.DepositBeginDate = commonFunction.dateToReplyAll(self.deposit[0]);
                    self.saveEntity.DepositEndDate = commonFunction.dateToReplyAll(self.deposit[1]);
                    self.saveEntity.BalanceBeginDate = commonFunction.dateToReplyAll(self.balance[0]);
                    self.saveEntity.BalanceEndDate = commonFunction.dateToReplyAll(self.balance[1]);
                    self.saveEntity.LimitNum = parseInt(self.limitNum);
                    if (self.saveEntity.DeliveryType == 1) {
                        self.saveEntity.DeliveryDate = commonFunction.dateToReplyAll(self.deliveryTypeDate);
                    }
                    else {
                        self.saveEntity.DeliveryDay = parseInt(self.deliveryTypeDay);
                    }
                    if (self.saveEntity.DepositWay == 1) {
                        self.saveEntity.DepositPrice = parseFloat(self.depositWayRate);
                    }
                    else {
                        self.saveEntity.DepositPrice = parseFloat(self.depositWayMoney);
                    }
                    self.action("/updateCreativePreSaleInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            creativepresale.prototype.on_updateCreativePreSaleInfo = function (data) {
                var self = creativepresaleself;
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
            creativepresale.prototype.btnReturn = function () {
                var self = creativepresaleself;
                window.location.href = "creativeproduct.html?innovationType=" + ap.common.commonenum.InnovationType.预售;
            };
            return creativepresale;
        }(ap.core.page));
        ruralcommerce.creativepresale = creativepresale;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var creativepresaleself = new allpassdcsc.ruralcommerce.creativepresale("../workers/creativebll.js");
