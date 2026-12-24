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
** 创建人: cj
** 创建日期: 2022年04月26日
** 描 述: 考试监控
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var examineemonitor = /** @class */ (function (_super) {
            __extends(examineemonitor, _super);
            function examineemonitor(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                _this.isRender = false;
                //数据集合
                _this.list = [];
                /**
                 * 查询实体
                 */
                _this.searchEntity = {
                    name: "",
                    experimentID: _this.experimentID,
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: { isVue: true, refid: "pager", key: "pageSize" },
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            examineemonitor.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.splitpager("pager");
            };
            /*初始化静态数据*/
            examineemonitor.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.考试管理;
                self.pager.callback = function () {
                    self.action("/getExperimentStudentPageList/searchEntity/");
                };
                self.search();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            examineemonitor.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            examineemonitor.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 执行查询
             */
            examineemonitor.prototype.search = function () {
                var self = examineemonitorself;
                self.pager.currentPage = 1;
                self.action("/getExperimentStudentPageList/searchEntity/");
            };
            /*查询结束回调函数*/
            examineemonitor.prototype.on_getExperimentStudentPageList = function (data) {
                var self = this;
                self.list = data.Items;
                self.pager.pageCount = data.TotalPageCount;
                self.pager.pageTotalNum = data.TotalNum;
                self.isRender = true;
            };
            examineemonitor.prototype.timeClick = function (studentID) {
                var self = examineemonitorself;
                Dialog.Iframe("延长时间", 600, 460, 'extensionoftime.html?isAll=2&experimentID=' + self.experimentID + "&studentID=" + studentID);
            };
            return examineemonitor;
        }(ap.core.page));
        admin.examineemonitor = examineemonitor;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var examineemonitorself = new allpassdcsc.admin.examineemonitor("../workers/testplanbll.js");
