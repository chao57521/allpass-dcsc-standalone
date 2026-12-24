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
        var deliverylogismanage = /** @class */ (function (_super) {
            __extends(deliverylogismanage, _super);
            function deliverylogismanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.expressList = [];
                _this.isSel = false;
                _this.cooperationLogistic = "";
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.deliveOrderID = "";
                _this.deliverID = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            deliverylogismanage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            deliverylogismanage.prototype.renderData = function () {
                var self = deliverylogismanageself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                self.menu.options = commonFunction.GetLogisticOrderMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticOrderMenu.发货物流管理;
                self.action("/getDeliverList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            deliverylogismanage.prototype.initAtComplete = function () {
                var self = deliverylogismanageself;
            };
            /*初始化动态数据*/
            deliverylogismanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            deliverylogismanage.prototype.on_getDeliverList = function (data) {
                var self = deliverylogismanageself;
                self.expressList = data.SendLogisticList;
                self.cooperationLogistic = data.CooperationLogistic;
            };
            /**
             * 重新加载列表
             */
            deliverylogismanage.prototype.reLoadList = function () {
                var self = deliverylogismanageself;
                self.action("/getDeliverList/searchEntity");
            };
            /**
             * 打印
             * @param deliveOrderID
             * @param deliverID
             */
            deliverylogismanage.prototype.btnPrit = function (deliveOrderID, deliverID) {
                var self = deliverylogismanageself;
                window.location.href = "printpickinglist.html?deliveOrderID=" + deliveOrderID + "&deliverID=" + deliverID;
            };
            /**
             * 包装
             * @param deliveOrderID
             * @param deliverID
             */
            deliverylogismanage.prototype.btnPackage = function (deliveOrderID, deliverID) {
                var self = deliverylogismanageself;
                Dialog.Iframe("包装", 800, 600, "package.html?deliveOrderID=" + deliveOrderID + "&deliverID=" + deliverID);
            };
            /**
             * 运费估算
             * @param deliveOrderID
             * @param deliverID
             */
            deliverylogismanage.prototype.btnReight = function (deliveOrderID, deliverID) {
                Dialog.Iframe("运费估算", 840, 440, "reightestimate.html?deliveOrderID=" + deliveOrderID + "&deliverID=" + deliverID);
            };
            /**
             * 发货
             * @param deliveOrderID
             * @param deliverID
             */
            deliverylogismanage.prototype.btnSend = function (deliveOrderID, deliverID, deliverInfo) {
                var self = deliverylogismanageself;
                if (deliverInfo != "") {
                    self.deliveOrderID = deliveOrderID;
                    self.deliverID = deliverID;
                    Dialog.changeLogisticMsg("重新发货会导致快递管理系统中该订单号关联快递已操作内容清空，是否确认重新发货？", self.btnReSend);
                }
                else {
                    Dialog.Iframe("发货", 800, 500, "sendoutgoods.html?deliveOrderID=" + deliveOrderID + "&deliverID=" + deliverID);
                }
            };
            /**
             * 发货-置灰
             */
            deliverylogismanage.prototype.btnSendGray = function () {
                Dialog.Alert("请先完成合作物流管理", 8);
                return;
            };
            /**
             * 重新发货
             */
            deliverylogismanage.prototype.btnReSend = function () {
                var self = deliverylogismanageself;
                Dialog.Iframe("发货", 800, 500, "sendoutgoods.html?deliveOrderID=" + self.deliveOrderID + "&deliverID=" + self.deliverID);
            };
            return deliverylogismanage;
        }(ap.core.page));
        logistic.deliverylogismanage = deliverylogismanage;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var deliverylogismanageself = new allpassdcsc.logistic.deliverylogismanage("../workers/logisticorderbll.js");
