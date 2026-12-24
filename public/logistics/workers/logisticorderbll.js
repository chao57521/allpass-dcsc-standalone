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
        var logisticorderbll = /** @class */ (function (_super) {
            __extends(logisticorderbll, _super);
            function logisticorderbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取物流列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.getLogisticNameList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetLogisticNameList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存预警信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.updateLogisticCooperativeInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateLogisticCooperativeInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取物流列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.getDeliverList = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetDeliverList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取发货信息和物流信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.getDicDeliver = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetDicDeliver", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取发货物流信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.getDeliverInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetDeliverInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存预警信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.updateDeliverInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateDeliverInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取逆向物流管理列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.getReverseList = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetReverseList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取逆向物流管理信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.getReverseInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetReverseInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取逆向物流管理信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.getReverseViewInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetReverseViewInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存逆向物流管理
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticorderbll.prototype.updateReverseInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateReverseInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return logisticorderbll;
        }(ap.core.worker));
        logistic.logisticorderbll = logisticorderbll;
        var worker = new allpassdcsc.logistic.logisticorderbll();
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
