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
** 描 述: 推文模块--视频播放
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var base;
    (function (base) {
        var videourlplay = /** @class */ (function (_super) {
            __extends(videourlplay, _super);
            function videourlplay(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.videoUrl = new ap.scripts.common.acbbcommon().getQueryString("FileUrl");
                _this.width = new ap.scripts.common.acbbcommon().getQueryString("Width");
                _this.height = new ap.scripts.common.acbbcommon().getQueryString("Height");
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            videourlplay.prototype.initAtInteractive = function () { };
            /*初始化静态数据*/
            videourlplay.prototype.renderData = function () {
                var self = videourlplayself;
                if (self.width && self.height) {
                    var obj = document.getElementById("videoform");
                    obj.style.height = self.height;
                    obj.style.width = self.width;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            videourlplay.prototype.initAtComplete = function () {
                var self = videourlplayself;
            };
            /*初始化动态数据*/
            videourlplay.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            return videourlplay;
        }(ap.core.page));
        base.videourlplay = videourlplay;
    })(base = allpassdcsc.base || (allpassdcsc.base = {}));
})(allpassdcsc || (allpassdcsc = {}));
var videourlplayself = new allpassdcsc.base.videourlplay("");
