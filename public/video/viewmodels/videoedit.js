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
** 创建日期: 2020年3月20日 15时09分
** 描 述: 视频编辑页面
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var videoedit = /** @class */ (function (_super) {
            __extends(videoedit, _super);
            function videoedit(businessName) {
                var _this = _super.call(this, businessName, "/getVideoInfoAPI/searchEntity/") || this;
                _this.currentUserID = loginEntity.userID;
                _this.currentExperimentID = loginEntity.experimentID;
                //时间轴默认一秒长度
                _this.defaultRangeSecondLength = 80;
                //视频展示默认高度
                _this.defaultHeight = 400;
                //视频展示默认宽度
                _this.defaultWidth = 750;
                //图片地址
                _this.imgUrlPlat = acbbBasicConfig.GetPluginValueVideo("imgread");
                _this.imgUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.imageUrl + "/";
                _this.reverseimgUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.reversevideoUrl + "/";
                //音频地址
                _this.videoUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.coverImageUrl + "/";
                _this.reversevideoUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.reversevideoUrl + "/";
                //音频地址
                _this.voiceReadUrl = acbbBasicConfig.GetPluginValueVideo("voiceread");
                _this.voiceReadUrlProject = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.audioUrl + "/";
                //canvas宽高
                _this.canvasHeight = 400;
                _this.canvasWidth = 750;
                //下拉框数组
                _this.fontJson = new ap.common.commonjson().Font;
                _this.fontCSSJson = new ap.common.commonjson().FontCSS;
                _this.fontSizeJson = new ap.common.commonjson().FontSize;
                _this.videoEntity = {
                    EntityID: (new ap.scripts.common.acbbcommon().getQueryString("id") == null) ? acbbTips.GetValue("EmptyGUID") : new ap.scripts.common.acbbcommon().getQueryString("id"),
                    PlatFormFileUrl: _this.videoUrl
                };
                //查询参数
                _this.searchEntity = {
                    id: _this.videoEntity.EntityID
                };
                //视频数据
                //视频主表信息
                _this.videoInfo = {};
                _this.videoName = "";
                _this.videoSize = "";
                //视频详情信息
                _this.videoEditInfo = [];
                //当前视频编辑对象
                _this.videoEditInfoEdit = {
                    VideoDetailID: "",
                    VideoID: "",
                    MaterialType: "",
                    MaterialName: "",
                    VideoTimeLength: "",
                    IsRunBack: "",
                    VideoSpeed: "",
                    TextContent: [],
                    SubtitleContent: [],
                    ImageContent: [],
                    FilterContent: "",
                    AudioContent: [],
                    isSelect: "",
                    OriginalFilename: "",
                    OriginalTime: "",
                    StartTime: "",
                    Duration: "",
                    IsRemoveAudio: "",
                    Width: "",
                    Height: "",
                    OriginalName: ""
                };
                //编辑保存对象
                _this.videoEditInfoEditSave = {
                    EntityID: "",
                    VideoID: new ap.scripts.common.acbbcommon().getQueryString("id"),
                    IsRunBack: "",
                    VideoSpeed: 1,
                    TextContent: [],
                    SubtitleContent: [],
                    ImageContent: [],
                    FilterContent: "",
                    AudioContent: []
                };
                //删除对象
                _this.deleteVideoDeleteAPIEntity = {
                    id: "",
                    videoID: new ap.scripts.common.acbbcommon().getQueryString("id")
                };
                //用户信息
                _this.userID = "";
                _this.experimentID = "";
                //当前左侧场景选择索引
                _this.videoEditIndex = -1;
                //当前选择编辑类型
                _this.selectEditType = 1; //1、文本，2、字幕，3、贴图，4、滤镜，5、音频
                //场景下选择内容编辑对象
                _this.videoEditInfoEditSub = {};
                //当前选择删除的场景索引
                _this.deleteIndex = 0;
                //倒放、倍速保存实体
                _this.speedEntity = {
                    id: "",
                    videoID: new ap.scripts.common.acbbcommon().getQueryString("id"),
                    type: 1,
                    value: 0
                };
                //视频播放状态
                _this.videoPlay = 1; //1、暂停，2、播放
                //下方内容参数
                //当前视频总时长
                _this.videoTime = "00:00.00";
                _this.videoPlayTime = 0;
                _this.videoPlayIndex = -1;
                _this.videoTimeCurrent = "00:00.00";
                _this.videoRangeTime = 0;
                _this.videoRangeTimeCurrent = "0";
                _this.videoTimeList = [];
                _this.videoTimeListFill = [];
                //全局变量判断是否可以拖拽
                _this.dragging = false;
                _this.moving = false;
                _this.siderdragging = false;
                _this.moveEleType = 0;
                _this.x = 0;
                _this.xx = 0;
                _this.w = 0;
                _this.ww = 0;
                _this.moveWidth = 0;
                _this.moveX = 0;
                _this.moveY = 0;
                //拖拽开始位置left
                _this.tLeft = 0;
                _this.tRight = 0;
                //实际可拖拽宽度
                _this.dragActualWidth = 0;
                _this.tag = "";
                _this.parTagType = 0;
                _this.tagType = 0;
                _this.tagIndex = 0;
                //右侧编辑参数
                //文本
                //当前编辑的索引
                _this.textEditIndex = -1;
                //字体
                _this.textFontstyle = "";
                //字体大小
                _this.textFontSize = "";
                //字体颜色
                _this.textColor = "";
                //内容
                _this.textContent = "";
                //开始时间
                _this.textstartTime = "";
                //持续时间
                _this.textduration = "";
                //淡入动画
                _this.textStartAnimation = 1;
                //淡出动画
                _this.textEndAnimation = 1;
                //字幕
                //当前编辑的索引
                _this.subtitleEditIndex = -1;
                //字体
                _this.subtitleFontstyle = "";
                //字体大小
                _this.subtitleFontSize = "";
                //字体颜色
                _this.subtitleColor = "";
                //内容
                _this.subtitleContent = "";
                //开始时间
                _this.subtitlestartTime = "";
                //持续时间
                _this.subtitleduration = "";
                //图片
                //当前编辑的索引
                _this.imageEditIndex = -1;
                //图片选择类型
                _this.systemImageType = 1;
                //系统图片集合
                _this.systemImageList = new ap.common.commonjson().SystemImageMap;
                //图片选择url
                _this.systemImageurl = "";
                //图片选择名称
                _this.systemImagename = "";
                //图片比例
                _this.systemImageRate = 1;
                //图片宽度
                _this.systemImageWidth = 0;
                //图片高度
                _this.systemImageHeight = 0;
                //图片开始动画
                _this.systemImageInAnimation = 1;
                //图片结束动画
                _this.systemImageOutAnimation = 1;
                //开始时间
                _this.imagestartTime = "";
                //持续时间
                _this.imageduration = "";
                //滤镜
                //当前编辑的索引
                _this.filterEditContent = "";
                //滤镜json
                _this.filterJson = new ap.common.commonjson().FilterJSON;
                _this.videoFilter = {
                    fillStyle: "",
                    filter: ""
                };
                //音频
                //当前编辑的索引
                _this.audioEditIndex = -1;
                //音频选择类型
                _this.systemAudioType = 1; //1、系统，2、本地
                //音频查询实体
                _this.audioEntity = {
                    userID: acbbTips.GetValue("EmptyGUID"),
                    experimentID: acbbTips.GetValue("EmptyGUID"),
                    materialType: 2,
                    materialName: "",
                    materialClassifyID: "",
                    pageIndex: 1,
                    pageSize: 1000
                };
                //系统音频集合
                _this.systemAudioList = [];
                _this.audioList = [];
                //音频选择url
                _this.systemAudioRealName = "";
                _this.systemAudioName = "";
                //音频原有时长
                _this.audioTime = 0;
                //音频截取的开始时间
                _this.audioCutstartTime = "";
                //音频截取的持续时间
                _this.audioCutduration = "";
                //开始时间
                _this.audiostartTime = "";
                //持续时间
                _this.audioduration = "";
                _this.materialInfo = {
                    EntityID: acbbTips.GetValue("EmptyGUID"),
                    UserID: _this.currentUserID,
                    ExperimentID: _this.currentExperimentID,
                    MaterialType: 2,
                    MaterialName: "",
                    PlatFormFileUrl: "",
                    MaterialUrl: "",
                    CoverImage: "",
                    MaterialClassifyID: acbbTips.GetValue("EmptyGUID")
                };
                //视频播放时计算参数
                _this.flag = 0.05;
                _this.texti = -1;
                _this.subtitlei = -1;
                _this.imagei = -1;
                _this.audioi = -1;
                _this.showObjText = [];
                _this.showObjSubtitle = [];
                _this.showObjImage = [];
                _this.showObjAudio = [];
                _this.isFadeOut = false;
                _this.isFadeOutImg = false;
                //背景音频参数
                _this.playOrPauseFlag = false;
                _this.url = "";
                _this.cutduration = "";
                _this.cutstartTime = "";
                _this.cycle = "";
                _this.isCycle = "";
                //加载状态
                _this.pageIsLoad = false;
                _this.isLoading = false;
                //浏览器类型
                _this.isIE = false;
                _this.isMaxWidthOrHeight = false;
                _this.MaterialName = "";
                _this.MaterialWidth = "";
                _this.MaterialHeight = "";
                _this.materialInfoEntity = {
                    platFormFileUrl: _this.imgUrlPlat,
                    materialUrl: "" //素材地址
                };
                _this.videoWidthEntity = {
                    EntityID: new ap.scripts.common.acbbcommon().getQueryString("id"),
                    ShowWidth: 0
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            videoedit.prototype.initAtInteractive = function () {
                var self = this;
                self.fontSelect = new ap.ui.widget.select("fontSelect");
                self.fontSelectSubtitle = new ap.ui.widget.select("fontSelectSubtitle");
                self.fontSizeSelect = new ap.ui.widget.select("fontSizeSelect");
                self.fontSizeSelectSubtitle = new ap.ui.widget.select("fontSizeSelectSubtitle");
            };
            /*初始化静态数据*/
            videoedit.prototype.renderData = function () {
                var self = this;
                self.fontSelect.options = self.fontJson;
                self.fontSelect.text = self.fontJson[0].text;
                self.fontSelect.value = self.fontJson[0].value;
                self.fontSizeSelect.options = self.fontSizeJson;
                self.fontSizeSelect.text = self.fontSizeJson[0].text;
                self.fontSizeSelect.value = self.fontSizeJson[0].value;
                self.fontSelectSubtitle.options = self.fontJson;
                self.fontSelectSubtitle.text = self.fontJson[0].text;
                self.fontSelectSubtitle.value = self.fontJson[0].value;
                self.fontSizeSelectSubtitle.options = self.fontSizeJson;
                self.fontSizeSelectSubtitle.text = self.fontSizeJson[0].text;
                self.fontSizeSelectSubtitle.value = self.fontSizeJson[0].value;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            videoedit.prototype.initAtComplete = function () {
                var self = this;
                self.videoRange = document.getElementById("videoRange");
                self.showContent = document.getElementById("showContent");
                //self.textShowObj = document.getElementById("textShow");
                self.subtitleShowObj = document.getElementById("subtitleShow");
                //self.imageShowObj = document.getElementById("imageShow");
                self.audioPlayObj = document.getElementById("play");
                //监听鼠标down事件
                document.addEventListener('mousedown', function (e) {
                    self.moveElem = e.target;
                    //查询当前是否为时间轴可拖拽元素
                    self.tag = self.moveElem.getAttribute("tag");
                    self.parTagType = self.moveElem.getAttribute("parTagType");
                    self.tagType = self.moveElem.getAttribute("tagType");
                    self.tagIndex = self.moveElem.getAttribute("index");
                    if (self.parTagType == 1) { //时间轴下面的内容拖拽
                        if (self.tag == "content") { //内容拖动
                            self.moveEleType = 1;
                            self.moveElem = e.target;
                            self.tLeft = e.clientX - self.moveElem.offsetLeft;
                        }
                        else if (self.tag == "text") {
                            self.moveEleType = 1;
                            self.moveElem = e.target.parentElement;
                            self.tLeft = e.clientX - self.moveElem.offsetLeft;
                        }
                        else if (self.tag == "left") { //左边栏拖动
                            self.moveEleType = 2;
                            self.moveElem = e.target.parentElement;
                            self.tLeft = e.clientX - self.moveElem.offsetLeft;
                            self.x = e.clientX;
                            self.w = self.moveElem.offsetWidth;
                        }
                        else if (self.tag == "right") { //右边栏拖动
                            self.moveEleType = 3;
                            self.moveElem = e.target.parentElement;
                            self.x = e.clientX;
                            self.w = self.moveElem.offsetWidth;
                            self.tLeft = self.moveElem.offsetLeft;
                        }
                        if (self.tagType == 1) {
                            self.subtitleEditIndex = -1;
                            self.imageEditIndex = -1;
                            self.audioEditIndex = -1;
                            self.textEditIndex = self.tagIndex;
                        }
                        else if (self.tagType == 2) {
                            self.textEditIndex = -1;
                            self.imageEditIndex = -1;
                            self.audioEditIndex = -1;
                            self.subtitleEditIndex = self.tagIndex;
                        }
                        else if (self.tagType == 3) {
                            self.textEditIndex = -1;
                            self.subtitleEditIndex = -1;
                            self.audioEditIndex = -1;
                            self.imageEditIndex = self.tagIndex;
                        }
                        else if (self.tagType == 4) {
                        }
                        else if (self.tagType == 5) {
                            self.textEditIndex = -1;
                            self.subtitleEditIndex = -1;
                            self.imageEditIndex = -1;
                            self.audioEditIndex = self.tagIndex;
                        }
                        self.dragging = true;
                        setTimeout(function () {
                            commonFunction.removeAllDomTips();
                        }, 100);
                    }
                    else if (self.parTagType == 2) { //视频上的元素拖拽
                        //查询当前时间轴所在的时间点
                        self.videoPlayTime = parseFloat(self.videoRange.value);
                        self.moveElem = e.target;
                        self.tLeft = e.clientX - self.moveElem.offsetLeft;
                        self.tRight = e.clientY - self.moveElem.offsetTop;
                        self.videoPlayIndex = self.moveElem.getAttribute("index");
                        if (self.tagType == 1) { //文本
                            // for (let i = 0; i < self.videoEditInfoEdit.TextContent.length; i++) {
                            //     if (self.videoPlayTime >= self.videoEditInfoEdit.TextContent[i].startTime && self.videoPlayTime < (self.videoEditInfoEdit.TextContent[i].startTime + self.videoEditInfoEdit.TextContent[i].duration)) {
                            //         self.videoPlayIndex = i;//当前时间段内元素索引
                            //     }
                            // }
                            self.subtitleEditIndex = -1;
                            self.imageEditIndex = -1;
                            self.audioEditIndex = -1;
                            self.textEditIndex = self.tagIndex;
                            self.selectEditType = 1;
                            //当拖拽内容时，鼠标释放需要选中该对象
                            var textSelectObj_1 = self.videoEditInfoEdit.TextContent[self.textEditIndex];
                            self.fontSelect.text = self.fontJson.filter(function (item) { return item.value == textSelectObj_1.FontStyle; })[0].text;
                            self.fontSelect.value = textSelectObj_1.FontStyle;
                            self.fontSizeSelect.text = self.fontSizeJson.filter(function (item) { return item.value == textSelectObj_1.FontStyle; })[0].text;
                            self.fontSizeSelect.value = textSelectObj_1.FontSize;
                            document.getElementById("textColor").jscolor.fromString(textSelectObj_1.Color);
                            self.textContent = textSelectObj_1.Text;
                            self.textStartAnimation = textSelectObj_1.StartAnimation;
                            self.textEndAnimation = textSelectObj_1.EndAnimation;
                        }
                        else if (self.tagType == 2) { //贴图
                            // for (let i = 0; i < self.videoEditInfoEdit.ImageContent.length; i++) {
                            //     if (self.videoPlayTime >= self.videoEditInfoEdit.ImageContent[i].startTime && self.videoPlayTime < (self.videoEditInfoEdit.ImageContent[i].startTime + self.videoEditInfoEdit.ImageContent[i].duration)) {
                            //         self.videoPlayIndex = i;//当前时间段内元素索引
                            //     }
                            // }
                            self.textEditIndex = -1;
                            self.subtitleEditIndex = -1;
                            self.audioEditIndex = -1;
                            self.imageEditIndex = self.tagIndex;
                            self.selectEditType = 3;
                            var imageSelectObj = self.videoEditInfoEdit.ImageContent[self.imageEditIndex];
                            self.systemImageurl = imageSelectObj.ImageUrl;
                            self.systemImagename = imageSelectObj.Name;
                            document.getElementById("imageRange").value = imageSelectObj.Rate;
                            self.systemImageWidth = imageSelectObj.Width;
                            self.systemImageHeight = imageSelectObj.Height;
                            self.systemImageInAnimation = imageSelectObj.StartAnimation;
                            self.systemImageOutAnimation = imageSelectObj.EndAnimation;
                        }
                        self.dragging = true;
                    }
                    else if (self.parTagType == 3) { //时间轴上的进度条拖拽
                        //拖动时暂停
                        self.videoCanvas.pause();
                        self.videoPlay = 1;
                        var audioList = document.getElementsByName("audioPlay");
                        for (var j = 0; j < audioList.length; j++) {
                            audioList[j].pause();
                        }
                        document.getElementById("backAudio").pause();
                        self.playOrPauseFlag = true;
                        self.moveElem = e.target;
                        self.tLeft = e.clientX - self.moveElem.offsetLeft + parseFloat(document.getElementById("bar").style.left.replace("px", ""));
                        self.dragging = true;
                    }
                    else if (self.parTagType == 4) { //视频下方时间轴拖动
                        //拖动时暂停
                        self.videoCanvas.pause();
                        self.videoPlay = 1;
                        var audioList = document.getElementsByName("audioPlay");
                        for (var j = 0; j < audioList.length; j++) {
                            audioList[j].pause();
                        }
                        document.getElementById("backAudio").pause();
                        self.playOrPauseFlag = true;
                        self.dragging = true;
                    }
                    self.moving = false;
                });
                //监听鼠标move事件
                document.addEventListener('mousemove', function (e) {
                    if (self.dragging) {
                        var tmpObj = void 0;
                        //
                        if (self.parTagType == 1) {
                            if (self.tagType == 1) {
                                tmpObj = self.videoEditInfoEdit.TextContent[self.textEditIndex];
                            }
                            else if (self.tagType == 2) {
                                tmpObj = self.videoEditInfoEdit.SubtitleContent[self.subtitleEditIndex];
                            }
                            else if (self.tagType == 3) {
                                tmpObj = self.videoEditInfoEdit.ImageContent[self.imageEditIndex];
                            }
                            else if (self.tagType == 4) {
                            }
                            else if (self.tagType == 5) {
                                tmpObj = self.videoEditInfoEdit.AudioContent[self.audioEditIndex];
                            }
                            if (self.moveEleType == 1) {
                                //计算出相对于父元素左边距的距离
                                self.moveX = e.clientX - self.tLeft;
                                self.ww = parseInt(self.moveElem.style.width.replace("px", "")) + self.moveX; //当前左边距+本身的宽度
                                if (self.moveX >= 0 && self.ww <= self.dragActualWidth) {
                                    tmpObj.ContentLeft = self.moveX;
                                }
                                else {
                                    if (self.moveX < 0) {
                                        //左边顶到头
                                        tmpObj.ContentLeft = 0;
                                    }
                                    else if (self.ww > self.dragActualWidth) {
                                        //右边顶到头
                                        tmpObj.ContentLeft = parseFloat(self.dragActualWidth - parseFloat(tmpObj.ContentWidth));
                                    }
                                }
                                //重新计算开始的时间
                                tmpObj.StartTime = parseFloat((tmpObj.ContentLeft / self.dragActualWidth * self.videoRangeTime).toFixed(2));
                            }
                            else if (self.moveEleType == 2) {
                                //元素宽度调整
                                self.xx = e.clientX;
                                self.moveWidth = self.w + self.x - self.xx;
                                self.moveX = e.clientX - self.tLeft;
                                //160为最小宽度,默认最小为2S
                                if (self.moveWidth >= 160 && self.moveX >= 0) {
                                    //左边距调整
                                    tmpObj.ContentLeft = self.moveX;
                                    //调整宽度
                                    tmpObj.ContentWidth = self.moveWidth;
                                }
                                else {
                                    if (self.moveX < 0) {
                                        //左边顶到头
                                        tmpObj.ContentLeft = 0;
                                    }
                                }
                                //重新计算开始时间和时间长度
                                tmpObj.StartTime = parseFloat((tmpObj.ContentLeft / self.dragActualWidth * self.videoRangeTime).toFixed(2));
                                tmpObj.Duration = parseFloat((tmpObj.ContentWidth / self.dragActualWidth * self.videoRangeTime).toFixed(2));
                            }
                            else if (self.moveEleType == 3) {
                                //元素宽度调整
                                self.xx = e.clientX;
                                var moveWidthr = self.w - self.x + self.xx;
                                if (moveWidthr >= 160 && ((self.tLeft + moveWidthr) <= self.dragActualWidth)) {
                                    tmpObj.ContentWidth = moveWidthr;
                                }
                                else {
                                    if ((self.tLeft + moveWidthr) > self.dragActualWidth) {
                                        tmpObj.ContentWidth = self.dragActualWidth - self.tLeft;
                                    }
                                }
                                //重新时间长度
                                tmpObj.Duration = parseFloat((tmpObj.ContentWidth / self.dragActualWidth * self.videoRangeTime).toFixed(2));
                            }
                        }
                        else if (self.parTagType == 2) { //视频上的元素拖拽
                            if (self.tagType == 1) {
                                tmpObj = self.videoEditInfoEdit.TextContent[self.videoPlayIndex];
                            }
                            else if (self.tagType == 2) {
                                tmpObj = self.videoEditInfoEdit.ImageContent[self.videoPlayIndex];
                            }
                            self.moveX = e.clientX - self.tLeft;
                            self.moveY = e.clientY - self.tRight;
                            if (self.tagType == 1) { //文本
                                //left赋值
                                var spanMove = self.showContent.querySelector("[index_text='" + self.videoPlayIndex + "']");
                                if (self.moveX > 0 && (self.moveX + spanMove.offsetWidth) <= self.canvasWidth) {
                                    spanMove.style.left = self.moveX + "px";
                                }
                                else if ((self.moveX + spanMove.offsetWidth) > self.canvasWidth) {
                                    spanMove.style.left = (self.canvasWidth - spanMove.offsetWidth) + "px";
                                }
                                else if (self.moveX < 0) {
                                    spanMove.style.left = "0px";
                                }
                                //top赋值
                                if (self.moveY > 0 && (self.moveY + spanMove.offsetHeight) <= self.canvasHeight) {
                                    spanMove.style.top = self.moveY + "px";
                                }
                                else if ((self.moveY + spanMove.offsetHeight) > self.canvasHeight) {
                                    spanMove.style.top = (self.canvasHeight - spanMove.offsetHeight) + "px";
                                }
                                else if (self.moveY < 0) {
                                    spanMove.style.top = "0px";
                                }
                                tmpObj.Left = parseFloat(spanMove.style.left.replace("px", ""));
                                tmpObj.Top = parseFloat(spanMove.style.top.replace("px", ""));
                                // if (self.moveX > 0 && (self.moveX + self.textShowObj.offsetWidth) <= self.canvasWidth) {
                                //     self.textShowObj.style.left = self.moveX + "px";
                                // } else if ((self.moveX + self.textShowObj.offsetWidth) > self.canvasWidth) {
                                //     self.textShowObj.style.left = (self.canvasWidth - self.textShowObj.offsetWidth) + "px";
                                // } else if (self.moveX < 0) {
                                //     self.textShowObj.style.left = "0px";
                                // }
                                // //top赋值
                                // if (self.moveY > 0 && (self.moveY + self.textShowObj.offsetHeight) <= self.canvasHeight) {
                                //     self.textShowObj.style.top = self.moveY + "px";
                                // } else if ((self.moveY + self.textShowObj.offsetHeight) > self.canvasHeight) {
                                //     self.textShowObj.style.top = (self.canvasHeight - self.textShowObj.offsetHeight) + "px";
                                // } else if (self.moveY < 0) {
                                //     self.textShowObj.style.top = "0px";
                                // }
                                // tmpObj.left = parseFloat(self.textShowObj.style.left.replace("px", ""));
                                // tmpObj.top = parseFloat(self.textShowObj.style.top.replace("px", ""));
                            }
                            else if (self.tagType == 2) { //贴图
                                //left赋值
                                var spanMove = self.showContent.querySelector("[index_image='" + self.videoPlayIndex + "']");
                                if (self.moveX > 0 && (self.moveX + spanMove.offsetWidth) <= self.canvasWidth) {
                                    spanMove.style.left = self.moveX + "px";
                                }
                                else if ((self.moveX + spanMove.offsetWidth) > self.canvasWidth) {
                                    spanMove.style.left = (self.canvasWidth - spanMove.offsetWidth) + "px";
                                }
                                else if (self.moveX < 0) {
                                    spanMove.style.left = "0px";
                                }
                                //top赋值
                                if (self.moveY > 0 && (self.moveY + spanMove.offsetHeight) <= self.canvasHeight) {
                                    spanMove.style.top = self.moveY + "px";
                                }
                                else if ((self.moveY + spanMove.offsetHeight) > self.canvasHeight) {
                                    spanMove.style.top = (self.canvasHeight - spanMove.offsetHeight) + "px";
                                }
                                else if (self.moveY < 0) {
                                    spanMove.style.top = "0px";
                                }
                                tmpObj.Left = parseFloat(spanMove.style.left.replace("px", ""));
                                tmpObj.Top = parseFloat(spanMove.style.top.replace("px", ""));
                                //console.log("left:" + tmpObj.left)
                                //console.log("left:" + tmpObj.left)
                                // if (self.moveX > 0 && (self.moveX + self.imageShowObj.offsetWidth) <= self.canvasWidth) {
                                //     self.imageShowObj.style.left = self.moveX + "px";
                                // } else if ((self.moveX + self.imageShowObj.offsetWidth) > self.canvasWidth) {
                                //     self.imageShowObj.style.left = (self.canvasWidth - self.imageShowObj.offsetWidth) + "px";
                                // } else if (self.moveX < 0) {
                                //     self.imageShowObj.style.left = "0px";
                                // }
                                // //top赋值
                                // if (self.moveY > 0 && (self.moveY + self.imageShowObj.offsetHeight) <= self.canvasHeight) {
                                //     self.imageShowObj.style.top = self.moveY + "px";
                                // } else if ((self.moveY + self.imageShowObj.offsetHeight) > self.canvasHeight) {
                                //     self.imageShowObj.style.top = (self.canvasHeight - self.imageShowObj.offsetHeight) + "px";
                                // } else if (self.moveY < 0) {
                                //     self.imageShowObj.style.top = "0px";
                                // }
                                // tmpObj.left = parseFloat(self.imageShowObj.style.left.replace("px", ""));
                                // tmpObj.top = parseFloat(self.imageShowObj.style.top.replace("px", ""));
                            }
                        }
                        else if (self.parTagType == 3) { //时间轴移动
                            self.moveX = e.clientX - self.tLeft;
                            var bar = document.getElementById("bar");
                            var text = parseFloat(self.videoRangeTimeCurrent) + (self.moveX / self.defaultRangeSecondLength);
                            if (text <= 0) {
                                text = 0;
                            }
                            else if (text >= self.videoRangeTime) {
                                text = self.videoRangeTime;
                            }
                            self.videoRange.value = text;
                            document.getElementById("videoTimeCurrent").innerHTML = commonFunction.getTimeMinuteAndSecond(text.toFixed(2), true);
                            //self.videoTimeCurrent = commonFunction.getTimeMinuteAndSecond(text.toFixed(2), true);
                            document.getElementById("bar").style.left = text * 80 + "px";
                        }
                        else if (self.parTagType == 4) { //视频下方时间轴拖动
                            document.getElementById("videoTimeCurrent").innerHTML = commonFunction.getTimeMinuteAndSecond(self.videoRange.value, true);
                            //self.videoTimeCurrent = commonFunction.getTimeMinuteAndSecond(self.videoRange.value, true);
                            document.getElementById("bar").style.left = parseFloat(self.videoRange.value) * 80 + "px";
                        }
                        self.moving = true;
                    }
                });
                //监听鼠标up事件
                document.addEventListener('mouseup', function (e) {
                    if (self.dragging) {
                        self.dragging = false;
                        if (self.parTagType == 1) {
                            self.selectEditType = self.tagType;
                            if (self.tagType == 1) {
                                //当拖拽内容时，鼠标释放需要选中该对象
                                var textSelectObj_2 = self.videoEditInfoEdit.TextContent[self.textEditIndex];
                                self.fontSelect.text = self.fontJson.filter(function (item) { return item.value == textSelectObj_2.FontStyle; })[0].text;
                                self.fontSelect.value = textSelectObj_2.FontStyle;
                                self.fontSizeSelect.text = self.fontSizeJson.filter(function (item) { return item.value == textSelectObj_2.FontSize; })[0].text;
                                self.fontSizeSelect.value = textSelectObj_2.FontSize;
                                document.getElementById("textColor").jscolor.fromString(textSelectObj_2.Color);
                                self.textContent = textSelectObj_2.Text;
                                self.textStartAnimation = textSelectObj_2.StartAnimation;
                                self.textEndAnimation = textSelectObj_2.EndAnimation;
                            }
                            else if (self.tagType == 2) {
                                var subtitleSelectObj_1 = self.videoEditInfoEdit.SubtitleContent[self.subtitleEditIndex];
                                self.fontSelectSubtitle.text = self.fontJson.filter(function (item) { return item.value == subtitleSelectObj_1.FontStyle; })[0].text;
                                self.fontSelectSubtitle.value = subtitleSelectObj_1.FontStyle;
                                self.fontSizeSelectSubtitle.text = self.fontSizeJson.filter(function (item) { return item.value == subtitleSelectObj_1.FontSize; })[0].text;
                                self.fontSizeSelectSubtitle.value = subtitleSelectObj_1.FontSize;
                                document.getElementById("subtitleColor").jscolor.fromString(subtitleSelectObj_1.Color);
                                self.subtitleContent = subtitleSelectObj_1.Text;
                            }
                            else if (self.tagType == 3) {
                                var imageSelectObj = self.videoEditInfoEdit.ImageContent[self.imageEditIndex];
                                self.systemImageurl = imageSelectObj.ImageUrl;
                                self.systemImagename = imageSelectObj.Name;
                                document.getElementById("imageRange").value = imageSelectObj.Rate;
                                self.systemImageWidth = imageSelectObj.Width;
                                self.systemImageHeight = imageSelectObj.Height;
                                self.systemImageInAnimation = imageSelectObj.StartAnimation;
                                self.systemImageOutAnimation = imageSelectObj.EndAnimation;
                            }
                            else if (self.tagType == 4) {
                            }
                            else if (self.tagType == 5) {
                            }
                            if (self.moving) { //如果移动了，则需要保存数据库并重新计算
                                self.textSaveAction();
                            }
                        }
                        else if (self.parTagType == 2) {
                            //重新计算文本的位置
                            Vue.nextTick(function () {
                                self.videoPlayList(1); //位置拖拽，不需要计算页面内容显示
                                self.videoPlayList(3);
                            });
                            if (self.moving) { //如果移动了，则需要保存数据库并重新计算
                                self.textSaveAction();
                            }
                        }
                        else if (self.parTagType == 3) { //时间轴移动
                            self.videoRangeTimeCurrent = self.videoRange.value;
                            self.isLoading = true;
                            self.videoCanvas.drawCanvasCurrentTime(self.videoRangeTimeCurrent);
                            //最后计算当前页面的展示内容
                            Vue.nextTick(function () {
                                self.videoPlayList(1);
                                self.videoPlayList(2);
                                self.videoPlayList(3);
                                self.videoPlayList(5);
                                self.videoHtmlFormatChange(parseFloat(self.videoRangeTimeCurrent));
                                //self.videoHtmlFormat(parseFloat(self.videoRangeTimeCurrent));
                            });
                        }
                        else if (self.parTagType == 4) { //视频下方时间轴拖动
                            document.getElementById("videoTimeCurrent").innerHTML = commonFunction.getTimeMinuteAndSecond(self.videoRange.value, true);
                            //self.videoTimeCurrent = commonFunction.getTimeMinuteAndSecond(self.videoRange.value, true);
                            self.videoRangeTimeCurrent = self.videoRange.value;
                            self.isLoading = true;
                            self.videoCanvas.drawCanvasCurrentTime(self.videoRangeTimeCurrent);
                            if (parseFloat(self.videoRangeTimeCurrent) >= 8.45) { //页面上8.5S后，滚动条就被遮挡着
                                var moveLeft = (parseFloat(self.videoRangeTimeCurrent) - 8.45) * 80;
                                if (parseFloat(document.getElementById("axis-content").scrollLeft) < moveLeft) {
                                    document.getElementById("axis-content").scrollLeft = moveLeft;
                                }
                            }
                            else { //重新播放时，滚动条left为0
                                document.getElementById("axis-content").scrollLeft = 0;
                            }
                            //最后计算当前页面的展示内容
                            Vue.nextTick(function () {
                                self.videoPlayList(1);
                                self.videoPlayList(2);
                                self.videoPlayList(3);
                                self.videoPlayList(5);
                                self.videoHtmlFormatChange(parseFloat(self.videoRangeTimeCurrent));
                                //self.videoHtmlFormat(parseFloat(self.videoRangeTimeCurrent));
                            });
                        }
                    }
                    self.moving = false;
                });
                self.bindUpload();
                //绑定音频上传事件
                self.bindUploadAudio();
                var userAgent = navigator.userAgent.toLowerCase();
                if (userAgent.match(/rv:([\d.]+)\) like gecko/) || userAgent.match(/msie ([\d.]+)/) || userAgent.match(/edge\/([\d.]+)/)) {
                    self.isIE = true;
                }
            };
            /*初始化动态数据*/
            videoedit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*初始化图片上传*/
            videoedit.prototype.bindUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                var format = null;
                var divID = "ImgUpload";
                var template = "batchuploadAudio.html";
                upload.uploadSpecImageCmp(divID, template, function (file, response, images) {
                    self.isMaxWidthOrHeight = commonFunction.checkImageIsMax(images, response.FileName, response.FileSize);
                    if (self.isMaxWidthOrHeight) {
                        Dialog.Alert(acbbTips.GetValue("ImgMax"), 8);
                        return false;
                    }
                    else {
                        var imageLength = images.length - 1;
                        self.MaterialName = response.FileName;
                        self.MaterialWidth = images[imageLength].width;
                        self.MaterialHeight = images[imageLength].height;
                        self.materialInfoEntity.materialUrl = response.NewFileName;
                        self.materialSave();
                    }
                }, function () { }, null, function () {
                    //开始上传事件
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                }, format);
            };
            /**
             * 素材保存至数据库
             */
            videoedit.prototype.materialSave = function () {
                var self = this;
                var msg = {};
                msg.args = self.materialInfoEntity;
                msg.fn = "imageUploadSaveAPI";
                msg.callback = "on_imageUploadSaveAPI";
                self.postMessage(msg);
            };
            /**
             * 图片保存回调
             * @param data 保存结果
             */
            videoedit.prototype.on_imageUploadSaveAPI = function (data) {
                var self = this;
                self.systemImageClick(self.materialInfoEntity.materialUrl, self.MaterialName, parseFloat(self.MaterialWidth), parseFloat(self.MaterialHeight));
            };
            /**
             * 初始化音频
             */
            videoedit.prototype.bindUploadAudio = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVoice("UploadAudio", "batchuploadAudio.html", function (file, response, images) {
                    self.systemAudioName = response.NewFileName;
                    self.systemAudioRealName = response.FileName;
                    //用于获取MP3时间长度
                    var myVid = new Audio(self.voiceReadUrl + response.NewFileName);
                    myVid.oncanplay = function () {
                        self.audioTime = myVid.duration;
                    };
                    if (self.audioTime > 180) {
                        Dialog.Alert("音频时长超过180秒", 8);
                        return false;
                    }
                    else {
                        //保存至数据库
                        self.materialInfo.MaterialName = response.FileName;
                        self.materialInfo.MaterialUrl = response.NewFileName;
                        self.materialInfo.PlatFormFileUrl = self.voiceReadUrl;
                        self.materialInfo.CoverImage = commonFunction.randomImg();
                        self.action("/materialSaveAPI/materialInfo/");
                        self.systemAudioType = 2;
                        //上传完成回调
                        setTimeout(function () {
                            Dialog.Iframe('音频编辑', 550, 400, 'audioedit.html?name=' + self.systemAudioName + '&time=' + self.audioTime.toFixed(4).substr(0, self.audioTime.toFixed(4).length - 2) + '&realname=' + self.systemAudioRealName + '&UserID=' + self.currentUserID + '&ExperimentID=' + self.currentExperimentID);
                        }, 2000);
                    }
                }, function () { }, null, function () {
                    //开始上传事件
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                    if (self.audioTime <= 180) {
                        setTimeout(function () {
                            Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                        }, 1000);
                    }
                });
            };
            /**
             * 上传图片保存回调
             */
            videoedit.prototype.on_materialSaveAPI = function () {
                var self = this;
                self.action("/materialSearchUserIDAPI/audioEntity/"); //重新加载数据
            };
            /**
             * 获取视频回调
             * @param data 视频信息
             */
            videoedit.prototype.on_getVideoInfoAPI = function (data) {
                var self = this;
                self.videoEditIndex = -1;
                //实例化canvas对象
                self.videoObj = document.getElementById("videoObj");
                self.imgFaceObj = document.getElementById("imgFaceObj");
                self.videoCanvas = new VideoToCanvas(self.videoObj, self.imgFaceObj);
                var obj = data;
                self.videoInfo = JSON.parse(obj.videoInfo);
                self.userID = self.videoInfo.UserID;
                self.experimentID = self.videoInfo.ExperimentID;
                self.videoName = self.videoInfo.VideoName;
                self.videoSize = "视频尺寸：" + self.videoInfo.VideoWidth + "px * " + self.videoInfo.VideoHeight + "px";
                //根据场景需要的尺寸，计算出canvas需要的实际宽高
                var videoProportion = parseFloat(self.videoInfo.VideoWidth / self.videoInfo.VideoHeight);
                var divProportion = parseFloat(self.defaultWidth / self.defaultHeight);
                if (videoProportion == divProportion) { //场景比例与实际比例相同
                    //默认宽高，不操作
                }
                else if (videoProportion > divProportion) {
                    self.canvasHeight = (1 / videoProportion) * self.defaultWidth;
                }
                else if (videoProportion < divProportion) {
                    self.canvasWidth = videoProportion * self.defaultHeight;
                }
                self.videoWidthEntity.ShowWidth = parseFloat(self.canvasWidth);
                var videoDetailObj = JSON.parse(obj.videoDetail);
                if (videoDetailObj.length > 0) {
                    videoDetailObj.forEach(function (item, index) {
                        item.isSelect = 2;
                    });
                }
                self.videoEditInfo = videoDetailObj;
                //初次加载默认选中第一个场景
                if (self.videoEditInfo.length > 0) {
                    setTimeout(function () {
                        self.detailClick(0);
                    }, 300);
                }
                else {
                    document.getElementById("vision-content").style.backgroundColor = "";
                }
                //查询音频内容
                self.action("/materialSearchAPI/audioEntity/");
                self.pageIsLoad = true;
                setTimeout(function () {
                    self.action("/updateVideoListShowWidthAPI/videoWidthEntity/");
                }, 1000);
            };
            /**
             * 更新视频宽度回调
             * @param data 更新结果
             */
            videoedit.prototype.on_updateVideoListShowWidthAPI = function (data) {
            };
            /**
             * 获取系统音频素材回调
             * @param data 音频素材
             */
            videoedit.prototype.on_materialSearchAPI = function (data) {
                var self = this;
                data.Items.forEach(function (item) {
                    item.isPlay = 2;
                });
                self.systemAudioList = data.Items;
                self.audioEntity.userID = self.userID;
                self.audioEntity.experimentID = self.experimentID;
                self.action("/materialSearchUserIDAPI/audioEntity/");
            };
            /**
             * 获取本地音频素材回调
             * @param data 音频素材
             */
            videoedit.prototype.on_materialSearchUserIDAPI = function (data) {
                var self = this;
                data.Items.forEach(function (item) {
                    item.isPlay = 2;
                });
                self.audioList = data.Items;
            };
            /**
             * 场景点击选中
             * @param index 序号
             * @param videoDetailID 视频详情编号
             * @param materialName 素材名称
             * @param isOpen 是否打开编辑页面
             * @returns 验证结果
             */
            videoedit.prototype.detailClick = function (index, videoDetailID, materialName, isOpen) {
                var self = this;
                //切换场景，删除所有文本
                if (self.videoEditIndex != index) {
                    var spanAllObj = self.showContent.querySelectorAll("[index_text]");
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
                }
                self.videoEditIndex = index;
                //左侧场景选中
                self.videoEditInfo.forEach(function (item) {
                    item.isSelect = 2;
                });
                if (!(self.videoEditInfo.length > index)) {
                    return false;
                }
                self.videoEditInfo[index].isSelect = 1;
                self.videoEditInfoEdit = self.videoEditInfo[index];
                self.videoEditInfoEdit.TextContent = self.videoEditInfoEdit.TextContent == null ? [] : self.videoEditInfoEdit.TextContent;
                self.videoEditInfoEdit.SubtitleContent = self.videoEditInfoEdit.SubtitleContent == null ? [] : self.videoEditInfoEdit.SubtitleContent;
                self.videoEditInfoEdit.ImageContent = self.videoEditInfoEdit.ImageContent == null ? [] : self.videoEditInfoEdit.ImageContent;
                self.videoEditInfoEdit.FilterContent = self.videoEditInfoEdit.FilterContent == null ? "" : self.videoEditInfoEdit.FilterContent;
                self.videoEditInfoEdit.AudioContent = self.videoEditInfoEdit.AudioContent == null ? [] : self.videoEditInfoEdit.AudioContent;
                if (self.videoEditInfoEdit.FilterContent != "") {
                    self.filterEditContent = self.videoEditInfoEdit.FilterContent;
                    var filterObj = commonFunction.setVideoFiter(parseInt(self.filterEditContent));
                    self.videoFilter.fillStyle = filterObj.fillStyle;
                    self.videoFilter.filter = filterObj.filter;
                }
                else {
                    self.filterEditContent = "1";
                    self.videoFilter.fillStyle = "";
                    self.videoFilter.filter = "";
                }
                //设置边框滤镜值
                //self.videoCanvas.filterValueSet(self.videoFilter.fillStyle, self.videoFilter.filter);
                document.getElementById("canvas").style.filter = self.videoFilter.filter;
                document.getElementById("canvas").style.webkitFilter = self.videoFilter.filter;
                document.getElementById("vision-content").style.filter = self.videoFilter.filter;
                self.videoEditInfoEdit.VideoSpeed = parseFloat(self.videoEditInfoEdit.VideoSpeed).toFixed(2);
                //倒放、倍速ID赋值
                self.speedEntity.id = self.videoEditInfoEdit.VideoDetailID;
                self.videoTimeList = [];
                self.videoTimeListFill = [];
                //中间内容生成
                if (self.videoEditInfoEdit.MaterialName != null) {
                    var videoUrl = parseInt(self.videoEditInfoEdit.IsRunBack) == 1 ? self.reversevideoUrl : self.videoUrl;
                    //视频第一帧图片放入画布中
                    self.videoCanvas.imageChange(videoUrl + self.videoEditInfoEdit.MaterialName.split('.')[0] + ".jpg");
                    self.videoCanvas.drawCanvasImage();
                    self.videoCanvas.change(videoUrl + self.videoEditInfoEdit.MaterialName);
                    document.getElementById("vision-content").style.backgroundColor = "#eee";
                    //底部内容生成
                    //视频时间轴
                    var videoTimeFormat = 0; //转换过的时间，当毫秒大于0时，默认+1秒
                    self.videoRangeTime = parseFloat(self.videoEditInfoEdit.VideoTimeLength);
                    self.videoTime = commonFunction.getTimeMinuteAndSecond(self.videoEditInfoEdit.VideoTimeLength.toFixed(2), true);
                    var timeLengthTemp = self.videoEditInfoEdit.VideoTimeLength.toString().split('.');
                    videoTimeFormat = parseInt(timeLengthTemp[0]) + (parseInt(timeLengthTemp[1]) > 0 ? 1 : 0);
                    //计算实际可拖拽的宽度
                    self.dragActualWidth = parseFloat(self.videoEditInfoEdit.VideoTimeLength) * self.defaultRangeSecondLength;
                    for (var i_1 = 0; i_1 < videoTimeFormat; i_1++) {
                        self.videoTimeList.push({ time: i_1 });
                    }
                    //最后在加入一个数据
                    self.videoTimeList.push({ time: self.videoTimeList.length });
                    if (self.videoTimeList.length <= 8) {
                        for (var i_2 = self.videoTimeList.length; i_2 <= 8; i_2++) { //不足8秒补充的时间轴
                            self.videoTimeListFill.push({ time: i_2 });
                        }
                    }
                }
                else {
                    self.videoCanvas.clearCanvas();
                    document.getElementById("vision-content").style.backgroundColor = "";
                    self.videoTime = "00:00.00";
                    if (isOpen) { //只有点击，才需要打开视频编辑页面
                        Dialog.Iframe('添加素材', 800, 620, 'materialmanage.html?id=' + videoDetailID + '&videoWidth=' + self.videoInfo.VideoWidth + '&videoHeight=' + self.videoInfo.VideoHeight + "&isEdit=2&VideoID=" + self.videoEntity.EntityID + "&UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID);
                    }
                }
                //中间内容处理,暂停视频
                self.videoCanvas.pause();
                //时间重置到0秒
                self.videoPlay = 1;
                document.getElementById("videoTimeCurrent").innerHTML = "00:00.00";
                //self.videoTimeCurrent = "00:00.00";
                self.videoRangeTimeCurrent = "0";
                self.videoRange.value = 0;
                document.getElementById("bar").style.left = "0px";
                document.getElementById("axis-content").scrollLeft = 0;
                //右侧内容生成
                self.editTypeClick(1);
                self.selectEditType = 1;
                //最后计算当前页面的展示内容
                Vue.nextTick(function () {
                    self.videoPlayList(1);
                    self.videoPlayList(2);
                    self.videoPlayList(3);
                    self.videoPlayList(5);
                    self.videoHtmlFormatChange(parseFloat(self.videoRangeTimeCurrent));
                    //self.videoHtmlFormat(parseFloat(self.videoRangeTimeCurrent));
                    //视频倍速赋值
                    if (parseFloat(self.videoEditInfoEdit.VideoSpeed) != 1) {
                        //视频倍速调整
                        self.videoCanvas.videoSpeedChange(parseFloat(self.videoEditInfoEdit.VideoSpeed));
                    }
                });
            };
            /**
             * 前进、后退时间
             * @param type 1-后退 2-前进
             * @returns 操作是否成功
             */
            videoedit.prototype.goTime = function (type) {
                var self = this;
                //拖动时暂停
                self.videoCanvas.pause();
                self.videoPlay = 2;
                if (type == 1) { //后退
                    var backTime = 0;
                    if (parseFloat(self.videoRangeTimeCurrent) < 0.01) {
                        return false;
                    }
                    backTime = parseFloat(self.videoRangeTimeCurrent) - 0.01;
                    self.videoRange.value = backTime;
                    document.getElementById("videoTimeCurrent").innerHTML = commonFunction.getTimeMinuteAndSecond(backTime.toFixed(2), true);
                    //self.videoTimeCurrent = commonFunction.getTimeMinuteAndSecond(backTime.toFixed(2), true);
                    document.getElementById("bar").style.left = backTime * 80 + "px";
                }
                else { //前进
                    var goTime = parseFloat(self.videoRangeTimeCurrent);
                    if (goTime + 0.01 >= self.videoRangeTime) {
                        goTime = self.videoRangeTime;
                    }
                    else {
                        goTime = goTime + 0.01;
                    }
                    self.videoRange.value = goTime;
                    document.getElementById("videoTimeCurrent").innerHTML = commonFunction.getTimeMinuteAndSecond(goTime.toFixed(2), true);
                    //self.videoTimeCurrent = commonFunction.getTimeMinuteAndSecond(goTime.toFixed(2), true);
                    document.getElementById("bar").style.left = goTime * 80 + "px";
                }
                self.videoRangeChange();
            };
            /**
             * 进度条滑动结束事件
             */
            videoedit.prototype.videoRangeChange = function () {
                var self = this;
                //拖动时暂停
                self.videoCanvas.pause();
                self.videoPlay = 1;
                document.getElementById("videoTimeCurrent").innerHTML = commonFunction.getTimeMinuteAndSecond(self.videoRange.value, true);
                //self.videoTimeCurrent = commonFunction.getTimeMinuteAndSecond(self.videoRange.value, true);
                self.videoRangeTimeCurrent = self.videoRange.value;
                //self.videoCanvas.videoTimeSet(self.videoRange.value);
                self.isLoading = true;
                self.videoCanvas.drawCanvasCurrentTime(self.videoRangeTimeCurrent);
                if (parseFloat(self.videoRangeTimeCurrent) >= 8.45) { //页面上8.5S后，滚动条就被遮挡着
                    var moveLeft = (parseFloat(self.videoRangeTimeCurrent) - 8.45) * 80;
                    if (parseFloat(document.getElementById("axis-content").scrollLeft) < moveLeft) {
                        document.getElementById("axis-content").scrollLeft = moveLeft;
                    }
                }
                else { //重新播放时，滚动条left为0
                    document.getElementById("axis-content").scrollLeft = 0;
                }
                //最后计算当前页面的展示内容
                Vue.nextTick(function () {
                    self.videoPlayList(1);
                    self.videoPlayList(2);
                    self.videoPlayList(3);
                    self.videoPlayList(5);
                    self.videoHtmlFormatChange(parseFloat(self.videoRangeTimeCurrent));
                    //self.videoHtmlFormat(parseFloat(self.videoRangeTimeCurrent));
                });
            };
            /**
             * 视频播放、暂停
             * @returns 是否可以播放
             */
            videoedit.prototype.playOrPause = function () {
                var self = this;
                if (self.videoEditIndex == -1 || self.videoEditInfo[self.videoEditIndex].MaterialName == "" || self.videoEditInfo[self.videoEditIndex].MaterialName == null) {
                    return false;
                }
                self.playOrPauseFlag = true; //标志当前点击了暂停\播放
                if (self.videoPlay == 1) { //播放
                    self.videoPlay = 2;
                    self.videoCanvas.play();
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
                    self.videoPlay = 1;
                    self.videoCanvas.pause();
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
            };
            /**
             * 视频倒放
             */
            videoedit.prototype.videoRunBackward = function () {
                var self = this;
                self.videoEditInfoEdit.IsRunBack = self.videoEditInfoEdit.IsRunBack == "1" ? "2" : "1";
                self.speedEntity.type = 1;
                self.speedEntity.value = parseFloat(self.videoEditInfoEdit.IsRunBack);
                self.videoCanvas.pause();
                self.videoPlay = 1;
                self.action("/updateVideoSpeedAPI/speedEntity/");
            };
            /**
             * 倒放、倍速更新回调
             * @param data 更新结果
             */
            videoedit.prototype.on_updateVideoSpeedAPI = function (data) {
                var self = this;
                if (data == -1) {
                    Dialog.Alert("当前作品已删除", 8);
                    setTimeout(function () {
                        window.location.href = "../views/list.html?UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID;
                    }, 2000);
                    return;
                }
                if (data == -2) {
                    Dialog.Alert("当前场景已删除", 8);
                    setTimeout(function () {
                        self.action("/getVideoInfoAPI/searchEntity/");
                    }, 2000);
                    return;
                }
                if (data == -3) {
                    Dialog.Alert("倒放视频未生成，请稍后重试", 8);
                    self.videoEditInfoEdit.IsRunBack = 2;
                    return;
                }
                Dialog.Alert("保存成功", 1);
                //更换视频url
                var url = "", image = "";
                if (self.videoEditInfoEdit.MaterialName != null) {
                    if (self.videoEditInfoEdit.IsRunBack == 1) { //视频倒放
                        url = self.reversevideoUrl + self.videoEditInfoEdit.MaterialName;
                        image = self.reverseimgUrl + self.videoEditInfoEdit.MaterialName.split('.')[0] + ".jpg";
                    }
                    else { //视频正放
                        url = self.videoUrl + self.videoEditInfoEdit.MaterialName;
                        image = self.videoUrl + self.videoEditInfoEdit.MaterialName.split('.')[0] + ".jpg";
                    }
                    //视频第一帧图片放入画布中
                    self.videoCanvas.imageChange(image);
                    self.videoCanvas.drawCanvasImage();
                    self.videoCanvas.change(url);
                    //设置视频倍速，需要在url赋值后设置，不然会失效
                    self.videoCanvas.videoSpeedChange(self.videoEditInfoEdit.VideoSpeed);
                    document.getElementById("vision-content").style.backgroundColor = "#eee";
                    //音频暂停，播放时间设为0
                    var audioList = document.getElementsByName("audioPlay");
                    for (var j = 0; j < audioList.length; j++) {
                        audioList[j].pause();
                        audioList[j].setAttribute("isplay", "2");
                        audioList[j].currentTime = 0;
                    }
                    document.getElementById("backAudio").pause();
                    self.playOrPauseFlag = true;
                    self.audioi = -1; //标志当前音频位置从起始开始
                }
                //时间重置到0秒
                self.videoPlay = 1;
                document.getElementById("videoTimeCurrent").innerHTML = "00:00.00";
                //self.videoTimeCurrent = "00:00.00";
                self.videoRangeTimeCurrent = "0";
                self.videoRange.value = 0;
                document.getElementById("bar").style.left = "0px";
            };
            /**
             * 视频倍速调整
             * @param type 1、增加倍速，2、减少倍速
             * @returns 是否可以调速
             */
            videoedit.prototype.videoSpeedChangeClick = function (type) {
                var self = this;
                var speed = self.videoEditInfoEdit.VideoSpeed;
                if (type == 1) {
                    if (speed != "2.00") {
                        switch (speed) {
                            case "0.50":
                                speed = "0.75";
                                break;
                            case "0.75":
                                speed = "1.00";
                                break;
                            case "1.00":
                                speed = "1.25";
                                break;
                            case "1.25":
                                speed = "1.50";
                                break;
                            case "1.50":
                                speed = "2.00";
                                break;
                            default:
                                speed = "1.00";
                                break;
                        }
                    }
                    else {
                        return false;
                    }
                }
                else {
                    if (speed != "0.50") {
                        switch (speed) {
                            case "2.00":
                                speed = "1.50";
                                break;
                            case "1.50":
                                speed = "1.25";
                                break;
                            case "1.25":
                                speed = "1.00";
                                break;
                            case "1.00":
                                speed = "0.75";
                                break;
                            case "0.75":
                                speed = "0.50";
                                break;
                            default:
                                speed = "1.00";
                                break;
                        }
                    }
                    else {
                        return false;
                    }
                }
                self.videoEditInfoEdit.VideoSpeed = speed;
                self.speedEntity.type = 2;
                self.speedEntity.value = parseFloat(self.videoEditInfoEdit.VideoSpeed);
                self.action("/updateVideoSpeedAPI/speedEntity/");
            };
            /**
             * 计算时间轴宽度
             * @returns 时间轴宽度
             */
            videoedit.prototype.timeLineWidth = function () {
                var self = this;
                return "width:" + (self.videoTimeList.length - 1 + self.videoTimeListFill.length) * self.defaultRangeSecondLength + "px";
            };
            /**
             * 计算时间格式，返回时分秒
             * @param time 时间
             * @returns 时分秒格式
             */
            videoedit.prototype.formatVideoTime = function (time) {
                return commonFunction.getTimeMinuteAndSecond(time, false);
            };
            /**
             * 返回视频封面图片
             * @param url 视频地址
             * @returns 视频封面地址
             */
            videoedit.prototype.formatVideoUrl = function (url) {
                var self = this;
                var urlList = url.split('.');
                urlList[1] = "jpg";
                return self.videoUrl + urlList.join(".");
            };
            /**
             * 视频详情编辑
             * @param index 视频详情序号
             * @param id 视频详情编号
             * @param materialName 素材名称
             * @param isReplace 是否替换：1-替换 2-编辑
             * @param originalFilename 原始文件名称
             * @param originalTime 原始时长
             * @param materialType 素材类型
             * @param width 宽度
             * @param height 高度
             * @param originalName 原始素材名称
             */
            videoedit.prototype.editVideoDetail = function (index, id, materialName, isReplace, originalFilename, originalTime, materialType, width, height, originalName) {
                var self = this;
                var isEdit = (materialName != null && materialName != "") ? 1 : 2;
                //编辑则默认选择
                self.detailClick(index, id, materialName);
                if (isReplace == 1) {
                    Dialog.Iframe('替换素材', 800, 620, 'materialmanage.html?id=' + id + '&videoWidth=' + self.videoInfo.VideoWidth + '&videoHeight=' + self.videoInfo.VideoHeight + "&isEdit=" + isEdit + "&VideoID=" + self.videoEntity.EntityID + "&filename=" + originalFilename + "&OriginalMaterialName=" + originalName + '&Originalwidth=' + width + '&Originalheight=' + height + '&Originaltime=' + originalTime + '&Originaltype=' + materialType + '&UserID=' + self.currentUserID + '&ExperimentID=' + self.currentExperimentID);
                }
                if (isReplace == 2) {
                    Dialog.Iframe('编辑素材', 800, 620, 'materialedit.html?filename=' + originalFilename + '&width=' + width + '&height=' + height + '&time=' + originalTime + '&type=' + materialType + '&id=' + id + '&videoWidth=' + self.videoInfo.VideoWidth + '&videoHeight=' + self.videoInfo.VideoHeight + "&isEdit=" + isEdit + '&isReplace=' + isReplace + "&VideoID=" + self.videoEntity.EntityID + "&MaterialName=" + originalName + '&UserID=' + self.currentUserID + '&ExperimentID=' + self.currentExperimentID);
                }
            };
            /**
             * 左侧场景删除
             * @param index 视频详情序号
             */
            videoedit.prototype.deleteVideoDetail = function (index) {
                var self = this;
                Dialog.DeleteMsg('场景', function () {
                    self.deleteIndex = index;
                    self.deleteVideoDeleteAPIEntity.id = self.videoEditInfo[index].VideoDetailID;
                    self.action("/deleteVideoDeleteAPI/deleteVideoDeleteAPIEntity");
                });
            };
            /**
             * 删除场景回调
             * @param data 删除结果
             */
            videoedit.prototype.on_deleteVideoDeleteAPI = function (data) {
                var self = this;
                if (data == -1) {
                    Dialog.Alert("当前作品已删除", 1);
                    setTimeout(function () {
                        parent.window.location.href = "../views/list.html?UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID;
                    }, 2000);
                    return;
                }
                //查看当前删除的是否是选中状态的
                var videoEditInfoLength = self.videoEditInfo.length;
                //移除内容
                self.videoEditInfo.splice(self.deleteIndex, 1);
                if (self.videoEditIndex == self.deleteIndex) {
                    if (self.deleteIndex == 0 && videoEditInfoLength > 1) { //删除的是最顶上的那个
                        self.detailClick(0);
                    }
                    else if (self.deleteIndex == (videoEditInfoLength - 1) && videoEditInfoLength > 1) { //删除的是最后一个，且删除后还剩元素
                        self.detailClick(videoEditInfoLength - 2);
                    }
                    else {
                        self.detailClick(self.videoEditIndex);
                    }
                }
                if (self.videoEditInfo.length == 0) { //场景全部被删除，右侧内容清空重置
                    self.editTypeClick(1);
                    //内容改为未上传
                    document.getElementById("vision-content").style.backgroundColor = "";
                }
            };
            /**
             * 左侧场景添加
             * @returns 添加验证是否通过
             */
            videoedit.prototype.addVideoDetail = function () {
                var self = this;
                //场景不能大于十个
                if (self.videoEditInfo.length >= 10) {
                    Dialog.Alert("最多添加10个场景", 8);
                    return false;
                }
                self.action("/addVideoDetailAPI/videoEntity/");
            };
            /**
             * 左侧添加场景回调
             * @param data 添加结果
             */
            videoedit.prototype.on_addVideoDetailAPI = function (data) {
                var self = this;
                self.videoEditInfo.push(data);
                if (self.videoEditInfo.length == 1) { //添加第一个场景则默认选中第一个场景
                    self.detailClick(0);
                }
            };
            /**
             * 右侧编辑栏类型选择,点击默认是添加元素
             * @param type 元素类型：1-文本 2-字幕 3-贴图 4-滤镜 5-音频
             */
            videoedit.prototype.editTypeClick = function (type) {
                var self = this;
                self.selectEditType = type;
                //取消当前选中的编辑状态
                self.textEditIndex = -1;
                self.subtitleEditIndex = -1;
                self.imageEditIndex = -1;
                self.audioEditIndex = -1;
                if (self.selectEditType == 1) {
                    self.fontSelect.text = self.fontJson[0].text;
                    self.fontSelect.value = self.fontJson[0].value;
                    self.fontSizeSelect.text = self.fontSizeJson[0].text;
                    self.fontSizeSelect.value = self.fontSizeJson[0].value;
                    document.getElementById("textColor").jscolor.fromString("ffffff");
                    self.textContent = "";
                    self.textStartAnimation = 1;
                    self.textEndAnimation = 1;
                }
                else if (self.selectEditType == 2) {
                    self.fontSelectSubtitle.text = self.fontJson[0].text;
                    self.fontSelectSubtitle.value = self.fontJson[0].value;
                    self.fontSizeSelectSubtitle.text = self.fontSizeJson[0].text;
                    self.fontSizeSelectSubtitle.value = self.fontSizeJson[0].value;
                    document.getElementById("subtitleColor").jscolor.fromString("ffffff");
                    self.subtitleContent = "";
                }
                else if (self.selectEditType == 3) {
                    document.getElementById("imageRange").value = 1;
                    self.systemImageType = 1;
                    self.systemImageurl = "";
                }
                else if (self.selectEditType == 4) {
                }
                else if (self.selectEditType == 5) {
                }
                commonFunction.removeAllDomTips();
            };
            /**
             * 右侧文本操作-字体选择
             */
            videoedit.prototype.textFontSelect = function () {
                var self = videoeditself;
                self.textFontstyle = self.fontSelect.value;
            };
            /**
             * 字体大小选择
             */
            videoedit.prototype.textFontSizeSelect = function () {
                var self = videoeditself;
                self.textFontSize = self.fontSizeSelect.value;
            };
            /**
             * 字体颜色选择
             */
            videoedit.prototype.textFontColorSelect = function () {
                var self = videoeditself;
                self.textColor = document.getElementById("textColor").value;
            };
            /**
             * 淡入效果选择
             * @param type 效果类型：1-无效果 2-淡入 3-从右移入 4-从左移入
             */
            videoedit.prototype.textInAnimationClick = function (type) {
                var self = this;
                self.textStartAnimation = type;
            };
            /**
             * 淡出效果选择
             * @param type 效果类型：1-无效果 2-淡出 3-从右移出 4-从左移出
             */
            videoedit.prototype.textOutAnimationClick = function (type) {
                var self = this;
                self.textEndAnimation = type;
            };
            /**
             * 文本内容保存
             * @returns 保存验证是否通过
             */
            videoedit.prototype.textSave = function () {
                var self = this;
                //判断当前场景是否添加视频
                if (self.videoEditInfoEdit.MaterialName == null || self.videoEditInfoEdit.MaterialName == "") {
                    Dialog.Alert("请先添加图片/视频素材", 8);
                    return false;
                }
                if (!$("#textContentID").validate()) {
                    return false;
                }
                self.textFontstyle = self.fontSelect.value;
                self.textFontSize = self.fontSizeSelect.value;
                self.textColor = document.getElementById("textColor").value;
                if (self.textEditIndex == -1) { //表示新添加的内容
                    var rangeObjList = document.getElementsByName("textDivContent");
                    var startTimtTmp = 0, contentLeft = 0;
                    if (rangeObjList.length > 0) {
                        var leftIndex = self.getLastIndex(rangeObjList);
                        //通过js获取时间轴上的元素，查看最后一个的位置
                        var lastRangeObj = rangeObjList[leftIndex];
                        var lastEndTime = parseFloat(lastRangeObj.getAttribute("startTime")) + parseFloat(lastRangeObj.getAttribute("duration"));
                        if ((self.videoRangeTime - lastEndTime) < 3) {
                            Dialog.Alert("时间轴末尾空间不够", 8);
                            return false;
                        }
                        startTimtTmp = lastEndTime;
                        contentLeft = parseFloat(lastRangeObj.style.left.replace("px", "")) + parseFloat(lastRangeObj.style.width.replace("px", ""));
                    }
                    document.getElementById("hideSpan").innerHTML = self.textContent;
                    self.videoEditInfoEdit.TextContent.push({
                        FontStyle: parseInt(self.textFontstyle),
                        FontSize: parseInt(self.textFontSize),
                        Color: self.textColor.toString(),
                        Text: self.textContent,
                        Left: (self.canvasWidth - document.getElementById("hideSpan").offsetWidth) / 2,
                        Top: (self.canvasHeight - document.getElementById("hideSpan").offsetHeight) / 2,
                        StartTime: startTimtTmp,
                        Duration: 3,
                        StartAnimation: self.textStartAnimation,
                        EndAnimation: self.textEndAnimation,
                        ContentLeft: contentLeft,
                        ContentWidth: 240
                    });
                    self.textEditIndex = self.videoEditInfoEdit.TextContent.length - 1;
                }
                else {
                    self.videoEditInfoEdit.TextContent[self.textEditIndex].FontStyle = parseInt(self.textFontstyle);
                    self.videoEditInfoEdit.TextContent[self.textEditIndex].FontSize = parseInt(self.textFontSize);
                    self.videoEditInfoEdit.TextContent[self.textEditIndex].Color = self.textColor.toString();
                    self.videoEditInfoEdit.TextContent[self.textEditIndex].Text = self.textContent;
                    self.videoEditInfoEdit.TextContent[self.textEditIndex].StartAnimation = self.textStartAnimation;
                    self.videoEditInfoEdit.TextContent[self.textEditIndex].EndAnimation = self.textEndAnimation;
                }
                self.textSaveAction();
            };
            /**
             * 文本保存执行方法
             */
            videoedit.prototype.textSaveAction = function () {
                var self = this;
                //保存内容赋值
                self.videoEditInfoEditSave.EntityID = self.videoEditInfoEdit.VideoDetailID;
                self.videoEditInfoEditSave.IsRunBack = self.videoEditInfoEdit.IsRunBack;
                self.videoEditInfoEditSave.VideoSpeed = parseFloat(self.videoEditInfoEdit.VideoSpeed);
                self.videoEditInfoEditSave.TextContent = self.videoEditInfoEdit.TextContent;
                self.videoEditInfoEditSave.SubtitleContent = self.videoEditInfoEdit.SubtitleContent;
                self.videoEditInfoEditSave.ImageContent = self.videoEditInfoEdit.ImageContent;
                self.videoEditInfoEditSave.FilterContent = self.videoEditInfoEdit.FilterContent;
                self.videoEditInfoEditSave.AudioContent = self.videoEditInfoEdit.AudioContent;
                self.action("/contentSaveAPI/videoEditInfoEditSave/");
            };
            /**
             * 保存成功回调
             * @param data 保存结果
             */
            videoedit.prototype.on_contentSaveAPI = function (data) {
                var self = this;
                if (data == -1) {
                    Dialog.Alert("当前作品已删除", 8);
                    setTimeout(function () {
                        parent.window.location.href = "../views/list.html?UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID;
                    }, 2000);
                    return;
                }
                if (data == -2) {
                    Dialog.Alert("当前场景已删除", 8);
                    setTimeout(function () {
                        self.action("/getVideoInfoAPI/searchEntity/");
                    }, 2000);
                    return;
                }
                //计算播放时的内容
                Vue.nextTick(function () {
                    if (self.parTagType != 2) { //除了视频上的元素更新后不需要计算，其他都需要计算
                        self.videoPlayList(self.selectEditType);
                        self.videoHtmlFormatChange(parseFloat(self.videoRangeTimeCurrent));
                        //self.videoHtmlFormat(parseFloat(self.videoRangeTimeCurrent));
                    }
                });
                self.editTypeClick(self.selectEditType);
                Dialog.Alert("保存成功", 1);
            };
            /**
             * 字幕字体选择
             */
            videoedit.prototype.subtitleFontSelect = function () {
                var self = videoeditself;
                self.subtitleFontstyle = self.fontSelectSubtitle.value;
            };
            /**
             * 字幕字体大小选择
             */
            videoedit.prototype.subtitleFontSizeSelect = function () {
                var self = videoeditself;
                self.subtitleFontSize = self.fontSizeSelectSubtitle.value;
            };
            /**
             * 字幕字体颜色选择
             */
            videoedit.prototype.subtitleFontColorSelect = function () {
                var self = videoeditself;
                self.subtitleColor = document.getElementById("subtitleColor").value;
            };
            /**
             * 字幕内容保存
             * @returns 保存验证是否通过
             */
            videoedit.prototype.subtitleSave = function () {
                var self = this;
                //判断当前场景是否添加视频
                if (self.videoEditInfoEdit.MaterialName == null || self.videoEditInfoEdit.MaterialName == "") {
                    Dialog.Alert("请先添加图片/视频素材", 8);
                    return false;
                }
                if (!$("#subtitleContentID").validate()) {
                    return false;
                }
                self.subtitleFontstyle = self.fontSelectSubtitle.value;
                self.subtitleFontSize = self.fontSizeSelectSubtitle.value;
                self.subtitleColor = document.getElementById("subtitleColor").value;
                if (self.subtitleEditIndex == -1) { //表示新添加的内容
                    var rangeObjList = document.getElementsByName("subtitleDivContent");
                    var startTimtTmp = 0, contentLeft = 0;
                    if (rangeObjList.length > 0) {
                        var leftIndex = self.getLastIndex(rangeObjList);
                        //通过js获取时间轴上的元素，查看最后一个的位置
                        var lastRangeObj = rangeObjList[leftIndex];
                        var lastEndTime = parseFloat(lastRangeObj.getAttribute("startTime")) + parseFloat(lastRangeObj.getAttribute("duration"));
                        if ((self.videoRangeTime - lastEndTime) < 3) {
                            Dialog.Alert("时间轴末尾空间不够", 8);
                            return false;
                        }
                        startTimtTmp = lastEndTime;
                        contentLeft = parseFloat(lastRangeObj.style.left.replace("px", "")) + parseFloat(lastRangeObj.style.width.replace("px", ""));
                    }
                    self.videoEditInfoEdit.SubtitleContent.push({
                        FontStyle: parseInt(self.subtitleFontstyle),
                        FontSize: parseInt(self.subtitleFontSize),
                        Color: self.subtitleColor.toString(),
                        Text: self.subtitleContent,
                        StartTime: startTimtTmp,
                        Duration: 3,
                        ContentLeft: contentLeft,
                        ContentWidth: 240
                    });
                    self.subtitleEditIndex = self.videoEditInfoEdit.SubtitleContent.length - 1;
                }
                else {
                    self.videoEditInfoEdit.SubtitleContent[self.subtitleEditIndex].Fontstyle = parseInt(self.subtitleFontstyle);
                    self.videoEditInfoEdit.SubtitleContent[self.subtitleEditIndex].FontSize = parseInt(self.subtitleFontSize);
                    self.videoEditInfoEdit.SubtitleContent[self.subtitleEditIndex].Color = self.subtitleColor.toString();
                    self.videoEditInfoEdit.SubtitleContent[self.subtitleEditIndex].Text = self.subtitleContent;
                }
                //保存内容
                self.textSaveAction();
            };
            /**
             * 贴图-图片展示内容
             * @returns 展示图片
             */
            videoedit.prototype.systemImageListShow = function () {
                var self = this;
                return self.systemImageList.filter(function (item) { return item.type == self.systemImageType; })[0].imageList;
            };
            /**
             * 贴图类型点击
             * @param type 贴图类型
             */
            videoedit.prototype.systemImageTypeClick = function (type) {
                var self = this;
                self.systemImageType = type;
            };
            /**
             * 图片选择
             * @param url 图片地址
             * @param name 图片名称
             * @param width 宽度
             * @param height 高度
             */
            videoedit.prototype.systemImageClick = function (url, name, width, height) {
                var self = this;
                self.systemImageurl = url;
                self.systemImagename = name;
                document.getElementById("imageRange").value = 1;
                self.systemImageWidth = width;
                self.systemImageHeight = height;
                self.systemImageInAnimation = 1;
                self.systemImageOutAnimation = 1;
            };
            /**
             * 淡入效果选择
             * @param type 效果类型：1-无效果 2-淡入 3-从右移入 4-从左移入
             */
            videoedit.prototype.systemImageInAnimationClick = function (type) {
                var self = this;
                self.systemImageInAnimation = type;
            };
            /**
             * 淡出效果选择
             * @param type 效果类型：1-无效果 2-淡出 3-从右移出 4-从左移出
             */
            videoedit.prototype.systemImageOutAnimationClick = function (type) {
                var self = this;
                self.systemImageOutAnimation = type;
            };
            /**
             * 贴图内容保存
             * @returns 保存验证是否通过
             */
            videoedit.prototype.imageSave = function () {
                var self = this;
                //判断当前场景是否添加视频
                if (self.videoEditInfoEdit.MaterialName == null || self.videoEditInfoEdit.MaterialName == "") {
                    Dialog.Alert("请先添加图片/视频素材", 8);
                    return false;
                }
                if (self.imageEditIndex == -1) { //表示新添加的内容
                    var rangeObjList = document.getElementsByName("imageDivContent");
                    var startTimtTmp = 0, contentLeft = 0;
                    if (rangeObjList.length > 0) {
                        var leftIndex = self.getLastIndex(rangeObjList);
                        //通过js获取时间轴上的元素，查看最后一个的位置
                        var lastRangeObj = rangeObjList[leftIndex];
                        var lastEndTime = parseFloat(lastRangeObj.getAttribute("startTime")) + parseFloat(lastRangeObj.getAttribute("duration"));
                        if ((self.videoRangeTime - lastEndTime) < 3) {
                            Dialog.Alert("时间轴末尾空间不够", 8);
                            return false;
                        }
                        startTimtTmp = lastEndTime;
                        contentLeft = parseFloat(lastRangeObj.style.left.replace("px", "")) + parseFloat(lastRangeObj.style.width.replace("px", ""));
                    }
                    var rate = parseFloat(document.getElementById("imageRange").value);
                    self.videoEditInfoEdit.ImageContent.push({
                        ImageUrl: self.systemImageurl,
                        Name: self.systemImagename,
                        Left: (self.canvasWidth - self.systemImageWidth * rate) / 2,
                        Top: (self.canvasHeight - self.systemImageHeight * rate) / 2,
                        Rate: parseFloat(rate),
                        Width: self.systemImageWidth,
                        Height: self.systemImageHeight,
                        StartTime: startTimtTmp,
                        Duration: 3,
                        StartAnimation: self.systemImageInAnimation,
                        EndAnimation: self.systemImageOutAnimation,
                        ContentLeft: contentLeft,
                        ContentWidth: 240
                    });
                    self.imageEditIndex = self.videoEditInfoEdit.ImageContent.length - 1;
                }
                else {
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].ImageUrl = self.systemImageurl;
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].Name = self.systemImagename;
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].Rate = parseFloat(document.getElementById("imageRange").value);
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].Width = self.systemImageWidth;
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].Height = self.systemImageHeight;
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].StartAnimation = self.systemImageInAnimation;
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].EndAnimation = self.systemImageOutAnimation;
                }
                //保存内容
                self.textSaveAction();
            };
            /**
             * 图片大小比例调整
             */
            videoedit.prototype.changeImageRate = function () {
                var self = videoeditself;
                if (self.imageEditIndex != -1) {
                    self.videoEditInfoEdit.ImageContent[self.imageEditIndex].Rate = parseFloat(document.getElementById("imageRange").value);
                    Vue.nextTick(function () {
                        if (self.parTagType != 2) { //除了视频上的元素更新后不需要计算，其他都需要计算
                            self.videoPlayList(self.selectEditType);
                            self.videoHtmlFormatChange(parseFloat(self.videoRangeTimeCurrent));
                            //self.videoHtmlFormat(parseFloat(self.videoRangeTimeCurrent));
                        }
                    });
                }
            };
            /**
             * 音频类型点击
             * @param type 音频类型 1-系统 2-本地
             */
            videoedit.prototype.systemAudioTypeClick = function (type) {
                var self = this;
                self.systemAudioType = type;
            };
            /**
             * 基础音频选择
             * @param url 音频地址
             * @param name 音频名称
             * @param time 音频时长
             * @returns 添加验证是否通过
             */
            videoedit.prototype.audioSelect = function (url, name, time) {
                var self = this;
                //判断当前场景是否添加视频
                if (self.videoEditInfoEdit.MaterialName == null || self.videoEditInfoEdit.MaterialName == "") {
                    Dialog.Alert("请先添加图片/视频素材", 8);
                    return false;
                }
                Dialog.Iframe('音频编辑', 550, 400, 'audioedit.html?name=' + url + '&time=' + time + '&realname=' + name + '&UserID=' + self.currentUserID + '&ExperimentID=' + self.currentExperimentID);
            };
            /**
             * 音频保存
             * @param url 音频地址
             * @param cutstartTime 剪切开始时间
             * @param cutduration 剪切结束时间
             * @param name 音频名称
             * @param leftIndex 音频控件序号
             * @param cycle 是否循环
             */
            videoedit.prototype.audioSave = function (url, cutstartTime, cutduration, name, leftIndex, cycle) {
                var self = this;
                //let timeDiff = parseFloat(cutduration) - parseFloat(cutstartTime);
                for (var i = 0; i < cycle; i++) {
                    var starttimeTmp = 0, contentLeft = 0;
                    var rangeObjList = document.getElementsByName("audioDivContent");
                    if (i == 0) { //循环第一次
                        if (rangeObjList.length > 0) { //追加在最后一个音频后面
                            var lastRangeObj = rangeObjList[leftIndex];
                            var lastEndTime = parseFloat(lastRangeObj.getAttribute("startTime")) + parseFloat(lastRangeObj.getAttribute("duration"));
                            starttimeTmp = lastEndTime;
                            contentLeft = parseFloat(lastRangeObj.style.left.replace("px", "")) + parseFloat(lastRangeObj.style.width.replace("px", ""));
                        }
                        else {
                            starttimeTmp = 0;
                            contentLeft = 0;
                        }
                    }
                    else {
                        var obj = self.videoEditInfoEdit.AudioContent[self.videoEditInfoEdit.AudioContent.length - 1];
                        starttimeTmp = obj.StartTime + obj.Duration;
                        contentLeft = obj.ContentLeft + obj.ContentWidth;
                    }
                    self.videoEditInfoEdit.AudioContent.push({
                        Url: url,
                        Name: name,
                        CutStartTime: cutstartTime,
                        CutDuration: cutduration,
                        StartTime: starttimeTmp,
                        Duration: parseFloat(cutduration),
                        ContentLeft: contentLeft,
                        ContentWidth: parseFloat(cutduration) * self.defaultRangeSecondLength
                    });
                }
                //保存内容
                self.textSaveAction();
            };
            /**
             * 获取最后一个元素的索引
             * @param obj 元素
             * @returns 序号
             */
            videoedit.prototype.getLastIndex = function (obj) {
                var leftIndex = -1; //left值最大的索引
                var leftTemp = 0;
                for (var i = 0; i < obj.length; i++) {
                    var left = parseFloat(obj[i].style.left.replace("px", ""));
                    if (i == 0) {
                        leftIndex = i;
                        leftTemp = left;
                    }
                    else {
                        if (left > leftTemp) {
                            leftIndex = i;
                            leftTemp = left;
                        }
                    }
                }
                return leftIndex;
            };
            /**
             * 计算播放时的内容
             * @param type 内容类型 1-文本 2-字幕 3-贴图 4-滤镜 5-音频
             */
            videoedit.prototype.videoPlayList = function (type) {
                var self = this;
                var obj = [];
                var result = [];
                var eleObj = [];
                if (type == 1) {
                    self.showObjText = [];
                    eleObj = document.getElementsByName("textDivContent");
                    for (var i = 0; i < eleObj.length; i++) {
                        obj.push({
                            //text: eleObj[i].children[0].innerText,
                            text: eleObj[i].getAttribute("text"),
                            startTime: parseFloat(eleObj[i].getAttribute("startTime")),
                            duration: parseFloat(eleObj[i].getAttribute("duration")),
                            left: parseFloat(eleObj[i].getAttribute("left")),
                            top: parseFloat(eleObj[i].getAttribute("top")),
                            fontstyle: parseFloat(eleObj[i].getAttribute("fontstyle")),
                            fontSize: parseFloat(eleObj[i].getAttribute("fontSize")),
                            color: eleObj[i].getAttribute("color"),
                            startAnimation: parseFloat(eleObj[i].getAttribute("startAnimation")),
                            endAnimation: parseFloat(eleObj[i].getAttribute("endAnimation")),
                            index: i
                        });
                    }
                }
                else if (type == 2) {
                    self.showObjSubtitle = [];
                    eleObj = document.getElementsByName("subtitleDivContent");
                    for (var i = 0; i < eleObj.length; i++) {
                        obj.push({
                            //text: eleObj[i].children[0].innerText,
                            text: eleObj[i].getAttribute("text"),
                            startTime: parseFloat(eleObj[i].getAttribute("startTime")),
                            duration: parseFloat(eleObj[i].getAttribute("duration")),
                            left: parseFloat(eleObj[i].getAttribute("left")),
                            top: parseFloat(eleObj[i].getAttribute("top")),
                            fontstyle: parseFloat(eleObj[i].getAttribute("fontstyle")),
                            fontSize: parseFloat(eleObj[i].getAttribute("fontSize")),
                            color: eleObj[i].getAttribute("color"),
                            index: i
                        });
                    }
                }
                else if (type == 3) {
                    self.showObjImage = [];
                    eleObj = document.getElementsByName("imageDivContent");
                    for (var i = 0; i < eleObj.length; i++) {
                        obj.push({
                            imageUrl: eleObj[i].getAttribute("imageUrl"),
                            rate: parseFloat(eleObj[i].getAttribute("rate")),
                            width: parseFloat(eleObj[i].getAttribute("width")),
                            height: parseFloat(eleObj[i].getAttribute("height")),
                            startTime: parseFloat(eleObj[i].getAttribute("startTime")),
                            duration: parseFloat(eleObj[i].getAttribute("duration")),
                            left: parseFloat(eleObj[i].getAttribute("left")),
                            top: parseFloat(eleObj[i].getAttribute("top")),
                            startAnimation: parseFloat(eleObj[i].getAttribute("startAnimation")),
                            endAnimation: parseFloat(eleObj[i].getAttribute("endAnimation")),
                            index: i
                        });
                    }
                }
                else if (type == 4) {
                }
                else if (type == 5) {
                    self.showObjAudio = [];
                    eleObj = document.getElementsByName("audioDivContent");
                    for (var i = 0; i < eleObj.length; i++) {
                        obj.push({
                            url: eleObj[i].getAttribute("url"),
                            startTime: parseFloat(eleObj[i].getAttribute("startTime")),
                            duration: parseFloat(eleObj[i].getAttribute("duration")),
                            index: i
                        });
                    }
                }
                obj = obj.sort(self.exchangeObj("startTime")); //按照开始时间重新排序
                for (var i = 0; i < obj.length; i++) {
                    if (i == 0) { //第一个
                        if (obj[i].startTime > 0) { //第一个不在起始位置
                            result.push({
                                startTime: 0,
                                duration: obj[i].startTime,
                                isempty: true
                            });
                        }
                        result.push(obj[i]);
                        if (i == obj.length - 1 && (obj[i].startTime + obj[i].duration) != self.videoRangeTime) { //最后一位，且后面存在空白
                            result.push({
                                startTime: obj[i].startTime + obj[i].duration,
                                duration: self.videoRangeTime - (obj[i].startTime + obj[i].duration),
                                isempty: true
                            });
                        }
                    }
                    else { //中间部分
                        if ((obj[i - 1].startTime + obj[i - 1].duration) < obj[i].startTime) { //中间存在空白部分
                            result.push({
                                startTime: obj[i - 1].startTime + obj[i - 1].duration,
                                duration: obj[i].startTime - (obj[i - 1].startTime + obj[i - 1].duration),
                                isempty: true
                            });
                        }
                        result.push(obj[i]);
                        if (i == obj.length - 1) { //最后一个
                            //判断最后一个是否到达视频最后
                            if (self.videoRangeTime != (obj[i].startTime + obj[i].duration)) {
                                result.push({
                                    startTime: obj[i].startTime + obj[i].duration,
                                    duration: self.videoRangeTime - (obj[i].startTime + obj[i].duration),
                                    isempty: true
                                });
                            }
                        }
                    }
                }
                if (type == 1) {
                    self.showObjText = result;
                    self.texti = -1;
                }
                else if (type == 2) {
                    self.showObjSubtitle = result;
                    self.subtitlei = -1;
                }
                else if (type == 3) {
                    self.showObjImage = result;
                    self.imagei = -1;
                }
                else if (type == 4) {
                }
                else if (type == 5) {
                    self.showObjAudio = result;
                    self.audioi = -1;
                }
            };
            /**
             * 计算播放时需要展示的html内容
             * @param time 当前播放时间
             */
            videoedit.prototype.videoHtmlFormat = function (time) {
                var self = this;
                self.videoHtmlFormatTxt(time);
                self.videoHtmlFormatSubtitle(time);
                self.videoHtmlFormatImage(time);
            };
            /**
             * 计算播放时需要展示的html内容
             * @param time 当前播放时间
             */
            videoedit.prototype.videoHtmlFormatChange = function (time) {
                var self = this;
                var spanAllObj = self.showContent.querySelectorAll("[index_text]");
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
            /**
             * 时间轴移动计算文本展示的内容
             * @param time 当前播放时间
             */
            videoedit.prototype.videoHtmlFormatTxtChange = function (time) {
                var self = this;
                for (var i = 0; i < self.showObjText.length; i++) {
                    if (self.showObjText[i].isempty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    // starttime 处于     [starttime-0.05,starttime+0.05]
                    if ((self.showObjText[i].startTime - self.flag) <= time && (self.showObjText[i].startTime + self.showObjText[i].duration + self.flag) >= time) { //开始时间在当前时间内
                        var span = document.createElement("span");
                        span.setAttribute("index", self.showObjText[i].index);
                        span.setAttribute("index_text", self.showObjText[i].index);
                        span.setAttribute("parTagType", "2");
                        span.setAttribute("tagType", "1");
                        span.style.cssText = "user-select: none; padding: 8px; line-height: 1em; white-space: nowrap; position: absolute;z-index:1001";
                        var text = self.showObjText[i].text;
                        text = text.replace(/\n/g, "<br>");
                        span.innerHTML = text;
                        span.style.left = self.showObjText[i].left + "px";
                        span.style.top = self.showObjText[i].top + "px";
                        span.style.fontFamily = self.fontCSSJson[self.showObjText[i].fontstyle - 1].text;
                        span.style.fontSize = self.fontSizeJson[self.showObjText[i].fontSize - 1].text + "px";
                        span.style.color = "#" + self.showObjText[i].color;
                        if (self.showObjText[i].startAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                            span.className = "vision-view vision-text vision-grab a-fadein";
                        }
                        else if (self.showObjText[i].startAnimation == 3) {
                            span.className = "vision-view vision-text vision-grab a-fadeinR";
                        }
                        else if (self.showObjText[i].startAnimation == 4) {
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
            /**
             * 计算文本内容
             * @param time 当前播放时间
             */
            videoedit.prototype.videoHtmlFormatTxt = function (time) {
                var self = this;
                //文本循环显示
                for (var i = 0; i < self.showObjText.length; i++) {
                    if (self.showObjText[i].isempty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    // starttime 处于 [starttime-0.05,starttime+0.05]
                    if ((self.showObjText[i].startTime - self.flag) <= time && (self.showObjText[i].startTime + self.flag) >= time) { //开始时间在当前时间内
                        if (!self.showContent.querySelector("[index_text='" + self.showObjText[i].index + "']")) {
                            var span = document.createElement("span");
                            span.setAttribute("index", self.showObjText[i].index);
                            span.setAttribute("index_text", self.showObjText[i].index);
                            span.setAttribute("parTagType", "2");
                            span.setAttribute("tagType", "1");
                            span.style.cssText = "user-select: none; padding: 8px; line-height: 1em; white-space: nowrap; position: absolute;z-index:1001";
                            var text = self.showObjText[i].text;
                            text = text.replace(/\n/g, "<br>");
                            span.innerHTML = text;
                            span.style.left = self.showObjText[i].left + "px";
                            span.style.top = self.showObjText[i].top + "px";
                            span.style.fontFamily = self.fontCSSJson[self.showObjText[i].fontstyle - 1].text;
                            span.style.fontSize = self.fontSizeJson[self.showObjText[i].fontSize - 1].text + "px";
                            span.style.color = "#" + self.showObjText[i].color;
                            if (self.showObjText[i].startAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                                span.className = "vision-view vision-text vision-grab a-fadein";
                            }
                            else if (self.showObjText[i].startAnimation == 3) {
                                span.className = "vision-view vision-text vision-grab a-fadeinR";
                            }
                            else if (self.showObjText[i].startAnimation == 4) {
                                span.className = "vision-view vision-text vision-grab a-fadeinL";
                            }
                            else {
                                span.className = "vision-view vision-text vision-grab";
                            }
                            //加入当前span元素
                            self.showContent.appendChild(span);
                        }
                    }
                    else if ((self.showObjText[i].startTime + self.showObjText[i].duration - 1 - self.flag) <= time && (self.showObjText[i].startTime + self.showObjText[i].duration + self.flag) >= time) {
                        //结束前1秒，监测是否需要淡出效果
                        if (self.showObjText[i].endAnimation != 1) {
                            var removeObj = self.showContent.querySelector("[index_text='" + self.showObjText[i].index + "']");
                            //当前正在运行，还剩1S就结束，且存在淡出效果
                            if (removeObj) {
                                if (self.showObjText[i].endAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeout";
                                }
                                else if (self.showObjText[i].endAnimation == 3) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutR";
                                }
                                else if (self.showObjText[i].endAnimation == 4) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutL";
                                }
                            }
                        }
                        if ((self.showObjText[i].startTime + self.showObjText[i].duration - self.flag) <= time && (self.showObjText[i].startTime + self.showObjText[i].duration + self.flag) >= time) {
                            //最后删除元素
                            var removeObj = self.showContent.querySelector("[index_text='" + self.showObjText[i].index + "']");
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
            /**
             * 计算字幕内容
             * @param time 当前播放时间
             */
            videoedit.prototype.videoHtmlFormatSubtitle = function (time) {
                var self = this;
                //字幕循环显示
                if (self.showObjSubtitle.length == 0) {
                    document.getElementById("subtitleShow").style.display = "none";
                }
                else {
                    for (var i = 0; i < self.showObjSubtitle.length; i++) {
                        //开始时间-0.05小于等于time
                        //结束时间大于time+0.05
                        if ((self.showObjSubtitle[i].startTime - self.flag) <= time && (self.showObjSubtitle[i].startTime + self.showObjSubtitle[i].duration) > (time + self.flag)) { //开始时间在当前时间内
                            if (i != self.subtitlei) { //当前标志的内容已经渲染结束
                                if (typeof (self.showObjSubtitle[i].isempty) != "undefined") {
                                    self.subtitleShowObj.innerText = "";
                                    self.subtitleShowObj.style.display = "none";
                                }
                                else {
                                    self.subtitleShowObj.innerText = self.showObjSubtitle[i].text;
                                    self.subtitleShowObj.style.fontFamily = self.fontCSSJson[self.showObjSubtitle[i].fontstyle - 1].text;
                                    self.subtitleShowObj.style.fontSize = self.fontSizeJson[self.showObjSubtitle[i].fontSize - 1].text + "px";
                                    self.subtitleShowObj.style.color = "#" + self.showObjSubtitle[i].color;
                                    self.subtitleShowObj.style.display = "block";
                                }
                                self.subtitlei = i;
                            }
                        }
                    }
                }
            };
            /**
             * 计算图片内容
             * @param time 当前播放时间
             */
            videoedit.prototype.videoHtmlFormatImageChange = function (time) {
                var self = this;
                //贴图循环
                for (var i = 0; i < self.showObjImage.length; i++) {
                    if (self.showObjImage[i].isempty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    //结束时间大于time+0.05
                    if ((self.showObjImage[i].startTime - self.flag) <= time && (self.showObjImage[i].startTime + self.showObjImage[i].duration + self.flag) >= time) { //开始时间在当前时间内
                        var spanImageAllObj = self.showContent.querySelectorAll("[index_image]");
                        if (spanImageAllObj.length > 0) {
                            for (var ii = 0; ii < spanImageAllObj.length; ii++) {
                                if (self.isIE) {
                                    spanImageAllObj[ii].removeNode();
                                }
                                else {
                                    spanImageAllObj[ii].remove();
                                }
                            }
                        }
                        var span = document.createElement("span");
                        span.setAttribute("index", self.showObjImage[i].index);
                        span.setAttribute("index_image", self.showObjImage[i].index);
                        span.setAttribute("parTagType", "2");
                        span.setAttribute("tagType", "2");
                        span.style.cssText = "background:url('" + self.imgUrl + self.showObjImage[i].imageUrl + "')";
                        span.style.width = self.showObjImage[i].rate * self.showObjImage[i].width + "px";
                        span.style.height = self.showObjImage[i].rate * self.showObjImage[i].height + "px"; //先设置宽高，在设置left和top
                        span.style.left = self.showObjImage[i].left + "px";
                        span.style.top = self.showObjImage[i].top + "px";
                        span.style.position = "absolute";
                        span.style.backgroundSize = "100%";
                        span.style.display = "block";
                        if (self.showObjImage[i].startAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                            span.className = "vision-view vision-text vision-grab a-fadein";
                        }
                        else if (self.showObjImage[i].startAnimation == 3) {
                            span.className = "vision-view vision-text vision-grab a-fadeinR";
                        }
                        else if (self.showObjImage[i].startAnimation == 4) {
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
            /**
             * 计算图片内容
             * @param time 当前播放时间
             */
            videoedit.prototype.videoHtmlFormatImage = function (time) {
                var self = this;
                //贴图循环
                for (var i = 0; i < self.showObjImage.length; i++) {
                    if (self.showObjImage[i].isempty) { //空内容不需要计算
                        continue;
                    }
                    //开始时间-0.05小于等于time
                    //结束时间大于time+0.05
                    //if ((self.showObjImage[i].startTime - self.flag) <= time && (self.showObjImage[i].startTime + self.showObjImage[i].duration) > (time + self.flag)) {//开始时间在当前时间内
                    if ((self.showObjImage[i].startTime - self.flag) <= time && (self.showObjImage[i].startTime + self.flag) > time) { //开始时间在当前时间内
                        var spanImageAllObj = self.showContent.querySelectorAll("[index_image]");
                        if (spanImageAllObj.length > 0) {
                            for (var ii = 0; ii < spanImageAllObj.length; ii++) {
                                if (self.isIE) {
                                    spanImageAllObj[ii].removeNode();
                                }
                                else {
                                    spanImageAllObj[ii].remove();
                                }
                            }
                        }
                        var span = document.createElement("span");
                        span.setAttribute("index", self.showObjImage[i].index);
                        span.setAttribute("index_image", self.showObjImage[i].index);
                        span.setAttribute("parTagType", "2");
                        span.setAttribute("tagType", "2");
                        span.style.cssText = "background:url('" + self.imgUrl + self.showObjImage[i].imageUrl + "')";
                        span.style.width = self.showObjImage[i].rate * self.showObjImage[i].width + "px";
                        span.style.height = self.showObjImage[i].rate * self.showObjImage[i].height + "px"; //先设置宽高，在设置left和top
                        span.style.left = self.showObjImage[i].left + "px";
                        span.style.top = self.showObjImage[i].top + "px";
                        span.style.position = "absolute";
                        span.style.backgroundSize = "100%";
                        span.style.display = "block";
                        if (self.showObjImage[i].startAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                            span.className = "vision-view vision-text vision-grab a-fadein";
                        }
                        else if (self.showObjImage[i].startAnimation == 3) {
                            span.className = "vision-view vision-text vision-grab a-fadeinR";
                        }
                        else if (self.showObjImage[i].startAnimation == 4) {
                            span.className = "vision-view vision-text vision-grab a-fadeinL";
                        }
                        else {
                            span.className = "vision-view vision-text vision-grab";
                        }
                        //加入当前span元素
                        self.showContent.appendChild(span);
                    }
                    else if ((self.showObjImage[i].startTime + self.showObjImage[i].duration - 1 - self.flag) <= time && (self.showObjImage[i].startTime + self.showObjImage[i].duration + self.flag) >= time) {
                        //结束前1秒，监测是否需要淡出效果
                        if (self.showObjImage[i].endAnimation != 1) {
                            var removeObj = self.showContent.querySelector("[index_image='" + self.showObjImage[i].index + "']");
                            //当前正在运行，还剩1S就结束，且存在淡出效果
                            if (removeObj) {
                                if (self.showObjImage[i].endAnimation == 2) { //加入淡入效果,淡入淡出效果为1S
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeout";
                                }
                                else if (self.showObjImage[i].endAnimation == 3) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutR";
                                }
                                else if (self.showObjImage[i].endAnimation == 4) {
                                    removeObj.className = "vision-view vision-text vision-grab a-fadeoutL";
                                }
                            }
                        }
                        if ((self.showObjImage[i].startTime + self.showObjImage[i].duration - self.flag) <= time && (self.showObjImage[i].startTime + self.showObjImage[i].duration + self.flag) >= time) {
                            //最后删除元素
                            var removeObj = self.showContent.querySelector("[index_image='" + self.showObjImage[i].index + "']");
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
            /**
             * 音频播放
             * @param time 当前播放时间
             */
            videoedit.prototype.audioVideoPlay = function (time) {
                var self = this;
                if (self.url == "") { //背景音乐为空
                    //音频播放
                    if (self.showObjAudio.length != 0) {
                        for (var i_3 = 0; i_3 < self.showObjAudio.length; i_3++) {
                            //开始时间-0.05小于等于time
                            //结束时间大于time+0.05
                            if ((self.showObjAudio[i_3].startTime - self.flag) <= time && (self.showObjAudio[i_3].startTime + self.showObjAudio[i_3].duration) > (time + self.flag)) { //开始时间在当前时间内
                                if (i_3 > self.audioi) { //时间轴递增
                                    var audioList = document.getElementsByName("audioPlay");
                                    for (var j = 0; j < audioList.length; j++) {
                                        audioList[j].setAttribute("isplay", "2");
                                    }
                                    if (typeof (self.showObjAudio[i_3].isempty) != "undefined") {
                                        //self.audioPlayObj.pause();
                                        //self.audioPlayObj.src = "";
                                    }
                                    else {
                                        //暂停不需要播放的audio
                                        for (var j = 0; j < audioList.length; j++) {
                                            if (audioList[j].getAttribute("id") != self.showObjAudio[i_3].url && typeof (self.showObjAudio[i_3].url) != "undefined") {
                                                audioList[j].pause();
                                            }
                                        }
                                        var audioID = self.showObjAudio[i_3].url;
                                        var audioNow = document.getElementById(audioID);
                                        audioNow.setAttribute("isplay", "1"); //标志为当前正在播放的音频
                                        audioNow.playbackRate = parseFloat(self.videoEditInfoEdit.VideoSpeed); //倍速需要在赋值url之后设置
                                        //当前音频的开始时间
                                        var timeDiff = time - self.showObjAudio[i_3].startTime;
                                        timeDiff = timeDiff < 0 ? 0 : timeDiff;
                                        audioNow.currentTime = timeDiff; //当前视频的开始时间
                                        audioNow.play();
                                    }
                                    self.audioi = i_3;
                                }
                            }
                        }
                    }
                }
                else { //播放背景音乐
                    var audio = document.getElementById("backAudio");
                    //重新计算播放开始时间
                    var totalTime = 0;
                    for (var i = 0; i < self.videoEditIndex && i < self.videoEditInfo.length; i++) {
                        totalTime += parseFloat(self.videoEditInfo[i].OriginalTime);
                    }
                    totalTime += time;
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
                            audio.playbackRate = parseFloat(self.videoEditInfoEdit.VideoSpeed);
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
            /**
             * 删除时间轴上的元素
             * @returns 删除验证结果
             */
            videoedit.prototype.deleteContent = function () {
                var self = this;
                if (self.selectEditType == 1 && self.textEditIndex >= 0) {
                    Dialog.DeleteMsg('元素', function () {
                        self.deleteContentConfirm();
                    });
                }
                else if (self.selectEditType == 2 && self.subtitleEditIndex >= 0) {
                    Dialog.DeleteMsg('元素', function () {
                        self.deleteContentConfirm();
                    });
                }
                else if (self.selectEditType == 3 && self.imageEditIndex >= 0) {
                    Dialog.DeleteMsg('元素', function () {
                        self.deleteContentConfirm();
                    });
                }
                else if (self.selectEditType == 5 && self.audioEditIndex >= 0) {
                    Dialog.DeleteMsg('元素', function () {
                        self.deleteContentConfirm();
                    });
                }
                else {
                    Dialog.Alert("请选择需要删除的元素", 8);
                    return false;
                }
            };
            /**
             * 删除元素
             * @returns 删除验证结果
             */
            videoedit.prototype.deleteContentConfirm = function () {
                var self = this;
                if (self.selectEditType == 1 && self.textEditIndex >= 0) {
                    self.videoEditInfoEdit.TextContent.splice(self.textEditIndex, 1);
                    self.textEditIndex = -1;
                }
                else if (self.selectEditType == 2 && self.subtitleEditIndex >= 0) {
                    self.videoEditInfoEdit.SubtitleContent.splice(self.subtitleEditIndex, 1);
                    self.subtitleEditIndex = -1;
                }
                else if (self.selectEditType == 3 && self.imageEditIndex >= 0) {
                    self.videoEditInfoEdit.ImageContent.splice(self.imageEditIndex, 1);
                    self.imageEditIndex = -1;
                }
                else if (self.selectEditType == 5 && self.audioEditIndex >= 0) {
                    self.videoEditInfoEdit.AudioContent.splice(self.audioEditIndex, 1);
                    self.audioEditIndex = -1;
                }
                else {
                    Dialog.Alert("请选择需要删除的元素", 8);
                    return false;
                }
                //保存内容赋值
                self.videoEditInfoEditSave.EntityID = self.videoEditInfoEdit.VideoDetailID;
                self.videoEditInfoEditSave.IsRunBack = self.videoEditInfoEdit.IsRunBack;
                self.videoEditInfoEditSave.VideoSpeed = parseFloat(self.videoEditInfoEdit.VideoSpeed);
                self.videoEditInfoEditSave.TextContent = self.videoEditInfoEdit.TextContent;
                self.videoEditInfoEditSave.SubtitleContent = self.videoEditInfoEdit.SubtitleContent;
                self.videoEditInfoEditSave.ImageContent = self.videoEditInfoEdit.ImageContent;
                self.videoEditInfoEditSave.FilterContent = self.videoEditInfoEdit.FilterContent;
                self.videoEditInfoEditSave.AudioContent = self.videoEditInfoEdit.AudioContent;
                self.action("/contentDeleteAPI/videoEditInfoEditSave/");
            };
            /**
             * 删除内容回调
             * @param data 删除结果
             */
            videoedit.prototype.on_contentDeleteAPI = function (data) {
                var self = this;
                Dialog.Alert("删除成功", 1);
                self.editTypeClick(self.selectEditType);
                //计算播放时的内容
                Vue.nextTick(function () {
                    self.videoPlayList(self.selectEditType);
                    self.videoHtmlFormatChange(parseFloat(self.videoRangeTimeCurrent));
                    //self.videoHtmlFormat(parseFloat(self.videoRangeTimeCurrent));
                });
            };
            /**
             * 视频图片截取后选择回调
             * @param data 截取视频图片信息
             */
            videoedit.prototype.saveVideoOrImage = function (data) {
                var self = this;
                self.videoEditInfoEdit.MaterialType = data.MaterialType;
                self.videoEditInfoEdit.MaterialName = data.MaterialName;
                self.videoEditInfoEdit.VideoTimeLength = data.VideoTimeLength;
                self.videoEditInfoEdit.IsRunBack = data.IsRunBack;
                self.videoEditInfoEdit.VideoSpeed = data.VideoSpeed;
                self.videoEditInfoEdit.AudioContent = data.AudioContent;
                self.videoEditInfoEdit.OriginalFilename = data.OriginalFilename;
                self.videoEditInfoEdit.OriginalTime = data.OriginalTime;
                self.videoEditInfoEdit.StartTime = data.StartTime;
                self.videoEditInfoEdit.Duration = data.Duration;
                self.videoEditInfoEdit.IsRemoveAudio = data.IsRemoveAudio;
                self.videoEditInfoEdit.OriginalName = data.OriginalName;
                self.videoEditInfoEdit.Width = data.Width;
                self.videoEditInfoEdit.Height = data.Height;
                //触发当前场景点击事件
                self.detailClick(self.videoEditIndex);
            };
            /**
             * 音频播放
             * @param index 序号
             * @param audioName 视频名称
             * @param type 音频类型：1-系统 2-本地
             */
            videoedit.prototype.audioPlay = function (index, audioName, type) {
                var self = this;
                var lastStatus;
                if (type == 1) {
                    lastStatus = self.systemAudioList[index].isPlay;
                    self.systemAudioList.forEach(function (item) {
                        item.isPlay = 2;
                    });
                    self.systemAudioList[index].isPlay = lastStatus == 1 ? 2 : 1;
                    if (lastStatus == 2) {
                        self.audioList.forEach(function (item) {
                            item.isPlay = 2;
                        });
                    }
                }
                else {
                    lastStatus = self.audioList[index].isPlay;
                    self.audioList.forEach(function (item) {
                        item.isPlay = 2;
                    });
                    self.audioList[index].isPlay = lastStatus == 1 ? 2 : 1;
                    if (lastStatus == 2) {
                        self.systemAudioList.forEach(function (item) {
                            item.isPlay = 2;
                        });
                    }
                }
                if (lastStatus == 1) { //暂停
                    document.getElementById("play_data").pause();
                }
                else { //播放
                    document.getElementById("play_data").src = self.voiceReadUrl + audioName;
                    document.getElementById("play_data").play();
                    //播放结束回调
                    if (type == 1) {
                        document.getElementById('play_data').onended = function () {
                            self.systemAudioList[index].isPlay = 2;
                        };
                    }
                    else {
                        document.getElementById('play_data').onended = function () {
                            self.audioList[index].isPlay = 2;
                        };
                    }
                }
            };
            /**
             * 滤镜选择
             * @param value 选择值
             */
            videoedit.prototype.filterClick = function (value) {
                var self = this;
                self.filterEditContent = value;
            };
            /**
             * 滤镜保存
             * @returns 保存验证结果
             */
            videoedit.prototype.filterSave = function () {
                var self = this;
                //判断当前场景是否添加视频
                if (self.videoEditInfoEdit.MaterialName == null || self.videoEditInfoEdit.MaterialName == "") {
                    Dialog.Alert("请先添加图片/视频素材", 8);
                    return false;
                }
                if (self.filterEditContent == "") {
                    Dialog.Alert("请选择滤镜", 8);
                    return false;
                }
                self.videoEditInfoEdit.FilterContent = self.filterEditContent;
                var filterObj = commonFunction.setVideoFiter(parseInt(self.filterEditContent));
                self.videoFilter.fillStyle = filterObj.fillStyle;
                self.videoFilter.filter = filterObj.filter;
                //设置边框滤镜值
                //self.videoCanvas.filterValueSet(self.videoFilter.fillStyle, self.videoFilter.filter);
                //self.videoCanvas.filterSet();
                document.getElementById("canvas").style.filter = self.videoFilter.filter;
                document.getElementById("canvas").style.webkitFilter = self.videoFilter.filter;
                document.getElementById("vision-content").style.filter = self.videoFilter.filter;
                self.textSaveAction();
            };
            /**
             * 视频预览
             */
            videoedit.prototype.videoView = function () {
                var self = this;
                //预览则暂停当前页面播放
                if (self.videoPlay == 2) {
                    self.playOrPause();
                }
                Dialog.Iframe('视频预览', 800, 600, "videoview.html?id=" + self.videoEntity.EntityID + "&canvasWidth=" + self.canvasWidth + "&canvasHeight=" + self.canvasHeight + "&UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID);
            };
            /**
             * 提交视频
             * @returns 提交验证结果
             */
            videoedit.prototype.submitVideo = function () {
                var self = this;
                //如果素材全为空，则不能保存
                if (self.videoEditInfo.length == 0) {
                    Dialog.Alert("还未添加场景", 8);
                    return false;
                }
                var isAdd = false;
                self.videoEditInfo.forEach(function (item) {
                    if (item.MaterialName != "" && item.MaterialName != null && typeof (item.MaterialName) != 'undefined') {
                        isAdd = true;
                    }
                });
                if (!isAdd) {
                    Dialog.Alert("请先添加图片/视频素材", 8);
                    return false;
                }
                // let isCover = false;
                // //判断场景下，时间轴上元素是否重叠
                // let videoEditInfoTemp = JSON.parse(JSON.stringify(self.videoEditInfo));
                // videoEditInfoTemp.forEach((item, index) => {
                //     if (item.materialName != "" && item.MaterialName != null && typeof (item.MaterialName) != 'undefined') {//场景已上传视频
                //         let TextContentTemp = [];
                //         if (item.TextContent instanceof Array) {
                //             TextContentTemp = item.TextContent.sort(self.exchangeObj("startTime"));
                //         }
                //         for (let i = 0; i < TextContentTemp.length - 1; i++) {
                //             if (parseFloat(TextContentTemp[i].startTime) + parseFloat(TextContentTemp[i].duration) > parseFloat(TextContentTemp[i + 1].startTime)) {
                //                 Dialog.Alert("场景" + (index + 1) + "中文字时间轴有重叠", 8);
                //                 isCover = true;
                //             }
                //         }
                //         let SubtitleContentTemp = [];
                //         if (item.SubtitleContent instanceof Array) {
                //             SubtitleContentTemp = item.SubtitleContent.sort(self.exchangeObj("startTime"));
                //         }
                //         for (let i = 0; i < SubtitleContentTemp.length - 1; i++) {
                //             if (parseFloat(SubtitleContentTemp[i].startTime) + parseFloat(SubtitleContentTemp[i].duration) > parseFloat(SubtitleContentTemp[i + 1].startTime)) {
                //                 Dialog.Alert("场景" + (index + 1) + "中字幕时间轴有重叠", 8);
                //                 isCover = true;
                //             }
                //         }
                //         let ImageContentTemp = [];
                //         if (item.ImageContent instanceof Array) {
                //             ImageContentTemp = item.ImageContent.sort(self.exchangeObj("startTime"));
                //         }
                //         for (let i = 0; i < ImageContentTemp.length - 1; i++) {
                //             if (parseFloat(ImageContentTemp[i].startTime) + parseFloat(ImageContentTemp[i].duration) > parseFloat(ImageContentTemp[i + 1].startTime)) {
                //                 Dialog.Alert("场景" + (index + 1) + "中贴图时间轴有重叠", 8);
                //                 isCover = true;
                //             }
                //         }
                //         let AudioContentTemp = [];
                //         if (item.AudioContent instanceof Array) {
                //             AudioContentTemp = item.AudioContent.sort(self.exchangeObj("startTime"));
                //         }
                //         for (let i = 0; i < AudioContentTemp.length - 1; i++) {
                //             if (parseFloat(AudioContentTemp[i].startTime) + parseFloat(AudioContentTemp[i].duration) > parseFloat(AudioContentTemp[i + 1].startTime)) {
                //                 Dialog.Alert("场景" + (index + 1) + "中音频时间轴有重叠", 8);
                //                 isCover = true;
                //             }
                //         }
                //     }
                // })
                // if (isCover) {
                //     return false;
                // }
                //保存数据，生成视频
                self.action("/videoSubmitAPI/videoEntity/");
            };
            /**
             * 根据元素数据的属性排序
             * @param prop 属性
             * @returns 比较结果
             */
            videoedit.prototype.exchangeObj = function (prop) {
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
            /**
             * 提交回调
             * @param data 提交结果
             */
            videoedit.prototype.on_videoSubmitAPI = function (data) {
                var self = videoeditself;
                if (data == -1) {
                    Dialog.Alert("当前作品已删除", 1);
                    setTimeout(function () {
                        window.location.href = "../views/list.html?UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID;
                    }, 2000);
                    return;
                }
                if (data == -2) {
                    Dialog.Alert("当前场景为空", 1);
                    setTimeout(function () {
                        self.action("/getVideoInfoAPI/searchEntity/");
                    }, 2000);
                    return;
                }
                Dialog.Alert("提交成功", 1);
                setTimeout(function () {
                    window.location.href = "list.html?UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID;
                }, 1500);
            };
            /**
             * textarea回车事件
             * @param e 事件参数
             */
            videoedit.prototype.textareaDown = function (e) {
                var et = e || window.event;
                var keycode = et.charCode || et.keyCode;
                if (keycode == 13) {
                    if (window.event) {
                        window.event.returnValue = false;
                    }
                    else {
                        e.preventDefault(); //for firefox
                    }
                }
            };
            /**
             * 添加音频
             * @param type 1 新增，2、替换，3、编辑
             */
            videoedit.prototype.addAudio = function (type) {
                var self = videoeditself;
                var videoInfo = self.videoInfo;
                if (type == 1) {
                    Dialog.Iframe('选择音频', 550, 400, 'materialaudiomanage.html?VideoID=' + videoInfo.VideoID + '&UserID=' + self.currentUserID + '&ExperimentID=' + self.currentExperimentID + '&type=1');
                }
                var AudioContent = self.getAudioContent();
                if (type == 2) {
                    Dialog.Iframe('替换音频', 550, 400, 'materialaudiomanage.html?VideoID=' + videoInfo.VideoID + '&UserID=' + self.currentUserID + '&ExperimentID=' + self.currentExperimentID + '&type=2' + '&OriginalUrl=' + AudioContent.OriginalUrl + '&name=' + AudioContent.Name + '&cutstartTime=' + AudioContent.CutStartTime + '&cutduration=' + AudioContent.CutDuration + '&isCycle=' + AudioContent.IsCycle + '&cycle=' + AudioContent.Cycle + '&time=' + AudioContent.Time);
                }
                if (type == 3) {
                    Dialog.Iframe('编辑音频', 550, 400, 'videoaudioedit.html?VideoID=' + videoInfo.VideoID + '&UserID=' + self.currentUserID + '&ExperimentID=' + self.currentExperimentID + '&type=2' + '&OriginalUrl=' + AudioContent.OriginalUrl + '&cutstartTime=' + AudioContent.CutStartTime + '&cutduration=' + AudioContent.CutDuration + '&isCycle=' + AudioContent.IsCycle + '&cycle=' + AudioContent.Cycle + '&time=' + AudioContent.Time + "&realname=" + AudioContent.Name + "&name=" + AudioContent.OriginalUrl + '&type=2');
                }
            };
            /**
             * 获取音频内容
             * @returns 音频内容
             */
            videoedit.prototype.getAudioContent = function () {
                var self = videoeditself;
                if (self.videoInfo.AudioContent && self.videoInfo.AudioContent != '') {
                    var audio = JSON.parse(self.videoInfo.AudioContent);
                    var audioElement = document.getElementById("backAudio");
                    audioElement.src = self.voiceReadUrlProject + audio.Url;
                    self.url = audio.Url;
                    self.cutduration = audio.CutDuration;
                    self.cutstartTime = audio.CutStartTime;
                    self.cycle = audio.Cycle;
                    self.isCycle = audio.IsCycle;
                    return audio;
                }
                return '';
            };
            /**
             * 删除音频
             */
            videoedit.prototype.RemoveAudio = function () {
                var self = videoeditself;
                Dialog.DeleteMsg('音频', function () {
                    self.action("/deleteVideoAudio/" + new ap.scripts.common.acbbcommon().getQueryString("id"));
                });
            };
            /**
             * 删除音频回调
             * @param data
             * @returns
             */
            videoedit.prototype.on_deleteVideoAudio = function (data) {
                var self = videoeditself;
                if (data == 2) {
                    Dialog.Alert("当前作品已删除", 1);
                    setTimeout(function () {
                        window.location.href = "../views/list.html?UserID=" + self.currentUserID + "&ExperimentID=" + self.currentExperimentID;
                    }, 2000);
                    return;
                }
                Dialog.Alert("删除成功", 1);
                self.videoInfo.AudioContent = '';
                self.url = "";
                self.cutduration = "";
                self.cutstartTime = "";
                self.cycle = "";
                self.isCycle = "";
            };
            return videoedit;
        }(ap.core.page));
        main.videoedit = videoedit;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var videoeditself = new allpasssvp.main.videoedit("../../video/workers/videoeditbll.js");
