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
        var creativemarket = /** @class */ (function (_super) {
            __extends(creativemarket, _super);
            function creativemarket(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.marketList = [
                    { MarketType: 1, MarketTypetext: "拼团", Url: "fullreduce.html", BasicMarketingID: "", Icon: "iconfont icon-tuangou", Info: "对特定商品设置低价让利，给出低于零售价的团购折扣价" },
                    { MarketType: 2, MarketTypetext: "预售", Url: "coupon.html", BasicMarketingID: "", Icon: "iconfont icon-yushou", Info: "提前发布农产品销售信息，制定销售流程" },
                    { MarketType: 3, MarketTypetext: "周期购", Url: "fullreturn.html", BasicMarketingID: "", Icon: "iconfont icon-shijianzhouqi", Info: "买家一次支付，商家多次发货，进行周期性配送" },
                    { MarketType: 4, MarketTypetext: "众筹", Url: "limitpurchase.html", BasicMarketingID: "", Icon: "iconfont icon-019-donation", Info: "消费者众筹资金，根据订单决定生产，给与消费者回报" }
                ];
                _this.innovationTypes = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            creativemarket.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            creativemarket.prototype.renderData = function () {
                var self = creativemarketself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.创意营销;
                //这个功能不要了，注释掉；以防哪天又要了
                // self.action("/getCreativeInnovationType/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            creativemarket.prototype.initAtComplete = function () {
                var self = creativemarketself;
            };
            /*初始化动态数据*/
            creativemarket.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询-回调
             * @param data
             */
            creativemarket.prototype.on_getCreativeInnovationType = function (data) {
                var self = creativemarketself;
                if (data != null && data != "") {
                    self.innovationTypes = data;
                }
            };
            /**
             * 页面跳转
             * @param innovationType
             */
            creativemarket.prototype.btnGotoProcut = function (innovationType) {
                window.location.href = "creativeproduct.html?innovationType=" + innovationType;
            };
            return creativemarket;
        }(ap.core.page));
        ruralcommerce.creativemarket = creativemarket;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var creativemarketself = new allpassdcsc.ruralcommerce.creativemarket("../workers/creativebll.js");
