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
** 创建日期: 2018年5月3日 09时00分
** 描 述: 班级管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var base;
    (function (base) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var jobskill = /** @class */ (function (_super) {
            __extends(jobskill, _super);
            /**
            * 构造函数
            * @param businessName
            */
            function jobskill(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.moduleList = [
                    { ModuleName: "网店运营", SubModuleList: ["农产品电商运营", "跨境电商运营"], ModuleImg: "p-wdyy.png", experimentID: "82B8BB0C-0D80-41A5-82B0-12E7649816E7", className: "green" },
                    { ModuleName: "网店推广", SubModuleList: ["网店推广", "网店营销策划方案"], ModuleImg: "p-wdtg.png", experimentID: "7E9EB945-894A-4613-A34F-1C504B2CB068", className: "pink" },
                    { ModuleName: "新媒体营销", SubModuleList: ["软文营销", "短视频营销", "直播营销", "新媒体营销", "直播销售"], ModuleImg: "p-xmtyx.png", experimentID: "6E3BD455-3177-4653-B12F-A9593819BF62", className: "purple" },
                    { ModuleName: "客服与物流", SubModuleList: ["客户服务与管理", "电子商务物流"], ModuleImg: "p-khfw.png", experimentID: "B7D971D7-9044-44A8-BCC1-533546E3C9A1", className: "blue" },
                    { ModuleName: "网店美工", SubModuleList: ["商品描述模板设计"], ModuleImg: "p-wdmg.png", experimentID: "8ebb1adb-87bd-45c8-b478-9b350a14d432", className: "yellow" }
                ];
                return _this;
            }
            /**
            * 页面开始交互 用于注册初始化Vue组件
            */
            jobskill.prototype.initAtInteractive = function () {
                var self = jobskillself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
            };
            /**
             * 初始化静态数据
             */
            jobskill.prototype.renderData = function () {
                var self = jobskillself;
                loginEntity.experimentType = ap.common.commonenum.experimentType.练习模式;
                // ap.scripts.common.loginentity.instance.setLoginEntity(loginEntity);
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            jobskill.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            jobskill.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 进入练习
             * @param index
             */
            jobskill.prototype.btnEnterPractice = function (index) {
                var self = jobskillself;
                // loginEntity.experimentID = acbbBasicConfig.practice_ExperimentID;
                loginEntity.experimentID = self.moduleList[index].experimentID;
                loginEntity.experimentType = ap.common.commonenum.experimentType.练习模式;
                ap.scripts.common.loginentity.instance.setLoginEntity(loginEntity);
                setTimeout(function () {
                    window.location.href = "../../base/views/mypractice.html";
                }, 100);
            };
            return jobskill;
        }(ap.core.page));
        base.jobskill = jobskill;
    })(base = allpassdcsc.base || (allpassdcsc.base = {}));
})(allpassdcsc || (allpassdcsc = {}));
var jobskillself = new allpassdcsc.base.jobskill("../workers/taskbll.js");
