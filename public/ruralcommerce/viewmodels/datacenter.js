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
        var datacenter = /** @class */ (function (_super) {
            __extends(datacenter, _super);
            function datacenter(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.saveEntity = {
                    DataCenterID: acbbTips.GetValue("EmptyGUID"),
                    BrowsRate: 0,
                    PayRate: 0,
                    PayPrice: 0,
                    RetureRate: 0,
                    PlatformRate: 0,
                    ExperimentID: loginEntity.experimentID,
                    IndustryName: loginEntity.examinationName
                };
                _this.browsRate = "";
                _this.payRate = "";
                _this.payPrice = "";
                _this.retureRate = "";
                _this.platformRate = "";
                _this.dataInfo = {
                    name: "",
                    shopdata: [],
                    exchangedata: [],
                    servicedata: []
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            datacenter.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            datacenter.prototype.renderData = function () {
                var self = datacenterself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.数据中心;
                var tempList = new ap.common.commonjson().RuralDataCenterList;
                self.dataInfo = tempList.filter(function (x) { return x.name == loginEntity.examinationName; })[0];
                self.action("/getDataCenterInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            datacenter.prototype.initAtComplete = function () {
                var self = datacenterself;
            };
            /*初始化动态数据*/
            datacenter.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            datacenter.prototype.on_getDataCenterInfo = function (data) {
                var self = datacenterself;
                if (data != null && data != "") {
                    self.saveEntity.DataCenterID = data.DataCenterID;
                    self.saveEntity.BrowsRate = data.BrowsRate;
                    self.saveEntity.PayPrice = data.PayPrice;
                    self.saveEntity.PayRate = data.PayRate;
                    self.saveEntity.RetureRate = data.RetureRate;
                    self.saveEntity.PlatformRate = data.PlatformRate;
                    self.browsRate = data.BrowsRate;
                    self.payRate = data.PayRate;
                    self.payPrice = data.PayPrice;
                    self.retureRate = data.RetureRate;
                    self.platformRate = data.PlatformRate;
                }
            };
            /**
             * 保存
             */
            datacenter.prototype.btnSave = function () {
                var self = datacenterself;
                if (!$("#divForm").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.PayPrice = parseFloat(self.payPrice);
                    self.saveEntity.PayRate = parseFloat(self.payRate);
                    self.saveEntity.BrowsRate = parseFloat(self.browsRate);
                    self.saveEntity.PlatformRate = parseFloat(self.platformRate);
                    self.saveEntity.RetureRate = parseFloat(self.retureRate);
                    self.action("/updateDataCenterInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            datacenter.prototype.on_updateDataCenterInfo = function (data) {
                var self = datacenterself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.DataCenterID = data.DataCenterID;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return datacenter;
        }(ap.core.page));
        ruralcommerce.datacenter = datacenter;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var datacenterself = new allpassdcsc.ruralcommerce.datacenter("../workers/centerbll.js");
