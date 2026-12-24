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
        var problem = /** @class */ (function (_super) {
            __extends(problem, _super);
            function problem(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.list = [];
                _this.currentCommonProblemID = "";
                _this.currentTitle = "";
                _this.currentProblemContent = '';
                _this.currentAddDateStr = '';
                /**
                * 查询实体
                */
                _this.searchEntity = {
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 8,
                };
                _this.kContent = '';
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            problem.prototype.initAtInteractive = function () {
                var self = problemself;
                self.pager = new ap.ui.widget.pager("pager");
            };
            /*初始化静态数据*/
            problem.prototype.renderData = function () {
                var self = problemself;
                self.pager.callback = function () {
                    self.action("/getCommonProblemPageList/searchEntity/");
                };
                self.action("/getCommonProblemPageList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            problem.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            problem.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            problem.prototype.on_getCommonProblemPageList = function (data) {
                var self = problemself;
                self.list = data.Items;
                if (self.currentCommonProblemID == '' && self.list.length > 0) {
                    self.currentCommonProblemID = self.list[0].CommonProblemID;
                    self.currentTitle = self.list[0].Title;
                    self.currentProblemContent = self.list[0].ProblemContent;
                    self.currentAddDateStr = self.list[0].AddDateStr;
                }
                self.pager.pageCount = data.TotalPageCount;
                self.pager.pageTotalNum = data.TotalNum;
            };
            /*发送*/
            problem.prototype.sendclick = function () {
            };
            /*发送*/
            problem.prototype.on_feedBackSave = function (data) {
                var self = problemself;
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
            problem.prototype.chooseFeed = function (item) {
                var self = problemself;
                self.currentCommonProblemID = item.CommonProblemID;
                self.currentTitle = item.Title;
                self.currentProblemContent = item.ProblemContent;
                self.currentAddDateStr = item.AddDateStr;
            };
            return problem;
        }(ap.core.page));
        base.problem = problem;
    })(base = allpassecos.base || (allpassecos.base = {}));
})(allpassecos || (allpassecos = {}));
var problemself = new allpassecos.base.problem("../workers/problembll.js");
