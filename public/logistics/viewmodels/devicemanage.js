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
        var devicemanage = /** @class */ (function (_super) {
            __extends(devicemanage, _super);
            function devicemanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.deviceNames = "";
                _this.deviceList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.saveEntity = {
                    DeviceID: acbbTips.GetValue("EmptyGUID"),
                    DeviceInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            devicemanage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            devicemanage.prototype.renderData = function () {
                var self = devicemanageself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                self.menu.options = commonFunction.GetLogisticWarehouseMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticWareHouseMenu.设备管理;
                self.action("/getDicDevice/searchEntity");
            };
            devicemanage.prototype.handleChange = function () {
            };
            /*页面js,css加载完成，相当于window.onload()*/
            devicemanage.prototype.initAtComplete = function () {
                var self = devicemanageself;
            };
            /*初始化动态数据*/
            devicemanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            devicemanage.prototype.on_getDicDevice = function (data) {
                var self = devicemanageself;
                self.deviceList = data.BasicDeviceList;
                if (data.LogisticsDeviceEntity != "" && data.LogisticsDeviceEntity != null) {
                    self.deviceNames = data.LogisticsDeviceEntity.DeviceInfo + ",";
                }
            };
            /**
             * 选择/取消
             * @param index
             */
            devicemanage.prototype.btnSelect = function (value) {
                var self = devicemanageself;
                self.deviceNames = commonFunction.getMultipleChoiceResult(self.deviceNames, value);
            };
            /**
            * 保存
            */
            devicemanage.prototype.btnSave = function () {
                var self = devicemanageself;
                if (self.deviceNames == "") {
                    Dialog.Alert("至少选择1个物流设备", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.DeviceInfo = self.deviceNames;
                    self.action("/updateDeviceInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            devicemanage.prototype.on_updateDeviceInfo = function (data) {
                var self = devicemanageself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return devicemanage;
        }(ap.core.page));
        crossstore.devicemanage = devicemanage;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var devicemanageself = new allpassdcsc.crossstore.devicemanage("../workers/logisticwarehousebll.js");
