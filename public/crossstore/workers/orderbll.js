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
** 创建日期: 2023年07月05日 17时00分
** 描 述:    跨境店铺运营_订单管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        importScripts("../../ap_core/ap_worker.js");
        var orderbll = /** @class */ (function (_super) {
            __extends(orderbll, _super);
            function orderbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取订单列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getBasicOrderList = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetBasicOrderList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取订单操作信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getStoreOrderInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetStoreOrderInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取订单详情
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.getDicCrossOrder = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetDicCrossOrder", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存订单管理
             * @param args 接口参数
             * @param callback 回调函数
             */
            orderbll.prototype.updateOrderInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateOrderInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return orderbll;
        }(ap.core.worker));
        crossstore.orderbll = orderbll;
        var worker = new allpassdcsc.crossstore.orderbll();
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
