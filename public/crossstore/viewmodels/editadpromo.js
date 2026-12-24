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
        var editadpromo = /** @class */ (function (_super) {
            __extends(editadpromo, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function editadpromo(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.sloganTypeList = [];
                _this.saveEntity = {
                    PaySloganID: acbbTips.GetValue("EmptyGUID"),
                    SloganType: "",
                    Budget: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editadpromo.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            editadpromo.prototype.renderData = function () {
                var self = editadpromoself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.店铺营销;
                self.sloganTypeList = commonFunction.enumArrayValue(ap.common.commonenum.SloganType, "", 0);
                self.action("/getMarketingPaySloganInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editadpromo.prototype.initAtComplete = function () {
                var self = editadpromoself;
            };
            /*初始化动态数据*/
            editadpromo.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            editadpromo.prototype.on_getMarketingPaySloganInfo = function (data) {
                var self = editadpromoself;
                if (data != null && data != "") {
                    self.saveEntity.PaySloganID = data.PaySloganID;
                    self.saveEntity.Budget = data.Budget;
                    self.saveEntity.SloganType = data.SloganType;
                }
            };
            /**
             * 复选框选中/取消
             * @param titleName 字段
             * @param index 值
             */
            editadpromo.prototype.btnCheck = function (titleName, value) {
                var self = editadpromoself;
                self.saveEntity[titleName] = commonFunction.getMultipleChoiceResult(self.saveEntity[titleName], value);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 保存
             */
            editadpromo.prototype.btnSave = function () {
                var self = editadpromoself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.Budget = parseInt(self.saveEntity.Budget);
                    self.action("/updatePaySloganInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            editadpromo.prototype.on_updatePaySloganInfo = function (data) {
                var self = editadpromoself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.PaySloganID = data.result;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return editadpromo;
        }(ap.core.page));
        crossstore.editadpromo = editadpromo;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var editadpromoself = new allpassdcsc.crossstore.editadpromo("../workers/activitybll.js");
