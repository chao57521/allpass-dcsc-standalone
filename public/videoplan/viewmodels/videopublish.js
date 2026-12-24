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
        var videopublish = /** @class */ (function (_super) {
            __extends(videopublish, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function videopublish(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                _this.imageUploadFile = "";
                //图片上传
                _this.isNewUpload = false;
                _this.hidPlatform = "";
                _this.hidWeek = "";
                _this.guideType = 1;
                _this.weekList = [];
                _this.platList = [];
                _this.oldPlat = "";
                _this.saveEntity = {
                    PublishID: acbbTips.GetValue("EmptyGUID"),
                    Content: "",
                    CoverImage: "",
                    PublishWeek: "",
                    PublishTime: "",
                    PublishPlatform: "",
                    ExperimentID: loginEntity.experimentID,
                    IsRest: 1,
                    EffectanalysisID: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            videopublish.prototype.initAtInteractive = function () {
                var self = videopublishself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            videopublish.prototype.renderData = function () {
                var self = videopublishself;
                self.rightsidebar.taskSort = ap.common.commonenum.VideoPlanTaskName.短视频营销;
                self.platList = commonFunction.enumArrayValue(ap.common.commonenum.Platform, "", 0);
                self.weekList = commonFunction.enumArrayValue(ap.common.commonenum.PublishWeek, "", 0);
                self.echartA();
                self.echartB();
                self.echartC();
                self.bindUpload();
                self.action("/getVideoPublish/" + loginEntity.experimentID);
            };
            /**
             * 短视频作品周数据
             */
            videopublish.prototype.echartA = function () {
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    color: ['#6983fd', '#5ad8a6', '#c280ff'],
                    tooltip: {
                        formatter: '{b}<br/>{a}：{c}万',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    title: {
                        subtext: '万',
                        left: '10px',
                        top: '10px'
                    },
                    legend: {
                        top: "10px",
                        y: "center",
                        icon: "plain",
                        backgroundColor: "transparent",
                        itemHeight: 6,
                        itemWidth: 6,
                    },
                    xAxis: {
                        type: 'category',
                        data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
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
                            name: '点赞量',
                            data: [1913.7, 2094.6, 2134.1, 2384.6, 2730.7, 2531.2, 2229.3],
                            type: 'bar',
                            barWidth: '15px',
                            itemStyle: {
                                emphasis: {
                                    barBorderRadius: 20
                                },
                                normal: {
                                    //柱形图圆角，初始化效果
                                    barBorderRadius: [8, 8, 0, 0]
                                }
                            }
                        }, {
                            name: '分享量',
                            data: [430.2, 440.3, 258.1, 300.8, 384.6, 455.2, 476.7],
                            type: 'bar',
                            barWidth: '15px',
                            itemStyle: {
                                emphasis: {
                                    barBorderRadius: 20
                                },
                                normal: {
                                    //柱形图圆角，初始化效果
                                    barBorderRadius: [8, 8, 0, 0]
                                }
                            }
                        }, {
                            name: '评论数',
                            data: [220.8, 292.3, 358.4, 330.5, 850.1, 610.2, 603.7,],
                            type: 'line'
                        }]
                };
                myChartA.setOption(optionA);
            };
            /**
             * 短视频作品日数据
             */
            videopublish.prototype.echartB = function () {
                var myChartB = echarts.init(document.getElementById('echartB'));
                var optionB = {
                    color: ['#6983fd', '#5ad8a6', '#c280ff'],
                    tooltip: {
                        formatter: '{b}<br/>{a}：{c}%',
                        axisPointer: {
                            type: 'shadow'
                        },
                        trigger: 'axis'
                    },
                    title: {
                        subtext: '%',
                        left: '10px',
                        top: '10px'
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
                            rotate: 20,
                            interval: 0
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
                            name: '发布量占比',
                            data: ['0.20', '2.30', '4.90', '6.40', '11.90', '4.30', '7.30', '26.30', '29.10', '7.30'],
                            type: 'line',
                            markArea: {
                                itemStyle: {
                                    color: 'rgba(255, 173, 177, 0.4)'
                                },
                                data: [
                                    [
                                        {
                                            name: '间歇',
                                            xAxis: '12:00-14:00'
                                        },
                                        {
                                            xAxis: '14:00-16:00'
                                        }
                                    ],
                                    [
                                        {
                                            name: '睡前',
                                            xAxis: '18:00-20:00'
                                        },
                                        {
                                            xAxis: '22:00-24:00'
                                        }
                                    ]
                                ]
                            }
                        }]
                };
                myChartB.setOption(optionB);
            };
            /**
             * 发布平台
             */
            videopublish.prototype.echartC = function () {
                var myChartC = echarts.init(document.getElementById('echartC'));
                var platIcons = {
                    bilibili: '../../images/common/douyin.png',
                    toutiao: '../../images/common/douyin.png',
                    weishi: '../../images/common/douyin.png',
                    xiaohongshu: '../../images/common/douyin.png',
                    xigua: '../../images/common/douyin.png',
                    kuaishou: '../../images/common/douyin.png',
                    douyin: '../../images/common/douyin.png',
                };
                var optionC = {
                    color: ['#6983fd', '#5ad8a6', '#c280ff'],
                    tooltip: {
                        //  trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        },
                        formatter: '{b}：<br>{a} {c}%'
                    },
                    legend: {
                        top: "10px",
                        y: "center",
                        icon: "plain",
                        backgroundColor: "transparent",
                        itemHeight: 6,
                        itemWidth: 6,
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: {
                        type: 'value',
                        boundaryGap: [0, 0.01],
                    },
                    yAxis: {
                        type: 'category',
                        data: ['哔哩哔哩', '今日头条', '微视', '小红书', '西瓜视频', '快手', '抖音']
                    },
                    series: [
                        {
                            name: '渗透率',
                            type: 'bar',
                            data: [8.30, 8.80, 12.50, 14.20, 14.70, 35.20, 54],
                            label: {
                                show: true,
                                position: "right",
                                formatter: '{c}%',
                            },
                        },
                        {
                            name: '正同比增长',
                            type: 'bar',
                            data: [5.10, 0, 0, 2.3, 0, 6.5, 6.1],
                            label: {
                                show: true,
                                position: "right",
                                formatter: '{c}%',
                            },
                        }
                    ]
                };
                myChartC.setOption(optionC);
            };
            /**
            * 初始化上传图片
            */
            videopublish.prototype.bindUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp("ImgUpload", "imageButton.html", function (file, response, images) {
                    var height;
                    var width;
                    images.forEach(function (value, index, arr) {
                        if (value.name == response.FileName && value.size == response.FileSize) {
                            height = value.height;
                            width = value.width;
                        }
                    });
                    self.isNewUpload = true;
                    self.saveEntity.CoverImage = response.NewFileName;
                    document.getElementById("divCover").className = 'uploader-box wbcover m-adpic u-small has_up';
                    Vue.nextTick(function () {
                        $("#hidCommodityAuxiliary").validate();
                        // hidCommodityAuxiliary
                    });
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * tab切换
             * @param index
             */
            videopublish.prototype.btnGuide = function (index) {
                var self = videopublishself;
                self.guideType = index;
            };
            /**
             * 获取学生做的短视频制作-回调
             * @param data
             */
            videopublish.prototype.on_getVideoPublish = function (data) {
                var self = videopublishself;
                if (data != null && data != '') {
                    self.saveEntity.PublishID = data.PublishID;
                    self.saveEntity.Content = data.Content;
                    self.saveEntity.CoverImage = data.CoverImage;
                    self.saveEntity.PublishWeek = data.PublishWeek + ",";
                    self.saveEntity.PublishTime = data.PublishTime;
                    self.saveEntity.PublishPlatform = data.PublishPlatform + ",";
                    document.getElementById("divCover").className = 'uploader-box wbcover m-adpic u-small has_up';
                    if (data.PublishWeek != "" && data.PublishWeek != null) {
                        self.hidWeek = data.PublishWeek;
                    }
                    if (data.PublishPlatform != "" && data.PublishPlatform != null) {
                        self.hidPlatform = data.PublishPlatform;
                        self.oldPlat = data.PublishPlatform;
                    }
                }
            };
            /**
             * 工具选择
             * @param value 选择值
             */
            videopublish.prototype.selectCategory = function (value) {
                var self = videopublishself;
                self.saveEntity["Category"] = value;
                ap.ui.widget.Validate.RemoveOneTip(document.getElementById("videoUpload"));
                ap.ui.widget.Validate.RemoveOneTip(document.getElementById("uploadVideoTool"));
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            videopublish.prototype.initAtComplete = function () {
                var self = videopublishself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            videopublish.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 发布时间选择-星期
             * @param value 选中的星期
             */
            videopublish.prototype.btnWeek = function (value) {
                var self = videopublishself;
                self.saveEntity.PublishWeek = commonFunction.getMultipleChoiceResult(self.saveEntity.PublishWeek, value);
                Vue.nextTick(function () {
                    $("#hidWeek").validate();
                });
            };
            /**
             * 平台
             * @param value 选中的平台
             */
            videopublish.prototype.btnPlatform = function (value) {
                var self = videopublishself;
                self.saveEntity.PublishPlatform = commonFunction.getMultipleChoiceResult(self.saveEntity.PublishPlatform, value);
                Vue.nextTick(function () {
                    $("#hidPlatform").validate();
                });
            };
            /**
             * 上一步
             */
            videopublish.prototype.btnBefore = function () {
                window.location.href = "videoproduction.html";
            };
            /**
             * 保存
             */
            videopublish.prototype.btnSave = function () {
                var self = videopublishself;
                if (!$("#tableform").validate()) {
                    return;
                }
                var newPlat = self.saveEntity.PublishPlatform.substring(0, self.saveEntity.PublishPlatform.length - 1).split(',');
                var oldPlat = self.oldPlat.split(',');
                var c = newPlat.length === oldPlat.length && newPlat.sort().toString() === oldPlat.sort().toString();
                if (!self.isSave) {
                    self.isSave = true;
                    if (c) {
                        self.saveEntity.IsRest = 1;
                        self.saveInfo();
                    }
                    else {
                        //判断第四部是否已经做了
                        self.action("/getVideoEffectanalysis/" + loginEntity.experimentID);
                    }
                }
            };
            /**
             * 第四部回调
             * @param data
             */
            videopublish.prototype.on_getVideoEffectanalysis = function (data) {
                var self = videopublishself;
                if (data != null && data != "") {
                    self.saveEntity.IsRest = 2;
                    self.saveEntity.EffectanalysisID = data.EffectanalysisID;
                    Dialog.PublishVideo("短视频发布", self.saveInfo, self.closecancel);
                }
                else {
                    self.saveEntity.IsRest = 1;
                    self.saveInfo();
                }
            };
            videopublish.prototype.closecancel = function () {
                debugger;
                var self = videopublishself;
                self.isSave = false;
            };
            /**
             * 日期选择
             */
            videopublish.prototype.btnTimeSelect = function () {
                var self = videopublishself;
                Vue.nextTick(function () {
                    $("#hidPublishTime").validate();
                });
            };
            /**
             * 保存方法
             */
            videopublish.prototype.saveInfo = function () {
                var self = videopublishself;
                self.saveEntity.PublishTime = commonFunction.stringDateToReplyDateHs(self.saveEntity.PublishTime);
                self.action("/updatePublish/saveEntity");
            };
            /**
             * 保存回调
             * @param data
             */
            videopublish.prototype.on_updatePublish = function (data) {
                var self = videopublishself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.PublishID = data.result;
                    setTimeout(function () {
                        window.location.href = "effectanalysis.html";
                    }, 500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return videopublish;
        }(ap.core.page));
        videoplan.videopublish = videopublish;
    })(videoplan = allpassdcsc.videoplan || (allpassdcsc.videoplan = {}));
})(allpassdcsc || (allpassdcsc = {}));
var videopublishself = new allpassdcsc.videoplan.videopublish("../workers/videoplanbll.js");
