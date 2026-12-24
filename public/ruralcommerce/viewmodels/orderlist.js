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
var allpasshve;
(function (allpasshve) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var orderlist = /** @class */ (function (_super) {
            __extends(orderlist, _super);
            function orderlist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.orderList = [];
                _this.isRender = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            orderlist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            orderlist.prototype.renderData = function () {
                var self = orderlistself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.订单发货;
                self.action("/getOrderList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            orderlist.prototype.initAtComplete = function () {
                var self = orderlistself;
            };
            /*初始化动态数据*/
            orderlist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            orderlist.prototype.on_getOrderList = function (data) {
                var self = orderlistself;
                self.orderList = data;
                self.isRender = true;
            };
            /**
             * 承诺送达时间
             * @param key 承诺送达时间key值
             */
            orderlist.prototype.bindDeliveryTime = function (key) {
                return ap.common.commonenum.DeliveryTime[key];
            };
            /**
             * 提取第一个价格
             * @param specification
             */
            orderlist.prototype.bindPriceFirst = function (specification) {
                try {
                    if (!specification) {
                        return "";
                    }
                    return JSON.parse(specification)[0].parameters[0].price;
                }
                catch (e) {
                    return '';
                }
            };
            /**
            * 获取商品图片
            * @param productImg
            */
            orderlist.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 回调
             */
            orderlist.prototype.reloadDelivery = function () {
                var self = orderlistself;
                self.action("/getOrderList/" + loginEntity.experimentID);
            };
            /**
             * 发货
             */
            orderlist.prototype.btnDelivery = function (productID, orderID) {
                var self = orderlistself;
                Dialog.Iframe6('发货', 800, 600, "delivery.html?productID=" + productID + "&orderID=" + orderID, 3, orderlistself.reloadDelivery);
                // Dialog.Iframe("发货", 800, 600, "delivery.html?productID=" + productID + "&orderID=" + orderID);
            };
            return orderlist;
        }(ap.core.page));
        ruralcommerce.orderlist = orderlist;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var orderlistself = new allpasshve.ruralcommerce.orderlist("../workers/orderbll.js");
