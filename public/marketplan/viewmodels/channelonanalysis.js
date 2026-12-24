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
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var channelonanalysis = /** @class */ (function (_super) {
            __extends(channelonanalysis, _super);
            function channelonanalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.onChannelList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            channelonanalysis.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            channelonanalysis.prototype.renderData = function () {
                var self = channelonanalysisself;
                var parentObj = (window.parent && window.parent !== window) ? parent["storepromoplanself"] : null;
                var tempList = (parentObj && parentObj.onsiteAnaysisList && parentObj.onsiteAnaysisList.length) ? parentObj.onsiteAnaysisList : [
                    { Channel: "搜索推广", Feature: "关键词精准触达，搜索意图明确", DrainageIndex: "42.6%", DrainageAccuracy: 4.5, DrainageEffect: 4 },
                    { Channel: "信息流推广", Feature: "按兴趣标签推荐，曝光量大", DrainageIndex: "35.2%", DrainageAccuracy: 4, DrainageEffect: 3.5 },
                    { Channel: "站内活动", Feature: "活动会场集中引流，转化率高", DrainageIndex: "25.8%", DrainageAccuracy: 3.5, DrainageEffect: 4 }
                ];
                tempList.forEach(function (item) {
                    var accuracy = parseFloat(item.DrainageAccuracy);
                    item.accuracyList = [];
                    for (var i = 1; i <= 5; i++) {
                        if (i <= accuracy) {
                            item.accuracyList.push("icon-xingxing1");
                        }
                        else if (i - accuracy == 0.5) {
                            item.accuracyList.push("icon-bankexing");
                        }
                        else {
                            item.accuracyList.push("icon-xingxing");
                        }
                    }
                    var effect = parseFloat(item.DrainageEffect);
                    item.effectList = [];
                    for (var i = 1; i <= 5; i++) {
                        if (i <= effect) {
                            item.effectList.push("icon-xingxing1");
                        }
                        else if (i - effect == 0.5) {
                            item.effectList.push("icon-bankexing");
                        }
                        else {
                            item.effectList.push("icon-xingxing");
                        }
                    }
                });
                self.onChannelList = tempList;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            channelonanalysis.prototype.initAtComplete = function () {
                var self = channelonanalysisself;
            };
            /*初始化动态数据*/
            channelonanalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            channelonanalysis.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            return channelonanalysis;
        }(ap.core.page));
        marketplan.channelonanalysis = channelonanalysis;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var channelonanalysisself = new allpasshve.marketplan.channelonanalysis("");
