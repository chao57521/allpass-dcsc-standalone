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
** 创建日期: 20220419
** 描 述: 新媒体营销
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var newmedia;
    (function (newmedia) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var nmmarketing = /** @class */ (function (_super) {
            __extends(nmmarketing, _super);
            function nmmarketing(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.TopicList = ['元旦', '春节', '妇女节', '儿童节', '六一八', '端午节', '暑假', '七夕', '开学日', '中秋节', '立冬', '双十一', '感恩节', '双十二', '圣诞节', '冬至'];
                _this.LabelList = ["时尚穿搭", "美妆日化", "知识传播", "明星潮流", "综艺娱乐", "美食展示", "运动健身", "数码家电", "母婴育儿", "家居家纺", "可爱萌宠", "音乐表演"];
                _this.SexList = ["向女性用户倾斜", "向男性用户倾斜"];
                _this.AgeList = ["24岁以下", "24-30岁", "31-35岁", "36-40岁", "40岁以上"];
                _this.SpendingPowerList = ["高消费者", "中高消费者", "中等消费者", "中低消费者", "低消费者"];
                _this.ColonyList = ["新锐白领", "资深中产", "精致妈妈", "小镇青年", "都市银发", "小镇中老年", "新生代爸爸", "在校大学生"];
                _this.ObjectivesList = ["提高品牌曝光率", "提升用户粘性", "拓展新用户", "推广新品", "提升内容流量", "拉动产品销售", "减少内容流失"];
                _this.ContentTypeList = ["海报", "软文", "H5", "短视频", "直播", "其他"];
                _this.ProcessList = ["效果评估", "内容校对", "内容推广", "内容编辑", "素材搜集", "方案策划", "主题确认", "内容推送"];
                _this.FreeChannelList = ["微信公众号", "微信社群", "微信朋友圈", "微博博文", "头条文章", "小红书笔记", "知乎文章"];
                _this.PaymentChannelList = [
                // {
                //     type: 1,
                //     platName: "微信付费广告",
                //     img: "weixin.png",
                //     avg: "0.4/元单次曝光",
                //     rate: "17",
                //     star: 4,
                //     budget: ""
                // },
                // {
                //     type: 2,
                //     platName: "微博付费广告",
                //     img: "weibo.png",
                //     avg: "0.5/元单次曝光",
                //     rate: "22",
                //     star: 5,
                //     budget: ""
                // },
                // {
                //     type: 3,
                //     platName: "小红书付费广告",
                //     img: "xiaohongshu.png",
                //     avg: "0.35/次曝光",
                //     rate: "13",
                //     star: 3,
                //     budget: ""
                // },
                // {
                //     type: 4,
                //     platName: "头条付费广告",
                //     img: "toutiao.png",
                //     avg: "0.3/次曝光",
                //     rate: "10",
                //     star: 3,
                //     budget: ""
                // }
                ];
                _this.hideTopic = "";
                _this.hideLabel = "";
                _this.hideSex = "";
                _this.hideAge = "";
                _this.hideSpending = "";
                _this.hideColony = "";
                _this.hideObjective = "";
                _this.hideContent = "";
                _this.hideFreeChannel = "";
                _this.hidePaymentChannel = "";
                _this.echartList = [];
                _this.isSave = false;
                _this.AgeIndexs = [];
                _this.SpendingPowerIndexs = [];
                _this.ColonyIndexs = [];
                _this.ObjectivesIndexs = [];
                _this.ProcessIndexs = ["", "", "", "", "", "", "", ""];
                _this.BasicData = {
                    SexProfile: [],
                    AgeProfile: [],
                    SpendArea: [],
                    SpendScene: [],
                    SpendPower: [],
                    SpendObject: [] //消费对象分析
                };
                _this.FreeChannelIndexs = [];
                _this.PaymentChannelIndexs = [];
                _this.DataIndex = 1;
                _this.MarketDescribeRequest = {
                    ModuleName: 1,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.saveEntity = {
                    Topic: -1,
                    Label: -1,
                    Sex: -1,
                    Age: "",
                    SpendingPower: "",
                    Colony: "",
                    ChartInfo: "",
                    MarketThemes: "",
                    MarketObjectives: "",
                    ContentForm: -1,
                    ExecuteProcess: "",
                    FreeChannel: "",
                    PaymentChannel: "",
                };
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            nmmarketing.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            nmmarketing.prototype.renderData = function () {
                var self = nmmarketingself;
                self.rightsidebar.taskSort = ap.common.commonenum.NewmediaTaskName.新媒体营销;
                self.action("/getNewMediaBasicData/searchEntity");
            };
            nmmarketing.prototype.formatImage = function (index) {
                if (index == 0) {
                    return '../../images/student/weixin.png';
                }
                else if (index == 1) {
                    return '../../images/student/weibo.png';
                }
                else if (index == 2) {
                    return '../../images/student/xiaohongshu.png';
                }
                else if (index == 3) {
                    return '../../images/student/toutiao.png';
                }
            };
            /**
             * 获取新媒体基础数据回调
             * @param data
             */
            nmmarketing.prototype.on_getNewMediaBasicData = function (data) {
                var self = nmmarketingself;
                if (data.length > 0) {
                    self.BasicData.SexProfile = JSON.parse(data[0].SexProfile);
                    self.BasicData.AgeProfile = JSON.parse(data[0].AgeProfile);
                    self.BasicData.SpendArea = JSON.parse(data[0].SpendArea);
                    self.BasicData.SpendScene = JSON.parse(data[0].SpendScene);
                    self.BasicData.SpendPower = JSON.parse(data[0].SpendPower);
                    self.BasicData.SpendObject = JSON.parse(data[0].SpendObject);
                    var obj = JSON.parse(data[0].PromotionChannel);
                    obj.forEach(function (item) {
                        item.budget = "";
                    });
                    self.PaymentChannelList = obj;
                    self.action("/getNewMediaInfoByUser/" + loginEntity.experimentID);
                }
            };
            /**
             * 新媒体保存数据回调
             * @param data
             */
            nmmarketing.prototype.on_getNewMediaInfoByUser = function (data) {
                var self = nmmarketingself;
                if (data != null) {
                    self.saveEntity.Topic = data.Topic;
                    self.hideTopic = self.saveEntity.Topic.toString();
                    self.saveEntity.Label = data.Label;
                    self.hideLabel = self.saveEntity.Label.toString();
                    self.saveEntity.Sex = data.Sex;
                    self.hideSex = self.saveEntity.Sex.toString();
                    self.saveEntity.ContentForm = data.ContentForm;
                    self.hideContent = self.saveEntity.ContentForm.toString() == "-1" ? "" : self.saveEntity.ContentForm.toString();
                    self.saveEntity.MarketThemes = data.MarketThemes;
                    self.AgeIndexs = data.Age.split(',');
                    self.hideAge = data.Age;
                    self.SpendingPowerIndexs = data.SpendingPower.split(',');
                    self.hideSpending = data.SpendingPower;
                    self.ColonyIndexs = data.Colony.split(',');
                    self.hideColony = data.Colony;
                    self.ObjectivesIndexs = data.MarketObjectives.split(',');
                    self.hideObjective = data.MarketObjectives;
                    self.ProcessIndexs = data.ExecuteProcess.split(',');
                    self.FreeChannelIndexs = data.FreeChannel.split(',');
                    self.hideFreeChannel = self.FreeChannelIndexs;
                    self.PaymentChannelIndexs = [];
                    if (data.PaymentChannel != null && data.PaymentChannel != "") {
                        var paymentChannel = JSON.parse(data.PaymentChannel);
                        paymentChannel.forEach(function (item) {
                            var filter = self.PaymentChannelList.filter(function (item_2) { return item.channelName == item_2.channelName; });
                            if (filter.length > 0) {
                                filter[0].budget = item.budget;
                            }
                            self.PaymentChannelIndexs.push(item.channelName);
                        });
                        self.hidePaymentChannel = self.PaymentChannelIndexs;
                    }
                    if (data.ChartInfo != null && data.ChartInfo != "") {
                        self.echartList = JSON.parse(data.ChartInfo);
                        self.bindEchart();
                    }
                }
            };
            nmmarketing.prototype.bindEchart = function () {
                var self = nmmarketingself;
                self.echartList.forEach(function (item, index) {
                    self.DataIndex = item.DataIndex;
                    var containID = "";
                    var tempData = [];
                    switch (item.AnalysisType) {
                        case 1:
                            containID = "echartSex";
                            break;
                        case 2:
                            containID = "echartAge";
                            break;
                        case 3:
                            containID = "echartCons";
                            break;
                        case 4:
                            containID = "echartObj";
                            break;
                    }
                    switch (item.DataIndex) {
                        case 1:
                            tempData = self.BasicData.SexProfile;
                            break;
                        case 2:
                            tempData = self.BasicData.AgeProfile;
                            break;
                        case 3:
                            tempData = self.BasicData.SpendPower;
                            break;
                        case 4:
                            tempData = self.BasicData.SpendArea;
                            break;
                        case 5:
                            tempData = self.BasicData.SpendObject;
                            break;
                        case 6:
                            tempData = self.BasicData.SpendScene;
                            break;
                    }
                    self.bindChart(item.ChartType, containID, tempData);
                });
            };
            /**
             * 绑定报表
             */
            nmmarketing.prototype.bindChart = function (index, containID, dataInfo) {
                var self = nmmarketingself;
                switch (index) {
                    case 1:
                        self.bindHistogram(containID, dataInfo);
                        break;
                    case 2:
                        self.bindLineChat(containID, dataInfo);
                        break;
                    case 3:
                        self.bindPieChat(containID, dataInfo);
                        break;
                    case 4:
                        self.bindReverseHistogram(containID, dataInfo);
                        break;
                }
            };
            nmmarketing.prototype.isPercent = function () {
                var self = this;
                if (self.DataIndex == 2 || self.DataIndex == 3) {
                    return "";
                }
                return "%";
            };
            nmmarketing.prototype.TopName = function () {
                var self = this;
                if (self.DataIndex == 2 || self.DataIndex == 3) {
                    return "人群指数";
                }
                return "占比";
            };
            /**
             * 柱状图
             */
            nmmarketing.prototype.bindHistogram = function (containID, dataInfo) {
                var self = nmmarketingself;
                var data_X = [];
                var data_Y = [];
                dataInfo.forEach(function (item) {
                    data_X.push(item.name);
                    data_Y.push(item.value);
                });
                var myChartInit = echarts.init(document.getElementById(containID));
                myChartInit.clear();
                var optionAge = {
                    color: ['#6983fd'],
                    title: {
                        subtext: self.TopName(),
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        formatter: '{b}：{c}' + self.isPercent(),
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: data_X,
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
                            formatter: function (val) {
                                if (val == "其他家庭成员") {
                                    return "其他家...";
                                }
                                return val;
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
                            name: '',
                            data: data_Y,
                            type: 'bar',
                            barWidth: '25px',
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}" + self.isPercent()
                            }
                        }]
                };
                myChartInit.setOption(optionAge);
            };
            /**
             * 反向柱状图
             */
            nmmarketing.prototype.bindReverseHistogram = function (containID, dataInfo) {
                var self = nmmarketingself;
                var data_X = [];
                var data_Y = [];
                dataInfo.forEach(function (item) {
                    data_X.push(item.name);
                    data_Y.push(item.value);
                });
                var myChartInit = echarts.init(document.getElementById(containID));
                myChartInit.clear();
                var optionCons = {
                    color: ['#6983fd'],
                    yAxis: {
                        type: 'category',
                        data: data_X,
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
                    xAxis: {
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
                        top: '8%',
                        bottom: '8%',
                        right: '15%',
                        left: '2%',
                        containLabel: true
                    },
                    series: [{
                            name: '',
                            data: data_Y,
                            type: 'bar',
                            barWidth: '15px',
                            label: {
                                show: true,
                                position: 'right',
                                valueAnimation: true,
                                formatter: "{c}" + self.isPercent()
                            }
                        }]
                };
                myChartInit.setOption(optionCons);
            };
            /**
             * 折线图
             */
            nmmarketing.prototype.bindLineChat = function (containID, dataInfo) {
                var self = nmmarketingself;
                var data_X = [];
                var data_Y = [];
                dataInfo.forEach(function (item) {
                    data_X.push(item.name);
                    data_Y.push(item.value);
                });
                var myChartInit = echarts.init(document.getElementById(containID));
                myChartInit.clear();
                var optionObj = {
                    color: ['#6983fd'],
                    title: {
                        subtext: self.TopName(),
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        formatter: '{b}：{c}' + self.isPercent(),
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: data_X,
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
                            formatter: function (val) {
                                if (val == "其他家庭成员") {
                                    return "其他家...";
                                }
                                return val;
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
                            name: '年龄分布',
                            data: data_Y,
                            type: 'line',
                            barWidth: '15px',
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}" + self.isPercent()
                            }
                        }]
                };
                myChartInit.setOption(optionObj);
            };
            /**
             * 饼图
             */
            nmmarketing.prototype.bindPieChat = function (containID, dataInfo) {
                var self = nmmarketingself;
                var myChartInit = echarts.init(document.getElementById(containID));
                myChartInit.clear();
                var c = ["#86D560", "#AF89D6", "#59ADF3", "#FF999A", "#FFCC67", "#0E7CE2", "#FF8352", "#E271DE", "#F8456B", "#00FFFF", "#4AEAB0"];
                c = c.splice(0, dataInfo.length);
                var optionSex = {
                    color: c,
                    tooltip: {
                        formatter: '{b}:{c}' + self.isPercent()
                    },
                    xAxis: [{
                            show: false
                        }],
                    yAxis: [{
                            show: false
                        }],
                    legend: {
                        orient: 'vertical',
                        x: 'left',
                        icon: 'circle',
                        top: 40,
                        selectedMode: false
                    },
                    series: [
                        {
                            name: '',
                            type: 'pie',
                            center: ['55%', '55%'],
                            radius: [40, 60],
                            data: dataInfo,
                            label: {
                                show: true,
                                position: "outside",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{c}' + self.isPercent(),
                            },
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            }
                        }
                    ]
                };
                myChartInit.setOption(optionSex);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            nmmarketing.prototype.initAtComplete = function () {
                var self = nmmarketingself;
            };
            /*初始化动态数据*/
            nmmarketing.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 复选框选中/取消
            * @param titleName 字段
            * @param index 值
            */
            nmmarketing.prototype.btnCheck = function (titleName, value) {
                var self = nmmarketingself;
                self.saveEntity[titleName] = commonFunction.getMultipleChoiceResult(self.saveEntity[titleName], value);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 多选
             * @param id
             * @param type
             */
            nmmarketing.prototype.selectMuilt = function (id, type) {
                var self = nmmarketingself;
                var id = id.toString();
                if (type == ap.common.commonenum.NewMediaSelectMuiltName.年龄) {
                    var index = self.AgeIndexs.indexOf(id);
                    if (index > -1)
                        self.AgeIndexs.splice(index, 1);
                    else
                        self.AgeIndexs.push(id);
                    self.saveEntity.Age = self.AgeIndexs.sort().toString();
                    self.hideAge = self.saveEntity.Age;
                    Vue.nextTick(function () {
                        $("#hideAge").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.消费能力) {
                    var index = self.SpendingPowerIndexs.indexOf(id);
                    if (index > -1)
                        self.SpendingPowerIndexs.splice(index, 1);
                    else
                        self.SpendingPowerIndexs.push(id);
                    self.saveEntity.SpendingPower = self.SpendingPowerIndexs.sort().toString();
                    self.hideSpending = self.saveEntity.SpendingPower;
                    Vue.nextTick(function () {
                        $("#hideSpending").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.典型群体) {
                    var index = self.ColonyIndexs.indexOf(id);
                    if (index > -1)
                        self.ColonyIndexs.splice(index, 1);
                    else
                        self.ColonyIndexs.push(id);
                    self.saveEntity.Colony = self.ColonyIndexs.sort().toString();
                    self.hideColony = self.saveEntity.Colony;
                    Vue.nextTick(function () {
                        $("#hideColony").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.营销目标) {
                    var index = self.ObjectivesIndexs.indexOf(id);
                    if (index > -1)
                        self.ObjectivesIndexs.splice(index, 1);
                    else
                        self.ObjectivesIndexs.push(id);
                    self.saveEntity.MarketObjectives = self.ObjectivesIndexs.sort().toString();
                    self.hideObjective = self.saveEntity.MarketObjectives;
                    Vue.nextTick(function () {
                        $("#hideObjective").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.免费推广渠道) {
                    var index = self.FreeChannelIndexs.indexOf(id);
                    if (index > -1)
                        self.FreeChannelIndexs.splice(index, 1);
                    else
                        self.FreeChannelIndexs.push(id);
                    self.saveEntity.FreeChannel = self.FreeChannelIndexs.sort().toString();
                    self.hideFreeChannel = self.saveEntity.FreeChannel;
                    Vue.nextTick(function () {
                        $("#hideFreeChannel").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.付费推广渠道) {
                    var index = self.PaymentChannelIndexs.indexOf(id);
                    if (index > -1) {
                        self.PaymentChannelIndexs.splice(index, 1);
                        self.PaymentChannelList.forEach(function (item) {
                            if (item.channelName == id) {
                                item.budget = "";
                            }
                        });
                    }
                    else {
                        self.PaymentChannelIndexs.push(id);
                    }
                    self.saveEntity.PaymentChannel = self.PaymentChannelIndexs.sort().toString();
                    self.hidePaymentChannel = self.saveEntity.PaymentChannel;
                    Vue.nextTick(function () {
                        commonFunction.removeAllDomTipsByID("hidePaymentChannelDiv", 1);
                        $("#hidePaymentChannel").validate();
                    });
                }
            };
            /**
             * 判断多选样式
             * @param id
             * @param type
             * @returns
             */
            nmmarketing.prototype.isSelected = function (id, type) {
                var self = this;
                if (type == ap.common.commonenum.NewMediaSelectMuiltName.年龄) {
                    return self.AgeIndexs.indexOf(id.toString()) > -1 ? true : false;
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.消费能力) {
                    return self.SpendingPowerIndexs.indexOf(id.toString()) > -1 ? true : false;
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.典型群体) {
                    return self.ColonyIndexs.indexOf(id.toString()) > -1 ? true : false;
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.营销目标) {
                    return self.ObjectivesIndexs.indexOf(id.toString()) > -1 ? true : false;
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.免费推广渠道) {
                    return self.FreeChannelIndexs.indexOf(id.toString()) > -1 ? true : false;
                }
                else if (type == ap.common.commonenum.NewMediaSelectMuiltName.付费推广渠道) {
                    return self.PaymentChannelIndexs.indexOf(id.toString()) > -1 ? true : false;
                }
            };
            /**
             * 单选标签
             * @param index
             * @param type 单选项
             */
            nmmarketing.prototype.selLabel = function (index, type) {
                var self = nmmarketingself;
                if (type == ap.common.commonenum.NewMediaSelLableName.热点话题) {
                    self.saveEntity.Topic = index;
                    self.hideTopic = index;
                    Vue.nextTick(function () {
                        $("#hideTopic").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelLableName.行业标签) {
                    self.saveEntity.Label = index;
                    self.hideLabel = index;
                    Vue.nextTick(function () {
                        $("#hideLabel").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelLableName.性别) {
                    self.saveEntity.Sex = index;
                    self.hideSex = index;
                    Vue.nextTick(function () {
                        $("#hideSex").validate();
                    });
                }
                else if (type == ap.common.commonenum.NewMediaSelLableName.内容形式) {
                    self.saveEntity.ContentForm = index;
                    self.hideContent = index;
                    Vue.nextTick(function () {
                        $("#hideContent").validate();
                    });
                }
            };
            /**
             * 去制表
             * @param analysisType
             */
            nmmarketing.prototype.btnCreateChart = function (analysisType) {
                Dialog.Iframe("数据可视化", 800, 600, "charttemplate.html?analysisType=" + analysisType);
            };
            /**
             * 确认下一步
             * @returns
             */
            nmmarketing.prototype.comfirmNext = function () {
                var self = nmmarketingself;
                // if (!$("#tdUserAnaysix").validate()) {
                //     return false;
                // }
                if (self.echartList.length < 4) {
                    Dialog.Alert("用户分析表格未选择", 8);
                    return;
                }
                //self.hidePaymentChannel="dddd";
                if (!$(".m-stuconbox").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.Age = self.AgeIndexs.filter(function (i) { return i && i.trim(); }).sort().toString();
                self.saveEntity.SpendingPower = self.SpendingPowerIndexs.filter(function (i) { return i && i.trim(); }).sort().toString();
                self.saveEntity.Colony = self.ColonyIndexs.filter(function (i) { return i && i.trim(); }).sort().toString();
                self.saveEntity.ExecuteProcess = self.ProcessIndexs.toString();
                self.saveEntity.FreeChannel = self.FreeChannelIndexs.filter(function (i) { return i && i.trim(); }).sort().toString();
                //self.saveEntity.PaymentChannel = self.PaymentChannelIndexs.filter(i => i && i.trim()).sort().toString()
                var temp = [];
                self.PaymentChannelIndexs.forEach(function (item) {
                    var filter = self.PaymentChannelList.filter(function (item_2) { return item == item_2.channelName; });
                    if (filter.length > 0) {
                        temp.push(filter[0]);
                    }
                });
                self.saveEntity.PaymentChannel = JSON.stringify(temp);
                self.saveEntity.MarketObjectives = self.ObjectivesIndexs.filter(function (i) { return i && i.trim(); }).sort().toString();
                self.saveEntity.ChartInfo = JSON.stringify(self.echartList);
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                self.action("/updateMarketingPlanning/MarketDescribeRequest");
            };
            /**
             * 保存回调
             * @param data
             */
            nmmarketing.prototype.on_updateMarketingPlanning = function (data) {
                var self = nmmarketingself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert("保存成功！", 1);
                    // setTimeout(function () {
                    //     window.location.href = "nmmmarketprogram.html"
                    // }, 1000)
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                    self.action("/getNewMediaInfoByUser/" + loginEntity.experimentID);
                }
            };
            return nmmarketing;
        }(ap.core.page));
        newmedia.nmmarketing = nmmarketing;
    })(newmedia = allpasshve.newmedia || (allpasshve.newmedia = {}));
})(allpasshve || (allpasshve = {}));
var nmmarketingself = new allpasshve.newmedia.nmmarketing("../workers/newmediabll.js");
