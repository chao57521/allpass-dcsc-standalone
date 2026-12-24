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
        var disputeresolute = /** @class */ (function (_super) {
            __extends(disputeresolute, _super);
            function disputeresolute(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.saveEntity = {
                    OrderManageID: acbbTips.GetValue("EmptyGUID"),
                    OrderID: _this.orderID,
                    HandleWay: ap.common.commonenum.CorssStoreOrderStatus.发货,
                    HandleInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.isSave = false;
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    orderID: _this.orderID
                };
                _this.disputeInfo = {
                    DisputeType: "",
                    DisputeReason: "",
                    DisputePrice: ""
                };
                _this.orderStatus = "";
                _this.operationInfo = {
                    ReplayContent: "",
                    Disbute: ""
                };
                _this.applyType = "";
                _this.applyReason = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            disputeresolute.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            disputeresolute.prototype.renderData = function () {
                var self = this;
                self.action("/getDicCrossOrder/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            disputeresolute.prototype.initAtComplete = function () {
                var self = disputeresoluteself;
            };
            /*初始化动态数据*/
            disputeresolute.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            disputeresolute.prototype.on_getDicCrossOrder = function (data) {
                var self = disputeresoluteself;
                if (data.BasicOrderInfo != null && data.BasicOrderInfo != "") {
                    self.disputeInfo = JSON.parse(data.BasicOrderInfo.Dispute);
                    self.orderStatus = data.BasicOrderInfo.OrderStatus;
                }
                if (data.CrossStoreOrderInfo != null && data.CrossStoreOrderInfo != "") {
                    var obj = data.CrossStoreOrderInfo;
                    self.saveEntity.OrderManageID = obj.OrderManageID;
                    self.operationInfo = JSON.parse(obj.HandleInfo);
                    if (self.operationInfo.Disbute != null && self.operationInfo.Disbute != "") {
                        var tempDisputeHanlder = JSON.parse(self.operationInfo.Disbute);
                        self.applyType = tempDisputeHanlder.ApplyType;
                        self.applyReason = tempDisputeHanlder.ApplyReason;
                    }
                }
            };
            /**
             * 选中
             * @param value
             */
            disputeresolute.prototype.btnRadio = function (value) {
                var self = disputeresoluteself;
                self.applyType = value;
                commonFunction.removeAllDomTips();
            };
            /**
             * 取消
             */
            disputeresolute.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            disputeresolute.prototype.btnConfirm = function () {
                var self = disputeresoluteself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.operationInfo.Disbute = JSON.stringify({ "ApplyType": self.applyType, "ApplyReason": self.applyReason });
                    self.saveEntity.HandleInfo = JSON.stringify(self.operationInfo);
                    self.action("/updateOrderInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            disputeresolute.prototype.on_updateOrderInfo = function (data) {
                var self = disputeresoluteself;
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
            return disputeresolute;
        }(ap.core.page));
        crossstore.disputeresolute = disputeresolute;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var disputeresoluteself = new allpassdcsc.crossstore.disputeresolute("../workers/orderbll.js");
