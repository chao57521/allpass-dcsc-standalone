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
    var logistic;
    (function (logistic) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var expresspickup = /** @class */ (function (_super) {
            __extends(expresspickup, _super);
            function expresspickup(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.expressList = [];
                _this.isRender = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            expresspickup.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            expresspickup.prototype.renderData = function () {
                var self = expresspickupself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                self.menu.options = commonFunction.GetLogisticExpressMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticExpressMenu.快递取件;
                self.action("/getLogisticPlickUpList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            expresspickup.prototype.initAtComplete = function () {
                var self = expresspickupself;
            };
            /*初始化动态数据*/
            expresspickup.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            expresspickup.prototype.on_getLogisticPlickUpList = function (data) {
                var self = expresspickupself;
                self.expressList = data;
                self.isRender = true;
            };
            /**
             * 子页面回调
             */
            expresspickup.prototype.reLoadList = function () {
                var self = expresspickupself;
                self.action("/getLogisticPlickUpList/" + loginEntity.experimentID);
            };
            /**
             * 预约时间
             * @param value
             */
            expresspickup.prototype.bindAppointmentTime = function (value) {
                return commonFunction.stringDateToReplyDateHs(value);
            };
            /**
             * 点击分配快递员
             * @param pickUpID 取件编号
             */
            expresspickup.prototype.btnAllocate = function (pickUpID) {
                Dialog.Iframe("快递员列表", 700, 500, 'courierlist.html?pickUpID=' + pickUpID);
            };
            return expresspickup;
        }(ap.core.page));
        logistic.expresspickup = expresspickup;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var expresspickupself = new allpassdcsc.logistic.expresspickup("../workers/logisticexpressbll.js");
