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
** 创建日期: 2022年08月24日 15时07分
** 描 述: 管理员
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var studentsystemscoredetail = /** @class */ (function (_super) {
            __extends(studentsystemscoredetail, _super);
            //实体查询条件
            function studentsystemscoredetail(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.studentID = new ap.scripts.common.acbbcommon().getQueryString("studentID");
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                _this.skillsModule = new ap.scripts.common.acbbcommon().getQueryString("skillsModule");
                _this.systemScoreList = [];
                _this.judgeScoreList = [];
                //查询实体
                _this.searchEntity = {
                    studentID: _this.studentID,
                    experimentID: _this.experimentID,
                    skillModule: _this.skillsModule
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            studentsystemscoredetail.prototype.initAtInteractive = function () {
                var self = studentsystemscoredetailself;
            };
            /**
             * 初始化静态数据
             */
            studentsystemscoredetail.prototype.renderData = function () {
                var self = studentsystemscoredetailself;
                self.action("/getStudentSystemJudgeScoreDetail/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            studentsystemscoredetail.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            studentsystemscoredetail.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            studentsystemscoredetail.prototype.on_getStudentSystemJudgeScoreDetail = function (data) {
                var self = studentsystemscoredetailself;
                self.systemScoreList = data.SystemScoreListDetail;
                self.judgeScoreList = data.JudgeScoreListDetail;
            };
            /**
             * 綁定功能
             * @param key 功能key
             * @returns 根据key获取值
             */
            studentsystemscoredetail.prototype.bindFunction = function (key) {
                var self = studentsystemscoredetailself;
                switch (parseInt(self.skillsModule)) {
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
                        return ap.common.commonenum.SalesFunctionName[key];
                        break;
                }
            };
            /**
             * 綁定子功能
             * @param key 子功能key
             * @returns 根据key获取值
             */
            studentsystemscoredetail.prototype.bindSubFunction = function (key) {
                var self = studentsystemscoredetailself;
                switch (parseInt(self.skillsModule)) {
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
                        return ap.common.commonenum.SalesSubFunctionName[key];
                        break;
                }
            };
            /**
             * 合并单元格
             * @param functionName 功能序号
             */
            studentsystemscoredetail.prototype.getWorkFieldrowspan = function (functionName) {
                var self = studentsystemscoredetailself;
                var totalCount = 0;
                self.systemScoreList.forEach(function (item) {
                    if (item.FunctionName == functionName) {
                        totalCount += 1;
                    }
                });
                return totalCount;
            };
            /**
             * 关闭窗体
             */
            studentsystemscoredetail.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            return studentsystemscoredetail;
        }(ap.core.page));
        teacher.studentsystemscoredetail = studentsystemscoredetail;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var studentsystemscoredetailself = new allpassdcsc.teacher.studentsystemscoredetail("../../teacher/workers/scorebll.js");
