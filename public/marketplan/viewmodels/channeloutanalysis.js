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
        var channeloutanalysis = /** @class */ (function (_super) {
            __extends(channeloutanalysis, _super);
            function channeloutanalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.outChannelList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            channeloutanalysis.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            channeloutanalysis.prototype.renderData = function () {
                var self = channeloutanalysisself;
                var parentObj = parent["storepromoplanself"];
                var tempOutList = parentObj.outsiteAnaysisList;
                tempOutList.forEach(function (item) {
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
                self.outChannelList = tempOutList;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            channeloutanalysis.prototype.initAtComplete = function () {
                var self = channeloutanalysisself;
            };
            /*初始化动态数据*/
            channeloutanalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            return channeloutanalysis;
        }(ap.core.page));
        marketplan.channeloutanalysis = channeloutanalysis;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var channeloutanalysisself = new allpasshve.marketplan.channeloutanalysis("");
