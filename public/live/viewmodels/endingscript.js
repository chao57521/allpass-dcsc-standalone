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
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var endingscript = /** @class */ (function (_super) {
            __extends(endingscript, _super);
            //实体查询条件
            function endingscript(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.liveType = -1;
                _this.list = [];
                _this.isSave = false;
                /* 查询条件 */
                _this.seachEntity = {
                    taskDataID: loginEntity.taskDataID,
                    experimentID: loginEntity.experimentID
                };
                _this.ClosingScript = [];
                _this.EndScriptID = '';
                _this.saveEntity = {
                    taskDataID: loginEntity.taskDataID,
                    experimentID: loginEntity.experimentID,
                    EndScriptID: '',
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            endingscript.prototype.initAtInteractive = function () {
                var self = endingscriptself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            endingscript.prototype.renderData = function () {
                var self = endingscriptself;
                self.action("/getPlanEndInfo/seachEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            endingscript.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            endingscript.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*根据学生ID查询信息*/
            endingscript.prototype.on_getPlanEndInfo = function (data) {
                var self = endingscriptself;
                self.ClosingScript = data.ClosingScript;
                if (data.PlanEndEntity) {
                    self.EndScriptID = data.PlanEndEntity.EndScriptID;
                }
            };
            endingscript.prototype.ChangeClosingScript = function (BasicPlanEndID) {
                var self = endingscriptself;
                self.EndScriptID = BasicPlanEndID;
            };
            /*保存学生信息*/
            endingscript.prototype.save = function () {
                var self = endingscriptself;
                if (!self.EndScriptID) {
                    Dialog.Alert("请选择结尾话术", 8);
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.EndScriptID = self.EndScriptID;
                self.action("/SavePlanEndScriptInfo/saveEntity");
            };
            /*编辑学生信息回调*/
            endingscript.prototype.on_SavePlanEndScriptInfo = function (data) {
                var self = endingscriptself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    commonFunction.Delay1000(function () {
                        var endContent = self.getEndContent(self.EndScriptID);
                        window.parent.lblanself.setEndContent(self.EndScriptID, endContent);
                        self.cancelBut();
                    });
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            endingscript.prototype.getEndContent = function (endScriptID) {
                var self = endingscriptself;
                var EndContent = '';
                self.ClosingScript.forEach(function (item) {
                    if (item.BasicPlanEndID == endScriptID) {
                        EndContent = item.EndContent;
                    }
                });
                return EndContent;
            };
            /*关闭窗体*/
            endingscript.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            return endingscript;
        }(ap.core.page));
        live.endingscript = endingscript;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var endingscriptself = new allpasshve.live.endingscript("../workers/livebll.js");
