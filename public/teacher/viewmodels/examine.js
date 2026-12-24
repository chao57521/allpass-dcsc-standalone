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
var AllpassHVE;
(function (AllpassHVE) {
    var jury;
    (function (jury) {
        var examine = /** @class */ (function (_super) {
            __extends(examine, _super);
            function examine(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                _this.skillsModule = parseInt(new ap.scripts.common.acbbcommon().getQueryString("skillsModule"));
                //学生列表
                _this.studentList = [];
                _this.searchEntity = {
                    experimentID: _this.experimentID,
                    skillsModule: _this.skillsModule
                };
                _this.studentScoreTotal = 0;
                _this.studentAbnormalScoreTotal = 0;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            examine.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            examine.prototype.renderData = function () {
                var self = this;
                self.action("/getExaminerExamineeScoreDetailComparisonList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            examine.prototype.initAtComplete = function () {
                var self = examineself;
            };
            /*初始化动态数据*/
            examine.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            examine.prototype.on_getExaminerExamineeScoreDetailComparisonList = function (data) {
                var self = examineself;
                self.studentList = data;
                self.getStudentScoreTotal();
            };
            /**
             * 获取学生评分总数
             */
            examine.prototype.getStudentScoreTotal = function () {
                var self = examineself;
                var studentScoreTotal = 0;
                var studentAbnormalScoreTotal = 0;
                self.studentList.forEach(function (value) {
                    if (value.IsScore == ap.common.commonenum.IsScore.是) {
                        studentScoreTotal++;
                        if (value.IsAbnormal == ap.common.commonenum.AbnormalStatus.异常) {
                            studentAbnormalScoreTotal++;
                        }
                    }
                });
                self.studentScoreTotal = studentScoreTotal;
                self.studentAbnormalScoreTotal = studentAbnormalScoreTotal;
            };
            //选中某一个考生
            examine.prototype.checkStudentID = function (studentID) {
                var self = examineself;
                parent.teacherscoreself.goToScore(ap.common.commonenum.IsScore.是, ap.common.commonenum.IsEnter.是, studentID);
                setTimeout(function () {
                    window.parent.Dialog.Close();
                }, 50);
            };
            return examine;
        }(ap.core.page));
        jury.examine = examine;
    })(jury = AllpassHVE.jury || (AllpassHVE.jury = {}));
})(AllpassHVE || (AllpassHVE = {}));
var examineself = new AllpassHVE.jury.examine("../workers/examinermanagebll.js");
