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
        var logisticexpressbll = /** @class */ (function (_super) {
            __extends(logisticexpressbll, _super);
            function logisticexpressbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取快递取件编号
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.getLogisticPlickUpList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetLogisticPlickUpList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取快递取件编号
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.getPickUpPickUpCourierList = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetPickUpPickUpCourierList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存快递员分配
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.updatePickUpInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "UpdatePickUpInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存预警信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.updateLogisticCooperativeInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateLogisticCooperativeInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取快递集散
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.getCollectDistributeInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetCollectDistributeInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存快递集散
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.updateCollectDistributeInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateCollectDistributeInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 运输规划列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.getTranslatePlanList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetTranslatePlanList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据运输编号获取运输信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.getTranslatePlanInfo = function (args, callback) {
                var res = {
                    pickUpID: args
                };
                this.initService("LogisticsAPI", function (url) {
                    axios.get(url + "GetTranslatePlanInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存运输规划
             * @param args 接口参数
             * @param callback 回调函数
             */
            logisticexpressbll.prototype.updateTranslatePlanInfo = function (args, callback) {
                this.initService("LogisticsAPI", function (url) {
                    axios.post(url + "UpdateTranslatePlanInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return logisticexpressbll;
        }(ap.core.worker));
        logistic.logisticexpressbll = logisticexpressbll;
        var worker = new allpassdcsc.logistic.logisticexpressbll();
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
