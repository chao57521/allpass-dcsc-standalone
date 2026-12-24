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
        var inventorywaring = /** @class */ (function (_super) {
            __extends(inventorywaring, _super);
            function inventorywaring(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.warningList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            inventorywaring.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            inventorywaring.prototype.renderData = function () {
                var self = inventorywaringself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                self.menu.options = commonFunction.GetLogisticWarehouseMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticWareHouseMenu.库存预警;
                self.action("/getWarningList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            inventorywaring.prototype.initAtComplete = function () {
                var self = inventorywaringself;
            };
            /*初始化动态数据*/
            inventorywaring.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            inventorywaring.prototype.on_getWarningList = function (data) {
                var self = inventorywaringself;
                self.warningList = data;
            };
            /**
             * 子页面回调
             */
            inventorywaring.prototype.reLoadList = function () {
                var self = inventorywaringself;
                self.action("/getWarningList/searchEntity");
            };
            /**
             * 处理
             * @param index
             */
            inventorywaring.prototype.btnDeal = function (warningGoodID) {
                Dialog.Iframe("库存预警处理", 600, 400, 'stockwarningdeal.html?warningGoodID=' + warningGoodID);
            };
            return inventorywaring;
        }(ap.core.page));
        logistic.inventorywaring = inventorywaring;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var inventorywaringself = new allpassdcsc.logistic.inventorywaring("../workers/logisticwarehousebll.js");
