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
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var newmediaheadline = /** @class */ (function (_super) {
            __extends(newmediaheadline, _super);
            function newmediaheadline(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.saveEntity = {
                    HeadlineID: acbbTips.GetValue("EmptyGUID"),
                    HeadlineTitle: "",
                    HeadlineContent: "",
                    ExperimentID: loginEntity.experimentID,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            newmediaheadline.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                //  self.activeContent = new ap.ui.widget.textarea("activeContent1");
                self.hidActiveContent = new ap.ui.widget.input("hidActiveContent");
            };
            /*初始化静态数据*/
            newmediaheadline.prototype.renderData = function () {
                var self = newmediaheadlineself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品新媒体营销;
                self.editor = commonFunction.initkindeditor("#txtActiveContent", self.editorblur);
                self.action("/getHeadlineInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            newmediaheadline.prototype.initAtComplete = function () {
                var self = newmediaheadlineself;
            };
            /*初始化动态数据*/
            newmediaheadline.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 富文本失去焦点回调
             * @param e
             */
            newmediaheadline.prototype.editorblur = function (e) {
                var self = newmediaheadlineself;
                self.hidActiveContent.value = newmediaheadlineself.editor.html();
                Vue.nextTick(function () {
                    $("#txtActiveContent").validate();
                });
            };
            /**
             * 获取抖音信息-回调
             * @param data
             */
            newmediaheadline.prototype.on_getHeadlineInfo = function (data) {
                var self = newmediaheadlineself;
                if (data != null && data != "") {
                    self.saveEntity.HeadlineTitle = data.HeadlineTitle;
                    self.saveEntity.HeadlineContent = data.HeadlineContent;
                    self.saveEntity.HeadlineID = data.HeadlineID;
                    self.editor.html(data.HeadlineContent);
                    self.hidActiveContent.value = data.HeadlineContent;
                }
            };
            /**
             * 保存
             */
            newmediaheadline.prototype.btnSave = function () {
                var self = newmediaheadlineself;
                if (!$("#tbHeadline").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.HeadlineContent = self.editor.html();
                    self.action("/updateHeadlineInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            newmediaheadline.prototype.on_updateHeadlineInfo = function (data) {
                var self = newmediaheadlineself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.HeadlineID = data.result;
                }
                else if (data.flag == -1) {
                    Dialog.Alert(data.result, 8);
                    return;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            //视频预览
            newmediaheadline.prototype.previewClick = function () {
                Dialog.Iframe("预览视频", 800, 600, "previewvideo.html");
            };
            return newmediaheadline;
        }(ap.core.page));
        ruralcommerce.newmediaheadline = newmediaheadline;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var newmediaheadlineself = new allpassdcsc.ruralcommerce.newmediaheadline("../workers/newmediabll.js");
