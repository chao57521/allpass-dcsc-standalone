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
** 创建人: 陈坚
** 创建日期: 2018年6月27日 09时00分
** 描 述: 任务管理
**-----------------------------------------------------------------
******************************************************************/
var allpasslecth;
(function (allpasslecth) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var testmanage = /** @class */ (function (_super) {
            __extends(testmanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function testmanage(businessName) {
                var _this = _super.call(this, businessName, "/search/searchEntity") || this;
                _this.testlist = [
                    { id: 0, testName: "在淘宝交易中，下列哪个信息可以告诉他人？", testType: "单选题", degree: "3", chapter: "第一章直播电商概论", state: 1 },
                ];
                //查询条件实体
                _this.searchEntity = {
                    "TaskName": { isVue: true, refid: "txtSearch", key: "value" },
                    "pageIndex": { isVue: true, refid: "pager", key: "currentpage" },
                    "userId": loginEntity.userID,
                    "userType": loginEntity.userRole
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            testmanage.prototype.initAtInteractive = function () {
                var self = teachertestmanageself;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
                self.selDegree = new ap.ui.widget.select("selDegree");
                self.selChapter = new ap.ui.widget.select("selChapter");
            };
            /**
             * 初始化静态数据
             */
            testmanage.prototype.renderData = function () {
                var self = teachertestmanageself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.成绩管理;
                self.pager.pageCount = 12;
                //select
                this.selDegree.options = [
                    { value: '1', text: "选择难度系数" },
                    { value: '2', text: "5" },
                    { value: '3', text: "4" },
                    { value: '4', text: "3" },
                    { value: '5', text: "2" },
                    { value: '6', text: "1" }
                ];
                this.selDegree.text = "选择难度系数";
                this.selChapter.options = [
                    { value: '1', text: "选择章" },
                    { value: '2', text: "第一章直播电商概论" },
                ];
                this.selChapter.text = "选择章";
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            testmanage.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            testmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询任务信息
             * @param data
             */
            testmanage.prototype.on_search = function (data) {
                var self = this;
            };
            return testmanage;
        }(ap.core.page));
        teacher.testmanage = testmanage;
    })(teacher = allpasslecth.teacher || (allpasslecth.teacher = {}));
})(allpasslecth || (allpasslecth = {}));
var teachertestmanageself = new allpasslecth.teacher.testmanage("");
