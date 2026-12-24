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
var AllpassHVEDemo;
(function (AllpassHVEDemo) {
    var plan;
    (function (plan) {
        var examine2 = /** @class */ (function (_super) {
            __extends(examine2, _super);
            function examine2(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.studentList = [];
                _this.studentScoreTotal = 0;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            examine2.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            examine2.prototype.renderData = function () {
                var self = this;
                self.studentList = (window.parent && window.parent !== window && parent.gradeself && parent.gradeself.studentList) || [];
                self.getStudentScoreTotal();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            examine2.prototype.initAtComplete = function () {
                var self = examine2self;
            };
            /*初始化动态数据*/
            examine2.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取学生评分总数
             */
            examine2.prototype.getStudentScoreTotal = function () {
                var self = examine2self;
                var studentScoreTotal = 0;
                self.studentList.forEach(function (value) {
                    if (value.IsScore == ap.common.commonenum.IsScore.是) {
                        studentScoreTotal++;
                    }
                });
                self.studentScoreTotal = studentScoreTotal;
            };
            //选中某一个考生
            examine2.prototype.checkStudentID = function (studentID) {
                var self = examine2self;
                parent.gradeself.checkStudentID(studentID);
                setTimeout(function () {
                    window.parent.Dialog.Close();
                }, 50);
            };
            return examine2;
        }(ap.core.page));
        plan.examine2 = examine2;
    })(plan = AllpassHVEDemo.plan || (AllpassHVEDemo.plan = {}));
})(AllpassHVEDemo || (AllpassHVEDemo = {}));
var examine2self = new AllpassHVEDemo.plan.examine2("");
