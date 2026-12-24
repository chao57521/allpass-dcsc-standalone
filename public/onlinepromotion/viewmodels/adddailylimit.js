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
** 创建人: 崔学全
** 创建日期: 2022-09-02
** 描 述: 投放平台
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var adddailylimit = /** @class */ (function (_super) {
            __extends(adddailylimit, _super);
            function adddailylimit(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isPlatFlowShow = false;
                _this.isSave = false;
                _this.MarketDescribeRequest = {
                    ModuleName: 1,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.saveEntity = {
                    PlanName: "商品推广计划",
                    LimitType: 0,
                    LimitQuota: ""
                };
                _this.limitQuota = '';
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            adddailylimit.prototype.initAtInteractive = function () {
                var self = adddailylimitself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            adddailylimit.prototype.renderData = function () {
                var self = adddailylimitself;
                self.action("/getOnlinePlanDBInfo/" + loginEntity.experimentID);
            };
            /**
             * 查询回调
             * @param data
             */
            adddailylimit.prototype.on_getOnlinePlanDBInfo = function (data) {
                var self = adddailylimitself;
                if (data != null && data != "") {
                    self.saveEntity.LimitType = data.LimitType;
                    if (self.saveEntity.LimitType == 2) {
                        self.limitQuota = data.LimitQuota;
                    }
                }
            };
            /**
             * 按钮取消
             */
            adddailylimit.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            adddailylimit.prototype.initAtComplete = function () {
                var self = adddailylimitself;
            };
            /*初始化动态数据*/
            adddailylimit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 保存事件
             * @returns
             */
            adddailylimit.prototype.btnSave = function () {
                var self = adddailylimitself;
                if (!$("#ap-tableform").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.LimitQuota = self.limitQuota == "" ? "0" : self.limitQuota;
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                self.action("/updateOnlinePlanBasic/MarketDescribeRequest");
            };
            /**
             * 限额
             * @param index
             */
            adddailylimit.prototype.btnLimit = function (index) {
                var self = adddailylimitself;
                self.saveEntity.LimitType = index;
                self.limitQuota = '';
                Vue.nextTick(function () {
                    $("#hidetargetSpan").validate();
                });
                if (index == 1) {
                    commonFunction.removeDomTipsByID("limitId");
                }
            };
            /**
             * 更新投放平台回调
             * @param data
             */
            adddailylimit.prototype.on_updateOnlinePlanBasic = function (data) {
                var self = adddailylimitself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    window.parent.promoplanandunitself.setStatus(4);
                    setTimeout(function () {
                        self.btnCancel();
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return adddailylimit;
        }(ap.core.page));
        onlinestore.adddailylimit = adddailylimit;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var adddailylimitself = new AllpassHVE.onlinestore.adddailylimit("../workers/onlinepromotionbll.js");
