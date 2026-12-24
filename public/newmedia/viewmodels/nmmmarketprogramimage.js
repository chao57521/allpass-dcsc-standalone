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
var allpasshve;
(function (allpasshve) {
    var newmedia;
    (function (newmedia) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var nmmmarketprogramimage = /** @class */ (function (_super) {
            __extends(nmmmarketprogramimage, _super);
            function nmmmarketprogramimage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.PlatformSelected = [];
                _this.plats = [
                    { id: "0", imgSrc: "../../images/common/douyin.png", Title: "抖音" },
                    { id: "1", imgSrc: "../../images/common/weibo.png", Title: "微博" },
                    { id: "2", imgSrc: "../../images/common/kuaishou.png", Title: "快手" },
                    { id: "3", imgSrc: "../../images/common/weixin.png", Title: "微信" },
                    { id: "4", imgSrc: "../../images/common/pengyouquan.png", Title: "朋友圈" },
                    { id: "5", imgSrc: "../../images/common/toutiaohao.png", Title: "头条号" }
                ];
                _this.ReleaseTitle = "";
                _this.VideoIntroduction = "";
                _this.VideoTag = "";
                _this.PublishDate = "";
                _this.imageIsExport = false;
                _this.imageBase = "";
                _this.MarketThemes = "";
                _this.MarketObjectivesContent = "";
                _this.ObjectivesList = ["提高品牌曝光率", "提升用户粘性", "拓展新用户", "推广新品", "提升内容流量", "拉动产品销售", "减少内容流失"];
                _this.imageIsExport2 = false;
                _this.imageBase2 = "";
                _this.Sex = "";
                _this.SexList = ["女性", "男性"];
                _this.Age = "";
                _this.AgeList = ["24岁以下", "24-30岁", "31-35岁", "36-40岁", "41岁以上"];
                _this.SpendingPower = "";
                _this.SpendingPowerList = ["高消费者", "中高消费者", "中等消费者", "中低消费者", "低消费者"];
                _this.Colony = "";
                _this.ColonyList = ["新锐白领", "资深中产", "精致妈妈", "小镇青年", "都市银发", "小镇中老年", "新生代爸爸", "在校大学生"];
                _this.imageIsExport3 = false;
                _this.imageBase3 = "";
                _this.FreeChannel = "";
                _this.FreeChannelList = ["微信公众号", "微信社群", "微信朋友圈", "微博博文", "头条文章", "小红书笔记", "知乎文章"];
                _this.PaymentChannel = [];
                _this.PaymentChannelList = [
                    {
                        type: 1,
                        name: "微信付费广告",
                        img: "",
                        avg: "0.1-0.3/元单次曝光",
                        star: 4
                    },
                    {
                        type: 2,
                        name: "微博付费广告",
                        img: "",
                        avg: "0.5/元单次曝光",
                        star: 5
                    },
                    {
                        type: 3,
                        name: "小红书付费广告",
                        img: "",
                        avg: "0.1-0.2/次曝光",
                        star: 3
                    },
                    {
                        type: 4,
                        name: "头条付费广告",
                        img: "",
                        avg: "0.2/次曝光",
                        star: 3
                    }
                ];
                _this.imageIsExport4 = false;
                _this.imageBase4 = "";
                _this.searchEntity = {
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            nmmmarketprogramimage.prototype.initAtInteractive = function () {
            };
            /*初始化静态数据*/
            nmmmarketprogramimage.prototype.renderData = function () {
            };
            /*页面js,css加载完成，相当于window.onload()*/
            nmmmarketprogramimage.prototype.initAtComplete = function () {
                var self = this;
                self.action("/getNewMediaInfoByUser/" + loginEntity.experimentID);
            };
            /*初始化动态数据*/
            nmmmarketprogramimage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            nmmmarketprogramimage.prototype.on_getNewMediaInfoByUser = function (data) {
                var self = this;
                if (data != null) {
                    self.PlatformSelected = data.PlatformSelected.split(',');
                    self.ReleaseTitle = data.ReleaseTitle;
                    self.VideoIntroduction = data.VideoIntroduction;
                    self.VideoTag = data.VideoTag.split(",").join(";");
                    self.PublishDate = data.PublishDate;
                    self.MarketThemes = data.MarketThemes;
                    data.MarketObjectives.split(',').forEach(function (item, index) {
                        self.MarketObjectivesContent += self.ObjectivesList[item] + ";";
                    });
                    if (self.MarketObjectivesContent.length > 0) {
                        self.MarketObjectivesContent = self.MarketObjectivesContent.substring(0, self.MarketObjectivesContent.length - 1);
                    }
                    if (data.Sex >= 0) {
                        self.Sex = self.SexList[data.Sex];
                    }
                    data.Age.split(',').forEach(function (item, index) {
                        self.Age += self.AgeList[item] + ";";
                    });
                    if (self.Age.length > 0) {
                        self.Age = self.Age.substring(0, self.Age.length - 1);
                    }
                    data.SpendingPower.split(',').forEach(function (item, index) {
                        self.SpendingPower += self.SpendingPowerList[item] + ";";
                    });
                    if (self.SpendingPower.length > 0) {
                        self.SpendingPower = self.SpendingPower.substring(0, self.SpendingPower.length - 1);
                    }
                    data.Colony.split(',').forEach(function (item, index) {
                        self.Colony += self.ColonyList[item] + ";";
                    });
                    if (self.Colony.length > 0) {
                        self.Colony = self.Colony.substring(0, self.Colony.length - 1);
                    }
                    data.FreeChannel.split(',').forEach(function (item, index) {
                        self.FreeChannel += self.FreeChannelList[item] + ";";
                    });
                    if (self.FreeChannel.length > 0) {
                        self.FreeChannel = self.FreeChannel.substring(0, self.FreeChannel.length - 1);
                    }
                    if (data.PaymentChannel != null && data.PaymentChannel !== "") {
                        var pcList = [];
                        try { pcList = JSON.parse(data.PaymentChannel); } catch (e) { pcList = null; }
                        if (Array.isArray(pcList)) {
                            pcList.forEach(function (it) {
                                var found = self.PaymentChannelList.filter(function (x) { return x.name == (it.channelName || it.name); })[0];
                                self.PaymentChannel.push({ name: (it && (it.channelName || it.name)) || (found ? found.name : ""), img: found ? found.img : "" });
                            });
                        } else {
                            data.PaymentChannel.split(',').forEach(function (item) {
                                var it2 = self.PaymentChannelList[Number(item)];
                                if (it2) self.PaymentChannel.push({ name: it2.name, img: it2.img });
                            });
                        }
                    }
                }
            };
            nmmmarketprogramimage.prototype.formatimgSrc = function (item) {
                var self = this;
                var filter = self.plats.filter(function (item_2) { return item_2.id == item; });
                if (filter.length > 0) {
                    return filter[0].imgSrc;
                }
                return "";
            };
            nmmmarketprogramimage.prototype.cancel = function () {
                parent.Dialog.Close();
            };
            nmmmarketprogramimage.prototype.save = function () {
                var self = this;
                self.imageIsExport = true;
                //self.imageIsExport2 = true
                //self.imageIsExport3 = true
                //self.imageIsExport4 = true
                if (!self.imageIsExport && !self.imageIsExport2 && !self.imageIsExport3 && !self.imageIsExport4) {
                    Dialog.Alert("请选择需要导出的内容", 8);
                    return false;
                }
            };
            return nmmmarketprogramimage;
        }(ap.core.page));
        newmedia.nmmmarketprogramimage = nmmmarketprogramimage;
    })(newmedia = allpasshve.newmedia || (allpasshve.newmedia = {}));
})(allpasshve || (allpasshve = {}));
var nmmmarketprogramimageself = new allpasshve.newmedia.nmmmarketprogramimage("../workers/newmediabll.js");
