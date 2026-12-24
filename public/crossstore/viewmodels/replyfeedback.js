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
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var replyfeedback = /** @class */ (function (_super) {
            __extends(replyfeedback, _super);
            function replyfeedback(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.evaluateFeedbackID = new ap.scripts.common.acbbcommon().getQueryString("evaluateFeedbackID");
                _this.quickReplyList = [];
                _this.isSave = false;
                _this.isSend = false;
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    evaluateFeedbackID: _this.evaluateFeedbackID
                };
                _this.answerInfo = "";
                _this.saveEntity = {
                    FeedbackID: acbbTips.GetValue("EmptyGUID"),
                    EvaluateFeedbackID: _this.evaluateFeedbackID,
                    AnswerInfo: "",
                    ExperimentID: loginEntity.experimentID,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            replyfeedback.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            replyfeedback.prototype.renderData = function () {
                var self = this;
                self.action("/getFeedbackView/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            replyfeedback.prototype.initAtComplete = function () {
                var self = replyfeedbackself;
            };
            /*初始化动态数据*/
            replyfeedback.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            replyfeedback.prototype.on_getFeedbackView = function (data) {
                var self = replyfeedbackself;
                if (data.BasicFeedbackEntity != null && data.BasicFeedbackEntity != "") {
                    var basicFeedbackEntity = data.BasicFeedbackEntity;
                    var tempQuestion = [];
                    tempQuestion.push(basicFeedbackEntity.OptionA);
                    tempQuestion.push(basicFeedbackEntity.OptionB);
                    tempQuestion.push(basicFeedbackEntity.OptionC);
                    self.quickReplyList = tempQuestion.sort();
                }
                if (data.FeedBackEntity != null && data.FeedBackEntity != "") {
                    self.answerInfo = data.FeedBackEntity.AnswerInfo;
                    self.saveEntity.FeedbackID = data.FeedBackEntity.FeedbackID;
                    self.isSend = false;
                    self.isSave = false;
                }
                else {
                    self.isSend = true;
                }
            };
            /**
             * 取消
             */
            replyfeedback.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 选中
             * @param value
             */
            replyfeedback.prototype.btnRadio = function (value) {
                var self = replyfeedbackself;
                if (!self.isSend) {
                    return;
                }
                self.answerInfo = value;
            };
            /**
           * 单选框加置灰样式
           * @param name
           */
            replyfeedback.prototype.bindradioClass = function (value) {
                var styleName = "";
                var self = replyfeedbackself;
                if (self.saveEntity.FeedbackID != "00000000-0000-0000-0000-000000000000") {
                    if (self.answerInfo == value) {
                        return "dis";
                    }
                    else {
                        return "unseldis";
                    }
                }
                ;
                if (self.answerInfo == value) {
                    return "icon-radiosel";
                }
            };
            /**
           * 保存
           */
            replyfeedback.prototype.btnConfirm = function () {
                var self = replyfeedbackself;
                if (self.answerInfo == "") {
                    Dialog.Alert("请选择回复内容", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.AnswerInfo = self.answerInfo;
                    self.action("/updateFeedbackInfo/saveEntity");
                }
            };
            /**
             * 发送回调
             * @param data
             */
            replyfeedback.prototype.on_updateFeedbackInfo = function (data) {
                var self = replyfeedbackself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["feedbackself"].action("/getFeedbackList/searchEntity");
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return replyfeedback;
        }(ap.core.page));
        crossstore.replyfeedback = replyfeedback;
        var replyfeedbackself = new allpassdcsc.crossstore.replyfeedback("../workers/evaluatebll.js");
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
