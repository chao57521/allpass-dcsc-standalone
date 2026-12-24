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
        return listbll;
    }(ap.core.worker));
    allpasssvp.listbll = listbll;
    var worker = new allpasssvp.listbll();
})(allpasssvp || (allpasssvp = {}));
