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
    var videoplan;
    (function (videoplan) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var videoproduction = /** @class */ (function (_super) {
            __extends(videoproduction, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function videoproduction(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                _this.toolOption = new ap.common.commonjson().videoClipTool;
                //转换视频第一针图片地址
                _this.videoImg = acbbBasicConfig.GetPluginValueVideoImg("videoreadimg");
                //视频封面地址
                _this.videoUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                //视频预览宽高
                _this.canvasHeight = 400;
                _this.canvasWidth = 750;
                //内置工具视频
                _this.videoEntity = {
                    VideoID: ""
                };
                //内置工具封面地址
                _this.coverImageUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.coverImageUrl;
                //视频上传
                _this.isNewUpload = false;
                //视频文件
                _this.file = null;
                //上传状态 -1-未上传过 0-开始上传 1-视频上传成功，获取参数中
                _this.uploadStatus = -1;
                _this.sizeOptions = new ap.common.commonjson().videoSize;
                _this.saveEntity = {
                    ProductionID: acbbTips.GetValue("EmptyGUID"),
                    ExperimentID: loginEntity.experimentID,
                    Category: 1,
                    VideoUrl: "",
                    CoverUrl: "",
                    VideoID: acbbTips.GetValue("EmptyGUID"),
                    DescriptionWork: "",
                    VideoPeriod: "",
                    Size: 0,
                };
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                };
                _this.videoSearchEntity = {
                    id: acbbTips.GetValue("EmptyGUID")
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            videoproduction.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            videoproduction.prototype.renderData = function () {
                var self = videoproductionself;
                self.rightsidebar.taskSort = ap.common.commonenum.VideoPlanTaskName.短视频营销;
                self.bindUpload();
                self.action("/getVideoProduction/" + loginEntity.experimentID);
            };
            /**
             * 获取学生做的短视频制作-回调
             * @param data
             */
            videoproduction.prototype.on_getVideoProduction = function (data) {
                var self = videoproductionself;
                if (data != null && data != '') {
                    self.saveEntity.ProductionID = data.ProductionID;
                    self.saveEntity.VideoID = data.VideoID;
                    self.saveEntity.Category = data.Category;
                    self.saveEntity.VideoUrl = data.VideoUrl;
                    self.saveEntity.CoverUrl = data.CoverUrl;
                    self.saveEntity.DescriptionWork = data.DescriptionWork;
                    self.saveEntity.VideoPeriod = data.VideoPeriod;
                    self.saveEntity.Size = data.Size;
                    if (self.saveEntity.VideoID != acbbTips.GetValue("EmptyGUID")) {
                        self.videoSearchEntity.id = self.saveEntity.VideoID;
                        self.action("/getVideoBasicInfo/videoSearchEntity");
                    }
                    else {
                        self.isNewUpload = true;
                    }
                }
            };
            /**
             * 获取内置视频信息
             * @param data 内置视频信息
             */
            videoproduction.prototype.on_getVideoBasicInfo = function (data) {
                var self = videoproductionself;
                self.videoEntity = data;
            };
            /*初始化上传*/
            videoproduction.prototype.bindUpload = function () {
                var self = this;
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
             * 作品尺寸选择
             * @param name 对应参数
             * @param value 选择值
             */
            videoproduction.prototype.btnSize = function (name, value) {
                var self = this;
                self.saveEntity[name] = value;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + name));
                });
            };
            /**
             * 上传视频回调
             * @param item 视频数据
             */
            videoproduction.prototype.setVideo = function (item) {
                var self = videoproductionself;
                self.saveEntity.VideoID = item.VideoID;
                self.videoEntity = item;
                ap.ui.widget.Validate.RemoveOneTip(document.getElementById("uploadVideoTool"));
            };
            /**
             * 工具选择
             * @param value 选择值
             */
            videoproduction.prototype.selectCategory = function (value) {
                var self = this;
                self.saveEntity["Category"] = value;
                ap.ui.widget.Validate.RemoveOneTip(document.getElementById("videoUpload"));
                ap.ui.widget.Validate.RemoveOneTip(document.getElementById("uploadVideoTool"));
            };
            /**
             * 视频预览
             */
            videoproduction.prototype.videoPlay = function () {
                var self = this;
                Dialog.Iframe("视频预览", 850, 600, '../../base/views/videourlplay.html?FileUrl=' + self.videoUrl + self.saveEntity.VideoUrl);
            };
            /**
             * 重新上传
             */
            videoproduction.prototype.reupload = function () {
                var self = this;
                document.querySelector("#videoUpload a").click();
            };
            /* 刷新封面图片 */
            videoproduction.prototype.refreshImg = function () {
                var self = videoproductionself;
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
             * 视频制作
             */
            videoproduction.prototype.toSet = function () {
                window.open('../../video/views/list.html', 'videoedit');
            };
            /**
             * 视频上传
             */
            videoproduction.prototype.videoUpload = function () {
                var self = this;
                Dialog.Iframe("选择作品", 920, 600, '../../video/views/videolist.html?id=' + self.saveEntity.VideoID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            videoproduction.prototype.initAtComplete = function () {
                var self = videoproductionself;
            };
            /*初始化动态数据*/
            videoproduction.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 上一步
             */
            videoproduction.prototype.btnBefore = function () {
                window.location.href = "contentplan.html";
            };
            /**
             * 保存
             */
            videoproduction.prototype.btnSave = function () {
                var self = videoproductionself;
                if (!$("#tbVideo").validate()) {
                    return;
                }
                self.saveEntity.CoverUrl = self.saveEntity.CoverUrl.split("?")[0];
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateProduction/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            videoproduction.prototype.on_updateProduction = function (data) {
                var self = videoproductionself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ProductionID = data.result;
                    setTimeout(function () {
                        window.location.href = "videopublish.html";
                    }, 500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return videoproduction;
        }(ap.core.page));
        videoplan.videoproduction = videoproduction;
    })(videoplan = allpassdcsc.videoplan || (allpassdcsc.videoplan = {}));
})(allpassdcsc || (allpassdcsc = {}));
var videoproductionself = new allpassdcsc.videoplan.videoproduction("../workers/videoplanbll.js");
