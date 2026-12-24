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
** 创建人: 朱桂海
** 创建日期: 2017年1月11日 09时00分
** 描 述: 用户反馈业务逻辑层
**-----------------------------------------------------------------
******************************************************************/
var allpassecos;
(function (allpassecos) {
    var base;
    (function (base) {
        //获取登录信息
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var feedback = /** @class */ (function (_super) {
            __extends(feedback, _super);
            function feedback(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.list = [];
                _this.currentFeedbackID = "";
                _this.currentTitle = "";
                _this.currentFeedContent = '';
                _this.currentReplyContent = '';
                _this.currentAddDateStr = '';
                /**
                * 查询实体
                */
                _this.searchEntity = {
                    title: "",
                    pageIndex: 1,
                    pageSize: 10000,
                };
                //问题
                _this.saveEntity = {
                    Title: '',
                    FeedContent: '',
                    ReplyContent: '',
                };
                _this.kContent = '';
                _this.isNewFeed = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            feedback.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            feedback.prototype.renderData = function () {
                var self = this;
                ////编辑器
                KindEditor.ready(function (KindEditor) {
                    self.kContent = commonFunction.initkindeditor('#fbtxt');
                });
                self.action("/getStudentFeedBackPageList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            feedback.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            feedback.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            feedback.prototype.on_getStudentFeedBackPageList = function (data) {
                var self = back;
                self.list = data.Items;
                if (self.currentFeedbackID == '' && self.list.length > 0) {
                    self.currentFeedbackID = self.list[0].FeedbackID;
                    self.currentTitle = self.list[0].Title;
                    self.currentFeedContent = self.list[0].FeedContent;
                    self.currentReplyContent = self.list[0].ReplyContent;
                    self.currentAddDateStr = self.list[0].AddDateStr;
                }
            };
            /*发送*/
            feedback.prototype.sendclick = function () {
            };
            /*发送*/
            feedback.prototype.on_feedBackSave = function (data) {
                var self = this;
                if (data > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            feedback.prototype.addNewFeedClick = function () {
                var self = back;
                self.isNewFeed = true;
            };
            feedback.prototype.chooseFeed = function (item) {
                var self = back;
                self.currentFeedbackID = item.FeedbackID;
                self.currentTitle = item.Title;
                self.currentFeedContent = item.FeedContent;
                self.currentReplyContent = item.ReplyContent;
                self.currentAddDateStr = item.AddDateStr;
                self.isNewFeed = false;
                ap.ui.widget.Validate.RemoveAllTips();
            };
            feedback.prototype.save = function () {
                var self = back;
                if (!$(".ap-tableform").validate()) {
                    return;
                }
                if (self.kContent.html() == '') {
                    Dialog.Alert('请输入反馈内容', 8);
                }
                self.saveEntity.FeedContent = self.kContent.html();
                self.action("/feedBackSave/saveEntity");
            };
            /*发送*/
            feedback.prototype.cancel = function () {
                parent.Dialog.Close();
            };
            return feedback;
        }(ap.core.page));
        base.feedback = feedback;
    })(base = allpassecos.base || (allpassecos.base = {}));
})(allpassecos || (allpassecos = {}));
var back = new allpassecos.base.feedback("../workers/feedbackbll.js");
