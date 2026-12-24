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
** 创建日期: 2022年09月13日 11时57分
** 描 述:    直播营销-直播策划-选择
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var liveselect = /** @class */ (function (_super) {
            __extends(liveselect, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function liveselect(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.liveType = 1;
                _this.processType = new ap.scripts.common.acbbcommon().getQueryString("processType");
                _this.liveProcessID = new ap.scripts.common.acbbcommon().getQueryString("liveProcessID");
                _this.index = new ap.scripts.common.acbbcommon().getQueryString("index");
                _this.designPlanList = [];
                _this.contentIntroduce = "";
                _this.duration = "";
                //是否保存
                _this.isSave = true;
                //查询实体
                _this.searchEntity = {
                    liveProcessID: _this.liveProcessID,
                    experimentID: loginEntity.experimentID
                };
                //保存实体
                _this.saveEntity = {
                    ProcessPlanID: acbbTips.GetValue("EmptyGUID"),
                    LiveProcessID: _this.liveProcessID,
                    ProcessType: parseInt(_this.processType),
                    Duration: 0,
                    ContentIntroduce: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            liveselect.prototype.initAtInteractive = function () {
                var self = liveselectself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            liveselect.prototype.renderData = function () {
                var self = liveselectself;
                self.action("/getLiveDesignList/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            liveselect.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            liveselect.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 根据题目获取选项查询回调
             * @param data
             */
            liveselect.prototype.on_getLiveDesignList = function (data) {
                var self = liveselectself;
                self.designPlanList = data;
                self.designPlanList.forEach(function (item) {
                    if (item.DesignContent == item.ContentIntroduce) {
                        self.contentIntroduce = item.DesignContent;
                        self.duration = item.Duration;
                    }
                });
            };
            /**
             * 选中
             * @param index 选项索引
             */
            liveselect.prototype.btnLiveContent = function (index) {
                var self = liveselectself;
                self.contentIntroduce = self.designPlanList[index].DesignContent;
                Vue.nextTick(function () {
                    $("#divContentIntroduce").validate();
                });
            };
            /**
             * 保存
             */
            liveselect.prototype.btnSave = function () {
                var self = liveselectself;
                var flag = true;
                if (!$("#divDuration").validate()) {
                    flag = false;
                }
                if (!$("#divContentIntroduce").validate()) {
                    flag = false;
                }
                if (flag) {
                    self.isSave = false;
                    self.saveEntity.Duration = parseInt(self.duration);
                    self.saveEntity.ContentIntroduce = self.contentIntroduce;
                    self.action("/updateLivePlanInfo/saveEntity");
                }
            };
            /**
             * 关闭窗体
             */
            liveselect.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 保存回调
             * @param data
             */
            liveselect.prototype.on_updateLivePlanInfo = function (data) {
                var self = liveselectself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent["liveplanself"].liveDesignList[self.index].ContentIntroduce = self.contentIntroduce;
                        window.parent["liveplanself"].liveDesignList[self.index].Duration = self.duration;
                        self.btnCancel();
                    }, 500);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return liveselect;
        }(ap.core.page));
        live.liveselect = liveselect;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var liveselectself = new allpasshve.live.liveselect("../workers/livebll.js");
