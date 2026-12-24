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
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var testmanage = /** @class */ (function (_super) {
            __extends(testmanage, _super);
            function testmanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isRender = false;
                //考试技能模块
                _this.skillsModuleArray = new ap.common.commonjson().skillsModuleArray;
                //数据集合
                _this.list = [];
                /**
                 * 查询实体
                 */
                _this.searchEntity = {
                    planName: "",
                    planStatus: { isVue: true, refid: "selStatus", key: "value" },
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 10,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            testmanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
                self.selStatus = new ap.ui.widget.select("selStatus");
            };
            /*初始化静态数据*/
            testmanage.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.考试监控;
                //select
                this.selStatus.options = new ap.common.commonjson().planStatusAll;
                this.selStatus.text = this.selStatus.options[0].text;
                this.selStatus.value = this.selStatus.options[0].value;
                self.pager.callback = function () {
                    self.action("/getExperimentPageList/searchEntity/");
                };
                self.search();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            testmanage.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            testmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 执行查询
             */
            testmanage.prototype.search = function () {
                var self = testmanageself;
                self.pager.currentPage = 1;
                self.action("/getExperimentPageList/searchEntity/");
            };
            /*查询结束回调函数*/
            testmanage.prototype.on_getExperimentPageList = function (data) {
                var self = this;
                self.list = data.Items;
                self.pager.pageCount = data.TotalPageCount;
                self.isRender = true;
                self.list.forEach(function (item) {
                    var SkillsModulesName = '';
                    item.SkillsModules.split(',').forEach(function (value) {
                        self.skillsModuleArray.forEach(function (skill) {
                            if (value != '' && skill.value == parseInt(value)) {
                                SkillsModulesName += (skill.text + ',');
                            }
                        });
                    });
                    SkillsModulesName = SkillsModulesName.substr(0, SkillsModulesName.length - 1);
                    item.SkillsModulesName = SkillsModulesName;
                });
            };
            testmanage.prototype.viewClick = function (experimentID) {
                window.location.href = 'testdetail.html?experimentID=' + experimentID;
            };
            testmanage.prototype.vexamineeClick = function (experimentID) {
                window.location.href = 'examineemonitor.html?experimentID=' + experimentID;
            };
            testmanage.prototype.timeClick = function (experimentID) {
                Dialog.Iframe("延长时间", 600, 460, 'extensionoftime.html?isAll=1&experimentID=' + experimentID);
            };
            return testmanage;
        }(ap.core.page));
        admin.testmanage = testmanage;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var testmanageself = new allpasshve.admin.testmanage("../workers/testplanbll.js");
