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
        var orderaftersale = /** @class */ (function (_super) {
            __extends(orderaftersale, _super);
            function orderaftersale(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.orderList = [];
                _this.isRender = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            orderaftersale.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            orderaftersale.prototype.renderData = function () {
                var self = orderaftersaleself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.售后订单;
                self.action("/getOrderSaleAfterList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            orderaftersale.prototype.initAtComplete = function () {
                var self = orderaftersaleself;
            };
            /*初始化动态数据*/
            orderaftersale.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 查询回调
            * @param data
            */
            orderaftersale.prototype.on_getOrderSaleAfterList = function (data) {
                var self = orderaftersaleself;
                self.orderList = data;
                self.isRender = true;
            };
            /**
             * 处理
             * @param orderAfterSaleID 售后处理编号
             */
            orderaftersale.prototype.btnHandle = function (orderAfterSaleID) {
                Dialog.Iframe("售后处理", 800, 400, 'orderaftersalehandler.html?orderAfterSaleID=' + orderAfterSaleID);
            };
            /**
             * 订单金额
             * @param specification 价格
             * @param orderNum 数量
             */
            orderaftersale.prototype.bindTotalPrice = function (specification, orderNum) {
                var self = orderaftersaleself;
                var perPrice = self.bindPriceFirst(specification);
                if (perPrice != "") {
                    return parseFloat(perPrice) * orderNum;
                }
            };
            /**
             * 提取第一个价格
             * @param specification
             */
            orderaftersale.prototype.bindPriceFirst = function (specification) {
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
            orderaftersale.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 重新加载
             */
            orderaftersale.prototype.bindReload = function () {
                var self = orderaftersaleself;
                self.action("/getOrderSaleAfterList/" + loginEntity.experimentID);
            };
            return orderaftersale;
        }(ap.core.page));
        ruralcommerce.orderaftersale = orderaftersale;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var orderaftersaleself = new allpassdcsc.ruralcommerce.orderaftersale("../workers/orderbll.js");
