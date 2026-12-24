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
** 创建日期: 2022年08月18日 15时56分
** 描 述:    任务书管理-编辑
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var taskedit = /** @class */ (function (_super) {
            __extends(taskedit, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function taskedit(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.index = new ap.scripts.common.acbbcommon().getQueryString("index");
                _this.taskID = new ap.scripts.common.acbbcommon().getQueryString("taskID");
                //保存实体
                _this.saveEntity = {
                    TaskID: _this.taskID,
                    TaskBackground: "",
                    TaskRequirement: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            taskedit.prototype.initAtInteractive = function () {
                var self = this;
                self.butCancel = new ap.ui.widget.button("btnCancel");
                self.butSave = new ap.ui.widget.button("btnSave");
                self.hidBackGroud = new ap.ui.widget.input("hidBackGroud");
                self.hidRequired = new ap.ui.widget.input("hidRequired");
            };
            /*初始化静态数据*/
            taskedit.prototype.renderData = function () {
                var self = taskeditself;
                self.editBackgroud = commonFunction.initkindeditorNoImage("#txtBackgroud", self.backgroudblur);
                self.editRequired = commonFunction.initkindeditorNoImage("#txtRequired", self.requiredblur);
                var pTaskList = (window.parent && window.parent !== window && window.parent.tasklistself && window.parent.tasklistself.taskList) || [];
                var idx = parseInt(self.index);
                if (isNaN(idx) || idx < 0) { idx = 0; }
                var obj = pTaskList[idx] || {
                    TaskBackground: "<p>本次实训以“赣南脐橙”网店运营为背景，学生需在模拟电商平台完成店铺开设、商品上架、营销推广、订单处理、客户服务及数据分析等全流程任务。</p>",
                    TaskRequirement: "<p>请根据任务背景与各技能模块要求，依次完成商品管理、营销策划、推广投放、直播运营、短视频制作、物流与售后处理等操作，并确保数据真实完整、操作规范合理。</p>"
                };
                self.editBackgroud.html(obj.TaskBackground || "");
                self.editRequired.html(obj.TaskRequirement || "");
                self.hidBackGroud.value = obj.TaskBackground || "";
                self.hidRequired.value = obj.TaskRequirement || "";
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            taskedit.prototype.initAtComplete = function () {
                var self = this;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            taskedit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 富文本失去焦点回调
             * @param e
             */
            taskedit.prototype.backgroudblur = function (e) {
                taskeditself.hidBackGroud.value = taskeditself.editBackgroud.html();
                Vue.nextTick(function () {
                    $("#hidBackGroud").validate();
                });
            };
            /**
             * 富文本失去焦点回调
             * @param e
             */
            taskedit.prototype.requiredblur = function (e) {
                taskeditself.hidRequired.value = taskeditself.editRequired.html();
                Vue.nextTick(function () {
                    $("#hidBackGroud").validate();
                });
            };
            /**
             * 关闭窗体
             */
            taskedit.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 保存
             */
            taskedit.prototype.btnSave = function () {
                var self = taskeditself;
                if (!$("#m-tableform").validate()) {
                    return;
                }
                var obj = window.parent.tasklistself.taskList[this.index];
                obj.TaskBackground = taskeditself.editBackgroud.html();
                obj.TaskRequirement = taskeditself.editRequired.html();
                self.saveEntity.TaskBackground = taskeditself.editBackgroud.html();
                self.saveEntity.TaskRequirement = taskeditself.editRequired.html();
                self.action("/updateTaskBackGroundInfo/saveEntity");
            };
            /**
             * 保存回调
             * @param data 保存结果
             */
            taskedit.prototype.on_updateTaskBackGroundInfo = function (data) {
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.Dialog.Close();
                    }, 500);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.result, 5);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return taskedit;
        }(ap.core.page));
        admin.taskedit = taskedit;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var taskeditself = new allpasshve.admin.taskedit("../workers/taskbll.js");
