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
var allpassdcsc;
(function (allpassdcsc) {
    var videoplan;
    (function (videoplan) {
        importScripts("../../ap_core/ap_worker.js");
        var videoplanbll = /** @class */ (function (_super) {
            __extends(videoplanbll, _super);
            function videoplanbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取学生做的内容策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.getDiretionInfo = function (args, callback) {
                var res = {
                    taskDataID: args
                };
                this.initService("videoproductAPI", function (url) {
                    axios.get(url + "GetDiretionInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的内容策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.getVideoContent = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("videoproductAPI", function (url) {
                    axios.get(url + "GetVideoContent", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑内容策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.updateContentPlan = function (args, callback) {
                this.initService("videoproductAPI", function (url) {
                    axios.post(url + "UpdateContentPlan", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的短视频制作
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.getVideoProduction = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("videoproductAPI", function (url) {
                    axios.get(url + "GetVideoProduction", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑短视频制作
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.updateProduction = function (args, callback) {
                this.initService("videoproductAPI", function (url) {
                    axios.post(url + "UpdateProduction", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取视频信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.getVideoBasicInfo = function (args, callback) {
                this.initService("VideoAPI", function (url) {
                    axios.get(url + 'GetVideoBasicInfo', { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取学生做的短视频发布
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.getVideoPublish = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("videoproductAPI", function (url) {
                    axios.get(url + "GetVideoPublish", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑短视频发布
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.updatePublish = function (args, callback) {
                this.initService("videoproductAPI", function (url) {
                    axios.post(url + "UpdatePublish", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的效果分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.getVideoData = function (args, callback) {
                this.initService("videoproductAPI", function (url) {
                    axios.get(url + "GetVideoData", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的效果分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.getVideoEffectanalysis = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("videoproductAPI", function (url) {
                    axios.get(url + "GetVideoEffectanalysis", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑效果分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.updateEffectanalysis = function (args, callback) {
                this.initService("videoproductAPI", function (url) {
                    axios.post(url + "UpdateEffectanalysis", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取学生做的新媒体营销方式-微博
            * @param args 接口参数
            * @param callback 回调函数
            */
            videoplanbll.prototype.getBlogInfo = function (args, callback) {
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
            videoplanbll.prototype.updateBlogInfo = function (args, callback) {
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
            videoplanbll.prototype.getWechatInfo = function (args, callback) {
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
             * 插入/编辑微信
             * @param args 接口参数
             * @param callback 回调函数
             */
            videoplanbll.prototype.updateWechatInfo = function (args, callback) {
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
            videoplanbll.prototype.getTokitInfo = function (args, callback) {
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
            videoplanbll.prototype.updateTokitInfo = function (args, callback) {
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
            videoplanbll.prototype.getRedBookInfo = function (args, callback) {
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
            videoplanbll.prototype.updateRedBookInfo = function (args, callback) {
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
            videoplanbll.prototype.getHeadlineInfo = function (args, callback) {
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
            videoplanbll.prototype.updateHeadlineInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateHeadlineInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return videoplanbll;
        }(ap.core.worker));
        videoplan.videoplanbll = videoplanbll;
        var worker = new allpassdcsc.videoplan.videoplanbll();
    })(videoplan = allpassdcsc.videoplan || (allpassdcsc.videoplan = {}));
})(allpassdcsc || (allpassdcsc = {}));
