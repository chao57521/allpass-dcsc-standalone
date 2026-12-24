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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var contactbuyer = /** @class */ (function (_super) {
            __extends(contactbuyer, _super);
            function contactbuyer(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.quickReplyList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    orderID: _this.orderID
                };
                _this.operationInfo = {
                    ReplayContent: "",
                    Disbute: ""
                };
                _this.saveEntity = {
                    OrderManageID: acbbTips.GetValue("EmptyGUID"),
                    OrderID: _this.orderID,
                    HandleWay: ap.common.commonenum.CorssStoreOrderStatus.联系买家与纠纷处理,
                    HandleInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.isSave = false;
                _this.isSend = false;
                _this.replayContent = "";
                _this.buyerReplay = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            contactbuyer.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            contactbuyer.prototype.renderData = function () {
                var self = this;
                self.action("/getDicCrossOrder/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            contactbuyer.prototype.initAtComplete = function () {
                var self = contactbuyerself;
            };
            /*初始化动态数据*/
            contactbuyer.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            contactbuyer.prototype.on_getDicCrossOrder = function (data) {
                var self = contactbuyerself;
                if (data.BasicOrderInfo != null && data.BasicOrderInfo != "") {
                    self.buyerReplay = JSON.parse(data.BasicOrderInfo.Dispute).BuyerReplay;
                    JSON.parse(data.BasicOrderInfo.ContactBuyer).Options.forEach(function (item) {
                        self.quickReplyList.push({ English: item.English, Chinese: item.Chinese, IsShowTag: 2 });
                    });
                }
                if (data.CrossStoreOrderInfo != null && data.CrossStoreOrderInfo != "") {
                    var obj = data.CrossStoreOrderInfo;
                    self.saveEntity.OrderManageID = obj.OrderManageID;
                    self.operationInfo = JSON.parse(obj.HandleInfo);
                    self.replayContent = self.operationInfo.ReplayContent;
                    if (self.replayContent != '') {
                        self.isSend = true;
                    }
                    else {
                        self.isSend = false;
                    }
                }
                else {
                    self.isSend = false;
                }
            };
            /**
             * 翻译
             * @param index
             */
            contactbuyer.prototype.btnTranslate = function (index) {
                var self = contactbuyerself;
                self.quickReplyList[index].IsShowTag = 1;
            };
            /**
             * 选中
             * @param index
             */
            contactbuyer.prototype.btnRadio = function (value) {
                var self = contactbuyerself;
                if (self.isSend) {
                    return;
                }
                self.replayContent = value;
            };
            /**
             * 单选框加置灰样式
             * @param name
             */
            contactbuyer.prototype.bindradioClass = function (value) {
                var styleName = "";
                var self = contactbuyerself;
                if (self.isSend) {
                    if (self.replayContent == value) {
                        return "dis";
                    }
                    else {
                        return "unseldis";
                    }
                }
                ;
                if (self.replayContent == value) {
                    return "icon-radiosel";
                }
            };
            /**
             * 取消
             */
            contactbuyer.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            contactbuyer.prototype.btnConfirm = function () {
                var self = contactbuyerself;
                if (self.replayContent == "") {
                    Dialog.Alert("请选择回复内容", 8);
                    return;
                }
                self.isSend = true;
                if (!self.isSave) {
                    self.isSave = true;
                    self.operationInfo.ReplayContent = self.replayContent;
                    self.saveEntity.HandleInfo = JSON.stringify(self.operationInfo);
                    self.action("/updateOrderInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            contactbuyer.prototype.on_updateOrderInfo = function (data) {
                var self = contactbuyerself;
                self.isSave = false;
                if (data.flag > 0) {
                    // Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["crossordermanageself"].reLoadList();
                    // setTimeout(() => {
                    //     self.btnCancel()
                    // }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return contactbuyer;
        }(ap.core.page));
        crossstore.contactbuyer = contactbuyer;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var contactbuyerself = new allpassdcsc.crossstore.contactbuyer("../workers/orderbll.js");
