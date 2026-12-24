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
        var basicpromo = /** @class */ (function (_super) {
            __extends(basicpromo, _super);
            function basicpromo(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.marketList = [
                    { MarketType: 1, MarketTypetext: "店铺满减", Url: "fullreducelist.html", BasicMarketingID: "", Icon: "iconfont icon-dingdanmanjian", Info: "消费者在店铺内购买指定商品，买满一定金额后，合并下单享立减优惠" },
                    { MarketType: 2, MarketTypetext: "优惠券", Url: "coupon.html", BasicMarketingID: "", Icon: "iconfont icon-youhuiquan1", Info: "支持添加多种优惠券类型" },
                    { MarketType: 3, MarketTypetext: "跨店满返", Url: "fullreturnlist.html", BasicMarketingID: "", Icon: "iconfont icon-jinqian-fanli", Info: "用户买满门槛返平台券" },
                    { MarketType: 4, MarketTypetext: "限时限量购", Url: "limitpurchase.html", BasicMarketingID: "", Icon: "iconfont icon-xianshitejia", Info: "商品低价促销，打造爆款" }
                ];
                _this.searchEntity = {
                    marketType: 0,
                    couponType: 0,
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            basicpromo.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            basicpromo.prototype.renderData = function () {
                var self = basicpromoself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.基础促销;
                // self.action("/getBasicMarketingList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            basicpromo.prototype.initAtComplete = function () {
                var self = basicpromoself;
            };
            /*初始化动态数据*/
            basicpromo.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            basicpromo.prototype.on_getBasicMarketingList = function (data) {
                var self = basicpromoself;
                data.forEach(function (item) {
                    if (item.MarketType != ap.common.commonenum.MarketType.优惠券) {
                        self.marketList[item.MarketType - 1].BasicMarketingID = item.BasicMarketingID;
                    }
                });
            };
            /**
             * 重新创建（编辑）
             * @param url 跳转
             */
            basicpromo.prototype.btnCreat = function (url) {
                var self = basicpromoself;
                window.location.href = url;
                // window.location.href = url + "?basicMarketingID=" + basicMarketingID;
            };
            return basicpromo;
        }(ap.core.page));
        ruralcommerce.basicpromo = basicpromo;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var basicpromoself = new allpasshve.ruralcommerce.basicpromo("../workers/shopbll.js");
