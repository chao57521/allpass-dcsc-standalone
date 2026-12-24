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
** 创建人:   liushu
** 创建日期: 2020年14月14日
** 描 述: 内容策划
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var newmediawechat = /** @class */ (function (_super) {
            __extends(newmediawechat, _super);
            function newmediawechat(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                _this.tweetsId = "";
                _this.hidePlatform = "";
                _this.showPreview = 1;
                _this.isUploadSucc = false;
                //是否显示话题
                _this.isShowTopic = false;
                //整个推文信息
                _this.tweetsInfo = {
                    WechatContent: "",
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID
                };
                _this.saveEntity = {
                    WechatID: acbbTips.GetValue("EmptyGUID"),
                    WechatTitle: "",
                    WechatKeyWords: "",
                    CoverImg: "",
                    WechatInfo: "",
                    WechatContent: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            newmediawechat.prototype.initAtInteractive = function () {
                var self = newmediawechatself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.emoticon = new ap.ui.widget.emoticon("emoticon");
                //  self.entryinfo = new ap.ui.widget.textarea("entryinfo");
            };
            /**
             * 初始化静态数据
             */
            newmediawechat.prototype.renderData = function () {
                var self = newmediawechatself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品新媒体营销;
                self.bindUpload();
                self.action("/getWechatInfo/" + loginEntity.experimentID);
            };
            /**
             * 获取微博信息-回调
             * @param data
             */
            newmediawechat.prototype.on_getWechatInfo = function (data) {
                var self = newmediawechatself;
                if (data != null && data != "") {
                    self.saveEntity.WechatContent = data.WechatContent;
                    if (self.saveEntity.WechatContent != "") {
                        self.isUploadSucc = true;
                        Vue.nextTick(function () {
                            ap.ui.widget.Validate.validInput(document.querySelector("#hidTweets"));
                        });
                    }
                    if (data.CoverImg != null && data.CoverImg != "") {
                        self.saveEntity.CoverImg = data.CoverImg;
                    }
                    if (data.WechatInfo != null && data.WechatInfo != "") {
                        self.saveEntity.WechatInfo = data.WechatInfo;
                    }
                    if (data.WechatKeyWords != null && data.WechatKeyWords != "") {
                        self.saveEntity.WechatKeyWords = data.WechatKeyWords;
                    }
                    if (data.WechatTitle != null && data.WechatTitle != "") {
                        self.saveEntity.WechatTitle = data.WechatTitle;
                    }
                }
            };
            /*初始化上传图片*/
            newmediawechat.prototype.bindUpload = function () {
                var self = newmediawechatself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp("divImgUpload", "imageButton.html", function (file, response, images) {
                    self.saveEntity.CoverImg = response.NewFileName;
                    document.getElementById('divCover').className = 'uploader-box wbcover m-adpic u-small has_up';
                    Vue.nextTick(function () {
                        ap.ui.widget.Validate.validInput(document.querySelector("#hidImgUpload"));
                    });
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            newmediawechat.prototype.initAtComplete = function () {
                var self = newmediawechatself;
            };
            /*初始化动态数据*/
            newmediawechat.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 获取软文正文
            */
            newmediawechat.prototype.bindReload = function () {
                var self = newmediawechatself;
                self.action("/getWechatInfo/" + loginEntity.experimentID);
            };
            /**
             * 跳转写软文
             */
            newmediawechat.prototype.btnEdit = function () {
                var self = newmediawechatself;
                window.open('wechattweet.html', 'wechattweet');
            };
            /**
             * 软文预览
             */
            newmediawechat.prototype.btnView = function (type) {
                var self = newmediawechatself;
                self.showPreview = type;
            };
            /**
             * 软文删除
             */
            newmediawechat.prototype.articleDel = function () {
                var self = newmediawechatself;
                Dialog.Confirm("提示", 299, 150, "确定删除推文么？", "取消", "确定", function () { }, function () {
                    self.tweetsInfo.WechatContent = "";
                    self.action("/updateTweetsInfo/tweetsInfo");
                }, 8);
            };
            /**
           * 删除回调
           * @param data
           */
            newmediawechat.prototype.on_updateTweetsInfo = function (data) {
                var self = newmediawechatself;
                //2是提交
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.isUploadSucc = false;
                    self.saveEntity.WechatContent = "";
                    self.tweetsInfo.WechatContent = "";
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), -1);
                    self.isUploadSucc = true;
                }
            };
            /**
             * 保存
             */
            newmediawechat.prototype.btnSave = function () {
                var self = newmediawechatself;
                if (!$("#tbWechat").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateWechatInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            newmediawechat.prototype.on_updateWechatInfo = function (data) {
                var self = newmediawechatself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return newmediawechat;
        }(ap.core.page));
        ruralcommerce.newmediawechat = newmediawechat;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var newmediawechatself = new allpassdcsc.ruralcommerce.newmediawechat("../workers/newmediabll.js");
