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
        var deliverylogistics = /** @class */ (function (_super) {
            __extends(deliverylogistics, _super);
            function deliverylogistics(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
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
                _this.specialRequireList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            deliverylogistics.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            deliverylogistics.prototype.renderData = function () {
                var self = deliverylogisticsself;
                self.specialRequireList = commonFunction.enumArrayValue(ap.common.commonenum.SpecialRequire, "", 0);
                self.action("/getOrderProductInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            deliverylogistics.prototype.initAtComplete = function () {
                var self = deliverylogisticsself;
            };
            /*初始化动态数据*/
            deliverylogistics.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            deliverylogistics.prototype.on_getOrderProductInfo = function (data) {
                var self = deliverylogisticsself;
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
                    if (obj.SpecialRequire != null && obj.SpecialRequire != "") {
                        self.saveEntity.SpecialRequire = obj.SpecialRequire + ",";
                    }
                }
            };
            /**
             * 选品特殊要求-选择
             * @param value
             */
            deliverylogistics.prototype.btnCheck = function (value) {
                var self = deliverylogisticsself;
                self.saveEntity.SpecialRequire = commonFunction.getMultipleChoiceResult(self.saveEntity.SpecialRequire, value);
                Vue.nextTick(function () {
                    $("#hidSpecialRequire").validate();
                });
            };
            /**
             * 物流设置
             * @param value
             */
            deliverylogistics.prototype.btnDelivery = function (value) {
                var self = deliverylogisticsself;
                self.saveEntity.Delivery = value;
            };
            /**
             * 承诺送达时间
             * @param key 承诺送达时间key值
             */
            deliverylogistics.prototype.bindDeliveryTime = function (key) {
                return ap.common.commonenum.DeliveryTime[key];
            };
            /**
             * 上一步
             */
            deliverylogistics.prototype.btnBefore = function () {
                var self = deliverylogisticsself;
                window.location.href = "delivery.html?productID=" + self.productID + "&orderID=" + self.orderID;
            };
            /**
             * 确定
             */
            deliverylogistics.prototype.btnComfrim = function () {
                var self = deliverylogisticsself;
                if (self.saveEntity.Delivery == 0 && self.saveEntity.Delivery == "") {
                    Dialog.Alert("请选择快递服务", 8);
                    return;
                }
                if (!$("#tableform2").validate()) {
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
            deliverylogistics.prototype.on_updateOrderInfo = function (data) {
                var self = deliverylogisticsself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "deliverysend.html?productID=" + self.productID + "&orderID=" + self.orderID;
                    }, 1500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return deliverylogistics;
        }(ap.core.page));
        ruralcommerce.deliverylogistics = deliverylogistics;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var deliverylogisticsself = new allpassdcsc.ruralcommerce.deliverylogistics("../workers/orderbll.js");
