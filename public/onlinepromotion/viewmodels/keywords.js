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
** 创建日期: 2022-09-09
** 描 述: 图片优化关键词表下载
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var keywords = /** @class */ (function (_super) {
            __extends(keywords, _super);
            function keywords(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.title = loginEntity.backTitle;
                _this.logoPath = loginEntity.logoPath;
                _this.keywords = [];
                _this.arrkeywords = new ap.common.commonjson().downTitleKeyWords;
                /* 查询条件 */
                _this.seachEntity = {
                    TaskDataID: loginEntity.taskDataID,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            keywords.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
            };
            /*初始化静态数据*/
            keywords.prototype.renderData = function () {
                var self = keywordsself;
                self.action("/getBasicOnlinePromotionInfo/seachEntity");
            };
            /*查询结束回调函数*/
            keywords.prototype.on_getBasicOnlinePromotionInfo = function (data) {
                var self = keywordsself;
                if (data.Table.length > 0) {
                    self.keywords = JSON.parse(data.Table[0].KeyWordsList);
                    self.keywords.sort(function (a, b) {
                        return Number(a.searchHot) >= Number(b.searchHot) ? -1 : 1;
                    });
                }
            };
            /**
            * 关键词下载
            */
            keywords.prototype.downkeywords = function () {
                var self = keywordsself;
                // var arr = self.arrkeywords.filter(i => i.TaskDataID == loginEntity.taskDataID.toUpperCase());
                // if (arr.length > 0) {
                //     window.open("../../upload/titltkeywords/" + arr[0].ExeclName);
                // } else {
                //     Dialog.Alert("下载失败!", -1);
                // }
                var url = "http://" + acbbBasicConfig.webapi_IP + "/api/onlinepromotion/ExportTitltkeywords?v=" + Math.random() + '&taskDataID=' + loginEntity.taskDataID + '&taskMainID=' + loginEntity.taskMainID + '&fileName=' + encodeURIComponent('商品标题');
                window.open(url);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            keywords.prototype.initAtComplete = function () {
                var self = keywordsself;
            };
            /*初始化动态数据*/
            keywords.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            return keywords;
        }(ap.core.page));
        onlinestore.keywords = keywords;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var keywordsself = new AllpassHVE.onlinestore.keywords("../workers/onlinepromotionbll.js");
