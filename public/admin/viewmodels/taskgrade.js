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
** 创建人:   刘淑
** 创建日期: 2022年08月18日 10时53分
** 描 述:    任务书管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var taskgrade = /** @class */ (function (_super) {
            __extends(taskgrade, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function taskgrade(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.skillModule = new ap.scripts.common.acbbcommon().getQueryString("skillModule");
                //左侧系统评分
                _this.systemScoreList = [];
                //右侧专家评分项
                _this.judgeScoreList = [];
                //任务资源列表
                _this.taskSourceTypeList = [];
                //系统得分
                _this.systemScore = 0;
                //评委得分
                _this.judgeScore = 0;
                //当前模块名称
                _this.moduleName = "";
                //任务书查询实体
                _this.searchEnity = {
                    skillsModule: _this.skillModule
                };
                //保存实体
                _this.saveEntity = {
                    JudgeInfo: ""
                };
                //文件地址
                _this.officeUrl = acbbBasicConfig.GetPluginValueVideo("officeread");
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            taskgrade.prototype.initAtInteractive = function () {
                var self = this;
                self.butSave = new ap.ui.widget.button("butSave");
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /**
             * 初始化静态数据
             */
            taskgrade.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.任务查看;
                self.moduleName = ap.common.commonenum.SkillsModule[self.skillModule];
                self.taskSourceTypeList = commonFunction.enumArrayValue(ap.common.commonenum.TaskSourceType, "", 0);
                self.action('/getSystemScoreFunctionList/searchEnity');
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            taskgrade.prototype.initAtComplete = function () {
                var self = this;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            taskgrade.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取系统设置评分列表-回调
             * @param data
             */
            taskgrade.prototype.on_getSystemScoreFunctionList = function (data) {
                var self = taskgradeself;
                self.systemScoreList = data;
                self.action("/getJudgeScoreSetList/searchEnity");
            };
            /**
             * 根据技能模块获取评委打分项-回调
             * @param data
             */
            taskgrade.prototype.on_getJudgeScoreSetList = function (data) {
                var self = taskgradeself;
                self.judgeScoreList = data;
                if (self.judgeScoreList.length <= 0) {
                    self.judgeScoreList.push({
                        ScoreSetID: commonFunction.newGuid(),
                        SkillsModule: self.skillModule,
                        ScoreTitle: "",
                        ScoreDetail: "",
                        Score: "",
                        SortNumber: self.judgeScoreList.length + 1
                    });
                }
                else {
                    self.judgeScoreList.forEach(function (item) {
                        if (item.Score != "" && item.Score != 0) {
                            self.judgeScore += parseInt(item.Score);
                        }
                    });
                }
            };
            /**
             * 计算评委打分总分
             */
            taskgrade.prototype.bindJudgeScore = function () {
                var self = taskgradeself;
                self.judgeScore = 0;
                self.judgeScoreList.forEach(function (item) {
                    if (item.Score != "" && item.Score != 0) {
                        self.judgeScore += parseInt(item.Score);
                    }
                });
            };
            /**
             * 綁定功能
             * @param key 功能key
             * @returns 根据key获取值
             */
            taskgrade.prototype.bindFunction = function (key) {
                var self = taskgradeself;
                switch (parseInt(self.skillModule)) {
                    case ap.common.commonenum.SkillsModule.商品描述模板设计:
                        return ap.common.commonenum.CommodityDescribeFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.软文营销:
                        return ap.common.commonenum.SoftMarketFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店推广:
                        return ap.common.commonenum.OnlinePromotionFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.客户服务与管理:
                        return ap.common.commonenum.CustomerFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.新媒体营销:
                        return ap.common.commonenum.NewMediaFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播营销:
                        return ap.common.commonenum.LiveCastFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店营销策划方案:
                        return ap.common.commonenum.StorePlanFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.短视频营销:
                        return ap.common.commonenum.VideoPlanFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.农产品电商运营:
                        return ap.common.commonenum.RuralFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.跨境电商运营:
                        return ap.common.commonenum.CrossStoreFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.电子商务物流:
                        return ap.common.commonenum.LogisticFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播销售:
                        return ap.common.commonenum.LogisticFunctionName[key];
                        break;
                }
            };
            /**
             * 綁定子功能
             * @param key 子功能key
             * @returns 根据key获取值
             */
            taskgrade.prototype.bindSubFunction = function (key) {
                var self = taskgradeself;
                switch (parseInt(self.skillModule)) {
                    case ap.common.commonenum.SkillsModule.商品描述模板设计:
                        return ap.common.commonenum.CommodityDescribeSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.软文营销:
                        return ap.common.commonenum.SoftMarketSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店推广:
                        return ap.common.commonenum.OnlinePromotionSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.客户服务与管理:
                        return ap.common.commonenum.CustomerSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.新媒体营销:
                        return ap.common.commonenum.NewMediaSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播营销:
                        return ap.common.commonenum.LiveCastSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店营销策划方案:
                        return ap.common.commonenum.StorePlanSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.短视频营销:
                        return ap.common.commonenum.VideoPlanSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.农产品电商运营:
                        return ap.common.commonenum.RuralSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.跨境电商运营:
                        return ap.common.commonenum.CrossStoreSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.电子商务物流:
                        return ap.common.commonenum.LogisticSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播销售:
                        return ap.common.commonenum.LogisticSubFunctionName[key];
                        break;
                }
            };
            /**
             * 转换标签成数组
             * @param labels 标签集合
             * 标签列表
             */
            taskgrade.prototype.bindLabel = function (labels) {
                if (labels != '' && labels != null) {
                    return labels.split(',');
                }
            };
            /**
             * 新增指标
             */
            taskgrade.prototype.btnNewIndex = function () {
                var self = taskgradeself;
                self.judgeScoreList.push({
                    ScoreSetID: commonFunction.newGuid(),
                    SkillsModule: self.skillModule,
                    ScoreTitle: "",
                    ScoreDetail: "",
                    Score: "",
                    SortNumber: self.judgeScoreList.length + 1,
                    LabelNames: ""
                });
            };
            /**
             * 删除评分指标
             * @param index 评分索引
             */
            taskgrade.prototype.btnDel = function (index) {
                var self = taskgradeself;
                self.judgeScoreList.splice(index, 1);
                self.bindJudgeScore();
            };
            /**
             * 保存
             */
            taskgrade.prototype.btnSave = function () {
                var self = taskgradeself;
                if (!$("#markerbox").validate()) {
                    return;
                }
                if (self.judgeScore != 100) {
                    Dialog.Alert("总分必须100分", 8);
                    return;
                }
                self.saveEntity.JudgeInfo = JSON.stringify(self.judgeScoreList);
                self.action("/updateJudgeScoreInfo/saveEntity");
            };
            /**
             * 保存回调
             * @param data 返回结果
             */
            taskgrade.prototype.on_updateJudgeScoreInfo = function (data) {
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 页面跳转
             * @param index 页面索引
             */
            taskgrade.prototype.btnGotoUrl = function (index) {
                if (index == 1) {
                    window.location.href = "tasklist.html?skillModule=" + taskgradeself.skillModule;
                }
                else {
                    window.location.href = "taskgrade.html?skillModule=" + taskgradeself.skillModule;
                }
            };
            return taskgrade;
        }(ap.core.page));
        admin.taskgrade = taskgrade;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var taskgradeself = new allpasshve.admin.taskgrade("../workers/taskbll.js");
