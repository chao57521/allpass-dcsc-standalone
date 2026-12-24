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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var cancelorder = /** @class */ (function (_super) {
            __extends(cancelorder, _super);
            function cancelorder(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.applyType = 0;
                _this.applyReason = "";
                _this.saveEntity = {
                    OrderManageID: acbbTips.GetValue("EmptyGUID"),
                    OrderID: _this.orderID,
                    HandleWay: ap.common.commonenum.CorssStoreOrderStatus.发货,
                    HandleInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.isSave = false;
                _this.resendInfo = {
                    CancelReason: "",
                    SendStatus: ""
                };
                _this.orderStatus = "";
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    orderID: _this.orderID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            cancelorder.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            cancelorder.prototype.renderData = function () {
                var self = this;
                self.action("/getDicCrossOrder/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            cancelorder.prototype.initAtComplete = function () {
                var self = cancelorderself;
            };
            /*初始化动态数据*/
            cancelorder.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            cancelorder.prototype.on_getDicCrossOrder = function (data) {
                var self = cancelorderself;
                if (data.BasicOrderInfo != null && data.BasicOrderInfo != "") {
                    self.resendInfo = JSON.parse(data.BasicOrderInfo.ResendInfo);
                    self.orderStatus = data.BasicOrderInfo.OrderStatus;
                }
                if (data.CrossStoreOrderInfo != null && data.CrossStoreOrderInfo != "") {
                    var obj = data.CrossStoreOrderInfo;
                    self.saveEntity.OrderManageID = obj.OrderManageID;
                    var handleInfo = JSON.parse(obj.HandleInfo);
                    self.applyType = handleInfo.ApplyType;
                    self.applyReason = handleInfo.ApplyReason;
                }
            };
            /**
             * 选中
             * @param index
             */
            cancelorder.prototype.btnRadio = function (index) {
                var self = cancelorderself;
                self.applyType = index;
                commonFunction.removeAllDomTips();
            };
            /**
             * 取消
             */
            cancelorder.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            cancelorder.prototype.btnConfirm = function () {
                var self = cancelorderself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.HandleInfo = JSON.stringify({ "ApplyType": self.applyType, "ApplyReason": self.applyReason });
                    self.action("/updateOrderInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            cancelorder.prototype.on_updateOrderInfo = function (data) {
                var self = cancelorderself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["crossordermanageself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return cancelorder;
        }(ap.core.page));
        crossstore.cancelorder = cancelorder;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var cancelorderself = new allpassdcsc.crossstore.cancelorder("../workers/orderbll.js");
