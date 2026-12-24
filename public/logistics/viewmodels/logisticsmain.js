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
        var logisticsmain = /** @class */ (function (_super) {
            __extends(logisticsmain, _super);
            function logisticsmain(businessName) {
                return _super.call(this, businessName) || this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            logisticsmain.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            logisticsmain.prototype.renderData = function () {
                var self = logisticsmainself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            logisticsmain.prototype.initAtComplete = function () {
                var self = logisticsmainself;
            };
            /*初始化动态数据*/
            logisticsmain.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            // public submitTipTClick() {
            //     Dialog.Confirm('提示', 500, 200, '确定要提交这个任务？','是','是，进入下一个任务',function(){},function(){
            //         window.location.href='logisticsmain.html'
            //       },8);
            // }
            logisticsmain.prototype.deliveryClick = function () {
                Dialog.Iframe("线上发货", 800, 600, 'onlinedelivery.html');
            };
            logisticsmain.prototype.contactClick = function () {
                Dialog.Iframe("联系买家", 800, 600, 'contactbuyer.html');
            };
            logisticsmain.prototype.disputeClick = function () {
                Dialog.Iframe("纠纷处理", 600, 400, 'disputeresolute.html');
            };
            return logisticsmain;
        }(ap.core.page));
        logistic.logisticsmain = logisticsmain;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var logisticsmainself = new allpassdcsc.logistic.logisticsmain("");
