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
** 创建日期:
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var delivery = /** @class */ (function (_super) {
            __extends(delivery, _super);
            function delivery(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.isSearch = false;
                _this.isSave = false;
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
                _this.warehouse = [];
                _this.warehouseSelectList = [];
                _this.specialRequireList = [];
                _this.wareHouseA = [
                    { name: "前置仓A", range: 2 },
                    { name: "前置仓B", range: 5 },
                    { name: "前置仓C", range: 7 },
                    { name: "前置仓D", range: 14 }
                ];
                _this.wareHouseB = [
                    { name: "前置仓A", range: 4 },
                    { name: "前置仓B", range: 7 },
                    { name: "前置仓C", range: 11 },
                    { name: "前置仓D", range: 16 }
                ];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            delivery.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            delivery.prototype.renderData = function () {
                var self = deliveryself;
                self.warehouseSelectList = commonFunction.enumArrayValue(ap.common.commonenum.Warehouse, "", 0);
                self.action("/getOrderProductInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            delivery.prototype.initAtComplete = function () {
                var self = deliveryself;
            };
            /*初始化动态数据*/
            delivery.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            delivery.prototype.on_getOrderProductInfo = function (data) {
                var self = deliveryself;
                if (data.length > 0) {
                    var obj = data[0];
                    self.productInfo.DeliveryTime = obj.DeliveryTime;
                    self.productInfo.ProductImg = obj.ProductImg;
                    self.productInfo.ProductTitle = obj.ProductTitle;
                    self.productInfo.OrderNum = obj.OrderNum;
                    self.productInfo.Promise = obj.Promise;
                    self.productInfo.ReceiveAddress = obj.ReceiveAddress;
                    if (obj.Delivery != null && obj.Delivery != "") {
                        self.saveEntity.Delivery = obj.Delivery;
                    }
                    if (obj.IsSend != null && obj.IsSend != "") {
                        self.saveEntity.IsSend = obj.IsSend;
                    }
                    if (obj.WarehouseSearch != null && obj.WarehouseSearch != "") {
                        self.saveEntity.WarehouseSearch = obj.WarehouseSearch;
                        self.saveEntity.Warehouse = obj.Warehouse;
                        self.isSearch = true;
                    }
                    if (obj.SpecialRequire != null && obj.SpecialRequire != "") {
                        self.saveEntity.SpecialRequire = obj.SpecialRequire;
                    }
                    if (self.saveEntity.WarehouseSearch == self.productInfo.ReceiveAddress) {
                        self.warehouse = self.wareHouseA;
                    }
                    else {
                        self.warehouse = self.wareHouseB;
                    }
                }
            };
            /**
             * 承诺送达时间
             * @param key 承诺送达时间key值
             */
            delivery.prototype.bindDeliveryTime = function (key) {
                return ap.common.commonenum.DeliveryTime[key];
            };
            /**
             * 仓库查询
             */
            delivery.prototype.btnSearch = function () {
                var self = deliveryself;
                var tempInfo = self.saveEntity.WarehouseSearch.replace(/\s/g, '');
                if (tempInfo != '') {
                    self.isSearch = true;
                    if (self.saveEntity.WarehouseSearch == self.productInfo.ReceiveAddress) {
                        self.warehouse = self.wareHouseA;
                    }
                    else {
                        self.warehouse = self.wareHouseB;
                    }
                }
            };
            /**
            * 发货仓选择
            * @param key
            */
            delivery.prototype.btnWarehouse = function (key) {
                var self = deliveryself;
                self.saveEntity.Warehouse = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidWarehouse"));
                });
            };
            /**
             * 确定
             */
            delivery.prototype.btnComfrim = function () {
                var self = deliveryself;
                if (!$("#tableform1").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateOrderInfo/saveEntity");
                }
            };
            /**
             * 确定-回调
             * @param data
             */
            delivery.prototype.on_updateOrderInfo = function (data) {
                var self = deliveryself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "deliverylogistics.html?productID=" + self.productID + "&orderID=" + self.orderID;
                    }, 1500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return delivery;
        }(ap.core.page));
        ruralcommerce.delivery = delivery;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var deliveryself = new allpassdcsc.ruralcommerce.delivery("../workers/orderbll.js");
