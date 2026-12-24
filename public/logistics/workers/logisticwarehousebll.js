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
    var logistic;
    (function (logistic) {
        importScripts("../../ap_core/ap_worker.js");
        var logisticwarehousebll = /** @class */ (function (_super) {
            __extends(logisticwarehousebll, _super);
            function logisticwarehousebll() {
                return _super.call(this) || this;
            }
            /**
             * 获取设备信息和设备操作信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.getDicDevice = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetDicDevice", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存设备管理
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.updateDeviceInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateDeviceInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 入库管理列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.getStockList = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetStockList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 查看入库单信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.getStockInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetStockInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存入库管理信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.updateStock = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateStock", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 库存规划信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.getInventoryInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetInventoryInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存库存规划（库存商品分类、库存规划、库位规划）
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.updateInventory = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateInventory", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 库存预警列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.getWarningList = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetWarningList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取预警详情
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.getWaringInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetWaringInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存预警信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticwarehousebll.prototype.updateWaringInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateWaringInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return logisticwarehousebll;
        }(ap.core.worker));
        logistic.logisticwarehousebll = logisticwarehousebll;
        var worker = new allpassdcsc.logistic.logisticwarehousebll();
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
