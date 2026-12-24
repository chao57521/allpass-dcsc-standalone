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
        var sendoutgoods = /** @class */ (function (_super) {
            __extends(sendoutgoods, _super);
            function sendoutgoods(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.deliveOrderID = new ap.scripts.common.acbbcommon().getQueryString("deliveOrderID");
                _this.deliverID = new ap.scripts.common.acbbcommon().getQueryString("deliverID");
                _this.isSave = false;
                _this.searchEntity = {
                    deliveOrderID: _this.deliveOrderID,
                    deliverID: _this.deliverID
                };
                _this.orderInfo = {
                    ReceivdMessage: "",
                    SendMessage: "",
                    ShipWay: ""
                };
                _this.operationInfo = {
                    CompanyName: "",
                    DeliveryTime: "",
                    ItemInfo: "",
                    IsPrint: 0
                };
                _this.saveEntity = {
                    DeliverID: _this.deliverID,
                    DeliveOrderID: _this.deliveOrderID,
                    PickList: "",
                    Package: "",
                    FreightInfo: "",
                    DeliverInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    OperationName: 4 //操作类型:1.打印拣货单/重新打印拣货单 2.包装/重新包装 3.运费估算 4.发货/重新发货
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            sendoutgoods.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                self.selExpress = new ap.ui.widget.select("selExpress");
            };
            /*初始化静态数据*/
            sendoutgoods.prototype.renderData = function () {
                var self = this;
                //select
                this.selExpress.options = [
                    { value: '1', text: "顺丰快递" },
                    { value: '2', text: "中通快递" },
                    { value: '3', text: "申通快递" },
                    { value: '4', text: "圆通快递" },
                    { value: '5', text: "韵达快递" },
                    { value: '6', text: "极兔快递" },
                    { value: '7', text: "EMS" },
                    { value: '8', text: "京东快递" },
                ];
                this.selExpress.text = "请选择";
                self.action("/getDicDeliver/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            sendoutgoods.prototype.initAtComplete = function () {
                var self = sendoutgoodsself;
            };
            /*初始化动态数据*/
            sendoutgoods.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 查询回调
            * @param data
            */
            sendoutgoods.prototype.on_getDicDeliver = function (data) {
                var self = sendoutgoodsself;
                var basicDeliverOrderEntity = data.BasicDeliverOrderEntity;
                self.orderInfo.ReceivdMessage = basicDeliverOrderEntity.ReceivdMessage;
                self.orderInfo.SendMessage = basicDeliverOrderEntity.SendMessage;
                self.orderInfo.ShipWay = basicDeliverOrderEntity.ShipWay;
                if (data.LogisticsDeliverEntity != null && data.LogisticsDeliverEntity != "") {
                    var obj = data.LogisticsDeliverEntity;
                    if (obj.DeliverInfo != null && obj.DeliverInfo != "") {
                        self.operationInfo = JSON.parse(obj.DeliverInfo);
                        self.operationInfo.DeliveryTime = commonFunction.dateparse(self.operationInfo.DeliveryTime);
                        self.selExpress.text = self.operationInfo.CompanyName;
                    }
                    else {
                        self.selExpress.text = "请选择";
                    }
                }
                else {
                    self.selExpress.text = "请选择";
                }
            };
            /**
             * 下拉框选择
             */
            sendoutgoods.prototype.btnExpress = function () {
                var self = sendoutgoodsself;
                self.operationInfo.CompanyName = self.selExpress.text;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidExpress"));
                });
            };
            /**
             * 日期选择
             */
            sendoutgoods.prototype.btnChangeHanlder = function () {
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidBeginDate"));
                });
            };
            /**
             * 单选选择
             * @param tag
             * @param index
             */
            sendoutgoods.prototype.btnRadio = function (tag, index) {
                var self = sendoutgoodsself;
                self.operationInfo[tag] = index;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                });
            };
            /**
              * 取消
              */
            sendoutgoods.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            sendoutgoods.prototype.btnConfirm = function () {
                var self = sendoutgoodsself;
                if (!$("#tableform").validate()) {
                    return;
                }
                self.operationInfo.DeliveryTime = commonFunction.dateToReplyAll(self.operationInfo.DeliveryTime);
                self.saveEntity.DeliverInfo = JSON.stringify(self.operationInfo);
                self.action("/updateDeliverInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            sendoutgoods.prototype.on_updateDeliverInfo = function (data) {
                var self = sendoutgoodsself;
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
            return sendoutgoods;
        }(ap.core.page));
        logistics.sendoutgoods = sendoutgoods;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var sendoutgoodsself = new allpassdcsc.logistics.sendoutgoods("../workers/logisticorderbll.js");
