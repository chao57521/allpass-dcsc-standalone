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
** 创建人:   刘淑
** 创建日期: 2022年09月02日 10时53分
** 描 述:    订单处理编辑
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var orderedit = /** @class */ (function (_super) {
            __extends(orderedit, _super);
            function orderedit(businessName) {
                var _this = 
                //super(businessName, '/queryStudent/searchEntity');
                _super.call(this, businessName, '') || this;
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.reason = "";
                _this.goodsStatus = "";
                _this.refuseReason = "";
                _this.orderType = 0;
                _this.goodsType = 0;
                _this.isDefaultShow = true;
                //查询实体
                _this.searchEntity = {
                    orderID: _this.orderID
                };
                //保存实体
                _this.saveEntity = {
                    OrderID: _this.orderID,
                    CustomerMessage: "",
                    TobeProcessedStatus: 0,
                    ShouldHandleStatus: 0,
                    OrderStatus: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            orderedit.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                //取消订单审核
                self.selReason = new ap.ui.widget.select("selReason");
                self.selGoodsStatus = new ap.ui.widget.select("selGoodsStatus");
                self.selRefuseReason = new ap.ui.widget.select("selRefuseReason");
                self.selShouldHandleStatus = new ap.ui.widget.select("selShouldHandleStatus");
                self.selTobeProcessedStatus = new ap.ui.widget.select("selTobeProcessedStatus");
            };
            /*初始化静态数据*/
            orderedit.prototype.renderData = function () {
                var self = this;
                //取消订单审核
                self.selReason.options = commonFunction.enumToOptions(ap.common.commonenum.Reason, ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]);
                self.selShouldHandleStatus.options = commonFunction.enumToOptions(ap.common.commonenum.ShouldHandleStatus, ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]);
                self.selTobeProcessedStatus.options = commonFunction.enumToOptions(ap.common.commonenum.TobeProcessedStatus, ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]);
                self.selGoodsStatus.options = commonFunction.enumToOptions(ap.common.commonenum.GoodsStatus, ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]);
                self.selReason.value = 0;
                self.selReason.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                self.selTobeProcessedStatus.isEnable = false;
                self.selShouldHandleStatus.isEnable = false;
                self.action("/getCommonOrderInfo/searchEntity");
            };
            /**
             * 查询回调
             * @param data
             */
            orderedit.prototype.on_getCommonOrderInfo = function (data) {
                var self = ordereditself;
                if (data != null && data != "") {
                    self.saveEntity.CustomerMessage = data.CustomerMessage;
                    self.saveEntity.ShouldHandleStatus = data.ShouldHandleStatus;
                    self.saveEntity.TobeProcessedStatus = data.TobeProcessedStatus;
                    self.saveEntity.OrderStatus = data.OrderStatus;
                    self.selShouldHandleStatus.value = data.ShouldHandleStatus;
                    self.selShouldHandleStatus.text = ap.common.commonenum.ShouldHandleStatus[data.ShouldHandleStatus];
                    self.selTobeProcessedStatus.value = data.TobeProcessedStatus;
                    self.selTobeProcessedStatus.text = ap.common.commonenum.TobeProcessedStatus[data.TobeProcessedStatus];
                    if (self.saveEntity.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.取消订单审核) {
                        var arrReason = self.saveEntity.OrderStatus.split("<br/>");
                        self.selReason.text = arrReason[1];
                        if (arrReason[1] == ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]) {
                            self.reason = "";
                        }
                        else {
                            self.reason = arrReason[1];
                        }
                    }
                    else if (self.saveEntity.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.审核申请) {
                        var arrReason = self.saveEntity.OrderStatus.split("<br/>");
                        self.selGoodsStatus.text = arrReason[2];
                        self.selRefuseReason.text = arrReason[1];
                        if (arrReason[2] == ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]) {
                            self.goodsStatus = "";
                        }
                        else {
                            self.goodsStatus = arrReason[2];
                        }
                        if (arrReason[1] == ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]) {
                            self.refuseReason = "";
                        }
                        else {
                            self.refuseReason = arrReason[1];
                        }
                        if (arrReason[1] == "未收到货") {
                            self.selRefuseReason.options = commonFunction.enumToOptions(ap.common.commonenum.CancelReason, ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]);
                        }
                        else {
                            self.selRefuseReason.options = commonFunction.enumToOptions(ap.common.commonenum.RefuseReason, ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]);
                        }
                    }
                }
                else {
                    self.selShouldHandleStatus.value = 0;
                    self.selShouldHandleStatus.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                    self.selTobeProcessedStatus.value = 0;
                    self.selTobeProcessedStatus.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                }
            };
            /**
            * 订单状态
            */
            orderedit.prototype.bindIsOrderStatus = function () {
                var self = ordereditself;
                switch (self.saveEntity.ShouldHandleStatus) {
                    case ap.common.commonenum.ShouldHandleStatus.催付款:
                        return true;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.添加备注:
                        return true;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.发货:
                        return true;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.修改地址:
                        return true;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.开具发票:
                        return true;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.查询物流:
                        return true;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.内部核实:
                        return true;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.开具发票:
                        return true;
                        break;
                    default:
                        return false;
                }
            };
            /**
             * 订单进度选择
             */
            orderedit.prototype.btnShouldHandleStatus = function () {
                var self = ordereditself;
                self.saveEntity.ShouldHandleStatus = self.selShouldHandleStatus.value;
            };
            /**
            * 任务项选择
            */
            orderedit.prototype.btnTobeProcessedStatus = function () {
                var self = ordereditself;
                self.saveEntity.TobeProcessedStatus = self.selTobeProcessedStatus.value;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            orderedit.prototype.initAtComplete = function () {
                var self = this;
            };
            /*初始化动态数据*/
            orderedit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消订单审核-取消理由选择
             */
            orderedit.prototype.btnReason = function () {
                var self = ordereditself;
                if (self.selReason.text == ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]) {
                    self.reason = "";
                }
                else {
                    self.reason = self.selReason.text;
                }
            };
            /**
             * 审核申请-货物状态选择
             */
            orderedit.prototype.btnGoodStatus = function () {
                var self = ordereditself;
                if (self.selGoodsStatus.text == ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]) {
                    self.goodsStatus = "";
                }
                else {
                    self.goodsStatus = self.selGoodsStatus.text;
                }
            };
            /**
             * 审核申请-取消理由选择
             */
            orderedit.prototype.btnRefuseReason = function () {
                var self = ordereditself;
                if (self.selRefuseReason.text == ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择]) {
                    self.refuseReason = "";
                }
                else {
                    self.refuseReason = self.selRefuseReason.text;
                }
            };
            /**
             * 保存
             */
            orderedit.prototype.btnSave = function () {
                var self = ordereditself;
                if (!$("#editform").validate()) {
                    return;
                }
                self.saveEntity.ShouldHandleStatus = parseInt(self.selShouldHandleStatus.value);
                self.saveEntity.TobeProcessedStatus = parseInt(self.selTobeProcessedStatus.value);
                if (self.saveEntity.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.取消订单审核) {
                    var reason = self.saveEntity.OrderStatus.split("<br/>");
                    self.saveEntity.OrderStatus = reason[0] + "<br/>" + self.selReason.text;
                }
                else if (self.saveEntity.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.审核申请) {
                    var arrReason = self.saveEntity.OrderStatus.split("<br/>");
                    self.saveEntity.OrderStatus = arrReason[0] + "<br/>" + self.selRefuseReason.text + "<br/>" + self.selGoodsStatus.text;
                }
                self.action("/updateOrderInfo/saveEntity/");
            };
            /**
             * 保存回调
             * @param data
             */
            orderedit.prototype.on_updateOrderInfo = function (data) {
                var self = ordereditself;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                parent.ordermanageself.reload();
                setTimeout(function () {
                    self.btnCancel();
                }, 500);
            };
            /**
             * 关闭窗体
             */
            orderedit.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            return orderedit;
        }(ap.core.page));
        admin.orderedit = orderedit;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var ordereditself = new allpasshve.admin.orderedit("../workers/customerbll.js");
