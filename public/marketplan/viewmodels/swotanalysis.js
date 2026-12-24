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
** 创建日期: 2022年09月27日
** 描 述: 市场SWOT分析
**-----------------------------------------------------------------
******************************************************************/
var allpasshvet;
(function (allpasshvet) {
    var marketplan;
    (function (marketplan) {
        var swotanalysis = /** @class */ (function (_super) {
            __extends(swotanalysis, _super);
            function swotanalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.swotList = [];
                _this.selSwot = "";
                _this.selSwotList = [];
                _this.index = new ap.scripts.common.acbbcommon().getQueryString("index");
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            swotanalysis.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            swotanalysis.prototype.renderData = function () {
                var self = this;
                var defaultSwot = {
                    "S": ["产地直发，供应链短", "坏果包赔，口碑好", "自有冷链合作仓"],
                    "W": ["品牌知名度较低", "包装设计待提升"],
                    "O": ["生鲜电商需求持续增长", "短视频带货流量红利"],
                    "T": ["同类商家价格竞争激烈", "物流时效受天气影响"]
                };
                var defaultOptions = [];
                ["S", "W", "O", "T"].forEach(function (k) { defaultSwot[k].forEach(function (v) { defaultOptions.push({ Value: v }); }); });
                var parentObj = (window.parent && window.parent !== window) ? parent["marketanalysisself"] : null;
                var idx = parseInt(self.index);
                if (isNaN(idx) || idx < 0) { idx = 0; }
                self.swotList = (parentObj && parentObj.swotAnalysisList && parentObj.swotAnalysisList.length) ? parentObj.swotAnalysisList : defaultOptions;
                var originSwot = (parentObj && parentObj.swotList && parentObj.swotList[idx % parentObj.swotList.length]) ? parentObj.swotList[idx % parentObj.swotList.length] : { name: ["S", "W", "O", "T"][idx % 4], data: defaultSwot[["S", "W", "O", "T"][idx % 4]] };
                self.index = String(idx % (parentObj && parentObj.swotList && parentObj.swotList.length ? parentObj.swotList.length : 4));
                self.selSwotList = JSON.parse(JSON.stringify(originSwot.data || []));
                self.selSwot = self.selSwotList.toString();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            swotanalysis.prototype.initAtComplete = function () {
                var self = swotanalysisself;
            };
            /*初始化动态数据*/
            swotanalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 按钮取消
             */
            swotanalysis.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            swotanalysis.prototype.okBut = function () {
                var self = swotanalysisself;
                if (self.selSwotList.length == 0) {
                    Dialog.Alert("请至少选择1个选项", 8);
                }
                else if (self.selSwotList.length > 4) {
                    Dialog.Alert('最多只能添加4个选项！', 8);
                }
                else {
                    parent["marketanalysisself"].swotList[self.index].data = self.selSwotList;
                    parent["marketanalysisself"].btnSaveSwot();
                    parent.Dialog.Close();
                }
            };
            /**
             * 选择swot
             * @param value
             */
            swotanalysis.prototype.btnSwot = function (value) {
                var self = swotanalysisself;
                var index = self.selSwotList.indexOf(value);
                if (index > -1) {
                    self.selSwotList.splice(index, 1);
                }
                else {
                    self.selSwotList.push(value);
                }
                self.selSwot = self.selSwotList.toString();
            };
            return swotanalysis;
        }(ap.core.page));
        marketplan.swotanalysis = swotanalysis;
    })(marketplan = allpasshvet.marketplan || (allpasshvet.marketplan = {}));
})(allpasshvet || (allpasshvet = {}));
var swotanalysisself = new allpasshvet.marketplan.swotanalysis("../workers/storeplanbll.js");
