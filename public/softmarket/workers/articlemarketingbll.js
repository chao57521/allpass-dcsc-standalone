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
** 创建人:   崔学全
** 创建日期: 2022年08月29日 15时07分
** 描 述:   软文营销管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var softmarket;
    (function (softmarket) {
        importScripts("../../ap_core/ap_worker.js");
        var articlemarketingbll = /** @class */ (function (_super) {
            __extends(articlemarketingbll, _super);
            function articlemarketingbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取如文营销模块信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            articlemarketingbll.prototype.getSoftMarketInfoByUser = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("SoftmarketAPI", function (url) {
                    axios.get(url + "GetSoftMarketInfoByUser", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取软文营销基础数据
            * @param args 接口参数
            * @param callback 回调函数
            */
            articlemarketingbll.prototype.getSoftWorkBasicData = function (args, callback) {
                var res = {
                    taskDataID: args
                };
                this.initService("SoftmarketAPI", function (url) {
                    axios.get(url + "GetSoftWorkBasicData", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取软文营销模块信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            articlemarketingbll.prototype.getSoftMarketContent = function (args, callback) {
                var res = {
                    tweetsID: args
                };
                this.initService("SoftmarketAPI", function (url) {
                    axios.get(url + "GetSoftMarketContent", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 保存软文营销
            * @param args 接口参数
            * @param callback 回调函数
            */
            articlemarketingbll.prototype.updateSoftMarketInfo = function (args, callback) {
                this.initService("SoftmarketAPI", function (url) {
                    axios.post(url + "UpdateSoftMarketInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 保存软文正文
            * @param args 接口参数
            * @param callback 回调函数
            */
            articlemarketingbll.prototype.updateSoftMarketContent = function (args, callback) {
                this.initService("SoftmarketAPI", function (url) {
                    axios.post(url + "UpdateSoftMarketContent", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
           * 保存软文封面
           * @param args 接口参数
           * @param callback 回调函数
           */
            articlemarketingbll.prototype.updateArticleImage = function (args, callback) {
                this.initService("SoftmarketAPI", function (url) {
                    axios.post(url + "UpdateArticleImage", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 软文删除
            * @param args 接口参数
            * @param callback 回调函数
            */
            articlemarketingbll.prototype.deleteSoftMarketContent = function (args, callback) {
                var res = {
                    tweetsID: args
                };
                this.initService("SoftmarketAPI", function (url) {
                    axios.get(url + "DeleteSoftMarketContent", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
           * 软文删除
           * @param args 接口参数
           * @param callback 回调函数
           */
            articlemarketingbll.prototype.getMarketContent = function (args, callback) {
                var res = {
                    SoftMarketID: args
                };
                this.initService("SoftmarketAPI", function (url) {
                    axios.get(url + "GetMarketContent", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
           * 获取已创建平台
           * @param args 接口参数
           * @param callback 回调函数
           */
            articlemarketingbll.prototype.uploadFileToOss = function (args, callback) {
                var res = {
                    url: args.url,
                    type: args.type
                };
                this.initService("BaseAPI", function (url) {
                    axios.get(url + "UploadFileToOss", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return articlemarketingbll;
        }(ap.core.worker));
        softmarket.articlemarketingbll = articlemarketingbll;
        var worker = new allpasshve.softmarket.articlemarketingbll();
    })(softmarket = allpasshve.softmarket || (allpasshve.softmarket = {}));
})(allpasshve || (allpasshve = {}));
