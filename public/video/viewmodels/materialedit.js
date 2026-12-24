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
** 创建日期: 2020年3月31日 15时09分
** 描 述: 选择视频编辑内容
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var materialedit = /** @class */ (function (_super) {
            __extends(materialedit, _super);
            function materialedit(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.userID = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //是否编辑修改
                _this.isEdit = new ap.scripts.common.acbbcommon().getQueryString("isEdit");
                //图片地址
                _this.imgUrl = acbbBasicConfig.GetPluginValueVideo("imgread");
                //视频封面地址
                _this.videoUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                //视频封面图片
                _this.filename = new ap.scripts.common.acbbcommon().getQueryString("filename");
                //外层div默认高度
                _this.outDivWidth = 750;
                _this.outDivHeight = 400;
                _this.outDivProportion = parseFloat((_this.outDivWidth / _this.outDivHeight).toFixed(3)); //400除以750的值
                //选择视频的宽高
                _this.height = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("height"));
                _this.width = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("width"));
                _this.proportion = parseFloat((_this.width / _this.height).toFixed(3)); //当前视频尺寸比例
                //当前场景选择的宽高
                _this.scenceHeight = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("videoheight"));
                _this.scenceWidth = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("videowidth"));
                _this.scenceProportion = parseFloat((_this.scenceWidth / _this.scenceHeight).toFixed(3)); //当前场景尺寸比例
                //是否替换
                _this.isReplace = parseInt(new ap.scripts.common.acbbcommon().getQueryString("isReplace"));
                //拖拽的宽高
                _this.dragHeight = 0;
                _this.dragWidth = 0;
                //内层div计算出来的宽高
                _this.innerDivWidth = 0;
                _this.innerDivHeight = 0;
                //视频时间
                _this.time = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("time"));
                _this.timeFormat = "";
                _this.playTime = "00:00.00";
                //视频播放状态
                _this.videoPlayState = 1; //1、暂停，2、播放
                _this.type = parseInt(new ap.scripts.common.acbbcommon().getQueryString("type"));
                _this.isVideoCut = false;
                //保存实体
                _this.saveEntity = {
                    EntityID: new ap.scripts.common.acbbcommon().getQueryString("id"),
                    VideoID: new ap.scripts.common.acbbcommon().getQueryString("VideoID"),
                    MaterialType: _this.type,
                    PlatFormFileUrl: _this.type == 1 ? _this.videoUrl : _this.imgUrl,
                    MaterialName: _this.filename,
                    StartTime: 0,
                    Duration: 0,
                    VideoTimeLength: _this.time,
                    CutContent: {
                        Left: 0,
                        Top: 0,
                        Width: 0,
                        Height: 0,
                        Rate: 0
                    },
                    IsRemoveAudio: 2,
                    Width: parseFloat(new ap.scripts.common.acbbcommon().getQueryString("width")),
                    Height: parseFloat(new ap.scripts.common.acbbcommon().getQueryString("height")),
                    OriginalName: new ap.scripts.common.acbbcommon().getQueryString("MaterialName")
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            materialedit.prototype.initAtInteractive = function () {
            };
            /*初始化静态数据*/
            materialedit.prototype.renderData = function () {
            };
            /*页面js,css加载完成，相当于window.onload()*/
            materialedit.prototype.initAtComplete = function () {
                var self = this;
                if (self.saveEntity.MaterialType == 1) {
                    $('.range-slider').jRange({
                        from: 0,
                        to: self.time,
                        step: 0.01,
                        scale: [0, self.time],
                        format: function (value) { return value; },
                        width: 540,
                        showLabels: true,
                        isRange: true,
                        showScale: false
                    });
                }
                //根据当前视频尺寸、选择视频宽度计算可拖拽范围
                //proportion 视频宽高比例
                //outDivProportion 外层div宽高比
                //scenceProportion 当前场景宽高比
                //外层div默认高度
                //public outDivWidth = 750;
                //public outDivHeight = 400;
                //public outDivProportion = parseFloat((this.outDivWidth / this.outDivHeight).toFixed(3));//400除以750的值
                ////选择视频的宽高
                //public height = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("height"));
                //public width = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("width"));
                //public proportion = parseFloat((this.width / this.height).toFixed(3));//当前视频尺寸比例
                ////当前场景选择的宽高
                //public scenceHeight = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("videoheight"));
                //public scenceWidth = parseFloat(new ap.scripts.common.acbbcommon().getQueryString("videowidth"));
                //public scenceProportion = parseFloat((this.scenceWidth / this.scenceHeight).toFixed(3));//当前场景尺寸比例
                if (self.proportion == self.outDivProportion) { //比例与当前外围比例一致，则不需要调整宽高，直接全部显示
                    self.saveEntity.CutContent.Rate = self.width / self.outDivWidth; //等比例，但是视频也存在缩放
                    if (self.proportion == self.scenceProportion) { //场景尺寸和选择视频尺寸一致，则不需要截取，截取宽高为最大
                        self.innerDivWidth = self.outDivWidth;
                        self.innerDivHeight = self.outDivHeight;
                        self.dragWidth = self.outDivWidth;
                        self.dragHeight = self.outDivHeight;
                    }
                    else if (self.proportion > self.scenceProportion) { //横向截取
                        self.innerDivWidth = self.outDivWidth;
                        self.innerDivHeight = self.outDivHeight;
                        self.dragWidth = (self.scenceProportion / self.proportion) * self.outDivWidth; //宽度需要计算
                        self.dragHeight = self.outDivHeight;
                    }
                    else if (self.proportion < self.scenceProportion) { //需要竖向截取
                        self.innerDivWidth = self.outDivWidth;
                        self.innerDivHeight = self.outDivHeight;
                        self.dragWidth = self.outDivWidth;
                        self.dragHeight = (self.proportion / self.scenceProportion) * self.outDivHeight; //高度需要计算
                    }
                }
                else if (self.proportion > self.outDivProportion) { //外围比例大于视频比例
                    self.saveEntity.CutContent.Rate = self.width / self.outDivWidth; //压缩比例,横向满屏，拿宽度来比较
                    self.innerDivWidth = self.outDivWidth; //宽度等于外层div宽度
                    self.innerDivHeight = parseFloat(((1 / self.proportion) * self.innerDivWidth).toFixed(2));
                    if (self.proportion == self.scenceProportion) {
                        self.dragWidth = self.innerDivWidth;
                        self.dragHeight = self.innerDivHeight;
                    }
                    else if (self.proportion > self.scenceProportion) { //横向截取
                        self.dragHeight = self.innerDivHeight;
                        self.dragWidth = self.scenceProportion * self.dragHeight;
                    }
                    else if (self.proportion < self.scenceProportion) { //需要竖向截取
                        self.dragWidth = self.innerDivWidth;
                        self.dragHeight = parseFloat(((1 / self.scenceProportion) * self.dragWidth).toFixed(2));
                    }
                }
                else if (self.proportion < self.outDivProportion) { //外围比例小于视频比例
                    self.saveEntity.CutContent.Rate = self.height / self.outDivHeight;
                    self.innerDivHeight = self.outDivHeight; //高度不变,视频高度
                    self.innerDivWidth = self.innerDivHeight * self.proportion; //视频宽度
                    if (self.proportion == self.scenceProportion) { //视频比例和场景比例一致
                        self.dragWidth = self.innerDivWidth;
                        self.dragHeight = self.innerDivHeight;
                    }
                    else if (self.proportion > self.scenceProportion) { //横向截取
                        self.dragHeight = self.innerDivHeight;
                        self.dragWidth = self.scenceProportion * self.dragHeight;
                    }
                    else if (self.proportion < self.scenceProportion) { //需要竖向截取
                        self.dragWidth = self.innerDivWidth;
                        self.dragHeight = parseFloat(((1 / self.scenceProportion) * self.dragWidth).toFixed(2));
                    }
                }
                if (self.dragWidth > self.scenceWidth && self.dragHeight <= self.scenceHeight) {
                    self.dragWidth = self.scenceWidth;
                    self.dragHeight = (self.scenceHeight / self.scenceWidth) * self.dragWidth;
                }
                else if (self.dragWidth < self.scenceWidth && self.dragHeight > self.scenceHeight) {
                    self.dragHeight = self.scenceHeight;
                    self.dragWidth = (self.scenceWidth / self.scenceHeight) * self.dragHeight;
                }
                else if (self.dragWidth > self.scenceWidth && self.dragHeight > self.scenceHeight) {
                    self.dragWidth = self.scenceWidth;
                    self.dragHeight = self.scenceHeight;
                }
                self.timeFormat = commonFunction.getTimeMinuteAndSecond(self.time, true);
                self.videoObj = document.getElementById("video");
                if (self.type == 3) {
                    self.saveEntity.Duration = 3;
                }
                setTimeout(function () {
                    $("#dragContent").Tdrag({
                        scope: "#innerContainer",
                    });
                    if (self.isReplace == 2) {
                        self.action("/getVideoDetail/" + new ap.scripts.common.acbbcommon().getQueryString("id"));
                    }
                }, 500);
            };
            /*初始化动态数据*/
            materialedit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取视频详情回调
             * @param data 视频详情
             */
            materialedit.prototype.on_getVideoDetail = function (data) {
                var self = materialeditself;
                if (data) {
                    self.saveEntity.IsRemoveAudio = data.IsRemoveAudio;
                    $('.range-slider').jRange('setValue', data.StartTime + ',' + (data.StartTime + data.Duration));
                    self.saveEntity.Duration = data.Duration;
                    var dragContent = document.getElementById("dragContent");
                    var cut = JSON.parse(data.CutContent);
                    dragContent.style.left = cut.Left + 'px';
                    dragContent.style.top = cut.Top + 'px';
                    dragContent.style.width = cut.Width + 'px';
                    dragContent.style.height = cut.Height + 'px';
                }
            };
            /**
             * 播放或者暂停
             */
            materialedit.prototype.play = function () {
                var self = this;
                if (self.videoObj.paused) { //已暂停，则从头播放
                    self.videoObj.currentTime = parseFloat(document.getElementById("rangeInput").value.split(',')[0]);
                    self.videoObj.play();
                    self.videoPlayState = 2;
                }
                else { //暂停
                    self.videoObj.pause();
                    self.videoPlayState = 1;
                }
                self.videoPlay();
            };
            /**
             * 到达结束时间就不播放
             */
            materialedit.prototype.videoPlay = function () {
                if (materialeditself.videoObj.paused) {
                    window.cancelAnimationFrame(materialeditself.timer);
                    materialeditself.videoPlayState = 1;
                }
                else {
                    var endTime = parseFloat(document.getElementById("rangeInput").value.split(',')[1]);
                    if (materialeditself.videoObj.currentTime <= endTime) {
                        materialeditself.playTime = commonFunction.getTimeMinuteAndSecond(materialeditself.videoObj.currentTime.toFixed(2), true);
                        materialeditself.timer = window.requestAnimationFrame(materialeditself.videoPlay);
                    }
                    else {
                        materialeditself.videoObj.pause();
                        window.cancelAnimationFrame(materialeditself.timer);
                        materialeditself.playTime = commonFunction.getTimeMinuteAndSecond(endTime, true);
                        materialeditself.videoPlayState = 1;
                    }
                }
            };
            /**
             * 获取图片地址
             * @returns 图片地址
             */
            materialedit.prototype.formatImage = function () {
                var self = this;
                if (self.type == 1) {
                    return self.videoUrl + self.filename.replace('mp4', 'png');
                }
                else {
                    return self.imgUrl + self.filename;
                }
            };
            /**
             * 是否保存视频点击
             */
            materialedit.prototype.isRemoveAudioClick = function () {
                var self = this;
                self.saveEntity.IsRemoveAudio = self.saveEntity.IsRemoveAudio == 1 ? 2 : 1;
            };
            /**
             * 视频保存
             * @returns 保存验证结果
             */
            materialedit.prototype.videoSave = function () {
                var self = this;
                if (self.type == 1) {
                    var rangeList = document.getElementById("rangeInput").value.split(',');
                    self.saveEntity.StartTime = parseFloat(rangeList[0]);
                    self.saveEntity.Duration = parseFloat(rangeList[1]) - parseFloat(rangeList[0]);
                }
                else {
                    if (!$("#imageCheck").validate()) {
                        return false;
                    }
                    self.saveEntity.StartTime = 0;
                    self.saveEntity.Duration = parseInt(self.saveEntity.Duration);
                    self.saveEntity.VideoTimeLength = parseInt(self.saveEntity.Duration);
                }
                if (self.saveEntity.Duration > 180) {
                    Dialog.Alert("截取视频时长超过3分钟", 8);
                    return false;
                }
                var dragContent = document.getElementById("dragContent");
                self.saveEntity.CutContent.Left = parseFloat(dragContent.style.left.replace("px", ""));
                self.saveEntity.CutContent.Top = parseFloat(dragContent.style.top.replace("px", ""));
                self.saveEntity.CutContent.Width = parseFloat(dragContent.style.width.replace("px", ""));
                self.saveEntity.CutContent.Height = parseFloat(dragContent.style.height.replace("px", ""));
                if (self.isEdit == "2") { //保存
                    self.isVideoCut = true;
                    self.action("/addVideoDetailSourceAPI/saveEntity/");
                }
                else { //更新
                    //检查，当前已添加的文本、字幕、图片是否时间超时
                    //找出当前最大的时间
                    var maxTime = 0;
                    //
                    var textConetnt = parent.videoeditself.videoEditInfoEdit.TextContent;
                    for (var i = 0; i < textConetnt.length; i++) {
                        if (maxTime < (parseFloat(textConetnt[i].startTime) + parseFloat(textConetnt[i].duration))) {
                            maxTime = (parseFloat(textConetnt[i].startTime) + parseFloat(textConetnt[i].duration));
                        }
                    }
                    var subtitleConetnt = parent.videoeditself.videoEditInfoEdit.SubtitleContent;
                    for (var i = 0; i < subtitleConetnt.length; i++) {
                        if (maxTime < (parseFloat(subtitleConetnt[i].startTime) + parseFloat(subtitleConetnt[i].duration))) {
                            maxTime = (parseFloat(subtitleConetnt[i].startTime) + parseFloat(subtitleConetnt[i].duration));
                        }
                    }
                    var imageContent = parent.videoeditself.videoEditInfoEdit.ImageContent;
                    for (var i = 0; i < imageContent.length; i++) {
                        if (maxTime < (parseFloat(imageContent[i].startTime) + parseFloat(imageContent[i].duration))) {
                            maxTime = (parseFloat(imageContent[i].startTime) + parseFloat(imageContent[i].duration));
                        }
                    }
                    if (self.saveEntity.VideoTimeLength < maxTime) {
                        Dialog.Alert("素材时长要大于效果元素的显示时间", 8);
                        return false;
                    }
                    self.isVideoCut = true;
                    self.action("/updateVideoDetailSourceAPI/saveEntity/");
                }
            };
            /**
             * 保存回调
             * @param data 保存结果
             */
            materialedit.prototype.on_addVideoDetailSourceAPI = function (data) {
                var self = this;
                if (data == -1) {
                    Dialog.Alert("当前作品已删除", 8);
                    setTimeout(function () {
                        parent.window.location.href = "../views/list.html?UserID=" + self.userID + "&ExperimentID=" + self.experimentID;
                    }, 2000);
                    return;
                }
                if (data == -2) {
                    Dialog.Alert("当前场景已删除", 8);
                    setTimeout(function () {
                        parent.videoeditself.action("/getVideoInfoAPI/searchEntity/");
                        parent.Dialog.Close();
                    }, 2000);
                    return;
                }
                self.isVideoCut = false;
                Dialog.Alert("保存成功", 1);
                setTimeout(function () {
                    parent.videoeditself.saveVideoOrImage(data);
                    parent.Dialog.Close();
                }, 2000);
            };
            /**
             * 保存更新回调
             * @param data 保存结果
             */
            materialedit.prototype.on_updateVideoDetailSourceAPI = function (data) {
                var self = this;
                if (data == -1) {
                    Dialog.Alert("当前作品已删除", 8);
                    setTimeout(function () {
                        parent.window.location.href = "../views/list.html?UserID=" + self.userID + "&ExperimentID=" + self.experimentID;
                    }, 2000);
                    return;
                }
                if (data == -2) {
                    Dialog.Alert("当前场景已删除", 8);
                    setTimeout(function () {
                        parent.videoeditself.action("/getVideoInfoAPI/searchEntity/");
                        parent.Dialog.Close();
                    }, 2000);
                    return;
                }
                self.isVideoCut = false;
                Dialog.Alert("保存成功", 1);
                setTimeout(function () {
                    parent.videoeditself.saveVideoOrImage(data);
                    parent.Dialog.Close();
                }, 2000);
            };
            /**
             * 返回
             */
            materialedit.prototype.back = function () {
                var self = materialeditself;
                if (self.isReplace == 2) {
                    parent.Dialog.Close();
                }
                else {
                    history.go(-1);
                }
            };
            /**
             * 开始结束时间微调
             * @param position 1-开始时间 2-结束时间
             * @param value 位移值
             */
            materialedit.prototype.moveFineTuning = function (position, value) {
                var self = materialeditself;
                var start = 0;
                var end = self.time;
                var rangeTimeList = document.getElementById("rangeInput").value.split(',');
                var startTime = parseFloat(rangeTimeList[0]);
                var endTime = parseFloat(rangeTimeList[1]);
                if (position == 1) {
                    startTime = startTime + value;
                    if (startTime < 0) {
                        startTime = 0;
                    }
                    if (startTime > endTime) {
                        startTime = endTime;
                    }
                }
                else {
                    endTime = endTime + value;
                    if (endTime > end) {
                        endTime = end;
                    }
                    if (endTime < startTime) {
                        endTime = startTime;
                    }
                }
                var rangeValue = startTime.toString() + ',' + endTime.toString();
                $('.range-slider').jRange('setValue', rangeValue);
            };
            return materialedit;
        }(ap.core.page));
        main.materialedit = materialedit;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var materialeditself = new allpasssvp.main.materialedit("../../video/workers/materialbll.js");
