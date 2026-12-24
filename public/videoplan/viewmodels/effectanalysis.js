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
        var effectanalysis = /** @class */ (function (_super) {
            __extends(effectanalysis, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function effectanalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                _this.hidPlatformLow = "";
                _this.hidPlatformLowReason = "";
                _this.hidExchangePromotion = "";
                _this.platList = [];
                _this.platNameList = [];
                _this.platPlayList = [];
                _this.platRecomendList = [];
                _this.platformLowReasonList = [];
                _this.flowRateLowList = [];
                _this.flowRatePromotionList = [];
                _this.satisfactionList = [];
                _this.exchangePromotionList = [];
                _this.tradeTypeList = [];
                _this.platNames = "";
                _this.interactDataList = [];
                _this.commentList = [];
                _this.searchEntity = {
                    taskDataID: loginEntity.taskDataID,
                    experimentID: loginEntity.experimentID
                };
                _this.saveEntity = {
                    EffectanalysisID: acbbTips.GetValue("EmptyGUID"),
                    PlayHigh: "",
                    RecommendHigh: "",
                    PlatformLow: "",
                    PlatformLowReason: "",
                    FlowRateLow: "",
                    FlowRatePromotion: "",
                    Alike: "",
                    CommentNum: "",
                    Foward: "",
                    AlikeRate: "",
                    CommentRate: "",
                    FowardRate: "",
                    Satisfaction: "",
                    ExchangeRate: "",
                    ExchangePromotion: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            effectanalysis.prototype.initAtInteractive = function () {
                var self = effectanalysisself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.selFlowRateLow = new ap.ui.widget.select("selFlowRateLow");
                self.selAlike = new ap.ui.widget.select("selAlike");
                self.selCommentNum = new ap.ui.widget.select("selCommentNum");
                self.selFoward = new ap.ui.widget.select("selFoward");
            };
            /*初始化静态数据*/
            effectanalysis.prototype.renderData = function () {
                var self = effectanalysisself;
                self.rightsidebar.taskSort = ap.common.commonenum.VideoPlanTaskName.短视频营销;
                self.platList = commonFunction.enumArrayValue(ap.common.commonenum.Platform, "", 0);
                self.platformLowReasonList = commonFunction.enumArrayValue(ap.common.commonenum.PlatformLowReason, "", 0);
                self.flowRatePromotionList = commonFunction.enumArrayValue(ap.common.commonenum.FlowRatePromotion, "", 0);
                self.satisfactionList = commonFunction.enumArrayValue(ap.common.commonenum.Satisfaction, "", 0);
                self.selFlowRateLow.options = commonFunction.enumToOptions(ap.common.commonenum.FlowRateLow, "");
                self.tradeTypeList = commonFunction.enumToOptions(ap.common.commonenum.TradeType, "");
                self.exchangePromotionList = commonFunction.enumArrayValue(ap.common.commonenum.ExchangePromotion, "", 0);
                //select
                this.selAlike.options = self.tradeTypeList;
                this.selCommentNum.options = self.tradeTypeList;
                this.selFoward.options = self.tradeTypeList;
                self.action("/getVideoData/searchEntity");
            };
            /**
             * 查询-回调
             * @param data
             */
            effectanalysis.prototype.on_getVideoData = function (data) {
                var self = effectanalysisself;
                if (data.Table[0] == null || data.Table[0] == "") {
                    Dialog.Alert("请先短视频发布", 8);
                    setTimeout(function () {
                        self.btnBefore();
                    }, 500);
                }
                else {
                    self.platNames = data.Table[0].PublishPlatform;
                }
                if (data.Table1[0] != null && data.Table1[0] != "") {
                    var tempPlatList = JSON.parse(data.Table1[0].EffectInfo);
                    self.echartA(JSON.parse(data.Table1[0].FlowData));
                    self.interactDataList = JSON.parse(data.Table1[0].InteractData);
                    self.commentList = JSON.parse(data.Table1[0].CommentData);
                    var keyWordData_x_1 = [];
                    var keyWordData_y_1 = [];
                    JSON.parse(data.Table1[0].KeyWordData).forEach(function (item) {
                        keyWordData_x_1.push(item.name);
                        keyWordData_y_1.push(item.value);
                    });
                    self.echartB(keyWordData_x_1, keyWordData_y_1);
                    self.echartC(JSON.parse(data.Table1[0].ExchangeData));
                    tempPlatList.forEach(function (item) {
                        self.platNameList.push(item.PlatName);
                        if (self.platNames.indexOf(item.PlatName) > -1) {
                            self.platPlayList.push(item.PlayNum);
                            self.platRecomendList.push(item.RecomendNum);
                        }
                        else {
                            self.platPlayList.push('--');
                            self.platRecomendList.push('--');
                        }
                    });
                }
                if (data.Table2 != null && data.Table2 != "") {
                    var effectEntity = data.Table2[0];
                    self.saveEntity.EffectanalysisID = effectEntity.EffectanalysisID;
                    self.saveEntity.PlayHigh = effectEntity.PlayHigh;
                    self.saveEntity.RecommendHigh = effectEntity.RecommendHigh;
                    if (effectEntity.PlatformLow != null && effectEntity.PlatformLow != "") {
                        self.saveEntity.PlatformLow = effectEntity.PlatformLow + ',';
                    }
                    if (effectEntity.PlatformLowReason != null && effectEntity.PlatformLowReason != "") {
                        self.saveEntity.PlatformLowReason = effectEntity.PlatformLowReason + ",";
                    }
                    self.saveEntity.FlowRateLow = effectEntity.FlowRateLow;
                    self.saveEntity.FlowRatePromotion = effectEntity.FlowRatePromotion;
                    self.saveEntity.Alike = effectEntity.Alike;
                    self.saveEntity.CommentNum = effectEntity.CommentNum;
                    self.saveEntity.Foward = effectEntity.Foward;
                    self.saveEntity.AlikeRate = effectEntity.AlikeRate;
                    self.saveEntity.CommentRate = effectEntity.CommentRate;
                    self.saveEntity.FowardRate = effectEntity.FowardRate;
                    self.saveEntity.Satisfaction = effectEntity.Satisfaction;
                    self.saveEntity.ExchangeRate = effectEntity.ExchangeRate;
                    self.saveEntity.ExchangePromotion = effectEntity.ExchangePromotion + ",";
                    self.selFlowRateLow.value = ap.common.commonenum.FlowRateLow[effectEntity.FlowRateLow];
                    self.selFlowRateLow.text = effectEntity.FlowRateLow;
                    self.selAlike.value = ap.common.commonenum.TradeType[effectEntity.Alike];
                    self.selAlike.text = effectEntity.Alike;
                    self.selCommentNum.value = ap.common.commonenum.TradeType[effectEntity.CommentNum];
                    self.selCommentNum.text = effectEntity.CommentNum;
                    self.selFoward.value = ap.common.commonenum.TradeType[effectEntity.Foward];
                    self.selFoward.text = effectEntity.Foward;
                    if (effectEntity.PlatformLow != "" && effectEntity.PlatformLow != null) {
                        self.hidPlatformLow = effectEntity.PlatformLow;
                    }
                    if (effectEntity.PlatformLowReason != "" && effectEntity.PlatformLowReason != null) {
                        self.hidPlatformLowReason = effectEntity.PlatformLowReason;
                    }
                    if (effectEntity.ExchangePromotion != "" && effectEntity.ExchangePromotion != null) {
                        self.hidExchangePromotion = effectEntity.ExchangePromotion;
                    }
                }
                else {
                    self.selFlowRateLow.value = 0;
                    self.selFlowRateLow.text = "请选择";
                    this.selAlike.text = "请选择";
                    this.selAlike.value = 0;
                    this.selCommentNum.text = "请选择";
                    this.selCommentNum.value = 0;
                    this.selFoward.text = "请选择";
                    this.selFoward.value = 0;
                }
            };
            /**
             * 获取学生做的短视频制作-回调
             * @param data
             */
            effectanalysis.prototype.on_getVideoEffectanalysis = function (data) {
                var self = effectanalysisself;
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            effectanalysis.prototype.initAtComplete = function () {
                var self = effectanalysisself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            effectanalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            effectanalysis.prototype.echartA = function (dataValue) {
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    color: ['#91cc75', '#fac858', '#ee6666', '#ee66bc', '#9180ff', '#6983fd'],
                    tooltip: {
                        trigger: 'item',
                        formatter: '{b} : {d}%'
                    },
                    legend: {
                        icon: "circle",
                        itemWidth: 10,
                        itemHeight: 10,
                        // orient: 'vertical',
                        x: 'center',
                        bottom: '20px'
                    },
                    series: [
                        {
                            name: 'Access From',
                            type: 'pie',
                            radius: ['30%', '50%'],
                            center: ['50%', '40%'],
                            minAngle: 1,
                            avoidLabelOverlap: false,
                            label: {
                                show: true,
                                formatter: '{c}%'
                            },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: '14',
                                    fontWeight: 'bold'
                                }
                            },
                            labelLine: {
                                show: true
                            },
                            data: dataValue
                        }
                    ]
                };
                myChartA.setOption(optionA);
            };
            effectanalysis.prototype.echartB = function (keyWordData_x, keyWordData_y) {
                var myChartB = echarts.init(document.getElementById('echartB'));
                var optionB = {
                    color: ['#6983fd'],
                    title: {
                        subtext: '%',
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
                        data: keyWordData_x,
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
                            name: '关键词',
                            data: keyWordData_y,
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
                            },
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}%"
                            }
                        }]
                };
                myChartB.setOption(optionB);
            };
            effectanalysis.prototype.echartC = function (exchangeDataList) {
                var myChartC = echarts.init(document.getElementById('echartC'));
                var optionC = {
                    tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b} : {c}'
                    },
                    legend: {
                        icon: "circle",
                        itemWidth: 10,
                        itemHeight: 10,
                        // orient: 'vertical',
                        x: 'center',
                        bottom: '20px'
                    },
                    series: [
                        {
                            name: '转化数据',
                            type: 'funnel',
                            left: '10%',
                            top: 30,
                            bottom: 60,
                            width: '90%',
                            minSize: '0%',
                            maxSize: '100%',
                            sort: 'descending',
                            gap: 2,
                            label: {
                                show: true,
                                position: 'inside'
                            },
                            labelLine: {
                                length: 10,
                                lineStyle: {
                                    width: 1,
                                    type: 'solid'
                                }
                            },
                            itemStyle: {
                                borderColor: '#fff',
                                borderWidth: 1,
                            },
                            emphasis: {
                                label: {
                                    fontSize: 20
                                }
                            },
                            data: exchangeDataList
                        }
                    ]
                };
                myChartC.setOption(optionC);
            };
            /**
             * 单选框选择
             * @param value 选中的文本
             * @param tag 标记
             */
            effectanalysis.prototype.btnRadio = function (value, tag) {
                var self = effectanalysisself;
                if (tag == "PlayHigh") {
                    //播放量最高的平台
                    self.saveEntity.PlayHigh = value;
                }
                else if (tag == "RecommendHigh") {
                    //推荐量最高的平台
                    self.saveEntity.RecommendHigh = value;
                }
                else if (tag == "FlowRatePromotion") {
                    //针对占比最低的流量来源，流量提升举措
                    self.saveEntity.FlowRatePromotion = value;
                }
                else if (tag == "Satisfaction") {
                    //用户的作品质量满意度评价
                    self.saveEntity.Satisfaction = value;
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                });
            };
            /**
             * 复选框选择
             * @param value 选中的星期
             * @param tag 标记
             */
            effectanalysis.prototype.btnCheck = function (value, tag) {
                var self = effectanalysisself;
                if (tag == 1) {
                    //荐播率低于20%的平台
                    if (value == "无" || self.saveEntity.PlatformLow.indexOf('无') > -1) {
                        self.saveEntity.PlatformLow = "";
                    }
                    self.saveEntity.PlatformLow = commonFunction.getMultipleChoiceResult(self.saveEntity.PlatformLow, value);
                    Vue.nextTick(function () {
                        $("#hidPlatformLow").validate();
                    });
                }
                else if (tag == 2) {
                    //荐播率低于20%的原因
                    if (value == "无" || self.saveEntity.PlatformLowReason.indexOf('无') > -1) {
                        self.saveEntity.PlatformLowReason = "";
                    }
                    self.saveEntity.PlatformLowReason = commonFunction.getMultipleChoiceResult(self.saveEntity.PlatformLowReason, value);
                    Vue.nextTick(function () {
                        $("#hidPlatformLowReason").validate();
                    });
                }
                else if (tag == 3) {
                    //商品转化率提升措施
                    self.saveEntity.ExchangePromotion = commonFunction.getMultipleChoiceResult(self.saveEntity.ExchangePromotion, value);
                    Vue.nextTick(function () {
                        $("#hidExchangePromotion").validate();
                    });
                }
            };
            /**
             * 下拉框选择-流量占比
             */
            effectanalysis.prototype.btnFlowRateLow = function () {
                var self = effectanalysisself;
                self.saveEntity.FlowRateLow = self.selFlowRateLow.text;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidFlowRateLow"));
                });
            };
            /**
             * 下拉框选择-短视频点赞数
             */
            effectanalysis.prototype.btnAlike = function () {
                var self = effectanalysisself;
                self.saveEntity.Alike = self.selAlike.text;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidAlike"));
                });
            };
            /**
             * 下拉框选择-短视频评论数
             */
            effectanalysis.prototype.btnCommentNum = function () {
                var self = effectanalysisself;
                self.saveEntity.CommentNum = self.selCommentNum.text;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidCommentNum"));
                });
            };
            /**
             * 下拉框选择-短视频转发数
             */
            effectanalysis.prototype.btnFoward = function () {
                var self = effectanalysisself;
                self.saveEntity.Foward = self.selFoward.text;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidFoward"));
                });
            };
            /**
             * 保存
             */
            effectanalysis.prototype.btnSave = function () {
                var self = effectanalysisself;
                if (!$("#tbVideo").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.AlikeRate = parseFloat(self.saveEntity.AlikeRate);
                    self.saveEntity.CommentRate = parseFloat(self.saveEntity.CommentRate);
                    self.saveEntity.FowardRate = parseFloat(self.saveEntity.FowardRate);
                    self.saveEntity.ExchangeRate = parseFloat(self.saveEntity.ExchangeRate);
                    self.action("/updateEffectanalysis/saveEntity");
                }
            };
            /**
             * 上一步
             */
            effectanalysis.prototype.btnBefore = function () {
                window.location.href = "videopublish.html";
            };
            /**
             * 保存回调
             * @param data
             */
            effectanalysis.prototype.on_updateEffectanalysis = function (data) {
                var self = effectanalysisself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.EffectanalysisID = data.result;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return effectanalysis;
        }(ap.core.page));
        videoplan.effectanalysis = effectanalysis;
    })(videoplan = allpassdcsc.videoplan || (allpassdcsc.videoplan = {}));
})(allpassdcsc || (allpassdcsc = {}));
var effectanalysisself = new allpassdcsc.videoplan.effectanalysis("../workers/videoplanbll.js");
