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
        var warehousingmanage = /** @class */ (function (_super) {
            __extends(warehousingmanage, _super);
            function warehousingmanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.stockList = [];
                _this.stockIDs = "";
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            warehousingmanage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            warehousingmanage.prototype.renderData = function () {
                var self = warehousingmanageself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                self.menu.options = commonFunction.GetLogisticWarehouseMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticWareHouseMenu.入库管理;
                self.action("/getStockList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            warehousingmanage.prototype.initAtComplete = function () {
                var self = warehousingmanageself;
            };
            /*初始化动态数据*/
            warehousingmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询列表-回调
             * @param data
             */
            warehousingmanage.prototype.on_getStockList = function (data) {
                var self = warehousingmanageself;
                self.stockList = data.StockList;
                if (data.StockIDs != null && data.StockIDs != "") {
                    self.stockIDs = data.StockIDs;
                }
            };
            /**
             * 开始/重新审核
             * @param stockID
             */
            warehousingmanage.prototype.btnAudit = function (stockID) {
                var self = warehousingmanageself;
                window.location.href = "examproduct.html?stockID=" + stockID;
            };
            return warehousingmanage;
        }(ap.core.page));
        logistic.warehousingmanage = warehousingmanage;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var warehousingmanageself = new allpassdcsc.logistic.warehousingmanage("../workers/logisticwarehousebll.js");
