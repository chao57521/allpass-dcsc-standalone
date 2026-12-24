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
        var reservedeal = /** @class */ (function (_super) {
            __extends(reservedeal, _super);
            function reservedeal(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.refuseHanlder = "";
                _this.refuseDate = "";
                _this.refuseOther = "";
                _this.swapOrder = "";
                _this.reverseOrderID = new ap.scripts.common.acbbcommon().getQueryString("reverseOrderID");
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    reverseOrderID: _this.reverseOrderID
                };
                _this.operationInfo = {
                    ReceivdMessage: "",
                    SendMessage: "",
                    ShipWay: "",
                    GoodsInfo: "",
                    OrderPrice: "",
                };
                _this.saveEntity = {
                    ReverseID: acbbTips.GetValue("EmptyGUID"),
                    ReverseOrderID: _this.reverseOrderID,
                    IsCheckFirst: 2,
                    IsMatchReturn: "",
                    ApplyWay: "同意",
                    HandlerWay: "",
                    HanlderInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            reservedeal.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            reservedeal.prototype.renderData = function () {
                var self = this;
                //select
                self.action("/getReverseViewInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            reservedeal.prototype.initAtComplete = function () {
                var self = reservedealself;
            };
            /*初始化动态数据*/
            reservedeal.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
              * 查询回调
              * @param data
              */
            reservedeal.prototype.on_getReverseViewInfo = function (data) {
                var self = reservedealself;
                if (data.BasicOrder != null && data.BasicOrder != '') {
                    var objBasic = data.BasicOrder;
                    self.operationInfo.ReceivdMessage = objBasic.ReceivdMessage;
                    self.operationInfo.SendMessage = objBasic.SendMessage;
                    self.operationInfo.ShipWay = objBasic.ShipWay;
                    self.operationInfo.GoodsInfo = objBasic.GoodsInfo;
                    self.operationInfo.OrderPrice = objBasic.OrderPrice;
                }
                if (data.ReverseEntity != null && data.ReverseEntity != "") {
                    var obj = data.ReverseEntity;
                    self.saveEntity.ReverseID = obj.ReverseID;
                    self.saveEntity.IsMatchReturn = obj.IsMatchReturn;
                    if (obj.ApplyWay != "") {
                        self.saveEntity.ApplyWay = obj.ApplyWay;
                        self.saveEntity.HandlerWay = obj.HandlerWay;
                        self.saveEntity.HanlderInfo = obj.HanlderInfo;
                        if (self.saveEntity.ApplyWay == "同意") {
                            if (self.saveEntity.HandlerWay == "退款") {
                            }
                            else {
                                self.swapOrder = obj.HanlderInfo;
                            }
                        }
                        else {
                            self.refuseHanlder = self.saveEntity.HandlerWay;
                            if (self.saveEntity.HandlerWay == "退回货物") {
                                self.refuseDate = commonFunction.dateparse(obj.HanlderInfo);
                            }
                            else {
                                self.refuseOther = obj.HanlderInfo;
                            }
                        }
                    }
                }
            };
            /**
             * 退换货申请处理 选择
             * @param value
             */
            reservedeal.prototype.btnApplyWay = function (value) {
                var self = reservedealself;
                if (value != self.saveEntity.ApplyWay) {
                    self.saveEntity.HandlerWay = "";
                    self.refuseHanlder = "";
                    self.swapOrder = "";
                    self.saveEntity.ApplyWay = value;
                    commonFunction.removeAllDomTips();
                }
            };
            /**
             * 处理方式-同意 选择
             * @param value
             */
            reservedeal.prototype.btnRadio = function (tag, value) {
                var self = reservedealself;
                self.saveEntity[tag] = value;
                if (value == "同意") {
                    self.swapOrder = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                });
            };
            /**
             * 处理方式-拒绝 选择
             * @param value
             */
            reservedeal.prototype.btnRefuseHanlder = function (value) {
                var self = reservedealself;
                self.refuseHanlder = value;
                if (value == '其他') {
                    self.refuseDate = "";
                }
                else {
                    self.refuseOther = "";
                }
                commonFunction.removeAllDomTipsByID("applyWayRefuse", 1);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidHandlerWayRefuse"));
                });
            };
            /**
             * 换货单号
             */
            reservedeal.prototype.btnAutoSwapOrder = function () {
                var self = reservedealself;
                var result = loginEntity.experimentID.replace(/[^0-9]/g, "");
                if (result.length > 15) {
                    self.swapOrder = result.substr(0, 15);
                }
                else {
                    // self.swapOrder = (result+Array(15).join('0')).slice(-15);
                    self.swapOrder = (result.padEnd(15, 0));
                }
            };
            /**
             * 日期选择
             */
            reservedeal.prototype.btnChangeHanlder = function () {
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidBeginDate"));
                });
            };
            /**
               * 取消
               */
            reservedeal.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            reservedeal.prototype.btnConfirm = function () {
                var self = reservedealself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (self.saveEntity.ApplyWay == "同意") {
                    if (self.saveEntity.HandlerWay == "退款") {
                        self.saveEntity.HanlderInfo = "";
                    }
                    else {
                        self.saveEntity.HanlderInfo = self.swapOrder;
                    }
                }
                else {
                    self.saveEntity.HandlerWay = self.refuseHanlder;
                    if (self.saveEntity.HandlerWay == "退回货物") {
                        self.saveEntity.HanlderInfo = commonFunction.dateToReplyAll(self.refuseDate);
                    }
                    else {
                        self.saveEntity.HanlderInfo = self.refuseOther;
                    }
                }
                self.action("/updateReverseInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            reservedeal.prototype.on_updateReverseInfo = function (data) {
                var self = reservedealself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["reverselogismanageself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return reservedeal;
        }(ap.core.page));
        logistics.reservedeal = reservedeal;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var reservedealself = new allpassdcsc.logistics.reservedeal("../workers/logisticorderbll.js");
