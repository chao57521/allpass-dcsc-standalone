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
var allpasshve;
(function (allpasshve) {
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editemailpromo = /** @class */ (function (_super) {
            __extends(editemailpromo, _super);
            function editemailpromo(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.emailTitletList = [];
                _this.emailContentList = [];
                _this.emailAssitList = [];
                _this.customerGroupList = [];
                _this.saveEntity = {
                    EmailID: acbbTips.GetValue("EmptyGUID"),
                    EmailTitle: "",
                    EmailContent: 0,
                    EmailAssit: "",
                    CustomerGroup: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editemailpromo.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            editemailpromo.prototype.renderData = function () {
                var self = editemailpromoself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.店铺营销;
                self.emailTitletList = commonFunction.enumArrayValue(ap.common.commonenum.EmailTitle, "", 0);
                self.emailContentList = commonFunction.enumArrayValue(ap.common.commonenum.EmailContent, "", 0);
                self.emailAssitList = commonFunction.enumArrayValue(ap.common.commonenum.EmailAssit, "", 0);
                self.customerGroupList = commonFunction.enumArrayValue(ap.common.commonenum.CustomerGroup, "", 0);
                self.action("/getMarketingEmailInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editemailpromo.prototype.initAtComplete = function () {
                var self = editemailpromoself;
            };
            /*初始化动态数据*/
            editemailpromo.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            editemailpromo.prototype.on_getMarketingEmailInfo = function (data) {
                var self = editemailpromoself;
                if (data != null && data != "") {
                    self.saveEntity.EmailID = data.EmailID;
                    self.saveEntity.EmailTitle = data.EmailTitle;
                    self.saveEntity.EmailContent = data.EmailContent;
                    self.saveEntity.EmailAssit = data.EmailAssit;
                    self.saveEntity.CustomerGroup = data.CustomerGroup;
                }
            };
            /**
             * 复选框选中/取消
             * @param titleName 字段
             * @param index 值
             */
            editemailpromo.prototype.btnCheck = function (titleName, value) {
                var self = editemailpromoself;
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
            editemailpromo.prototype.btnRadio = function (titleName, key) {
                var self = editemailpromoself;
                self.saveEntity[titleName] = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 保存
             */
            editemailpromo.prototype.btnSave = function () {
                var self = editemailpromoself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateEmailInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            editemailpromo.prototype.on_updateEmailInfo = function (data) {
                var self = editemailpromoself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.EmailID = data.result;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return editemailpromo;
        }(ap.core.page));
        crossstore.editemailpromo = editemailpromo;
    })(crossstore = allpasshve.crossstore || (allpasshve.crossstore = {}));
})(allpasshve || (allpasshve = {}));
var editemailpromoself = new allpasshve.crossstore.editemailpromo("../workers/activitybll.js");
