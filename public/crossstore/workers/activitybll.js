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
** 创建日期: 2023年07月10日 16时08分
** 描 述:    跨境店铺运营_商品管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        importScripts("../../ap_core/ap_worker.js");
        var activitybll = /** @class */ (function (_super) {
            __extends(activitybll, _super);
            function activitybll() {
                return _super.call(this) || this;
            }
            /**
             * 获取平台活动列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.getPlatformActivityList = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetPlatformActivityList", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取平台活动商品列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.getPlatformActivityProductList = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetPlatformActivityProductList", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取平台活动信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.getPlatformActivityInfo = function (args, callback) {
                var param = {
                    platformActivityID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetPlatformActivityInfo", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存平台活动
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.updatePlatformActivityInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdatePlatformActivityInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除平台活动
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.delPlatformActivity = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "DelPlatformActivity", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取店铺活动列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.getShopActivityList = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetShopActivityList", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据店铺活动编号获取店铺信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.getShopActivityInfo = function (args, callback) {
                var param = {
                    shopActivityID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetShopActivityInfo", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存店铺活动
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.updateShopActivityInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateShopActivityInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除平台活动
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.delShopActivity = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "DelShopActivity", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取店铺营销主要信息
            * @param args 接口参数
            * @param callback 回调函数
            */
            activitybll.prototype.getShopMainList = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetShopMainList", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存付费广告营销
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.updatePaySloganInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdatePaySloganInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 付费广告营销
            * @param args 接口参数
            * @param callback 回调函数
            */
            activitybll.prototype.getMarketingPaySloganInfo = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetMarketingPaySloganInfo", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存电子邮件营销
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.updateEmailInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateEmailInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 电子邮件营销
            * @param args 接口参数
            * @param callback 回调函数
            */
            activitybll.prototype.getMarketingEmailInfo = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetMarketingEmailInfo", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存搜索引擎营销
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.updateSearchEngineInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateSearchEngineInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 搜索引擎营销
            * @param args 接口参数
            * @param callback 回调函数
            */
            activitybll.prototype.getMarketingSearchEngineInfo = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetMarketingSearchEngineInfo", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存社交媒体营销
             * @param args 接口参数
             * @param callback 回调函数
             */
            activitybll.prototype.updateSocailMediaInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateSocailMediaInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 社交媒体营销
            * @param args 接口参数
            * @param callback 回调函数
            */
            activitybll.prototype.getMarketingSocailMediaInfo = function (args, callback) {
                var param = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetMarketingSocailMediaInfo", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return activitybll;
        }(ap.core.worker));
        crossstore.activitybll = activitybll;
        var worker = new allpassdcsc.crossstore.activitybll();
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
