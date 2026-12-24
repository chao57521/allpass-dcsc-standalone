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
** 创建日期: 2020年4月9日 15时09分
** 描 述: 视频预览
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var videoview = /** @class */ (function (_super) {
            __extends(videoview, _super);
            function videoview(businessName) {
                var _this = _super.call(this, businessName, "/getVideoInfoAPI/videoEntity/") || this;
                //图片地址
                _this.imgUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.imageUrl + "/";
                //音频地址
                _this.videoUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.coverImageUrl + "/";
                _this.reversevideoUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.reversevideoUrl + "/";
                //音频地址
                _this.voiceReadUrlProject = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.audioUrl + "/";
                //查询参数
                _this.videoEntity = {
                    id: new ap.scripts.common.acbbcommon().getQueryString("id")
                };
                //视频预览宽高
                _this.canvasWidth = new ap.scripts.common.acbbcommon().getQueryString("canvasWidth");
                _this.canvasHeight = new ap.scripts.common.acbbcommon().getQueryString("canvasHeight");
                //视频信息
                _this.videoInfo = [];
                _this.videoDetailObj = [];
                //视频封面
                _this.coverImage = "";
                //视频播放参数
                _this.videoPlayIndex = -1;
                _this.videoSpeed = 1;
                _this.videoTime = 0;
                _this.videoTimeShow = "00:00.00";
                _this.videoPlayTime = "00:00.00";
                _this.videoPlayEndTime = 0;
                _this.playStatus = 1;
                _this.pageIsLoad = false;
                _this.textList = [];
                _this.subtitleList = [];
                _this.imageList = [];
                _this.audioList = [];
                _this.parTagType = 0;
                _this.dragging = false;
                //下拉框数组
                _this.fontJson = new ap.common.commonjson().Font;
                _this.fontCSSJson = new ap.common.commonjson().FontCSS;
                _this.fontSizeJson = new ap.common.commonjson().FontSize;
                _this.flag = 0.05;
                _this.texti = -1;
                _this.subtitlei = -1;
                _this.imagei = -1;
                _this.audioi = -1;
                _this.isFadeOut = false;
                _this.isFadeOutImg = false;
                _this.isIE = false;
                //背景音频参数
                _this.playOrPauseFlag = false;
                _this.url = "";
                _this.cutduration = "";
                _this.cutstartTime = "";
                _this.cycle = "";
                _this.isCycle = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            videoview.prototype.initAtInteractive = function () {
            };
            /*初始化静态数据*/
            videoview.prototype.renderData = function () {
            };
            /*页面js,css加载完成，相当于window.onload()*/
            videoview.prototype.initAtComplete = function () {
                var self = this;
                var userAgent = navigator.userAgent.toLowerCase();
                if (userAgent.match(/rv:([\d.]+)\) like gecko/) || userAgent.match(/msie ([\d.]+)/) || userAgent.match(/edge\/([\d.]+)/)) {
                    self.isIE = true;
                }
                self.videoObj = document.getElementById("video");
                self.videoRangeObj = document.getElementById("videoRange");
                self.showContent = document.getElementById("showContent");
                //self.textShowObj = document.getElementById("textShow");
                self.subtitleShowObj = document.getElementById("subtitleShow");
                self.imageShowObj = document.getElementById("imageShow");
                self.audioPlayObj = document.getElementById("audio");
                self.videoObj.addEventListener('play', function () {
                    self.playVideo();
                }, false);
                //video暂停，则停止渲染画布
                self.videoObj.addEventListener('pause', function () {
                    //console.log("pause")
                }, false);
                //video结束，则停止渲染画布
                self.videoObj.addEventListener('ended', function () {
                    //本次场景下的视频已播放结束
                    //清除监测
                    window.cancelAnimationFrame(videoviewself.timer);
                    //本次视频结束后，已播放的总时间
                    self.videoPlayEndTime += self.videoObj.currentTime;
                    self.videoObj.pause();
                    var spanAllObj = self.showContent.querySelectorAll("[index_text]");
                    // spanAllObj.forEach(item => {
                    //     item.remove();
                    // })
                    if (spanAllObj.length > 0) {
                        for (var i = 0; i < spanAllObj.length; i++) {
                            if (self.isIE) {
                                spanAllObj[i].removeNode();
                            }
                            else {
                                spanAllObj[i].remove();
                            }
                        }
                    }
                    var spanImageAllObj = self.showContent.querySelectorAll("[index_image]");
                    // spanImageAllObj.forEach(item => {
                    //     item.remove();
                    // })
                    if (spanImageAllObj.length > 0) {
                        for (var i = 0; i < spanImageAllObj.length; i++) {
                            if (self.isIE) {
                                spanImageAllObj[i].removeNode();
                            }
                            else {
                                spanImageAllObj[i].remove();
                            }
                        }
                    }
                    //重新赋值url播放
                    if (self.videoPlayIndex < self.videoDetailObj.length - 1) { //如果播放的不是最后一个视频
                        for (var i_1 = self.videoPlayIndex + 1; i_1 < self.videoDetailObj.length; i_1++) {
                            if (self.videoDetailObj[i_1].IsRunBack == 1) {
                                self.videoObj.src = self.reversevideoUrl + self.videoDetailObj[i_1].MaterialName;
                            }
                            else {
                                self.videoObj.src = self.videoUrl + self.videoDetailObj[i_1].MaterialName;
                            }
                            self.videoPlayIndex = i_1;
                            //视频倍速赋值
                            self.videoObj.playbackRate = self.videoDetailObj[self.videoPlayIndex].VideoSpeed;
                            //视频滤镜赋值
                            //self.videoObj.style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                            document.getElementById("vision-content").style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                            document.getElementById("vision-content").style.webkitFilter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                            break;
                        }
                        self.videoObj.play();
                    }
                    else {
                        self.videoPlayTime = self.videoTimeShow;
                        videoviewself.videoRangeObj.value = self.videoTime;
                        self.videoPlayIndex = -1;
                        self.videoPlayEndTime = 0;
                        self.playStatus = 1;
                        self.playOrPauseFlag = true;
                        document.getElementById("backAudio").pause();
                    }
                    self.texti = -1;
                    self.subtitlei = -1;
                    self.imagei = -1;
                    self.audioi = -1;
                }, false);
                //监听鼠标down事件
                document.addEventListener('mousedown', function (e) {
                    self.moveElem = e.target;
                    self.parTagType = self.moveElem.getAttribute("parTagType");
                    if (self.parTagType == 4) {
                        self.playStatus = 1;
                        //拖动时暂停
                        self.videoObj.pause();
                        //暂停音频播放
                        //self.audioPlayObj.pause();
                        var audioList = document.getElementsByName("audioPlay");
                        for (var j = 0; j < audioList.length; j++) {
                            audioList[j].pause();
                        }
                        document.getElementById("backAudio").pause();
                        self.playOrPauseFlag = true;
                        self.dragging = true;
                        self.audioi = -1;
                    }
                });
                //监听鼠标move事件
                document.addEventListener('mousemove', function (e) {
                    if (self.dragging) {
                        if (self.parTagType == 4) { //视频下方时间轴拖动
                            self.videoPlayTime = commonFunction.getTimeMinuteAndSecond(parseFloat(self.videoRangeObj.value).toFixed(2), true);
                        }
                    }
                });
                //监听鼠标up事件
                document.addEventListener('mouseup', function (e) {
                    if (self.dragging) {
                        self.dragging = false;
                        if (self.parTagType == 4) {
                            var rangeTimeTemp_1 = parseFloat(self.videoRangeObj.value);
                            //重新计算页面展示内容
                            videoviewself.videoHtmlFormatChange(rangeTimeTemp_1);
                            videoviewself.videoPlayTime = commonFunction.getTimeMinuteAndSecond(rangeTimeTemp_1.toFixed(2), true);
                            //videoviewself.videoHtmlFormat(rangeTimeTemp);
                            //设置当前视频的url和播放开始时间
                            var playEndTime = 0;
                            if (rangeTimeTemp_1 == 0) { //滚动条拖动到最左边
                                self.videoPlayIndex = 0;
                                if (self.videoDetailObj[self.videoPlayIndex].IsRunBack == 1) {
                                    self.videoObj.src = self.reversevideoUrl + self.videoDetailObj[self.videoPlayIndex].MaterialName;
                                }
                                else {
                                    self.videoObj.src = self.videoUrl + self.videoDetailObj[self.videoPlayIndex].MaterialName;
                                }
                                //视频倍速赋值
                                self.videoObj.playbackRate = self.videoDetailObj[self.videoPlayIndex].VideoSpeed;
                                self.videoObj.currentTime = 0;
                                //视频滤镜赋值
                                //self.videoObj.style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                                document.getElementById("vision-content").style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                                document.getElementById("vision-content").style.webkitFilter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                            }
                            else {
                                for (var i = 0; i < self.videoDetailObj.length; i++) {
                                    if (i > 0) {
                                        playEndTime += parseFloat(self.videoDetailObj[i - 1].Duration);
                                    }
                                    if (rangeTimeTemp_1 > (playEndTime + parseFloat(self.videoDetailObj[i].StartTime)) && rangeTimeTemp_1 <= (playEndTime + parseFloat(self.videoDetailObj[i].StartTime) + parseFloat(self.videoDetailObj[i].Duration))) {
                                        if (self.videoDetailObj[i].IsRunBack == 1) {
                                            self.videoObj.src = self.reversevideoUrl + self.videoDetailObj[i].MaterialName;
                                        }
                                        else {
                                            self.videoObj.src = self.videoUrl + self.videoDetailObj[i].MaterialName;
                                        }
                                        self.videoPlayIndex = i;
                                        //视频倍速赋值
                                        self.videoObj.playbackRate = self.videoDetailObj[self.videoPlayIndex].VideoSpeed;
                                        self.videoObj.currentTime = rangeTimeTemp_1 - playEndTime;
                                        //视频滤镜赋值
                                        //self.videoObj.style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                                        document.getElementById("vision-content").style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                                        document.getElementById("vision-content").style.webkitFilter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                                        break;
                                    }
                                }
                            }
                            //本次视频结束后，已播放的总时间
                            self.videoPlayEndTime = playEndTime;
                            //设置当前时间音频的开始时间
                            self.audioList.forEach(function (item) {
                                item.audioStartTime = 0;
                            });
                            self.audioList.forEach(function (item) {
                                //为当前音频的播放点
                                if (typeof (item.isempty) == "undefined" && rangeTimeTemp_1 > parseFloat(item.startTime) && rangeTimeTemp_1 <= (parseFloat(item.duration) + parseFloat(item.startTime))) {
                                    item.audioStartTime = rangeTimeTemp_1 - parseFloat(item.startTime);
                                }
                            });
                        }
                    }
                });
            };
            /*初始化动态数据*/
            videoview.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            //执行播放
            videoview.prototype.playVideo = function () {
                if (videoviewself.videoObj.paused) {
                    window.cancelAnimationFrame(videoviewself.timer);
                }
                else {
                    videoviewself.timer = window.requestAnimationFrame(videoviewself.playVideo);
                    videoviewself.videoPlayTime = commonFunction.getTimeMinuteAndSecond((videoviewself.videoPlayEndTime + parseFloat(videoviewself.videoObj.currentTime)).toFixed(2), true);
                    videoviewself.videoRangeObj.value = videoviewself.videoPlayEndTime + videoviewself.videoObj.currentTime;
                    //展示页面内容
                    videoviewself.videoHtmlFormat(videoviewself.videoPlayEndTime + videoviewself.videoObj.currentTime);
                    //音频播放
                    videoviewself.audioVideoPlay(videoviewself.videoPlayEndTime + videoviewself.videoObj.currentTime);
                    //console.log(videoviewself.videoPlayEndTime + videoviewself.videoObj.currentTime)
                }
            };
            //加载数据回调
            videoview.prototype.on_getVideoInfoAPI = function (data) {
                var self = this;
                var obj = data;
                self.videoInfo = JSON.parse(obj.videoInfo);
                if (self.videoInfo.AudioContent && self.videoInfo.AudioContent != '') {
                    var audioJson = JSON.parse(self.videoInfo.AudioContent);
                    var audioElement = document.getElementById("backAudio");
                    audioElement.src = self.voiceReadUrlProject + audioJson.Url;
                    self.url = audioJson.Url;
                    self.cutduration = audioJson.CutDuration;
                    self.cutstartTime = audioJson.CutStartTime;
                    self.cycle = audioJson.Cycle;
                    self.isCycle = audioJson.IsCycle;
                }
                self.videoRangeObj.value = 0;
                var videoDetailObjTemp = JSON.parse(obj.videoDetail);
                videoDetailObjTemp.forEach(function (item) {
                    if (item.MaterialType != 0) {
                        self.videoDetailObj.push(item);
                        self.coverImage = "1"; //标志当前场景存在视频
                    }
                });
                var nextTime = 0;
                var textObj = [], textListTemp = [];
                var subtitleObj = [], subtitleListTemp = [];
                ;
                var imageObj = [], imageListTemp = [];
                var audioObj = [], audioListTemp = [];
                for (var i = 0; i < self.videoDetailObj.length; i++) {
                    if (self.videoPlayIndex == -1) {
                        if (self.videoDetailObj[i].IsRunBack == 1) {
                            self.videoObj.src = self.reversevideoUrl + self.videoDetailObj[i].MaterialName;
                        }
                        else {
                            self.videoObj.src = self.videoUrl + self.videoDetailObj[i].MaterialName;
                        }
                        //document.getElementById("vision-content").style.filter = self.videoDetailObj[i].FilterContent;
                        self.videoPlayIndex = i;
                        //视频倍速赋值
                        self.videoObj.playbackRate = self.videoDetailObj[self.videoPlayIndex].VideoSpeed;
                        //视频添加滤镜
                        //self.videoObj.style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                        document.getElementById("vision-content").style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                        document.getElementById("vision-content").style.webkitFilter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                    }
                    var VideoTimeLengthTemp = parseFloat(self.videoDetailObj[i].VideoTimeLength);
                    self.videoTime += VideoTimeLengthTemp;
                    //把所有场景下的展示数据集合到一个数组中
                    textObj = JSON.parse(JSON.stringify(self.videoDetailObj[i].TextContent));
                    subtitleObj = JSON.parse(JSON.stringify(self.videoDetailObj[i].SubtitleContent));
                    imageObj = JSON.parse(JSON.stringify(self.videoDetailObj[i].ImageContent));
                    audioObj = JSON.parse(JSON.stringify(self.videoDetailObj[i].AudioContent));
                    if (i > 0) {
                        nextTime += self.videoDetailObj[i - 1].VideoTimeLength; //起始时间加上上一次的时间
                    }
                    //文本添加元素
                    if (textObj instanceof Array) {
                        textListTemp = textListTemp.concat(self.playContent(textObj.sort(self.exchangeObj("StartTime")), nextTime, VideoTimeLengthTemp, textListTemp));
                    }
                    //字幕添加元素
                    if (subtitleObj instanceof Array) {
                        subtitleListTemp = subtitleListTemp.concat(self.playContent(subtitleObj.sort(self.exchangeObj("StartTime")), nextTime, VideoTimeLengthTemp, subtitleListTemp));
                    }
                    //贴图添加元素
                    if (imageObj instanceof Array) {
                        imageListTemp = imageListTemp.concat(self.playContent(imageObj.sort(self.exchangeObj("StartTime")), nextTime, VideoTimeLengthTemp, imageListTemp));
                    }
                    //音频元素添加
                    if (audioObj instanceof Array) {
                        audioListTemp = audioListTemp.concat(self.playContent(audioObj.sort(self.exchangeObj("StartTime")), nextTime, VideoTimeLengthTemp, audioListTemp));
                    }
                }
                self.textList = textListTemp;
                self.subtitleList = subtitleListTemp;
                self.imageList = imageListTemp;
                self.audioList = audioListTemp;
                self.audioList.forEach(function (item) {
                    item.audioStartTime = 0;
                });
                //当前视频总时间
                self.videoTimeShow = commonFunction.getTimeMinuteAndSecond(self.videoTime.toFixed(2), true);
                self.pageIsLoad = true;
                //计算初试时间元素位置
                //self.videoHtmlFormatChange(0);
            };
            //生成内容
            videoview.prototype.playContent = function (textObj, nextTime, VideoTimeLengthTemp, lastTemp) {
                var result = [];
                if (textObj != null && textObj.length != 0) {
                    for (var ii = 0; ii < textObj.length; ii++) {
                        if (ii == 0) {
                            if (parseFloat(textObj[ii].StartTime) != 0) {
                                result.push({
                                    StartTime: nextTime + 0,
                                    Duration: textObj[ii].StartTime,
                                    IsEmpty: true
                                });
                            }
                            result.push(JSON.parse(JSON.stringify(textObj[ii])));
                            result[result.length - 1].StartTime = nextTime + result[result.length - 1].StartTime;
                            result[result.length - 1].Duration = result[result.length - 1].Duration;
                            if (ii == textObj.length - 1 && (textObj[ii].StartTime + textObj[ii].Duration) != VideoTimeLengthTemp) { //最后一位，且后面存在空白
                                result.push({
                                    StartTime: nextTime + textObj[ii].StartTime + textObj[ii].Duration,
                                    Duration: VideoTimeLengthTemp - (textObj[ii].StartTime + textObj[ii].Duration),
                                    IsEmpty: true
                                });
                            }
                        }
                        else {
                            if ((textObj[ii - 1].StartTime + textObj[ii - 1].Duration) < textObj[ii].StartTime) { //中间存在空白部分
                                result.push({
                                    StartTime: nextTime + textObj[ii - 1].StartTime + textObj[ii - 1].Duration,
                                    Dduration: textObj[ii].StartTime - (textObj[ii - 1].StartTime + textObj[ii - 1].Duration),
                                    IsEmpty: true
                                });
                            }
                            result.push(JSON.parse(JSON.stringify(textObj[ii])));
                            result[result.length - 1].StartTime = nextTime + result[result.length - 1].StartTime;
                            result[result.length - 1].Duration = result[result.length - 1].Duration;
                            if (ii == textObj.length - 1) { //最后一个
                                //判断最后一个是否到达视频最后
                                if (VideoTimeLengthTemp != (textObj[ii].StartTime + textObj[ii].Duration)) {
                                    result.push({
                                        StartTime: nextTime + textObj[ii].StartTime + textObj[ii].Duration,
                                        Duration: VideoTimeLengthTemp - (textObj[ii].StartTime + textObj[ii].Duration),
                                        IsEmpty: true
                                    });
                                }
                            }
                        }
                    }
                }
                else { //没有元素
                    if (lastTemp.length == 0) {
                        result.push({
                            StartTime: 0,
                            Duration: VideoTimeLengthTemp,
                            IsEmpty: true
                        });
                    }
                    else {
                        result.push({
                            StartTime: lastTemp[lastTemp.length - 1].StartTime + lastTemp[lastTemp.length - 1].Duration,
                            Duration: VideoTimeLengthTemp,
                            IsEmpty: true
                        });
                    }
                }
                return result;
            };
            //计算播放时需要展示的html内容
            videoview.prototype.videoHtmlFormatChange = function (time) {
                var self = this;
                var spanAllObj = self.showContent.querySelectorAll("[index_text]");
                // spanAllObj.forEach(item => {
                //     item.remove();
                // })
                if (spanAllObj.length > 0) {
                    for (var i = 0; i < spanAllObj.length; i++) {
                        if (self.isIE) {
                            spanAllObj[i].removeNode();
                        }
                        else {
                            spanAllObj[i].remove();
                        }
                    }
                }
                self.videoHtmlFormatTxtChange(time);
                self.videoHtmlFormatSubtitle(time);
                var spanImageAllObj = self.showContent.querySelectorAll("[index_image]");
                // spanImageAllObj.forEach(item => {
                //     item.remove();
                // })
                if (spanImageAllObj.length > 0) {
                    for (var i = 0; i < spanImageAllObj.length; i++) {
                        if (self.isIE) {
                            spanImageAllObj[i].removeNode();
                        }
                        else {
                            spanImageAllObj[i].remove();
                        }
                    }
                }
                self.videoHtmlFormatImageChange(time);
            };
            //计算播放时需要展示的html内容
            videoview.prototype.videoHtmlFormat = function (time) {
                var self = this;
                self.videoHtmlFormatTxt(time);
                self.videoHtmlFormatSubtitle(time);
                self.videoHtmlFormatImage(time);
            };
            //时间轴移动计算文本展示的内容
            videoview.prototype.videoHtmlFormatTxtChange = function (time) {
                var self = this;
                var spanAllObj = self.showContent.querySelectorAll("[index_text]");
                // spanAllObj.forEach(item => {
                //     item.remove();
                // })
                if (spanAllObj.length > 0) {
                    for (var i = 0; i < spanAllObj.length; i++) {
                        if (self.isIE) {
                            spanAllObj[i].removeNode();
                        }
                        else {
                            spanAllObj[i].remove();
                        }
                    }
                }
                for (var i_2 = 0; i_2 < self.textList.length; i_2++) {
                    if (self.textList[i_2].IsEmpty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    // starttime 处于     [starttime-0.05,starttime+0.05]
                    if ((self.textList[i_2].StartTime - self.flag) <= time && (self.textList[i_2].StartTime + self.textList[i_2].Duration + self.flag) >= time) { //开始时间在当前时间内
                        var span = document.createElement("span");
                        span.setAttribute("index", i_2.toString());
                        span.setAttribute("index_text", i_2.toString());
                        span.setAttribute("parTagType", "2");
                        span.setAttribute("tagType", "1");
                        span.style.cssText = "user-select: none; padding: 8px; line-height: 1em; white-space: nowrap; position: absolute;z-index:1001";
                        var text = self.textList[i_2].Text;
                        text = text.replace(/\n/g, "<br>");
                        span.innerHTML = text;
                        //span.innerText = self.textList[i].Text.split(" ").join("<br/>");
                        span.style.left = self.textList[i_2].Left + "px";
                        span.style.top = self.textList[i_2].Top + "px";
                        span.style.fontFamily = self.fontCSSJson[self.textList[i_2].FontStyle - 1].text;
                        span.style.fontSize = self.fontSizeJson[self.textList[i_2].FontSize - 1].text + "px";
                        span.style.color = "#" + self.textList[i_2].Color;
                        if (self.textList[i_2].StartAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                            span.className = "vision-view vision-text vision-grab a-fadein";
                        }
                        else if (self.textList[i_2].StartAnimation == 3) {
                            span.className = "vision-view vision-text vision-grab a-fadeinR";
                        }
                        else if (self.textList[i_2].StartAnimation == 4) {
                            span.className = "vision-view vision-text vision-grab a-fadeinL";
                        }
                        else {
                            span.className = "vision-view vision-text vision-grab";
                        }
                        //加入当前span元素
                        self.showContent.appendChild(span);
                    }
                }
            };
            //计算文本内容
            videoview.prototype.videoHtmlFormatTxt = function (time) {
                var self = this;
                //文本循环显示
                for (var i = 0; i < self.textList.length; i++) {
                    if (self.textList[i].IsEmpty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    // starttime 处于 [starttime-0.05,starttime+0.05]
                    if ((self.textList[i].StartTime - self.flag) <= time && (self.textList[i].StartTime + self.flag) >= time) { //开始时间在当前时间内
                        if (!self.showContent.querySelector("[index_text='" + i + "']")) {
                            var span = document.createElement("span");
                            span.setAttribute("index", i.toString());
                            span.setAttribute("index_text", i.toString());
                            span.setAttribute("parTagType", "2");
                            span.setAttribute("tagType", "1");
                            span.style.cssText = "user-select: none; padding: 8px; line-height: 1em; white-space: nowrap; position: absolute;z-index:1001";
                            var text = self.textList[i].Text;
                            text = text.replace(/\n/g, "<br>");
                            span.innerHTML = text;
                            //span.innerText = self.textList[i].Text.split(" ").join("<br/>");
                            span.style.left = self.textList[i].Left + "px";
                            span.style.top = self.textList[i].Top + "px";
                            span.style.fontFamily = self.fontCSSJson[self.textList[i].FontStyle - 1].text;
                            span.style.fontSize = self.fontSizeJson[self.textList[i].FontSize - 1].text + "px";
                            span.style.color = "#" + self.textList[i].Color;
                            if (self.textList[i].StartAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                                span.className = "vision-view vision-text vision-grab a-fadein";
                            }
                            else if (self.textList[i].StartAnimation == 3) {
                                span.className = "vision-view vision-text vision-grab a-fadeinR";
                            }
                            else if (self.textList[i].StartAnimation == 4) {
                                span.className = "vision-view vision-text vision-grab a-fadeinL";
                            }
                            else {
                                span.className = "vision-view vision-text vision-grab";
                            }
                            //加入当前span元素
                            self.showContent.appendChild(span);
                        }
                    }
                    else if ((self.textList[i].StartTime + self.textList[i].Duration - 1 - self.flag) <= time && (self.textList[i].StartTime + self.textList[i].Duration + self.flag) >= time) {
                        //结束前1秒，监测是否需要淡出效果
                        if (self.textList[i].EndAnimation != 1) {
                            var removeObj = self.showContent.querySelector("[index_text='" + i + "']");
                            //当前正在运行，还剩1S就结束，且存在淡出效果
                            if (removeObj) {
                                if (self.textList[i].EndAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeout";
                                }
                                else if (self.textList[i].EndAnimation == 3) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutR";
                                }
                                else if (self.textList[i].EndAnimation == 4) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutL";
                                }
                            }
                        }
                        if ((self.textList[i].StartTime + self.textList[i].Duration - self.flag) <= time && (self.textList[i].StartTime + self.textList[i].Duration + self.flag) >= time) {
                            //最后删除元素
                            var removeObj = self.showContent.querySelector("[index_text='" + i + "']");
                            // if (removeObj) {
                            //     removeObj.remove();
                            // }
                            if (removeObj) {
                                if (self.isIE) {
                                    removeObj.removeNode();
                                }
                                else {
                                    removeObj.remove();
                                }
                            }
                        }
                    }
                }
            };
            //计算字幕内容
            videoview.prototype.videoHtmlFormatSubtitle = function (time) {
                var self = this;
                //字幕循环显示
                if (self.subtitleList.length == 0) {
                    document.getElementById("subtitleShow").style.display = "none";
                }
                else {
                    for (var i = 0; i < self.subtitleList.length; i++) {
                        //开始时间-0.05小于等于time
                        //结束时间大于time+0.05
                        if ((self.subtitleList[i].StartTime - self.flag) <= time && (self.subtitleList[i].StartTime + self.subtitleList[i].Duration) > (time + self.flag)) { //开始时间在当前时间内
                            if (i != self.subtitlei) { //当前标志的内容已经渲染结束
                                if (typeof (self.subtitleList[i].IsEmpty) != "undefined") {
                                    self.subtitleShowObj.innerText = "";
                                    self.subtitleShowObj.style.display = "none";
                                }
                                else {
                                    self.subtitleShowObj.innerText = self.subtitleList[i].Text;
                                    self.subtitleShowObj.style.fontFamily = self.fontCSSJson[self.subtitleList[i].FontStyle - 1].text;
                                    self.subtitleShowObj.style.fontSize = self.fontSizeJson[self.subtitleList[i].FontSize - 1].text + "px";
                                    self.subtitleShowObj.style.color = "#" + self.subtitleList[i].Color;
                                    self.subtitleShowObj.style.display = "block";
                                }
                                self.subtitlei = i;
                            }
                        }
                    }
                }
            };
            //计算图片内容
            videoview.prototype.videoHtmlFormatImageChange = function (time) {
                var self = this;
                //贴图循环
                for (var i = 0; i < self.imageList.length; i++) {
                    if (self.imageList[i].IsEmpty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    //结束时间大于time+0.05
                    if ((self.imageList[i].StartTime - self.flag) <= time && (self.imageList[i].StartTime + self.imageList[i].Duration + self.flag) >= time) { //开始时间在当前时间内
                        var spanImageAllObj = self.showContent.querySelectorAll("[index_image]");
                        // spanImageAllObj.forEach(item => {
                        //     item.remove();
                        // })
                        if (spanImageAllObj.length > 0) {
                            for (var j = 0; j < spanImageAllObj.length; j++) {
                                if (self.isIE) {
                                    spanImageAllObj[j].removeNode();
                                }
                                else {
                                    spanImageAllObj[j].remove();
                                }
                            }
                        }
                        var span = document.createElement("span");
                        span.setAttribute("index", i.toString());
                        span.setAttribute("index_image", i.toString());
                        span.setAttribute("parTagType", "2");
                        span.setAttribute("tagType", "2");
                        span.style.cssText = "background:url('" + self.imgUrl + self.imageList[i].ImageUrl + "')";
                        span.style.width = self.imageList[i].Rate * self.imageList[i].Width + "px";
                        span.style.height = self.imageList[i].Rate * self.imageList[i].Height + "px"; //先设置宽高，在设置left和top
                        span.style.left = self.imageList[i].Left + "px";
                        span.style.top = self.imageList[i].Top + "px";
                        span.style.position = "absolute";
                        span.style.backgroundSize = "100%";
                        span.style.display = "block";
                        if (self.imageList[i].StartAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                            span.className = "vision-view vision-text vision-grab a-fadein";
                        }
                        else if (self.imageList[i].StartAnimation == 3) {
                            span.className = "vision-view vision-text vision-grab a-fadeinR";
                        }
                        else if (self.imageList[i].StartAnimation == 4) {
                            span.className = "vision-view vision-text vision-grab a-fadeinL";
                        }
                        else {
                            span.className = "vision-view vision-text vision-grab";
                        }
                        //加入当前span元素
                        self.showContent.appendChild(span);
                    }
                }
            };
            //计算如图片内容
            videoview.prototype.videoHtmlFormatImage = function (time) {
                var self = this;
                //贴图循环
                for (var i = 0; i < self.imageList.length; i++) {
                    if (self.imageList[i].IsEmpty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    //结束时间大于time+0.05
                    if ((self.imageList[i].StartTime - self.flag) <= time && (self.imageList[i].StartTime + self.flag) > time) { //开始时间在当前时间内
                        var spanImageAllObj = self.showContent.querySelectorAll("[index_image]");
                        // spanImageAllObj.forEach(item => {
                        //     item.remove();
                        // })
                        if (spanImageAllObj.length > 0) {
                            for (var j = 0; j < spanImageAllObj.length; j++) {
                                if (self.isIE) {
                                    spanImageAllObj[j].removeNode();
                                }
                                else {
                                    spanImageAllObj[j].remove();
                                }
                            }
                        }
                        var span = document.createElement("span");
                        span.setAttribute("index", i.toString());
                        span.setAttribute("index_image", i.toString());
                        span.setAttribute("parTagType", "2");
                        span.setAttribute("tagType", "2");
                        span.style.cssText = "background:url('" + self.imgUrl + self.imageList[i].ImageUrl + "')";
                        span.style.width = self.imageList[i].Rate * self.imageList[i].Width + "px";
                        span.style.height = self.imageList[i].Rate * self.imageList[i].Height + "px"; //先设置宽高，在设置left和top
                        span.style.left = self.imageList[i].Left + "px";
                        span.style.top = self.imageList[i].Top + "px";
                        span.style.position = "absolute";
                        span.style.backgroundSize = "100%";
                        span.style.display = "block";
                        if (self.imageList[i].StartAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                            span.className = "vision-view vision-text vision-grab a-fadein";
                        }
                        else if (self.imageList[i].StartAnimation == 3) {
                            span.className = "vision-view vision-text vision-grab a-fadeinR";
                        }
                        else if (self.imageList[i].StartAnimation == 4) {
                            span.className = "vision-view vision-text vision-grab a-fadeinL";
                        }
                        else {
                            span.className = "vision-view vision-text vision-grab";
                        }
                        //加入当前span元素
                        self.showContent.appendChild(span);
                    }
                    else if ((self.imageList[i].StartTime + self.imageList[i].Duration - 1 - self.flag) <= time && (self.imageList[i].StartTime + self.imageList[i].Duration + self.flag) >= time) {
                        //结束前1秒，监测是否需要淡出效果
                        if (self.imageList[i].EndAnimation != 1) {
                            var removeObj = self.showContent.querySelector("[index_image='" + i.toString() + "']");
                            //当前正在运行，还剩1S就结束，且存在淡出效果
                            if (removeObj) {
                                if (self.imageList[i].EndAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeout";
                                }
                                else if (self.imageList[i].EndAnimation == 3) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutR";
                                }
                                else if (self.imageList[i].EndAnimation == 4) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutL";
                                }
                            }
                        }
                        if ((self.imageList[i].StartTime + self.imageList[i].Duration - self.flag) <= time && (self.imageList[i].StartTime + self.imageList[i].Duration + self.flag) >= time) {
                            //最后删除元素
                            var removeObj = self.showContent.querySelector("[index_image='" + i.toString() + "']");
                            // if (removeObj) {
                            //     removeObj.remove();
                            // }
                            if (removeObj) {
                                if (self.isIE) {
                                    removeObj.removeNode();
                                }
                                else {
                                    removeObj.remove();
                                }
                            }
                        }
                    }
                }
            };
            //音频播放
            videoview.prototype.audioVideoPlay = function (time) {
                var self = this;
                if (self.url == "") { //背景音乐为空
                    //音频播放
                    if (self.audioList.length != 0) {
                        for (var i = 0; i < self.audioList.length; i++) {
                            //开始时间-0.05小于等于time
                            //结束时间大于time+0.05
                            if ((self.audioList[i].StartTime - self.flag) <= time && (self.audioList[i].StartTime + self.audioList[i].Duration) > (time + self.flag)) { //开始时间在当前时间内
                                if (i > self.audioi) {
                                    var audioList = document.getElementsByName("audioPlay");
                                    for (var j = 0; j < audioList.length; j++) {
                                        audioList[j].setAttribute("isplay", "2");
                                    }
                                    if (typeof (self.audioList[i].IsEmpty) != "undefined") {
                                        //self.audioPlayObj.pause();
                                        //self.audioPlayObj.src = "";
                                    }
                                    else {
                                        //暂停不需要播放的audio
                                        for (var j = 0; j < audioList.length; j++) {
                                            if (audioList[j].getAttribute("id") != self.audioList[i].Url && typeof (self.audioList[i].Url) != "undefined") {
                                                audioList[j].pause();
                                            }
                                        }
                                        var audioID = self.audioList[i].Url;
                                        var audioNow = document.getElementById(audioID);
                                        if (audioID != null && typeof (audioNow) != "undefined") {
                                            audioNow.setAttribute("isplay", "1"); //标志为当前正在播放的音频
                                            audioNow.playbackRate = parseFloat(self.videoDetailObj[self.videoPlayIndex].VideoSpeed); //倍速需要在赋值url之后设置
                                            //当前音频的开始时间
                                            var timeDiff = time - self.audioList[i].StartTime;
                                            timeDiff = timeDiff < 0 ? 0 : timeDiff;
                                            audioNow.currentTime = timeDiff; //当前视频的开始时间
                                            audioNow.play();
                                        }
                                    }
                                    self.audioi = i;
                                }
                            }
                        }
                    }
                }
                else { //播放背景音乐
                    var audio = document.getElementById("backAudio");
                    //重新计算播放开始时间
                    var totalTime = time;
                    var audioTotalTime = 0;
                    if (self.isCycle == 1) {
                        audioTotalTime = parseFloat(self.cutduration) * parseInt(self.cycle);
                    }
                    else {
                        audioTotalTime = parseFloat(self.cutduration);
                    }
                    if (self.playOrPauseFlag) { //因操作而导致视频暂停                    
                        if (totalTime < audioTotalTime) {
                            audio.currentTime = totalTime % parseFloat(self.cutduration);
                            audio.playbackRate = parseFloat(self.videoDetailObj[self.videoPlayIndex].VideoSpeed);
                            audio.play();
                        }
                    }
                    else {
                        if (totalTime >= audioTotalTime) {
                            audio.pause();
                        }
                        else if (!audio.paused) {
                            audio.play();
                        }
                    }
                    self.playOrPauseFlag = false;
                }
            };
            //暂停播放
            videoview.prototype.play = function () {
                var self = this;
                self.playOrPauseFlag = true;
                if (self.playStatus == 1) { //播放
                    if (self.videoPlayIndex == -1) {
                        self.videoObj.src = self.videoUrl + self.videoDetailObj[0].MaterialName;
                        self.videoPlayIndex = 0;
                        self.videoObj.playbackRate = self.videoDetailObj[self.videoPlayIndex].VideoSpeed;
                        //视频滤镜赋值
                        //self.videoObj.style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                        document.getElementById("vision-content").style.filter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                        document.getElementById("vision-content").style.webkitFilter = commonFunction.setVideoFiter(self.videoDetailObj[self.videoPlayIndex].FilterContent).filter;
                    }
                    self.videoObj.play();
                    if (self.url == "") {
                        var audioList = document.getElementsByName("audioPlay");
                        for (var j = 0; j < audioList.length; j++) {
                            if (audioList[j].getAttribute("isplay") == "1") {
                                audioList[j].play();
                            }
                        }
                    }
                    else {
                        document.getElementById("backAudio").play();
                    }
                }
                else { //暂停
                    self.videoObj.pause();
                    if (self.url == "") {
                        var audioList = document.getElementsByName("audioPlay");
                        for (var j = 0; j < audioList.length; j++) {
                            audioList[j].pause();
                        }
                    }
                    else {
                        document.getElementById("backAudio").pause();
                    }
                }
                self.playStatus = self.playStatus == 1 ? 2 : 1;
            };
            //根据元素数据的属性排序
            videoview.prototype.exchangeObj = function (prop) {
                return function (obj1, obj2) {
                    var val1 = obj1[prop];
                    var val2 = obj2[prop];
                    if (!isNaN(Number(val1)) && !isNaN(Number(val2))) {
                        val1 = Number(val1);
                        val2 = Number(val2);
                    }
                    if (val1 < val2) {
                        return -1;
                    }
                    else if (val1 > val2) {
                        return 1;
                    }
                    else {
                        return 0;
                    }
                };
            };
            return videoview;
        }(ap.core.page));
        main.videoview = videoview;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var videoviewself = new allpasssvp.main.videoview("../../video/workers/videoeditbll.js");
