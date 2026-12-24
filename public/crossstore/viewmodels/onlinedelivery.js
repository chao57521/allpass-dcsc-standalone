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
        var onlinedelivery = /** @class */ (function (_super) {
            __extends(onlinedelivery, _super);
            function onlinedelivery(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.deliveryList = [
                    { id: 1, logWay: "e邮宝", effectDelay: "20-40天", freight: "89.00" },
                    { id: 2, logWay: "EMS", effectDelay: "20-40天", freight: "114.00" },
                    { id: 3, logWay: "FedEX", effectDelay: "7-15天", freight: "126.15" },
                    { id: 4, logWay: "UPS", effectDelay: "7-15天", freight: "95.31" },
                    { id: 5, logWay: "TNT", effectDelay: "7-15天", freight: "291.48" }
                ];
                _this.resendInfo = {
                    SendAddress: "",
                    RecivedAddress: "",
                    Weight: ""
                };
                _this.saveEntity = {
                    OrderManageID: acbbTips.GetValue("EmptyGUID"),
                    OrderID: _this.orderID,
                    HandleWay: ap.common.commonenum.CorssStoreOrderStatus.发货,
                    HandleInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.orderNum = "";
                _this.isSave = false;
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    orderID: _this.orderID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            onlinedelivery.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            onlinedelivery.prototype.renderData = function () {
                var self = this;
                self.action("/getDicCrossOrder/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            onlinedelivery.prototype.initAtComplete = function () {
                var self = onlinedeliveryself;
            };
            /*初始化动态数据*/
            onlinedelivery.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            onlinedelivery.prototype.on_getDicCrossOrder = function (data) {
                var self = onlinedeliveryself;
                if (data.BasicOrderInfo != null && data.BasicOrderInfo != "") {
                    self.resendInfo = JSON.parse(data.BasicOrderInfo.ResendInfo);
                    self.orderNum = data.BasicOrderInfo.OrderNum;
                }
                if (data.CrossStoreOrderInfo != null && data.CrossStoreOrderInfo != "") {
                    var obj = data.CrossStoreOrderInfo;
                    self.saveEntity.OrderManageID = obj.OrderManageID;
                    self.saveEntity.HandleInfo = obj.HandleInfo;
                }
            };
            /**
             * 寄送方式-选择
             * @param data
             */
            onlinedelivery.prototype.btnRadio = function (value) {
                var self = onlinedeliveryself;
                self.saveEntity.HandleInfo = value;
            };
            /**
             * 取消
             */
            onlinedelivery.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            onlinedelivery.prototype.btnConfirm = function () {
                var self = onlinedeliveryself;
                if (self.saveEntity.HandleInfo == "") {
                    Dialog.Alert("请选择寄送方式", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateOrderInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            onlinedelivery.prototype.on_updateOrderInfo = function (data) {
                var self = onlinedeliveryself;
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
            return onlinedelivery;
        }(ap.core.page));
        crossstore.onlinedelivery = onlinedelivery;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var onlinedeliveryself = new allpassdcsc.crossstore.onlinedelivery("../workers/orderbll.js");
