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
** 创建人: 陈坚
** 创建日期: 2020年03月06日 09时00分
** 描 述: 列表数据访问
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    importScripts("../../ap_core/ap_worker.js");
    var listbll = /** @class */ (function (_super) {
        __extends(listbll, _super);
        function listbll() {
            var _this = _super.call(this) || this;
            importScripts("../../ap_scripts/basic/axiospackage.js");
            return _this;
        }
        /**
         * 获取所有分类
         * @param args 接口参数
         * @param callback 回调函数
         */
        listbll.prototype.getAllVideoClassifyList = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "GetAllVideoClassifyList", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 获取视频分页数据
         * @param args 接口参数
         * @param callback 回调函数
         */
        listbll.prototype.getPageVideoList = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "GetPageVideoList", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 修改作品状态
         * @param args 接口参数
         * @param callback 回调函数
         */
        listbll.prototype.updateVideoListVideoState = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "UpdateVideoListVideoState", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 修改作品
         * @param args 接口参数
         * @param callback 回调函数
         */
        listbll.prototype.updateVideoListName = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "UpdateVideoListName", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 删除作品
         * @param args 接口参数
         * @param callback 回调函数
         */
        listbll.prototype.deleteVideoList = function (args, callback) {
            var con = { EntityIDs: args };
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "DeleteVideoList", con, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 分页查询分类
         */
        listbll.prototype.classifySearchAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "ClassifySearchAPI", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 新增/编辑分类
         */
        listbll.prototype.classifySaveAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "ClassifySaveAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 删除分类
         */
        listbll.prototype.classifyDeleteAPI = function (args, callback) {
            var con = { ClassifyID: args };
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "ClassifyDeleteAPI", con, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 修改作品所属分类
         */
        listbll.prototype.updateVideoListClassifyID = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "UpdateVideoListClassifyID", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 新建视频作品
         */
        listbll.prototype.addVideoList = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "AddVideoList", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 查询素材
         */
        listbll.prototype.materialSearchAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "MaterialSearchAPI", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 查询用户素材
         */
        listbll.prototype.materialSearchUserIDAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "MaterialSearchUserIDAPI", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 保存素材
         */
        listbll.prototype.materialSaveAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "MaterialSaveAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 删除素材
         */
        listbll.prototype.deleteMaterialList = function (args, callback) {
            var con = { MaterialID: args };
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "DeleteMaterialList", con, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 获取素材分类
         */
        listbll.prototype.getAllMaterialClassifyList = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "GetAllMaterialClassifyList", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 获取视频信息（编辑页）
         */
        listbll.prototype.getVideoInfoAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "GetVideoInfoAPI", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 获取视频详情（素材编辑）
         */
        listbll.prototype.getVideoDetail = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.get(url + "GetVideoDetail", { params: args }, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 新增视频场景
         */
        listbll.prototype.addVideoDetailAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "AddVideoDetailAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 新增视频场景素材
         */
        listbll.prototype.addVideoDetailSourceAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "AddVideoDetailSourceAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 更新视频场景素材
         */
        listbll.prototype.updateVideoDetailSourceAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "UpdateVideoDetailSourceAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 保存场景内容
         */
        listbll.prototype.contentSaveAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "ContentSaveAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 删除场景内容
         */
        listbll.prototype.contentDeleteAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "ContentDeleteAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 删除视频音轨
         */
        listbll.prototype.deleteVideoAudio = function (args, callback) {
            var con = { VideoID: args };
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "DeleteVideoAudio", con, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 删除视频
         */
        listbll.prototype.deleteVideoDeleteAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "DeleteVideoDeleteAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 更新视频展示宽度
         */
        listbll.prototype.updateVideoListShowWidthAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "UpdateVideoListShowWidthAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 更新视频播放速度
         */
        listbll.prototype.updateVideoSpeedAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "UpdateVideoSpeedAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        /**
         * 提交视频作品
         */
        listbll.prototype.videoSubmitAPI = function (args, callback) {
            this.initService("VideoAPI", function (url) {
                acbbAxioPackage.post(url + "VideoSubmitAPI", args, function (response) {
                    callback(JSON.parse(response));
                });
            });
        };
        return listbll;
    }(ap.core.worker));
    allpasssvp.listbll = listbll;
    var worker = new allpasssvp.listbll();
})(allpasssvp || (allpasssvp = {}));
