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
        var ordermanage = /** @class */ (function (_super) {
            __extends(ordermanage, _super);
            function ordermanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isRender = false;
                _this.orderList = [];
                _this.searchEntity = {
                    taskDataID: loginEntity.taskDataID,
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            ordermanage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            ordermanage.prototype.renderData = function () {
                var self = crossordermanageself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.订单管理;
                self.action("/getBasicOrderList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            ordermanage.prototype.initAtComplete = function () {
                var self = crossordermanageself;
            };
            /*初始化动态数据*/
            ordermanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            ordermanage.prototype.on_getBasicOrderList = function (data) {
                var self = crossordermanageself;
                self.orderList = data;
                self.orderList.forEach(function (item) {
                    if (item.HandleInfo != null && item.HandleInfo != "") {
                        var temObj = JSON.parse(item.HandleInfo);
                        if (temObj.ReplayContent != "") {
                            return "";
                        }
                        else {
                        }
                    }
                });
            };
            /**
             * 重新加载列表
             */
            ordermanage.prototype.reLoadList = function () {
                var self = crossordermanageself;
                self.action("/getBasicOrderList/searchEntity");
            };
            /**
             * 发货
             * @param orderID 订单编号
             */
            ordermanage.prototype.btnDelivery = function (orderID) {
                Dialog.Iframe("发货", 800, 600, 'onlinedelivery.html?orderID=' + orderID);
            };
            /**
             * 联系买家状态
             * @param index
             */
            ordermanage.prototype.bindOperateText = function (index) {
                var self = crossordermanageself;
                var obj = self.orderList[index];
                if (obj.OrderManageID == acbbTips.GetValue("EmptyGUID")) {
                    return "联系买家";
                }
                else {
                    var operationInfo = JSON.parse(obj.HandleInfo);
                    if (operationInfo.ReplayContent != "" && operationInfo.ReplayContent != null) {
                        return "已联系";
                    }
                    else {
                        return "联系买家";
                    }
                }
            };
            /**
            * 纠纷状态
            * @param index
            */
            ordermanage.prototype.bindDispute = function (index) {
                var self = crossordermanageself;
                var obj = self.orderList[index];
                if (obj.OrderManageID == acbbTips.GetValue("EmptyGUID")) {
                    return "纠纷处理";
                }
                else {
                    var operationInfo = JSON.parse(obj.HandleInfo);
                    if (operationInfo.Disbute != "" && operationInfo.Disbute != null) {
                        return "已处理";
                    }
                    else {
                        return "纠纷处理";
                    }
                }
            };
            /**
             * 联系买家
             * @param orderID 订单编号
             */
            ordermanage.prototype.btnContact = function (orderID) {
                Dialog.Iframe("联系买家", 800, 600, 'contactbuyer.html?orderID=' + orderID);
            };
            /**
             * 纠纷处理
             * @param orderID 订单编号
             */
            ordermanage.prototype.btnDispute = function (orderID) {
                Dialog.Iframe("纠纷处理", 600, 400, 'disputeresolute.html?orderID=' + orderID);
            };
            /**
             * 取消订单
             * @param orderID 订单编号
             */
            ordermanage.prototype.btnCancelOrder = function (orderID) {
                Dialog.Iframe("取消订单", 600, 400, 'cancelorder.html?orderID=' + orderID);
            };
            return ordermanage;
        }(ap.core.page));
        crossstore.ordermanage = ordermanage;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var crossordermanageself = new allpassdcsc.crossstore.ordermanage("../workers/orderbll.js");
