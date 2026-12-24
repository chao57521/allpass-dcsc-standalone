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
** 创建人: 吴亚空
** 创建日期: 2018年05月16日 15时22分
** 描 述: 素材-视频播放
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var videoplay = /** @class */ (function (_super) {
            __extends(videoplay, _super);
            function videoplay(businessName) {
                var _this = _super.call(this, businessName) || this;
                //封面IP端口
                _this.ipPort = acbbBasicConfig.GetPluginValueVideo("videoread");
                //封面名称
                _this.imgName = new ap.scripts.common.acbbcommon().getQueryString("imgName");
                //视频地址
                _this.videoUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                //视频名称
                _this.videoName = new ap.scripts.common.acbbcommon().getQueryString("videoName");
                //视频尺寸
                _this.height = new ap.scripts.common.acbbcommon().getQueryString("height") == null ? 420 : (parseInt(new ap.scripts.common.acbbcommon().getQueryString("height")) > 420 ? 420 : new ap.scripts.common.acbbcommon().getQueryString("height"));
                _this.width = new ap.scripts.common.acbbcommon().getQueryString("width") == null ? 720 : (parseInt(new ap.scripts.common.acbbcommon().getQueryString("width")) > 720 ? 720 : new ap.scripts.common.acbbcommon().getQueryString("width"));
                //视频是否加载完成
                _this.videoShow = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            videoplay.prototype.initAtInteractive = function () {
            };
            /*初始化静态数据*/
            videoplay.prototype.renderData = function () {
            };
            /*页面js,css加载完成，相当于window.onload()*/
            videoplay.prototype.initAtComplete = function () {
                var self = videoplayself;
                setTimeout(function () {
                    self.videoShow = true;
                }, 200);
            };
            /*初始化动态数据*/
            videoplay.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            return videoplay;
        }(ap.core.page));
        main.videoplay = videoplay;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var videoplayself = new allpasssvp.main.videoplay("");
