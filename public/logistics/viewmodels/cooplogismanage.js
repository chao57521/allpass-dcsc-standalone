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
        var cooplogismanage = /** @class */ (function (_super) {
            __extends(cooplogismanage, _super);
            function cooplogismanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isRender = false;
                _this.isSave = false;
                _this.logisticNameList = [];
                _this.logisticsCompanyIDs = "";
                _this.saveEntity = {
                    CooperativeID: acbbTips.GetValue("EmptyGUID"),
                    LogisticsCompanyID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            cooplogismanage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            cooplogismanage.prototype.renderData = function () {
                var self = cooplogismanageself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                //菜单
                self.menu.options = commonFunction.GetLogisticOrderMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticOrderMenu.合作物流管理;
                self.action("/getLogisticNameList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            cooplogismanage.prototype.initAtComplete = function () {
                var self = cooplogismanageself;
            };
            /*初始化动态数据*/
            cooplogismanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            cooplogismanage.prototype.on_getLogisticNameList = function (data) {
                var self = cooplogismanageself;
                self.logisticNameList = data.LogisticList;
                if (data.LogisticIDs != "" && data.LogisticIDs != null) {
                    self.logisticsCompanyIDs = data.LogisticIDs + ",";
                }
            };
            /**
             * 选择
             * @param logisticsCompanyID 物流公司编号
             */
            cooplogismanage.prototype.btnCheck = function (logisticsCompanyID) {
                var self = cooplogismanageself;
                self.logisticsCompanyIDs = commonFunction.getMultipleChoiceResult(self.logisticsCompanyIDs, logisticsCompanyID);
            };
            /**
             * 保存
             */
            cooplogismanage.prototype.btnSave = function () {
                var self = cooplogismanageself;
                if (self.logisticsCompanyIDs == "") {
                    Dialog.Alert("至少选择1个物流公司", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.LogisticsCompanyID = self.logisticsCompanyIDs;
                    self.action("/updateLogisticCooperativeInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            cooplogismanage.prototype.on_updateLogisticCooperativeInfo = function (data) {
                var self = cooplogismanageself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return cooplogismanage;
        }(ap.core.page));
        logistic.cooplogismanage = cooplogismanage;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var cooplogismanageself = new allpassdcsc.logistic.cooplogismanage("../workers/logisticorderbll.js");
