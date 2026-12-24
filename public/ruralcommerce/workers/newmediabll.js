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
** 描 述:    农产品新媒体营销
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        importScripts("../../ap_core/ap_worker.js");
        var newmediabll = /** @class */ (function (_super) {
            __extends(newmediabll, _super);
            function newmediabll() {
                return _super.call(this) || this;
            }
            /**
             * 获取学生做的新媒体营销方式-微博
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getNewMediaList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetNewMediaList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取学生做的新媒体营销方式-微博
            * @param args 接口参数
            * @param callback 回调函数
            */
            newmediabll.prototype.getBlogInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetBlogInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑微博
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.updateBlogInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateBlogInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的新媒体营销方式-微信
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getWechatInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetWechatInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 推文
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.updateTweetsInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateTweetsInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑微信
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.updateWechatInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateWechatInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的新媒体营销方式-抖音
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getTokitInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetTokitInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑抖音
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.updateTokitInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateTokitInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的新媒体营销方式-小红书
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getRedBookInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetRedBookInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑小红书
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.updateRedBookInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateRedBookInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的新媒体营销方式-头条
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getHeadlineInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetHeadlineInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑头条
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.updateHeadlineInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateHeadlineInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return newmediabll;
        }(ap.core.worker));
        ruralcommerce.newmediabll = newmediabll;
        var worker = new allpassdcsc.ruralcommerce.newmediabll();
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
