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
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var studentscore = /** @class */ (function (_super) {
            __extends(studentscore, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function studentscore(businessName) {
                var _this = _super.call(this, businessName, '') || this;
                _this.planID = new ap.scripts.common.acbbcommon().getQueryString("planID");
                //学生分数列表
                _this.studentscoreList = [];
                _this.isRender = false;
                _this.isBtnSearch = false;
                //查询条件
                _this.searchEntity = {
                    StudentName: "",
                    PlanID: _this.planID,
                    SortName: "LoginName",
                    SortType: 1
                };
                //查询条件
                _this.searchStatusEntity = {
                    PlanID: _this.planID,
                };
                _this.IsSynchronizeScore = 2;
                //同步实体
                _this.syncEntity = {
                    planID: _this.planID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            studentscore.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /**
             * 初始化静态数据
             */
            studentscore.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.成绩管理;
                self.action("/getExperimentSynchronize/searchStatusEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            studentscore.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            studentscore.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            studentscore.prototype.on_getExperimentSynchronize = function (data) {
                var self = studentscoreself;
                self.IsSynchronizeScore = data;
                self.action("/getStudentScoreList/searchEntity");
            };
            /**
             * 查询回调
             * @param data 学生分数列表
             */
            studentscore.prototype.on_getStudentScoreList = function (data) {
                var self = studentscoreself;
                self.isRender = true;
                if (data == null || data == "") {
                    if (!self.isBtnSearch) {
                        Dialog.Alert("请先同步成绩", 8);
                        return;
                    }
                    else {
                        self.studentscoreList = data;
                    }
                }
                else {
                    self.studentscoreList = data;
                }
            };
            /**
             * 查询
             */
            studentscore.prototype.btnSearch = function () {
                var self = studentscoreself;
                self.isBtnSearch = true;
                self.action("/getStudentScoreList/searchEntity");
            };
            /**
             * 同步成绩
             */
            studentscore.prototype.btnSync = function () {
                var self = studentscoreself;
                self.action("/syncScore/searchEntity");
            };
            /**
             * 导出成绩
             */
            studentscore.prototype.btnExport = function () {
                var self = studentscoreself;
                var url = "http://" + acbbBasicConfig.GetValue("webapi_IP");
                var params = "?planID=" + self.searchEntity.PlanID + "&v=" + (new Date()).valueOf();
                window.open(url + "/api/teacher/exportscore" + params);
            };
            /**
             * 点击排序
             * @param sortName 排序字段
             * @param sortType 排序类型
             */
            studentscore.prototype.btnSort = function (sortName, sortType) {
                var self = studentscoreself;
                self.searchEntity.SortName = sortName;
                self.searchEntity.SortType = sortType;
                self.action("/getStudentScoreList/searchEntity");
            };
            /**
             * 同步成绩回调
             * @param data 同步结果
             */
            studentscore.prototype.on_syncScore = function (data) {
                var self = studentscoreself;
                if (data.flag > 0) {
                    Dialog.Alert("同步成功", 1);
                    self.action("/getExperimentSynchronize/searchStatusEntity");
                    //self.action("/getStudentScoreList/searchEntity");
                }
            };
            /**
             * 查看详情
             * @param studentID 学生编号
             */
            studentscore.prototype.gradedetail = function (studentID) {
                var self = studentscoreself;
                if (self.IsSynchronizeScore != 1) {
                    Dialog.Alert("请先同步成绩", 8);
                    return;
                }
                window.location.href = 'studentscoredetail.html?studentID=' + studentID + '&planID=' + self.planID;
            };
            return studentscore;
        }(ap.core.page));
        teacher.studentscore = studentscore;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var studentscoreself = new allpassdcsc.teacher.studentscore("../workers/scorebll.js");
