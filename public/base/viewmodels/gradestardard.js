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
** 创建人: zg
** 创建日期: 2021年09月27日
** 描 述: 教师端-实验管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var base;
    (function (base) {
        var grade = /** @class */ (function (_super) {
            __extends(grade, _super);
            function grade(businessName) {
                var _this = 
                //super(businessName, '/queryStudent/searchEntity');
                _super.call(this, businessName, '') || this;
                _this.modeltype = 1;
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.month = 6;
                _this.DMList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            grade.prototype.initAtInteractive = function () {
                var self = this;
                //将模板存进session
                var template = new ap.utility.template.handletemplate();
                template.SaveTemplate(function () {
                });
                self.header = new ap.ui.com.backheader("backheader");
            };
            /*初始化静态数据*/
            grade.prototype.renderData = function () {
                var self = this;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            grade.prototype.initAtComplete = function () {
                var self = this;
            };
            /*初始化动态数据*/
            grade.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            return grade;
        }(ap.core.page));
        base.grade = grade;
    })(base = allpasshve.base || (allpasshve.base = {}));
})(allpasshve || (allpasshve = {}));
var gradeself = new allpasslecxh.base.grade("");
