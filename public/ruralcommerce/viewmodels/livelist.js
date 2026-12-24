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
        var livelist = /** @class */ (function (_super) {
            __extends(livelist, _super);
            function livelist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.livePlanList = [];
                _this.isRender = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            livelist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            livelist.prototype.renderData = function () {
                var self = livelistself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.直播推广;
                self.action("/getLivePromotionList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            livelist.prototype.initAtComplete = function () {
                var self = livelistself;
            };
            /*初始化动态数据*/
            livelist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            livelist.prototype.addProductClick = function () {
                Dialog.Iframe("选择活动商品", 600, 400, 'productedit.html');
            };
            /**
             * 查询回调
             * @param data
             */
            livelist.prototype.on_getLivePromotionList = function (data) {
                var self = livelistself;
                self.isRender = true;
                self.livePlanList = data;
            };
            /**
             * 绑定直播日期
             * @param item
             */
            livelist.prototype.bindDate = function (item) {
                return commonFunction.stringDateToReplyDateHs(item.LiveBeginDate) + "~" + commonFunction.stringDateToReplyDateHs(item.LiveEndDate);
            };
            /**
             * 编辑
             * @param livePromotionID 直播推广编号
             */
            livelist.prototype.btnEdit = function (livePromotionID) {
                window.location.href = "liveedit.html?livePromotionID=" + livePromotionID;
            };
            return livelist;
        }(ap.core.page));
        ruralcommerce.livelist = livelist;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var livelistself = new allpassdcsc.ruralcommerce.livelist("../workers/shopbll.js");
