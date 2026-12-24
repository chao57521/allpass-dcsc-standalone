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
        var newmediatokit = /** @class */ (function (_super) {
            __extends(newmediatokit, _super);
            function newmediatokit(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.toolOption = new ap.common.commonjson().videoClipTool;
                //转换视频第一针图片地址
                _this.videoImg = acbbBasicConfig.GetPluginValueVideoImg("videoreadimg");
                //视频封面地址
                _this.videoUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                //视频上传
                _this.isNewUpload = false;
                //视频文件
                _this.file = null;
                //上传状态 -1-未上传过 0-开始上传 1-视频上传成功，获取参数中
                _this.uploadStatus = -1;
                _this.labelList = [];
                _this.label = "";
                _this.saveEntity = {
                    TokitID: acbbTips.GetValue("EmptyGUID"),
                    VideoUrl: "",
                    CoverUrl: "",
                    TokitTitle: "",
                    TokitTopic: "",
                    ExperimentID: loginEntity.experimentID,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            newmediatokit.prototype.initAtInteractive = function () {
                var self = newmediatokitself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.hidLabel = new ap.ui.widget.input("hidLabel");
            };
            /*初始化静态数据*/
            newmediatokit.prototype.renderData = function () {
                var self = newmediatokitself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品新媒体营销;
                self.bindUpload();
                self.action("/getTokitInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            newmediatokit.prototype.initAtComplete = function () {
                var self = newmediatokitself;
            };
            /*初始化动态数据*/
            newmediatokit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取抖音信息-回调
             * @param data
             */
            newmediatokit.prototype.on_getTokitInfo = function (data) {
                var self = newmediatokitself;
                if (data != null && data != "") {
                    self.saveEntity.CoverUrl = data.CoverUrl;
                    self.saveEntity.VideoUrl = data.VideoUrl;
                    self.saveEntity.TokitTitle = data.TokitTitle;
                    self.saveEntity.TokitTopic = data.TokitTopic;
                    self.labelList = JSON.parse(data.TokitTopic);
                    self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                    self.isNewUpload = true;
                }
            };
            /*初始化上传*/
            newmediatokit.prototype.bindUpload = function () {
                var self = newmediatokitself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVideoSpecial("videoUpload", "videoupload.html", function (file, response, images) {
                    self.file = file;
                    var urlList = response.NewFileName.split('.');
                    urlList[1] = "png";
                    self.saveEntity.VideoUrl = response.NewFileName;
                    self.uploadStatus = 1;
                    var video = new AllPass.Widget.Video();
                    video.getVideoInfoUrl = self.videoImg + response.NewFileName;
                    video.OnSuccess = function (data) {
                        self.saveEntity.CoverUrl = urlList.join(".");
                        // self.saveEntity.VideoPeriod=parseFloat(data.Duration.TotalSeconds);
                        self.isNewUpload = true;
                        Vue.nextTick(function () {
                            ap.ui.widget.Validate.validInput(document.querySelector("#hidVideo"));
                        });
                        Dialog.Alert("上传成功", 1);
                    };
                    video.getVideoInfo();
                }, function () { }, null, function () { self.uploadStatus = 0; self.saveEntity.CoverUrl = ""; self.isNewUpload = false; }, function () { });
            };
            /**
             * 视频预览
             */
            newmediatokit.prototype.videoPlay = function () {
                var self = this;
                Dialog.Iframe("视频预览", 850, 600, '../../base/views/videourlplay.html?FileUrl=' + self.videoUrl + self.saveEntity.VideoUrl);
            };
            /**
             * 重新上传
             */
            newmediatokit.prototype.reupload = function () {
                var self = newmediatokitself;
                document.querySelector("#videoUpload a").click();
            };
            /**
             * 刷新封面图片
             */
            newmediatokit.prototype.refreshImg = function () {
                var self = newmediatokitself;
                if (self.uploadStatus >= 2) {
                    $("#videoCover").attr("src", "../../images/video/nocover.png");
                }
                if (self.uploadStatus > 0 && self.uploadStatus < 2) {
                    var url = URL.createObjectURL(self.file);
                    var videoElement_1 = document.createElement('video');
                    videoElement_1.src = url;
                    videoElement_1.currentTime = 1;
                    videoElement_1.setAttribute('width', 240);
                    videoElement_1.setAttribute('height', 160);
                    // videoElement.addEventListener('loadedmetadata', function () {
                    //     // 视频时长值的获取要等到这个匿名函数执行完毕才产生
                    //     alert(videoElement.duration); //得到时长为秒，小数，182.36
                    // });
                    videoElement_1.addEventListener('loadeddata', function () {
                        var canvas = document.createElement("canvas");
                        var width = videoElement_1.width;
                        var height = videoElement_1.height;
                        canvas.width = width;
                        canvas.height = height;
                        canvas.getContext("2d").drawImage(videoElement_1, 0, 0, width, height);
                        var dataURL = canvas.toDataURL('image/png');
                        $("#videoCover").attr("src", dataURL);
                    });
                    window.setTimeout(function () {
                        self.saveEntity.CoverUrl = self.saveEntity.CoverUrl.split("?")[0] + "?" + Math.random();
                    }, 2000);
                    self.uploadStatus++;
                }
            };
            /**
             * 添加标签
             */
            newmediatokit.prototype.btnAddLabel = function () {
                var self = newmediatokitself;
                if (self.labelList.length >= 5) {
                    Dialog.Alert("最多添加5个标签", 8);
                    return;
                }
                if (self.label == "") {
                    Dialog.Alert("请填写标签内容", 8);
                    return;
                }
                self.labelList.push(self.label);
                self.label = "";
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
            };
            /**
             * 删除标签
             * @param index
             */
            newmediatokit.prototype.btnDelLabel = function (index) {
                var self = newmediatokitself;
                self.labelList.splice(index, 1);
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
            };
            /**
             * 保存
             */
            newmediatokit.prototype.btnSave = function () {
                var self = newmediatokitself;
                if (!$("#tbTotkit").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    var productIDs = "";
                    self.saveEntity.TokitTopic = JSON.stringify(self.labelList);
                    self.action("/updateTokitInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            newmediatokit.prototype.on_updateTokitInfo = function (data) {
                var self = newmediatokitself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.TokitID = data.result;
                }
                else if (data.flag == -1) {
                    Dialog.Alert(data.result, 8);
                    return;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return newmediatokit;
        }(ap.core.page));
        ruralcommerce.newmediatokit = newmediatokit;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var newmediatokitself = new allpassdcsc.ruralcommerce.newmediatokit("../workers/newmediabll.js");
