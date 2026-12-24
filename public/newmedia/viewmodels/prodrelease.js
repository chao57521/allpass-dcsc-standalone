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
** 创建人: 崔学全
** 创建日期: 2022-09-20
** 描 述: 新媒体内容制作与发布
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var newmedia;
    (function (newmedia) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var prodrelease = /** @class */ (function (_super) {
            __extends(prodrelease, _super);
            function prodrelease(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.hideVideo = "";
                _this.hidePlat = "";
                _this.hideLable = "";
                _this.VideoScale = ["1：1", "16：9", "9：16", "4：3", "3：4"];
                _this.plats = [
                    { id: "0", imgSrc: "../../images/common/douyin.png", Title: "抖音" },
                    { id: "1", imgSrc: "../../images/common/weibo.png", Title: "微博" },
                    { id: "2", imgSrc: "../../images/common/kuaishou.png", Title: "快手" },
                    { id: "3", imgSrc: "../../images/common/weixin.png", Title: "微信" },
                    { id: "4", imgSrc: "../../images/common/shipinhao.png", Title: "视频号" },
                    { id: "5", imgSrc: "../../images/common/toutiaohao.png", Title: "头条号" }
                ];
                _this.conlist = [{ id: 1, name: "商品规格", isActive: true },
                    { id: 2, name: "商品特色", isActive: true },
                    { id: 3, name: "商品优势", isActive: true },
                    { id: 4, name: "活动信息", isActive: true },
                    { id: 5, name: "售后服务", isActive: true },
                    { id: 6, name: "企业信息", isActive: true },
                    { id: 7, name: "安全认证", isActive: true },
                    { id: 8, name: "买家必读", isActive: true },
                    { id: 9, name: "邮资说明", isActive: true },
                    { id: 10, name: "商品描述", isActive: true },
                    { id: 11, name: "商品功能", isActive: true }];
                _this.conIdName = [];
                _this.conIds = [];
                _this.selectPlatformIds = [];
                _this.newElements = [];
                _this.tagsArray = [];
                _this.currentTag = "";
                _this.isSaveBtnActive = true;
                _this.VideoReadInfo = acbbBasicConfig.GetPluginValueVideoImg("videoreadimg");
                _this.VideoReadUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                _this.IsOnline = acbbBasicConfig.GetValue("isonline");
                _this.OssVideoUrl = commonFunction.getOss_base_video_file_url();
                // private video = "";
                _this.videoImg = "";
                _this.isUploadSucc = false;
                _this.MarketDescribeRequest = {
                    ModuleName: 2,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.saveEntity = {
                    CommoditySpecification: "",
                    CommodityFeature: "",
                    ElementContent: "",
                    PictureScale: -1,
                    VideoDuration: 0,
                    VideoUrl: "",
                    VideoImgUrl: "",
                    VideoSize: 0,
                    VideoRatio: "",
                    VideoResolution: "",
                    VideoFormat: "",
                    PlatformSelected: "",
                    ReleaseTitle: "",
                    VideoIntroduction: "",
                    VideoTag: "",
                    PublishDate: ""
                };
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.uploadFile = {
                    url: "",
                    type: "2"
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            prodrelease.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.startTime = new ap.ui.widget.ap_time("startTime");
            };
            /*初始化静态数据*/
            prodrelease.prototype.renderData = function () {
                var self = prodreleaseself;
                self.rightsidebar.taskSort = ap.common.commonenum.NewmediaTaskName.新媒体营销;
                self.bindUpload();
                self.action("/getNewMediaBasicData/searchEntity");
            };
            /**
             * 基础数据回调
             * @param data
             */
            prodrelease.prototype.on_getNewMediaBasicData = function (data) {
                var self = prodreleaseself;
                if (data.length > 0) {
                    var res = data[0].ElementContent.trim();
                    self.conIdName = res.split(',');
                    self.conIds = [];
                    self.conIdName.forEach(function (name) {
                        self.conIds.push(self.conlist.filter(function (p) { return p.name == name; })[0].id);
                    });
                    var videoPublish = JSON.parse(data[0].VideoPublish);
                    var videoPublishNameList = [], videoPublishDataList = [];
                    videoPublish.forEach(function (item) {
                        videoPublishNameList.push(item.name);
                        videoPublishDataList.push(item.value);
                    });
                    var myChartPlat = echarts.init(document.getElementById('echartPlat'));
                    var optionPlat = {
                        color: ['#2779ff'],
                        title: {
                            subtext: '单位（亿）',
                            left: '10px',
                            top: '10px'
                        },
                        tooltip: {
                            formatter: '{b}：{c}亿',
                            axisPointer: {
                                type: 'shadow'
                            }
                        },
                        xAxis: {
                            type: 'category',
                            data: videoPublishNameList,
                            //网格样式
                            splitLine: {
                                show: true,
                                lineStyle: {
                                    color: ['rgb(229, 233, 242)'],
                                    width: 1,
                                    type: 'solid'
                                }
                            }
                        },
                        yAxis: {
                            type: 'value',
                            //网格样式
                            splitLine: {
                                show: true,
                                lineStyle: {
                                    color: ['rgb(229, 233, 242)'],
                                    width: 1,
                                    type: 'solid'
                                }
                            }
                        },
                        grid: {
                            bottom: '5%',
                            right: '3%',
                            left: '3%',
                            containLabel: true
                        },
                        series: [{
                                name: '活跃用户',
                                data: videoPublishDataList,
                                type: 'bar',
                                barWidth: '25px',
                                label: {
                                    show: true,
                                    position: 'top',
                                    valueAnimation: true,
                                    formatter: "{c}"
                                }
                            }]
                    };
                    myChartPlat.setOption(optionPlat);
                    var myCharA = echarts.init(document.getElementById('echartA'));
                    var optionA = {
                        color: [' #6983fd'],
                        title: {
                            subtext: '占比',
                            left: '10px',
                            top: '10px'
                        },
                        tooltip: {
                            formatter: '{b}：{c}%',
                            axisPointer: {
                                type: 'shadow'
                            }
                        },
                        xAxis: {
                            type: 'category',
                            data: ['0:00-6:00', '6:00-8:00', '8:00-10:00', '10:00-12:00', '12:00-14:00', '14:00-16:00', '16:00-18:00', '18:00-20:00', '20:00-22:00', '22:00-24:00'],
                            //网格样式
                            splitLine: {
                                show: true,
                                lineStyle: {
                                    color: ['rgb(229, 233, 242)'],
                                    width: 1,
                                    type: 'solid'
                                }
                            },
                            axisLabel: {
                                rotate: 20
                            }
                        },
                        yAxis: {
                            type: 'value',
                            //网格样式
                            splitLine: {
                                show: true,
                                lineStyle: {
                                    color: ['rgb(229, 233, 242)'],
                                    width: 1,
                                    type: 'solid'
                                }
                            }
                        },
                        grid: {
                            bottom: '5%',
                            right: '3%',
                            left: '3%',
                            containLabel: true
                        },
                        series: [{
                                name: '时段分布',
                                data: [0.2, 2.3, 4.9, 6.4, 11.9, 4.3, 7.3, 26.3, 29.1, 7.3],
                                type: 'line',
                                barWidth: '15px',
                                itemStyle: {
                                    emphasis: {
                                        barBorderRadius: 20
                                    },
                                    normal: {
                                        //柱形图圆角，初始化效果
                                        barBorderRadius: [8, 8, 0, 0]
                                    }
                                },
                                label: {
                                    show: true,
                                    position: 'top',
                                    valueAnimation: true,
                                    formatter: "{c}%"
                                }
                            }]
                    };
                    myCharA.setOption(optionA);
                    self.action("/getNewMediaInfoByUser/" + loginEntity.experimentID);
                }
            };
            /**
             * 数据回调
             * @param data
             */
            prodrelease.prototype.on_getNewMediaInfoByUser = function (data) {
                var self = prodreleaseself;
                if (data != null) {
                    self.saveEntity.CommoditySpecification = data.CommoditySpecification;
                    self.saveEntity.CommodityFeature = data.CommodityFeature;
                    self.saveEntity.ElementContent = data.ElementContent;
                    self.saveEntity.PictureScale = data.PictureScale;
                    self.hideVideo = data.PictureScale.toString();
                    self.saveEntity.VideoDuration = data.VideoDuration == 0 ? "" : data.VideoDuration;
                    self.saveEntity.PlatformSelected = data.PlatformSelected.toString();
                    self.selectPlatformIds = data.PlatformSelected.toString().split(',');
                    self.hidePlat = data.PlatformSelected.toString();
                    self.saveEntity.ReleaseTitle = data.ReleaseTitle;
                    self.saveEntity.VideoUrl = data.VideoUrl;
                    if (data.VideoImgUrl != null && data.VideoImgUrl != "") {
                        self.isUploadSucc = true;
                        if (self.IsOnline) {
                            self.videoImg = self.OssVideoUrl + data.VideoUrl + "?x-oss-process=video/snapshot,t_1000,m_fast";
                        }
                        else {
                            self.videoImg = self.OssVideoUrl + data.VideoImgUrl;
                        }
                        document.getElementById('VideoUpload').className = 'm-adpic u-small has_up';
                        self.saveEntity.VideoImgUrl = data.VideoImgUrl;
                    }
                    self.saveEntity.VideoSize = data.VideoSize;
                    self.saveEntity.VideoRatio = data.VideoRatio;
                    self.saveEntity.VideoResolution = data.VideoResolution;
                    self.saveEntity.VideoFormat = data.VideoFormat;
                    self.saveEntity.VideoIntroduction = data.VideoIntroduction;
                    self.saveEntity.VideoTag = data.VideoTag;
                    //self.startTime.value = data.PublishDate
                    self.saveEntity.PublishDate = data.PublishDate;
                    if (data.ElementContent != "") {
                        self.newElements = JSON.parse(data.ElementContent);
                        self.newElements.forEach(function (item) {
                            self.conIds.push(item.id);
                        });
                    }
                    if (data.VideoTag != "") {
                        self.tagsArray = data.VideoTag.split(',');
                        self.hideLable = data.VideoTag;
                    }
                    if (self.tagsArray.length == 3)
                        self.isSaveBtnActive = false;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            prodrelease.prototype.initAtComplete = function () {
                var self = prodreleaseself;
            };
            /*初始化动态数据*/
            prodrelease.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*初始化上传图片*/
            prodrelease.prototype.bindUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadxinmeitiVideoSpecial("VideoUpload", "imageButton.html", function (file, response, images) {
                    self.saveEntity.VideoUrl = response.NewFileName;
                    //self.saveEntity.VideoUrl = self.VideoReadUrl + response.NewFileName;
                    var video = new AllPass.Widget.Video();
                    video.getVideoInfoUrl = self.VideoReadInfo + response.NewFileName;
                    video.OnSuccess = function (data) {
                        self.isUploadSucc = true;
                        //封面图片地址
                        if (!self.IsOnline) {
                            self.videoImg = (self.VideoReadUrl + response.NewFileName).replace('.mp4', '.png');
                            //  self.videoImg = self.VideoReadUrl + response.OuterChainPdfFirstImagePath;
                        }
                        self.saveEntity.VideoSize = data.Duration.Seconds;
                        self.saveEntity.VideoDuration = data.Duration.Seconds;
                        self.saveEntity.VideoRatio = data.Ratio;
                        self.saveEntity.VideoResolution = data.Width + "*" + data.Height;
                        self.saveEntity.VideoFormat = data.Extension;
                        // self.saveEntity.VideoImgUrl = response.OuterChainPdfFirstImagePath;
                        self.saveEntity.VideoImgUrl = response.NewFileName.replace('.mp4', '.png');
                        document.getElementById('VideoUpload').className = 'm-adpic u-small has_up';
                    };
                    video.getVideoInfo();
                    if (self.IsOnline) {
                        self.uploadFile.url = self.VideoReadUrl + response.NewFileName;
                        self.action("/uploadFileToOss/uploadFile");
                    }
                }, 30 * 1024, "视频大小不能超过30M", function () { }, null, function () {
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                });
            };
            /**
             * 上传阿里云回调
             * @param data
             */
            prodrelease.prototype.on_uploadFileToOss = function (data) {
                var self = prodreleaseself;
                self.videoImg = self.OssVideoUrl + data + "?x-oss-process=video/snapshot,t_1000,m_fast";
                self.saveEntity.VideoImgUrl = data;
                self.isUploadSucc = true;
                document.getElementById('VideoUpload').className = 'm-adpic u-small has_up';
            };
            /**
             * 添加内容要素
             * @param index
             */
            prodrelease.prototype.addConEle = function () {
                var self = prodreleaseself;
                if (self.conIds.length == 11) {
                    return Dialog.Alert("最多添加9条内容要素！", -1);
                }
                Dialog.Iframe("添加内容要素", 480, 240, "contentclassfy.html?ids=" + self.conIds.join(','));
            };
            /**
             * 保存要素
             * @param data
             */
            prodrelease.prototype.saveConElement = function (id, value) {
                var self = prodreleaseself;
                if (self.newElements == null)
                    self.newElements = [];
                var element = {
                    id: id,
                    name: value,
                    content: ""
                };
                self.newElements.push(element);
                if (self.conIds == null)
                    self.conIds = [];
                self.conIds.push(id);
                ap.ui.widget.Validate.RemoveAllTips();
            };
            /**
             * 删除内容要素
             * @param index
             */
            prodrelease.prototype.delConEle = function (item, index) {
                var self = this;
                Dialog.Confirm('提示', 300, 100, '确定删除该内容要素？', '取消', '确定', function () { }, function () {
                    self.newElements.splice(index, 1);
                    self.conIds.splice(self.conIds.indexOf(item.id), 1);
                    var ids = "cont" + index;
                    commonFunction.removeAllDomTips();
                }, 8);
            };
            /**
             * 平台选择
             * @param id
             */
            prodrelease.prototype.selectMuilt = function (id) {
                var self = prodreleaseself;
                var index = self.selectPlatformIds.indexOf(id);
                if (index > -1) {
                    self.selectPlatformIds.splice(index, 1);
                }
                else {
                    self.selectPlatformIds.push(id);
                }
                self.saveEntity.PlatformSelected = self.selectPlatformIds.sort().toString().replace(/^(\s|,)+|(\s|,)+$/g, '');
                self.hidePlat = self.saveEntity.PlatformSelected;
                Vue.nextTick(function () {
                    $("#hidePlat").validate();
                });
            };
            prodrelease.prototype.isSelected = function (id) {
                var self = prodreleaseself;
                return self.selectPlatformIds.indexOf(id) > -1 ? true : false;
            };
            /**
             * 单选标签
             * @param index
             */
            prodrelease.prototype.selLabel = function (index) {
                var self = prodreleaseself;
                self.saveEntity.PictureScale = index;
                self.hideVideo = index;
                Vue.nextTick(function () {
                    $("#hideVideo").validate();
                });
            };
            //保存标签
            prodrelease.prototype.saveTag = function () {
                var self = this;
                commonFunction.removeAllDomTips();
                var len = self.currentTag.length;
                if (len >= 5 && len <= 8) {
                    if (self.tagsArray.length < 3) {
                        if (self.tagsArray.indexOf(this.currentTag) > -1) {
                            Dialog.Alert("该标签已存在!", 8);
                        }
                        else {
                            self.tagsArray.push(self.currentTag);
                            if (self.tagsArray.length == 3) {
                                self.isSaveBtnActive = false;
                            }
                            self.currentTag = "";
                            self.hideLable = self.tagsArray.toString();
                            Vue.nextTick(function () {
                                $("#hideLable").validate();
                            });
                        }
                    }
                }
                else {
                    Dialog.Alert("每个标签5-8个字!", 8);
                }
            };
            /**
             * 标签聚焦
             */
            prodrelease.prototype.focusTag = function () {
                var self = this;
                //self.currentTag = "";
            };
            /**
             * 标签删除
             * @param index
             */
            prodrelease.prototype.delClick = function (index) {
                var self = this;
                commonFunction.removeAllDomTips();
                self.tagsArray.splice(index, 1);
                self.isSaveBtnActive = true;
                self.hideLable = self.tagsArray.toString();
            };
            /**
             * 视频预览
             */
            prodrelease.prototype.previewClick = function () {
                var self = prodreleaseself;
                if (self.isUploadSucc)
                    Dialog.Iframe("预览视频", 800, 600, "previewvideo.html?videourl=" + self.saveEntity.VideoUrl);
                else
                    Dialog.Alert("视频未上传,请先上传视频！", -1);
            };
            /**
             * 删除视频
             */
            prodrelease.prototype.delVideo = function () {
                var self = prodreleaseself;
                Dialog.Confirm('提示', 300, 100, '确定删除视频？', '取消', '确定', function () { }, function () {
                    self.video = "";
                    self.saveEntity.VideoUrl = "";
                    self.saveEntity.VideoSize = 0;
                    self.saveEntity.VideoDuration = 0;
                    self.saveEntity.VideoRatio = "";
                    self.saveEntity.VideoResolution = "";
                    self.saveEntity.VideoFormat = "";
                    self.isUploadSucc = false;
                    document.getElementById('VideoUpload').className = '';
                }, 8);
            };
            //确认并下一步
            prodrelease.prototype.comfirmNext = function () {
                var self = prodreleaseself;
                if (!$(".m-stuconbox").validate()) {
                    return false;
                }
                if (self.saveEntity.VideoUrl == "") {
                    Dialog.Alert("视频未上传!", -1);
                    return;
                }
                var regex = /^\d{2}:\d{2}$/;
                if (!regex.test(self.saveEntity.PublishDate)) {
                    Dialog.Alert("请选择正确的格式!", -1);
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                //self.saveEntity.PublishDate = self.startTime.value
                self.saveEntity.VideoTag = self.tagsArray.toString();
                self.saveEntity.ElementContent = JSON.stringify(self.newElements);
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                self.action("/updateMarketingPlanning/MarketDescribeRequest");
            };
            //保存回调
            prodrelease.prototype.on_updateMarketingPlanning = function (data) {
                var self = prodreleaseself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert("保存成功！", 1);
                    setTimeout(function () {
                        window.location.href = "nmmarketing.html";
                    }, 1000);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                    self.action("/getNewMediaInfoByUser/" + loginEntity.experimentID);
                }
                // Vue.nextTick(() => {
                //     $("#hidCondtion").validate();
                // });
            };
            return prodrelease;
        }(ap.core.page));
        newmedia.prodrelease = prodrelease;
    })(newmedia = allpasshve.newmedia || (allpasshve.newmedia = {}));
})(allpasshve || (allpasshve = {}));
var prodreleaseself = new allpasshve.newmedia.prodrelease("../workers/newmediabll.js");
