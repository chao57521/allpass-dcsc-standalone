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
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var logistics;
    (function (logistics) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var routeplanning = /** @class */ (function (_super) {
            __extends(routeplanning, _super);
            function routeplanning(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.status = 1;
                _this.pickUpID = new ap.scripts.common.acbbcommon().getQueryString("pickUpID");
                _this.isSave = false;
                _this.transportRouteOptionList = [];
                _this.saveEntity = {
                    PickUpID: _this.pickUpID,
                    TransMode: "",
                    TransRout: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            routeplanning.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            routeplanning.prototype.renderData = function () {
                var self = this;
                self.action("/getTranslatePlanInfo/" + self.pickUpID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            routeplanning.prototype.initAtComplete = function () {
                var self = routeplanningself;
            };
            /*初始化动态数据*/
            routeplanning.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            routeplanning.prototype.on_getTranslatePlanInfo = function (data) {
                var self = routeplanningself;
                self.transportRouteOptionList = data.TransportRouteOption.split(',');
                self.saveEntity.TransMode = data.TransMode;
                self.saveEntity.TransRout = data.TransRout;
            };
            /**
             * 单选选择
             * @param tag
             * @param index
             */
            routeplanning.prototype.btnRadio = function (tag, value) {
                var self = routeplanningself;
                self.saveEntity[tag] = value;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                });
            };
            /**
             * 取消
             */
            routeplanning.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            routeplanning.prototype.btnConfirm = function () {
                var self = routeplanningself;
                if (!$("#tableform").validate()) {
                    return;
                }
                self.action("/updateTranslatePlanInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            routeplanning.prototype.on_updateTranslatePlanInfo = function (data) {
                var self = routeplanningself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["transplanningself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return routeplanning;
        }(ap.core.page));
        logistics.routeplanning = routeplanning;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var routeplanningself = new allpassdcsc.logistics.routeplanning("../workers/logisticexpressbll.js");
