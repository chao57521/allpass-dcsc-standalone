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
        var creativecyclepurchase = /** @class */ (function (_super) {
            __extends(creativecyclepurchase, _super);
            function creativecyclepurchase(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.deliveryModeList = [];
                _this.isSave = false;
                _this.payDay = "";
                _this.payTime = "";
                _this.deferredDay = "";
                _this.deferredNum = "";
                _this.limitNum = "";
                _this.freighPrice = "";
                _this.freighPost = "";
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    productID: _this.productID
                };
                _this.saveEntity = {
                    CyclePurchaseID: acbbTips.GetValue("EmptyGUID"),
                    ProductID: _this.productID,
                    DeliveryCycle: 0,
                    Cycle: "",
                    DeliveryMode: "",
                    PayDay: 0,
                    PayTime: 0,
                    DeferredDay: 0,
                    DeferredType: 0,
                    DeferredNum: 0,
                    LimitNum: 0,
                    FreighType: 0,
                    FreighPrice: 0,
                    FreighPost: 0,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            creativecyclepurchase.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            creativecyclepurchase.prototype.renderData = function () {
                var self = creativecyclepurchaseself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.创意营销;
                self.deliveryModeList = commonFunction.enumArrayValue(ap.common.commonenum.DeliveryMode, "", 0);
                self.action("/getCreativeCyclePurchase/searchEntity/");
            };
            /**
             * 查询-回调
             * @param data
             */
            creativecyclepurchase.prototype.on_getCreativeCyclePurchase = function (data) {
                var self = creativecyclepurchaseself;
                if (data != null && data != "") {
                    self.saveEntity = data;
                    self.saveEntity.DeliveryMode = self.saveEntity.DeliveryMode + ",";
                    //if (self.saveEntity.DeliveryCycle == 4) {
                    //  self.saveEntity.Cycle = commonFunction.dateparse(self.saveEntity.Cycle);
                    //}
                    self.payDay = self.saveEntity.PayDay;
                    self.payTime = self.saveEntity.PayTime;
                    self.deferredDay = self.saveEntity.DeferredDay;
                    if (self.saveEntity.DeferredType == 1) {
                        self.deferredNum = self.saveEntity.DeferredNum;
                    }
                    self.limitNum = self.saveEntity.LimitNum;
                    if (self.saveEntity.FreighType == 1) {
                        self.freighPrice = self.saveEntity.FreighPrice;
                    }
                    else {
                        self.freighPost = self.saveEntity.FreighPost;
                    }
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            creativecyclepurchase.prototype.initAtComplete = function () {
                var self = creativecyclepurchaseself;
            };
            /*初始化动态数据*/
            creativecyclepurchase.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            creativecyclepurchase.prototype.addProductClick = function () {
                Dialog.Iframe("选择活动商品", 600, 400, 'productedit.html');
            };
            creativecyclepurchase.prototype.handleChange = function (value) {
                console.log(value);
            };
            /**
             * 配送周期
             * @param deliveryCycle
             */
            creativecyclepurchase.prototype.btnDeliveryCycle = function (deliveryCycle) {
                var self = creativecyclepurchaseself;
                self.saveEntity.DeliveryCycle = deliveryCycle;
                if (deliveryCycle != 4) {
                    self.saveEntity.Cycle = "";
                }
                commonFunction.removeDomTipsByID("elDeliveryTypeDate");
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidDeliveryCycle"));
                });
            };
            /**
             * 选品维度-选择
             * @param value
             */
            creativecyclepurchase.prototype.btnCheck = function (value) {
                var self = creativecyclepurchaseself;
                if (self.saveEntity.DeliveryMode.indexOf(value) < 0) {
                    self.saveEntity.DeliveryMode += value + ',';
                }
                else {
                    self.saveEntity.DeliveryMode = self.saveEntity.DeliveryMode.replace(value + ',', '');
                }
                Vue.nextTick(function () {
                    $("#hidDeliveryMode").validate();
                });
            };
            /**
             * 顺延次数 类型
             * @param value
             */
            creativecyclepurchase.prototype.btnDeferredType = function (value) {
                var self = creativecyclepurchaseself;
                self.saveEntity.DeferredType = value;
                commonFunction.removeInputTipsByID("txtDeferredNum");
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidDeferredType"));
                });
            };
            creativecyclepurchase.prototype.btnFreighType = function (value) {
                var self = creativecyclepurchaseself;
                self.saveEntity.FreighType = value;
                if (value == 1) {
                    self.freighPost = "";
                }
                else {
                    self.freighPrice = "";
                }
                commonFunction.removeInputTipsByID("txtFreighPrice");
                commonFunction.removeDomTipsByID("elFreighPost");
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidFreighType"));
                });
            };
            /**
             * 时间选择
             * @param tagName
             */
            creativecyclepurchase.prototype.btnChangeTime = function (tagName) {
                Vue.nextTick(function () {
                    $("#" + tagName).validate();
                });
            };
            /**
             * 保存
             */
            creativecyclepurchase.prototype.btnSave = function () {
                var self = creativecyclepurchaseself;
                if (!$("#tbCreativeCycle").validate()) {
                    return;
                }
                if (!self.isSave) {
                    // if (self.saveEntity.DeliveryCycle == 4) {
                    //     self.saveEntity.Cycle = commonFunction.dateToReplyAll(self.saveEntity.Cycle);
                    // }
                    //提前支付
                    self.saveEntity.PayDay = parseInt(self.payDay);
                    self.saveEntity.PayTime = parseInt(self.payTime);
                    //顺延时效
                    self.saveEntity.DeferredDay = parseInt(self.deferredDay);
                    //顺延次数
                    if (self.saveEntity.DeferredType == 1) {
                        self.saveEntity.DeferredNum = parseInt(self.deferredNum);
                    }
                    else {
                        self.saveEntity.DeferredNum = 0;
                    }
                    self.saveEntity.LimitNum = parseInt(self.limitNum);
                    //运费设置
                    if (self.saveEntity.FreighType == 1) {
                        self.saveEntity.FreighPrice = parseFloat(self.freighPrice);
                        self.saveEntity.FreighPost = 0;
                    }
                    else {
                        self.saveEntity.FreighPrice = 0;
                        self.saveEntity.FreighPost = parseInt(self.freighPost);
                    }
                    self.action("/updateCreativeCyclePurchaseInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            creativecyclepurchase.prototype.on_updateCreativeCyclePurchaseInfo = function (data) {
                var self = creativecyclepurchaseself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        self.btnReturn();
                    }, 1500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            /**
             * 返回
             */
            creativecyclepurchase.prototype.btnReturn = function () {
                var self = creativecyclepurchaseself;
                window.location.href = "creativeproduct.html?innovationType=" + ap.common.commonenum.InnovationType.周期购;
            };
            return creativecyclepurchase;
        }(ap.core.page));
        ruralcommerce.creativecyclepurchase = creativecyclepurchase;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var creativecyclepurchaseself = new allpassdcsc.ruralcommerce.creativecyclepurchase("../workers/creativebll.js");
