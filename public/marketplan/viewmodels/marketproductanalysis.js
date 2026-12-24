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
** 创建日期:
** 描 述: 商品情报分析
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var marketproductanalysis = /** @class */ (function (_super) {
            __extends(marketproductanalysis, _super);
            function marketproductanalysis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.marketProductList = [];
                //查询实体
                _this.searchEntity = {
                    taskDataID: loginentity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            marketproductanalysis.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            marketproductanalysis.prototype.renderData = function () {
                var self = this;
                self.action("/getMarketProductList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            marketproductanalysis.prototype.initAtComplete = function () {
                var self = marketproductanalysisself;
            };
            /*初始化动态数据*/
            marketproductanalysis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 商品情报分析回调
             * @param data
             */
            marketproductanalysis.prototype.on_getMarketProductList = function (data) {
                var self = marketproductanalysisself;
                self.marketProductList = data;
            };
            return marketproductanalysis;
        }(ap.core.page));
        marketplan.marketproductanalysis = marketproductanalysis;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var marketproductanalysisself = new allpasshve.marketplan.marketproductanalysis("../workers/marketplanbll.js");
