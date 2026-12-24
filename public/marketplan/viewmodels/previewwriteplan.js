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
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var previeproposalplan = /** @class */ (function (_super) {
            __extends(previeproposalplan, _super);
            function previeproposalplan(businessName) {
                var _this = _super.call(this, businessName, '') || this;
                _this.title = "网店营销策划方案标题";
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                _this.activeList = [
                    { title: "市场分析", isActive: true, isEditItemTitle: false, descr: "市场分析" },
                    { title: "目标用户分析", isActive: true, isEditItemTitle: false, descr: "目标用户分析" },
                    { title: "营销策划主题", isActive: true, isEditItemTitle: false, descr: "营销策划主题" },
                    { title: "促销策划内容", isActive: false, isEditItemTitle: false, descr: "促销策划内容" },
                    { title: "推广策划内容", isActive: false, isEditItemTitle: false, descr: "推广策划内容" },
                    { title: "方案实施保障", isActive: false, isEditItemTitle: false, descr: "方案实施保障" },
                    { title: "预期效果", isActive: false, isEditItemTitle: false, descr: "预期效果" }
                ];
                _this.fileUrl = acbbBasicConfig.GetPluginValueNoRoute("officeread");
                _this.pdfPath = "";
                //查询实体
                _this.searchEntity = {
                    experimentID: _this.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            previeproposalplan.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            previeproposalplan.prototype.renderData = function () {
                var self = previeproposalplanself;
                self.action("/getProposalWriteEntity/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            previeproposalplan.prototype.initAtComplete = function () {
                var self = previeproposalplanself;
            };
            /*初始化动态数据*/
            previeproposalplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            previeproposalplan.prototype.on_getProposalWriteEntity = function (data) {
                var self = previeproposalplanself;
                if (data != null && data != null) {
                    self.pdfPath = self.fileUrl + data.PdfPath;
                }
            };
            /**
             * 关闭窗口
             */
            previeproposalplan.prototype.btnClose = function () {
                window.close();
            };
            return previeproposalplan;
        }(ap.core.page));
        marketplan.previeproposalplan = previeproposalplan;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var previeproposalplanself = new allpasshve.marketplan.previeproposalplan("../workers/marketplanbll.js");
