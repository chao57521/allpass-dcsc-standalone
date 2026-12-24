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
** 创建日期: 2022年08月31日
** 描 述: 管理员
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var testplan = /** @class */ (function (_super) {
            __extends(testplan, _super);
            function testplan(businessName) {
                var _this = _super.call(this, businessName) || this;
                //考试计划
                _this.planName = "";
                _this.isRender = false;
                //禁用ids
                _this.disIDS = [];
                //数据集合
                _this.list = [];
                //选择ID集合
                _this.ids = [];
                //考试技能模块
                _this.skillsModuleArray = new ap.common.commonjson().skillsModuleArray;
                //删除的id
                _this.delIDS = "";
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
            testplan.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
                self.selStatus = new ap.ui.widget.select("selStatus");
            };
            /*初始化静态数据*/
            testplan.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.考试管理;
                //select
                this.selStatus.options = new ap.common.commonjson().planStatusAll;
                this.selStatus.text = this.selStatus.options[0].text;
                this.selStatus.value = this.selStatus.options[0].value;
                self.pager.callback = function () {
                    self.action("/getPlanPageList/searchEntity/");
                };
                self.search();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            testplan.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            testplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 执行查询
             */
            testplan.prototype.search = function () {
                var self = testplanself;
                self.searchEntity.planName = self.planName;
                self.pager.currentPage = 1;
                self.action("/getPlanPageList/searchEntity/");
            };
            /*查询结束回调函数*/
            testplan.prototype.on_getPlanPageList = function (data) {
                var self = this;
                self.ids = [];
                self.list = data.Items;
                self.pager.pageCount = data.TotalPageCount;
                self.pager.pageTotalNum = data.TotalNum;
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
                //禁用编号
                self.disIDS = [];
                self.list.forEach(function (item) {
                    if (item.PlanStatus == ap.common.commonenum.PlanStatus.进行中) {
                        self.disIDS.push(item.PlanID);
                    }
                });
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            testplan.prototype.checkOne = function (id) {
                var self = testplanself;
                if (self.disIDS.indexOf(id) > -1) {
                    return;
                }
                if (self.isCheckOne(id)) {
                    var index = self.ids.indexOf(id);
                    self.ids.splice(index, 1);
                }
                else {
                    self.ids.push(id);
                }
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            testplan.prototype.isCheckOne = function (id) {
                var self = testplanself;
                var index = self.ids.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 是否只会
             * @param id 当前编号
             */
            testplan.prototype.isDisOne = function (id) {
                var self = testplanself;
                if (self.disIDS.indexOf(id) > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            testplan.prototype.checkAll = function () {
                var self = testplanself;
                if (self.isCheckAll()) {
                    self.ids = [];
                    return;
                }
                self.list.forEach(function (value) {
                    if (!self.isCheckOne(value.PlanID) && !self.isDisOne(value.PlanID)) {
                        self.ids.push(value.PlanID);
                    }
                });
            };
            /**
             * 是否全选
             */
            testplan.prototype.isCheckAll = function () {
                var self = testplanself;
                if (self.list.length == 0) {
                    return false;
                }
                var flag = true;
                var allDisOne = true;
                self.list.forEach(function (value) {
                    if (!self.isDisOne(value.PlanID)) {
                        allDisOne = false;
                    }
                    if (!self.isCheckOne(value.PlanID) && !self.isDisOne(value.PlanID)) {
                        flag = false;
                    }
                });
                if (allDisOne && flag) {
                    return false;
                }
                return flag;
            };
            /**
             * 删除多个
             */
            testplan.prototype.deleteAll = function () {
                var self = testplanself;
                //获取选中的任务ID
                if (self.ids.length == 0) {
                    Dialog.Alert("请选择需要删除的实验", 8);
                    return;
                }
                self.delIDS = self.ids.toString(",");
                Dialog.DelAllMsg("实验", self.deleteData);
            };
            /**
             * 执行删除
             */
            testplan.prototype.deleteData = function () {
                var self = testplanself;
                self.action("/deletePlan/" + self.delIDS);
            };
            /**
             * 删除回调
             * @param data 返回值
             */
            testplan.prototype.on_deletePlan = function (data) {
                var self = testplanself;
                if (data.flag == -1) {
                    Dialog.Alert("无法删除进行中的实验", 8);
                    return;
                }
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    commonFunction.Delay2000(function () {
                        self.action("/getPlanPageList/searchEntity/");
                    });
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
            };
            /**
             * 删除单个
             * @param id
             */
            testplan.prototype.deleteOne = function (id) {
                var self = testplanself;
                self.delIDS = id;
                Dialog.DeleteMsg("实验", self.deleteData);
            };
            /**
             * 合并单元格
             * @param planID 考试计划编号
             */
            testplan.prototype.getWorkFieldrowspan = function (planID) {
                var self = testplanself;
                var totalCount = 0;
                self.list.forEach(function (item) {
                    if (item.PlanID == planID) {
                        totalCount += 1;
                    }
                });
                return totalCount;
            };
            /**
             * 延长考试时间
             * @param experimentID 考试名称id
             */
            testplan.prototype.timeClick = function (experimentID) {
                Dialog.Iframe("延长时间", 600, 460, 'extensionoftime.html?isAll=1&experimentID=' + experimentID);
            };
            /**
             * 考试监控
             * @param experimentID 考试名称id
             */
            testplan.prototype.vexamineeClick = function (experimentID) {
                window.location.href = 'examineemonitor.html?experimentID=' + experimentID;
            };
            /**
             * 添加
             */
            testplan.prototype.add = function () {
                window.location.href = 'testplanadd.html';
            };
            /**
             * 编辑
             */
            testplan.prototype.edit = function (id) {
                window.location.href = 'testplanadd.html?planID=' + id;
            };
            /**
             * 查看
             */
            testplan.prototype.view = function (id) {
                //  window.location.href = 'testplanview.html?planID=' + id;
                window.location.href = 'testdetail.html?experimentID=' + id;
            };
            return testplan;
        }(ap.core.page));
        admin.testplan = testplan;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var testplanself = new allpassdcsc.admin.testplan("../workers/testplanbll.js");
