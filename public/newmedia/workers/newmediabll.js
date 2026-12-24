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
** 创建日期: 2022年09月19日 16时07分
** 描 述:   新媒体营销管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var newmedia;
    (function (newmedia) {
        importScripts("../../ap_core/ap_worker.js");
        var newmediabll = /** @class */ (function (_super) {
            __extends(newmediabll, _super);
            function newmediabll() {
                return _super.call(this) || this;
            }
            /**
             * 获取新媒体数据
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getNewMediaInfoByUser = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("NewmediaAPI", function (url) {
                    axios.get(url + "GetNewMediaInfoByUser", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取新媒体数据
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getNewMediaBasicData = function (args, callback) {
                var res = {
                    ExperimentID: args.experimentID,
                    TaskDataID: args.taskDataID
                };
                this.initService("NewmediaAPI", function (url) {
                    axios.get(url + "GetNewMediaBasicData", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 新媒体推广查询
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.getNewMediaPopularize = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("NewmediaAPI", function (url) {
                    axios.get(url + "GetNewMediaPopularize", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取已创建平台
            * @param args 接口参数
            * @param callback 回调函数
            */
            newmediabll.prototype.getCheckedPlatform = function (args, callback) {
                var res = {
                    ExperimentID: args.ExperimentID,
                    BatchID: args.BatchID
                };
                this.initService("NewmediaAPI", function (url) {
                    axios.get(url + "GetCheckedPlatform", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 保存营销策划
            * @param args 接口参数
            * @param callback 回调函数
            */
            newmediabll.prototype.updateMarketingPlanning = function (args, callback) {
                this.initService("NewmediaAPI", function (url) {
                    axios.post(url + "UpdateMarketingPlanning", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 按批次删除营销策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.deleteMarketingPlanning = function (args, callback) {
                this.initService("NewmediaAPI", function (url) {
                    axios.post(url + "UpdateMarketingPlanning", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 保存营销策划
            * @param args 接口参数
            * @param callback 回调函数
            */
            newmediabll.prototype.updateMediaPromotionRhythm = function (args, callback) {
                this.initService("NewmediaAPI", function (url) {
                    axios.post(url + "UpdateMediaPromotionRhythm", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
           * 保存营销策划
           * @param args 接口参数
           * @param callback 回调函数
           */
            newmediabll.prototype.deleteMediaPromotion = function (args, callback) {
                this.initService("NewmediaAPI", function (url) {
                    axios.post(url + "DeleteMediaPromotion", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
           * 获取已创建平台
           * @param args 接口参数
           * @param callback 回调函数
           */
            newmediabll.prototype.uploadFileToOss = function (args, callback) {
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
            /**
             * 保存营销活动方案
             * @param args
             * @param callback
             */
            newmediabll.prototype.updateMediaOption = function (args, callback) {
                this.initService("NewmediaAPI", function (url) {
                    axios.post(url + "UpdateMediaOption", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 查询营销活动方案
            * @param args 接口参数
            * @param callback 回调函数
            */
            newmediabll.prototype.getNewMediaOptionByUser = function (args, callback) {
                var res = {
                    ExperimentID: args.ExperimentID,
                    BatchID: args.BatchID
                };
                this.initService("NewmediaAPI", function (url) {
                    axios.get(url + "GetNewMediaOptionByUser", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 短视频营销活动方案-PPT模版下载算分
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.downLoadScore = function (args, callback) {
                var res = {
                    ExperimentID: args
                };
                this.initService("NewmediaAPI", function (url) {
                    axios.get(url + "DownLoadScore", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 短视频营销活动方案-图片导出
             * @param args 接口参数
             * @param callback 回调函数
             */
            newmediabll.prototype.exportImgScore = function (args, callback) {
                var res = {
                    ExperimentID: args
                };
                this.initService("NewmediaAPI", function (url) {
                    axios.get(url + "ExportImgScore", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return newmediabll;
        }(ap.core.worker));
        newmedia.newmediabll = newmediabll;
        var worker = new allpasshve.newmedia.newmediabll();
    })(newmedia = allpasshve.newmedia || (allpasshve.newmedia = {}));
})(allpasshve || (allpasshve = {}));
