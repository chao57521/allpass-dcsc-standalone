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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var reverselogismanage = /** @class */ (function (_super) {
            __extends(reverselogismanage, _super);
            function reverselogismanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.expressList = [];
                _this.reverseOrderID = "";
                _this.cooperationLogistic = "";
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            reverselogismanage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            reverselogismanage.prototype.renderData = function () {
                var self = reverselogismanageself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                //菜单
                self.menu.options = commonFunction.GetLogisticOrderMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticOrderMenu.逆向物流管理;
                self.action("/getReverseList/searchEntity");
            };
            reverselogismanage.prototype.handleChange = function () {
            };
            /*页面js,css加载完成，相当于window.onload()*/
            reverselogismanage.prototype.initAtComplete = function () {
                var self = reverselogismanageself;
            };
            /*初始化动态数据*/
            reverselogismanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            reverselogismanage.prototype.on_getReverseList = function (data) {
                var self = reverselogismanageself;
                self.expressList = data.SendLogisticList;
                self.cooperationLogistic = data.CooperationLogistic;
            };
            /**
             * 重新回调
             */
            reverselogismanage.prototype.reLoadList = function () {
                var self = reverselogismanageself;
                self.action("/getReverseList/searchEntity");
            };
            /**
             * 审核
             * @param reverseOrderID 逆向物流订单编号
             */
            reverselogismanage.prototype.btnAudit = function (reverseOrderID) {
                Dialog.Iframe("商品审核", 800, 440, 'productreview.html?reverseOrderID=' + reverseOrderID);
            };
            /**
             * 逆向物流处理
             * @param reverseOrderID 逆向物流订单编号
             */
            reverselogismanage.prototype.btnReserve = function (reverseOrderID, applyWay) {
                var self = reverselogismanageself;
                if (applyWay != "") {
                    self.reverseOrderID = reverseOrderID;
                    Dialog.changeLogisticMsg("修改逆向物流处理可能会导致快递管理系统中该订单号关联快递已操作内容清空，是否确认修改？", self.btnReReserve);
                }
                else {
                    Dialog.Iframe("逆向物流", 800, 440, 'reservedeal.html?reverseOrderID=' + reverseOrderID);
                }
            };
            /**
             * 逆向物流处理-置灰
             */
            reverselogismanage.prototype.btnSendGray = function () {
                Dialog.Alert("请先完成合作物流管理", 8);
                return;
            };
            /**
             * 修改处理方式
             */
            reverselogismanage.prototype.btnReReserve = function () {
                var self = reverselogismanageself;
                Dialog.Iframe("逆向物流", 800, 440, 'reservedeal.html?reverseOrderID=' + reverselogismanageself.reverseOrderID);
            };
            return reverselogismanage;
        }(ap.core.page));
        crossstore.reverselogismanage = reverselogismanage;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var reverselogismanageself = new allpassdcsc.crossstore.reverselogismanage("../workers/logisticorderbll.js");
