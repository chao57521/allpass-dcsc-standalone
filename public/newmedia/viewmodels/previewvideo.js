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
** 创建人:
** 创建日期:
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVEDemo;
(function (AllpassHVEDemo) {
    var onlinestore;
    (function (onlinestore) {
        var previewvideo = /** @class */ (function (_super) {
            __extends(previewvideo, _super);
            function previewvideo(businessName) {
                var _this = _super.call(this, businessName) || this;
                //private VideoReadUrl: any = acbbBasicConfig.GetPluginValueVideo("videoread");
                _this.VideoReadUrl = commonFunction.getOss_base_video_file_url();
                _this.videourl = new ap.scripts.common.acbbcommon().getQueryString("videourl") || "";
                _this.isUploadSuc = false;
                _this.video = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            previewvideo.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            previewvideo.prototype.renderData = function () {
                var self = this;
                self.video = self.VideoReadUrl + self.videourl;
                if (self.videourl.length > 0)
                    self.isUploadSuc = true;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            previewvideo.prototype.initAtComplete = function () {
                var self = previewvideoself;
            };
            /*初始化动态数据*/
            previewvideo.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            previewvideo.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 保存
             */
            previewvideo.prototype.okBut = function () {
                var self = this;
                window.parent.Dialog.Close();
            };
            return previewvideo;
        }(ap.core.page));
        onlinestore.previewvideo = previewvideo;
    })(onlinestore = AllpassHVEDemo.onlinestore || (AllpassHVEDemo.onlinestore = {}));
})(AllpassHVEDemo || (AllpassHVEDemo = {}));
var previewvideoself = new AllpassHVEDemo.onlinestore.previewvideo("");
