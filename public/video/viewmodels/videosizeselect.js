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
** 创建人: 朱桂海
** 创建日期: 2020年3月18日 15时09分
** 描 述: 添加作品
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var videosizeselect = /** @class */ (function (_super) {
            __extends(videosizeselect, _super);
            function videosizeselect(businessName) {
                var _this = _super.call(this, businessName) || this;
                //学生编号
                _this.userID = loginEntity.userID;
                //实验编号
                _this.experimentID = loginEntity.experimentID;
                //视频尺寸
                _this.videoSize = 1;
                //作品名称
                _this.videoName = "";
                //视频宽度
                _this.videoWidth = "";
                //视频高度
                _this.videoHeight = "";
                _this.saveEntity = {
                    UserID: _this.userID,
                    ExperimentID: _this.experimentID,
                    VideoName: "",
                    // 1、1280px*720px，2、960px*640px，3、720px*1280px，4、640px*960px，5、800px*800px，6、自定义
                    VideoSize: 1,
                    VideoWidth: 0,
                    VideoHeight: 0,
                    ClassifyID: acbbTips.GetValue("EmptyGUID")
                };
                //所属分类
                _this.classifyID = new ap.scripts.common.acbbcommon().getQueryString("classifyid");
                //保存检查
                _this.isSave = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            videosizeselect.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            videosizeselect.prototype.renderData = function () {
                var self = this;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            videosizeselect.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            videosizeselect.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 添加视频
             * @returns 添加检查结果
             */
            videosizeselect.prototype.videoListAdd = function () {
                if (!$("#videoName").validate()) {
                    return false;
                }
                var self = videosizeselectself;
                self.saveEntity.VideoName = self.videoName;
                self.saveEntity.VideoSize = self.videoSize;
                if (self.videoSize != 6) {
                    self.saveEntity.VideoWidth = new ap.common.commonjson().VideoSizeArray[self.videoSize - 1].VideoWidth;
                    self.saveEntity.VideoHeight = new ap.common.commonjson().VideoSizeArray[self.videoSize - 1].VideoHeight;
                }
                else {
                    if (!$("#name").validate()) {
                        return false;
                    }
                    self.saveEntity.VideoWidth = parseInt(self.videoWidth);
                    self.saveEntity.VideoHeight = parseInt(self.videoHeight);
                }
                if (self.classifyID != "") {
                    self.saveEntity.ClassifyID = self.classifyID;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/addVideoList/saveEntity");
                }
            };
            /**
             * 添加视频回调
             * @param data 保存结果
             * @returns 保存结果
             */
            videosizeselect.prototype.on_addVideoList = function (data) {
                var self = this;
                if (data.flag == 1) {
                    Dialog.Alert("保存成功", 1);
                    setTimeout(function () {
                        parent.listself.action('/getPageVideoList/searchEntity');
                        parent.window.open("../views/videoedit.html?id=" + data.result + "&UserID=" + self.userID + "&ExperimentID=" + self.experimentID, 'videoedit');
                        parent.Dialog.Close();
                    }, 2000);
                    self.isSave = false;
                }
                else if (data.flag == -1) {
                    Dialog.Alert("作品名称已存在", 8);
                    self.isSave = false;
                    return false;
                }
            };
            /**
             * 修改视频尺寸
             * @param videoSize 视频尺寸
             */
            videosizeselect.prototype.changeVideoSize = function (videoSize) {
                var self = videosizeselectself;
                self.videoSize = videoSize;
                if (videoSize < 6) {
                    self.videoHeight = "";
                    self.videoWidth = "";
                    commonFunction.removeDomTipsByID("txtWidth");
                    commonFunction.removeDomTipsByID("txtHeight");
                }
            };
            return videosizeselect;
        }(ap.core.page));
        main.videosizeselect = videosizeselect;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var videosizeselectself = new allpasssvp.main.videosizeselect("../../video/workers/videosizeselectbll.js");
