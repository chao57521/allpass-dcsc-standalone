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
        var courierlist = /** @class */ (function (_super) {
            __extends(courierlist, _super);
            function courierlist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.pickUpID = new ap.scripts.common.acbbcommon().getQueryString("pickUpID");
                _this.courierlist = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    pickUpID: _this.pickUpID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.saveEntity = {
                    pickUpID: _this.pickUpID,
                    deliveryman: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            courierlist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            courierlist.prototype.renderData = function () {
                var self = this;
                self.action("/getPickUpPickUpCourierList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            courierlist.prototype.initAtComplete = function () {
                var self = courierlistself;
            };
            /*初始化动态数据*/
            courierlist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            courierlist.prototype.on_getPickUpPickUpCourierList = function (data) {
                var self = courierlistself;
                self.courierlist = data.CourierList;
                if (data.PickUpEntity != null && data.PickUpEntity != "") {
                    self.saveEntity.deliveryman = data.PickUpEntity.Deliveryman;
                }
            };
            /**
             * 选择快递员
             * @param CourierID
             */
            courierlist.prototype.btnRadio = function (courierID) {
                var self = courierlistself;
                self.saveEntity.deliveryman = courierID;
            };
            /**
             * 取消
             */
            courierlist.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            courierlist.prototype.btnConfirm = function () {
                var self = courierlistself;
                if (self.saveEntity.deliveryman == "") {
                    Dialog.Alert("请选择快递员", 8);
                    return;
                }
                self.action("/updatePickUpInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            courierlist.prototype.on_updatePickUpInfo = function (data) {
                var self = courierlistself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["expresspickupself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return courierlist;
        }(ap.core.page));
        logistics.courierlist = courierlist;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var courierlistself = new allpassdcsc.logistics.courierlist("../workers/logisticexpressbll.js");
