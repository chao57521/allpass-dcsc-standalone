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
        var editsocialmedia = /** @class */ (function (_super) {
            __extends(editsocialmedia, _super);
            function editsocialmedia(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.maketFormList = [];
                _this.maketPlatList = [];
                _this.contentLocationList = [];
                _this.publishDateList = [];
                _this.releaseFrequencyList = [];
                _this.saveEntity = {
                    SocailMediaID: acbbTips.GetValue("EmptyGUID"),
                    MaketForm: "",
                    MaketPlat: "",
                    ContentLocation: "",
                    PublishDate: "",
                    ReleaseFrequency: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editsocialmedia.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            editsocialmedia.prototype.renderData = function () {
                var self = editsocialmediaself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.店铺营销;
                self.maketFormList = commonFunction.enumArrayValue(ap.common.commonenum.MaketForm, "", 0);
                self.maketPlatList = commonFunction.enumArrayValue(ap.common.commonenum.MaketPlat, "", 0);
                self.contentLocationList = commonFunction.enumArrayValue(ap.common.commonenum.ContentLocation, "", 0);
                self.publishDateList = commonFunction.enumArrayValue(ap.common.commonenum.PublishDate, "", 0);
                self.releaseFrequencyList = commonFunction.enumArrayValue(ap.common.commonenum.ReleaseFrequency, "", 0);
                self.action("/getMarketingSocailMediaInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editsocialmedia.prototype.initAtComplete = function () {
                var self = editsocialmediaself;
            };
            /*初始化动态数据*/
            editsocialmedia.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            editsocialmedia.prototype.on_getMarketingSocailMediaInfo = function (data) {
                var self = editsocialmediaself;
                if (data != null && data != "") {
                    self.saveEntity.SocailMediaID = data.SocailMediaID;
                    self.saveEntity.MaketForm = data.MaketForm;
                    self.saveEntity.MaketPlat = data.MaketPlat;
                    self.saveEntity.ContentLocation = data.ContentLocation;
                    self.saveEntity.PublishDate = data.PublishDate;
                    self.saveEntity.ReleaseFrequency = data.ReleaseFrequency;
                }
            };
            /**
             * 复选框选中/取消
             * @param titleName 字段
             * @param index 值
             */
            editsocialmedia.prototype.btnCheck = function (titleName, value) {
                var self = editsocialmediaself;
                self.saveEntity[titleName] = commonFunction.getMultipleChoiceResult(self.saveEntity[titleName], value);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 单选选中/取消
             * @param titleName 字段
             * @param index 值
             */
            editsocialmedia.prototype.btnRadio = function (titleName, key) {
                var self = editsocialmediaself;
                self.saveEntity[titleName] = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 保存
             */
            editsocialmedia.prototype.btnSave = function () {
                var self = editsocialmediaself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateSocailMediaInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            editsocialmedia.prototype.on_updateSocailMediaInfo = function (data) {
                var self = editsocialmediaself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.SocailMediaID = data.result;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return editsocialmedia;
        }(ap.core.page));
        crossstore.editsocialmedia = editsocialmedia;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var editsocialmediaself = new allpassdcsc.crossstore.editsocialmedia("../workers/activitybll.js");
