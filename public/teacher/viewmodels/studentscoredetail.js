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
** 创建日期: 2022年04月26日
** 描 述: 管理员
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var studentscoredetail = /** @class */ (function (_super) {
            __extends(studentscoredetail, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function studentscoredetail(businessName) {
                var _this = _super.call(this, businessName, '') || this;
                _this.studentID = new ap.scripts.common.acbbcommon().getQueryString("studentID");
                _this.planID = new ap.scripts.common.acbbcommon().getQueryString("planID");
                _this.isAllModule = false;
                //查询实体
                _this.searchEntity = {
                    studentID: _this.studentID,
                    planID: _this.planID
                };
                _this.experimentScoreList = [];
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            studentscoredetail.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
            };
            /**
             * 初始化静态数据
             */
            studentscoredetail.prototype.renderData = function () {
                var self = studentscoredetailself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.成绩管理;
                //控制显示得分详情
                self.isAllModule = acbbBasicConfig.isallmodule;
                self.action("/getStudentScoreDetail/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            studentscoredetail.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            studentscoredetail.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询结束回调函数
             * @param data 成绩详情列表
             */
            studentscoredetail.prototype.on_getStudentScoreDetail = function (data) {
                var self = studentscoredetailself;
                self.experimentScoreList = data;
            };
            /**
             * 绑定模块
             * @param key 模块key值
             */
            studentscoredetail.prototype.bindSkillModule = function (key) {
                return ap.common.commonenum.SkillsModule[key];
            };
            /**
             * 得分详情
             * @param skillsModule 模块
             * @param experimentID 实验编号
             */
            studentscoredetail.prototype.btnStudentScoreDetail = function (skillsModule, experimentID) {
                var self = studentscoredetailself;
                Dialog.Iframe("得分详情", 800, 600, 'studentsystemscoredetail.html?skillsModule=' + skillsModule +
                    '&experimentID=' + experimentID +
                    '&studentID=' + self.studentID);
            };
            /**
             * 返回
             */
            studentscoredetail.prototype.btnReback = function () {
                var self = studentscoredetailself;
                window.location.href = 'studentscore.html?planID=' + self.planID;
            };
            return studentscoredetail;
        }(ap.core.page));
        admin.studentscoredetail = studentscoredetail;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var studentscoredetailself = new allpasshve.admin.studentscoredetail("../workers/scorebll.js");
