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
        var deliverysend = /** @class */ (function (_super) {
            __extends(deliverysend, _super);
            function deliverysend(businessName) {
                var _this = _super.call(this, businessName) || this;
                // private cancelBtn: ap.ui.widget.button;
                // private butSave: ap.ui.widget.button;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.isSave = false;
                _this.deliveryName = "";
                _this.warehouseName = "";
                _this.searchEntity = {
                    productID: _this.productID,
                    orderID: _this.orderID
                };
                _this.productInfo = {
                    ProductTitle: "",
                    ProductImg: "",
                    OrderNum: "",
                    DeliveryTime: "",
                    Promise: "",
                    ReceiveAddress: ""
                };
                _this.saveEntity = {
                    OrderSendID: acbbTips.GetValue("EmptyGUID"),
                    OrderID: _this.orderID,
                    ProductID: _this.productID,
                    WarehouseSearch: "",
                    Warehouse: 0,
                    Delivery: 0,
                    SpecialRequire: "",
                    IsSend: 2,
                    ExperimentID: loginEntity.experimentID,
                    IndustryName: loginEntity.examinationName
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            deliverysend.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            deliverysend.prototype.renderData = function () {
                var self = deliverysendself;
                self.action("/getOrderProductInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            deliverysend.prototype.initAtComplete = function () {
                var self = deliverysendself;
            };
            /*初始化动态数据*/
            deliverysend.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            deliverysend.prototype.on_getOrderProductInfo = function (data) {
                var self = deliverysendself;
                if (data.length > 0) {
                    var obj = data[0];
                    self.productInfo.DeliveryTime = obj.DeliveryTime;
                    self.productInfo.ProductImg = obj.ProductImg;
                    self.productInfo.ProductTitle = obj.ProductTitle;
                    self.productInfo.OrderNum = obj.OrderNum;
                    self.productInfo.Promise = obj.Promise;
                    self.productInfo.ReceiveAddress = obj.ReceiveAddress;
                    self.saveEntity.Delivery = obj.Delivery;
                    self.saveEntity.IsSend = obj.IsSend;
                    self.saveEntity.WarehouseSearch = obj.WarehouseSearch;
                    self.saveEntity.Warehouse = obj.Warehouse;
                    self.saveEntity.SpecialRequire = obj.SpecialRequire;
                    self.deliveryName = ap.common.commonenum.Delivery[obj.Delivery];
                    self.warehouseName = ap.common.commonenum.Warehouse[obj.Warehouse];
                }
            };
            /**
             * 承诺送达时间
             * @param key 承诺送达时间key值
             */
            deliverysend.prototype.bindDeliveryTime = function (key) {
                return ap.common.commonenum.DeliveryTime[key];
            };
            /**
             * 上一步
             */
            deliverysend.prototype.btnBefore = function () {
                var self = deliverysendself;
                window.location.href = "deliverylogistics.html?productID=" + self.productID + "&orderID=" + self.orderID;
            };
            /**
             * 确定
             */
            deliverysend.prototype.btnComfrim = function () {
                var self = deliverysendself;
                if (!$("#tableform3").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    //1代表是
                    self.saveEntity.IsSend = 1;
                    self.action("/updateOrderInfo/saveEntity");
                }
            };
            /**
             * 确定-回调
             * @param data
             */
            deliverysend.prototype.on_updateOrderInfo = function (data) {
                var self = deliverysendself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.Dialog.Close();
                    }, 1500);
                    window.parent["orderlistself"].reloadDelivery();
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return deliverysend;
        }(ap.core.page));
        ruralcommerce.deliverysend = deliverysend;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var deliverysendself = new allpassdcsc.ruralcommerce.deliverysend("../workers/orderbll.js");
