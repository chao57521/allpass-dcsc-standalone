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
        var reightestimate = /** @class */ (function (_super) {
            __extends(reightestimate, _super);
            function reightestimate(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.deliveOrderID = new ap.scripts.common.acbbcommon().getQueryString("deliveOrderID");
                _this.deliverID = new ap.scripts.common.acbbcommon().getQueryString("deliverID");
                _this.isSave = false;
                _this.searchEntity = {
                    deliveOrderID: _this.deliveOrderID,
                    deliverID: _this.deliverID
                };
                _this.volumInfo = {
                    FreightVolumInfo: "",
                    ActualWeight: ""
                };
                _this.operationInfo = {
                    VolumeWeight: "",
                    ChargeWeight: "",
                    Freight: "",
                    ChargeType: 0
                };
                _this.saveEntity = {
                    DeliverID: _this.deliverID,
                    DeliveOrderID: _this.deliveOrderID,
                    PickList: "",
                    Package: "",
                    FreightInfo: "",
                    DeliverInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    OperationName: 3 //操作类型:1.打印拣货单/重新打印拣货单 2.包装/重新包装 3.运费估算 4.发货/重新发货
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            reightestimate.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            reightestimate.prototype.renderData = function () {
                var self = this;
                self.action("/getDicDeliver/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            reightestimate.prototype.initAtComplete = function () {
                var self = reightestimateself;
            };
            /*初始化动态数据*/
            reightestimate.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            reightestimate.prototype.on_getDicDeliver = function (data) {
                var self = reightestimateself;
                var basicDeliverOrderEntity = data.BasicDeliverOrderEntity;
                self.volumInfo = JSON.parse(data.BasicDeliverOrderEntity.FreightInfo);
                if (data.LogisticsDeliverEntity != null && data.LogisticsDeliverEntity != "") {
                    var obj = data.LogisticsDeliverEntity;
                    if (obj.FreightInfo != null && obj.FreightInfo != "") {
                        self.operationInfo = JSON.parse(obj.FreightInfo);
                    }
                }
            };
            /**
             * 单选
             * @param index
             */
            reightestimate.prototype.btnRadio = function (index) {
                var self = reightestimateself;
                self.operationInfo.ChargeType = index;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidChargeType"));
                });
            };
            /**
              * 取消
              */
            reightestimate.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            reightestimate.prototype.btnConfirm = function () {
                var self = reightestimateself;
                if (!$("#tableform").validate()) {
                    return;
                }
                self.saveEntity.FreightInfo = JSON.stringify(self.operationInfo);
                self.action("/updateDeliverInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            reightestimate.prototype.on_updateDeliverInfo = function (data) {
                var self = reightestimateself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["deliverylogismanageself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return reightestimate;
        }(ap.core.page));
        logistics.reightestimate = reightestimate;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var reightestimateself = new allpassdcsc.logistics.reightestimate("../workers/logisticorderbll.js");
