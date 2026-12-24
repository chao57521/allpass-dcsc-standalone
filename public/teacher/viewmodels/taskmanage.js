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
** 创建日期: 2022年08月18日 10时36分
** 描 述:    任务管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var taskmanage = /** @class */ (function (_super) {
            __extends(taskmanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function taskmanage(businessName) {
                var _this = _super.call(this, businessName, '/getSkillModule/') || this;
                _this.skillModuleList = [];
                //文件地址前缀
                _this.commonImagUrl = commonFunction.getOss_base_file_url();
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            taskmanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
            };
            /**
             * 初始化静态数据
             */
            taskmanage.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.任务查看;
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            taskmanage.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            taskmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询结束回调函数
             * @param data
             */
            taskmanage.prototype.on_getSkillModule = function (data) {
                var self = taskmanageteacherself;
                self.skillModuleList = data;
            };
            /**
             * 绑定模块名称
             * @param keyModule 模块Key
             * @returns 枚举文本值
             */
            taskmanage.prototype.bindSkillModuleName = function (keyModule) {
                return ap.common.commonenum.SkillsModule[keyModule];
            };
            /**
             * 任务
             * @param keyModule 模块Key
             */
            taskmanage.prototype.btnTask = function (keyModule) {
                window.location.href = "tasklist.html?skillModule=" + keyModule;
            };
            /**
             * 数据
             * @param keyModule 模块Key
             */
            taskmanage.prototype.btnData = function (keyModule) {
                if (keyModule == ap.common.commonenum.SkillsModule.客户服务与管理) {
                    window.location.href = "customermanage.html";
                }
                else if (keyModule == ap.common.commonenum.SkillsModule.直播营销) {
                    window.location.href = "livemarketmanage.html";
                }
                else if (keyModule == ap.common.commonenum.SkillsModule.网店营销策划方案) {
                    window.location.href = "marketingplan.html";
                }
            };
            return taskmanage;
        }(ap.core.page));
        teacher.taskmanage = taskmanage;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var taskmanageteacherself = new allpassdcsc.teacher.taskmanage("../workers/taskbll.js");
