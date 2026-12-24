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
** 创建人:   ls
** 创建日期: 2022年08月31日 13:48
** 描 述: 管理员-成绩管理-列表
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var scoremanage = /** @class */ (function (_super) {
            __extends(scoremanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function scoremanage(businessName) {
                var _this = _super.call(this, businessName, '') || this;
                //考试技能模块
                _this.skillsModuleArray = new ap.common.commonjson().skillsModuleArray;
                //考试计划
                _this.planName = "";
                _this.isRender = false;
                //考试计划列表
                _this.testlist = [];
                /**
                 * 查询实体
                 */
                _this.searchEntity = {
                    planName: "",
                    planStatus: { isVue: true, refid: "selPlanStatus", key: "value" },
                    examinerStatus: { isVue: true, refid: "selExaminerStatus", key: "value" },
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 10,
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            scoremanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
                self.selPlanStatus = new ap.ui.widget.select("selPlanStatus");
                self.selExaminerStatus = new ap.ui.widget.select("selExaminerStatus");
            };
            /**
             * 初始化静态数据
             */
            scoremanage.prototype.renderData = function () {
                var self = scoremanageself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.成绩管理;
                //状态
                self.selPlanStatus.options = new ap.common.commonjson().planStatusAll;
                self.selPlanStatus.text = self.selPlanStatus.options[0].text;
                self.selPlanStatus.value = self.selPlanStatus.options[0].value;
                self.selExaminerStatus.options = [{ value: 0, text: "请选择评分状态" },
                    { value: 1, text: "已评分" },
                    { value: 2, text: "未评分" }];
                self.selExaminerStatus.text = self.selExaminerStatus.options[0].text;
                self.selExaminerStatus.value = self.selExaminerStatus.options[0].value;
                self.pager.callback = function () {
                    self.action("/getPlanPageList/searchEntity/");
                    // self.action("/getExaminerExaminationPlanPageList/searchEntity")
                };
                self.search();
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            scoremanage.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            scoremanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 执行查询
             */
            scoremanage.prototype.search = function () {
                var self = scoremanageself;
                self.searchEntity.planName = self.planName;
                self.pager.currentPage = 1;
                self.action("/getPlanPageList/searchEntity/");
                // self.action("/getExaminerExaminationPlanPageList/searchEntity")
            };
            /**
            * 查询结束回调函数
            * @param data
            */
            scoremanage.prototype.on_getExaminerExaminationPlanPageList = function (data) {
                var self = scoremanageself;
                // commonFunction.costPagers(self.table, self.pager, data);
                self.testlist = data.Items;
                self.pager.pageCount = data.TotalPageCount;
                self.pager.pageTotalNum = data.TotalNum;
                self.isRender = true;
                // this.table.operateClick = function (index, value, event) {
                //     var experimentID = self.getValue("table", "tabledata")[index].ExperimentID;
                //     var planID = self.getValue("table", "tabledata")[index].PlanID;
                //     if (value == "score") {
                //         window.location.href = "score.html?experimentID=" + experimentID + "&planID=" + planID;
                //     }
                //     if (value == 'view') {
                //         window.location.href = "score.html?experimentID=" + experimentID + "&planID=" + planID;
                //     }
                // };
            };
            /**
             * 查询结束回调函数
             * @param data 考试计划列表信息
             */
            scoremanage.prototype.on_getPlanPageList = function (data) {
                var self = scoremanageself;
                self.testlist = data.Items;
                self.pager.pageCount = data.TotalPageCount;
                self.pager.pageTotalNum = data.TotalNum;
                self.isRender = true;
                self.testlist.forEach(function (item, index) {
                    if (index != self.testlist.length - 1) {
                        if (item.PlanStatus != 3) {
                            if (item.PlanID == self.testlist[index + 1].PlanID) {
                                if (item.ExperimentStatus == 3 || self.testlist[index + 1].ExperimentStatus == 3) {
                                    item.OperateStatus = 3;
                                }
                                else {
                                    item.OperateStatus = item.ExperimentStatus;
                                }
                            }
                            else {
                                item.OperateStatus = item.ExperimentStatus;
                            }
                        }
                        else {
                            item.OperateStatus = item.ExperimentStatus;
                        }
                    }
                    else {
                        item.OperateStatus = item.PlanStatus;
                    }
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
            /**
             * 查看成绩
             * @param planID 考试计划
             */
            scoremanage.prototype.btnView = function (planID) {
                window.location.href = 'studentscore.html?planID=' + planID;
            };
            /**
             * 查看分析
             * @param planID 考试计划
             */
            scoremanage.prototype.btnViewAnalysis = function (planID) {
                window.open('testanalysisview.html?planID=' + planID, '_blank');
            };
            /**
             * 查看评分
             * @param planID
             * @param experimentID
             */
            scoremanage.prototype.btnViewScore = function (planID, experimentID) {
                window.location.href = "score.html?experimentID=" + experimentID + "&planID=" + planID;
            };
            /**
             * 合并单元格
             * @param planID 考试计划编号
             */
            scoremanage.prototype.getWorkFieldrowspan = function (planID) {
                var self = scoremanageself;
                var totalCount = 0;
                self.testlist.forEach(function (item) {
                    if (item.PlanID == planID) {
                        totalCount += 1;
                    }
                });
                return totalCount;
            };
            return scoremanage;
        }(ap.core.page));
        admin.scoremanage = scoremanage;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var scoremanageself = new allpassdcsc.admin.scoremanage("../workers/testplanbll.js");
