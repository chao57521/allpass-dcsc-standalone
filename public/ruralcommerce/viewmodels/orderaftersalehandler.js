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
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var orderaftersalehandler = /** @class */ (function (_super) {
            __extends(orderaftersalehandler, _super);
            function orderaftersalehandler(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.orderAfterSaleID = new ap.scripts.common.acbbcommon().getQueryString("orderAfterSaleID");
                _this.handlerResultList = [];
                _this.referenceList = [];
                _this.isSave = false;
                _this.saveEntity = {
                    OrderAfterSaleID: _this.orderAfterSaleID,
                    AfterSaleDataID: "",
                    ProductID: _this.productID,
                    ApplyReviewType: "",
                    ApplyReviewReason: "",
                    HandlerResult: "",
                    AfterSaleMessage: "",
                    Reference: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.applyReason = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            orderaftersalehandler.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                self.selMessage = new ap.ui.widget.select("selMessage");
            };
            /*初始化静态数据*/
            orderaftersalehandler.prototype.renderData = function () {
                var self = this;
                self.referenceList = commonFunction.enumArrayValue(ap.common.commonenum.Reference, "", 0);
                self.handlerResultList = commonFunction.enumArrayValue(ap.common.commonenum.HandlerResult, "", 0);
                self.selMessage.options = commonFunction.enumToOptions(ap.common.commonenum.AfterSaleMessage, "");
                self.action("/getOrderSaleAterInfo/" + self.orderAfterSaleID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            orderaftersalehandler.prototype.initAtComplete = function () {
                var self = orderaftersalehandlerself;
            };
            /*初始化动态数据*/
            orderaftersalehandler.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            orderaftersalehandler.prototype.on_getOrderSaleAterInfo = function (data) {
                var self = orderaftersalehandlerself;
                if (data != null && data != "") {
                    self.saveEntity.ApplyReviewType = data.ApplyReviewType;
                    self.saveEntity.ApplyReviewReason = data.ApplyReviewReason;
                    self.saveEntity.HandlerResult = data.HandlerResult;
                    self.saveEntity.AfterSaleMessage = data.AfterSaleMessage;
                    self.saveEntity.Reference = data.Reference;
                    if (data.AfterSaleMessage != null && data.AfterSaleMessage != "") {
                        self.selMessage.text = data.AfterSaleMessage;
                        self.selMessage.value = ap.common.commonenum.AfterSaleMessage[data.AfterSaleMessage];
                    }
                    else {
                        self.selMessage.text = "请选择";
                    }
                    self.applyReason = data.ApplyReason;
                }
                else {
                    self.selMessage.text = "请选择";
                }
            };
            /**
             * 申请审核
             * @param text
             */
            orderaftersalehandler.prototype.btnApplyReviewType = function (text) {
                var self = orderaftersalehandlerself;
                self.saveEntity.ApplyReviewType = text;
                if (self.saveEntity.ApplyReviewType == "审核通过") {
                    self.saveEntity.ApplyReviewReason = "";
                }
                commonFunction.removeDomTipsByID("txtApplyReviewReason");
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidApplyReviewType"));
                });
            };
            /**
            * 单选框选择
            * @param key 选中的key
            * @param tag 标记
            */
            orderaftersalehandler.prototype.btnRadio = function (key, tag) {
                var self = orderaftersalehandlerself;
                self.saveEntity[tag] = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                });
            };
            /**
            * 信息引用-选择
            * @param value
            */
            orderaftersalehandler.prototype.btnCheck = function (value) {
                var self = orderaftersalehandlerself;
                if (self.saveEntity.Reference.indexOf(value) < 0) {
                    self.saveEntity.Reference += value + ',';
                }
                else {
                    self.saveEntity.Reference = self.saveEntity.Reference.replace(value + ',', '');
                }
                Vue.nextTick(function () {
                    $("#hidReference").validate();
                });
            };
            /**
             * 售后留言
             */
            orderaftersalehandler.prototype.btnAfterSaleMessage = function () {
                var self = orderaftersalehandlerself;
                self.saveEntity.AfterSaleMessage = self.selMessage.text;
                Vue.nextTick(function () {
                    $("#hidAfterSaleMessage").validate();
                });
            };
            /**
             * 保存
             */
            orderaftersalehandler.prototype.btnConfirm = function () {
                var self = orderaftersalehandlerself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateSaleAfterInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            orderaftersalehandler.prototype.on_updateSaleAfterInfo = function (data) {
                var self = orderaftersalehandlerself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    window.parent["orderaftersaleself"].bindReload();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 1500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            /**
             * 关闭
             */
            orderaftersalehandler.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            return orderaftersalehandler;
        }(ap.core.page));
        ruralcommerce.orderaftersalehandler = orderaftersalehandler;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var orderaftersalehandlerself = new allpassdcsc.ruralcommerce.orderaftersalehandler("../workers/orderbll.js");
