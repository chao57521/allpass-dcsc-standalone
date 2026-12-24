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
** 创建人:   ls
** 创建日期: 2023年05月12日 17时42分
** 描 述:    农产品农产品选品
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        importScripts("../../ap_core/ap_worker.js");
        var orderbll = /** @class */ (function (_super) {
            __extends(orderbll, _super);
            function orderbll() {
                return _super.call(this) || this;
            }
            /**
             * 订单发货列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getOrderList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetOrderList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据商品id和订单id获取订单、商品、发货信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getOrderProductInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetOrderProductInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取订单处理信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getOrderSendInfo = function (args, callback) {
                var res = {
                    orderID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetOrderSendInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/更新订单发货信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.updateOrderInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateOrderInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 售后订单处理列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getOrderSaleAfterList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetOrderSaleAfterList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取售后处理信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getOrderSaleAterInfo = function (args, callback) {
                var res = {
                    orderAfterSaleID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetOrderSaleAterInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/更新售后处理信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.updateSaleAfterInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateSaleAfterInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return orderbll;
        }(ap.core.worker));
        ruralcommerce.orderbll = orderbll;
        var worker = new allpassdcsc.ruralcommerce.orderbll();
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
