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
        var lbselect = /** @class */ (function (_super) {
            __extends(lbselect, _super);
            //实体查询条件
            function lbselect(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.openPlannType = parseInt(new ap.scripts.common.acbbcommon().getQueryString("openPlannType"));
                /* 查询条件 */
                _this.seachEntity = {
                    taskDataID: loginEntity.taskDataID,
                    experimentID: loginEntity.experimentID,
                    openPlannType: _this.openPlannType
                };
                _this.saveEntity = {
                    taskDataID: loginEntity.taskDataID,
                    experimentID: loginEntity.experimentID,
                    openPlannType: _this.openPlannType,
                    basicOpenPlanID: '',
                };
                _this.ChooseBasicOpenPlanID = '';
                _this.openPlanEntityList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            lbselect.prototype.initAtInteractive = function () {
                var self = lbselectself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            lbselect.prototype.renderData = function () {
                var self = lbselectself;
                self.action("/getOpenPlanInfoOne/seachEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            lbselect.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            lbselect.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*根据学生ID查询信息*/
            lbselect.prototype.on_getOpenPlanInfoOne = function (data) {
                var self = lbselectself;
                self.openPlanEntityList = data;
                self.ChooseBasicOpenPlanID = self.openPlanEntityList[0].ChooseBasicOpenPlanID;
            };
            lbselect.prototype.ChangeBasicOpenPlanID = function (basicOpenPlanID) {
                var self = lbselectself;
                self.ChooseBasicOpenPlanID = basicOpenPlanID;
            };
            /*关闭窗体*/
            lbselect.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            lbselect.prototype.save = function () {
                var self = lbselectself;
                if (!self.ChooseBasicOpenPlanID) {
                    Dialog.Alert("请选择" + ap.common.commonenum.OpenPlannType[self.openPlannType], 8);
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.basicOpenPlanID = self.ChooseBasicOpenPlanID;
                self.action("/saveOpenPlanInfo/saveEntity");
            };
            lbselect.prototype.on_saveOpenPlanInfo = function (data) {
                var self = lbselectself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    commonFunction.Delay1000(function () {
                        var optionContent = self.getOptionContent(self.ChooseBasicOpenPlanID);
                        window.parent.lblanself.setOpenPlanInfo(self.openPlannType, self.ChooseBasicOpenPlanID, optionContent);
                        self.cancelBut();
                    });
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            lbselect.prototype.getOptionContent = function (basicOpenPlanID) {
                var self = lbselectself;
                var OptionContent = '';
                self.openPlanEntityList.forEach(function (item) {
                    if (item.BasicOpenPlanID == basicOpenPlanID) {
                        OptionContent = item.OptionContent;
                    }
                });
                return OptionContent;
            };
            return lbselect;
        }(ap.core.page));
        live.lbselect = lbselect;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var lbselectself = new allpasshve.live.lbselect("../workers/livebll.js");
