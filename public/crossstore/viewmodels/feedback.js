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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var feedback = /** @class */ (function (_super) {
            __extends(feedback, _super);
            function feedback(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.commentList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            feedback.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            feedback.prototype.renderData = function () {
                var self = feedbackself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.Feedback;
                self.action("/getFeedbackList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            feedback.prototype.initAtComplete = function () {
                var self = feedbackself;
            };
            /*初始化动态数据*/
            feedback.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            feedback.prototype.on_getFeedbackList = function (data) {
                var self = feedbackself;
                self.commentList = data;
            };
            /**
             * 翻译
             * @param index
             */
            feedback.prototype.btnTranslate = function (index) {
                var self = feedbackself;
                self.commentList[index].IsShowTag = 1;
            };
            feedback.prototype.btnReply = function (evaluateFeedbackID) {
                Dialog.Iframe("Feedback回复", 600, 300, 'replyfeedback.html?evaluateFeedbackID=' + evaluateFeedbackID);
            };
            feedback.prototype.changeStatus = function (val) {
                var self = feedbackself;
                self.commentList[val].isReply = true;
            };
            return feedback;
        }(ap.core.page));
        crossstore.feedback = feedback;
    })(crossstore = allpasshve.crossstore || (allpasshve.crossstore = {}));
})(allpasshve || (allpasshve = {}));
var feedbackself = new allpasshve.crossstore.feedback("../workers/evaluatebll.js");
