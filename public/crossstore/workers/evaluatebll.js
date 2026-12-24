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
** 描 述:    跨境店铺运营_选品
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        importScripts("../../ap_core/ap_worker.js");
        var evaluatebll = /** @class */ (function (_super) {
            __extends(evaluatebll, _super);
            function evaluatebll() {
                return _super.call(this) || this;
            }
            /**
             * 获取Feedback列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            evaluatebll.prototype.getFeedbackList = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetFeedbackList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取Feedback信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            evaluatebll.prototype.getFeedbackView = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetFeedbackView", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取Feedback信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            evaluatebll.prototype.getFeedbackInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetFeedbackInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存Freedback
             * @param args 接口参数
             * @param callback 回调函数
             */
            evaluatebll.prototype.updateFeedbackInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateFeedbackInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取Feedback信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            evaluatebll.prototype.getReviewList = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetReviewList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存Review
             * @param args 接口参数
             * @param callback 回调函数
             */
            evaluatebll.prototype.updateReviewInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateReviewInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return evaluatebll;
        }(ap.core.worker));
        crossstore.evaluatebll = evaluatebll;
        var worker = new allpassdcsc.crossstore.evaluatebll();
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
