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
 ** 创建日期: 2022年08月24日
 ** 描 述: 管理员
 **-----------------------------------------------------------------
 ******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editmarketingplan = /** @class */ (function (_super) {
            __extends(editmarketingplan, _super);
            //实体查询条件
            function editmarketingplan(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.channelId = new ap.scripts.common.acbbcommon().getQueryString("channelId");
                _this.channelInfo = {
                    PromotionChannelsID: '',
                    PromotionChannelsName: '',
                    PromoteFeatures: '',
                    IsBuilt: 0
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editmarketingplan.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            editmarketingplan.prototype.renderData = function () {
                if (this.channelId != '')
                    this.action("/getMarketingPlanInfo/" + this.channelId);
            };
            /*推广编辑查询回调*/
            editmarketingplan.prototype.on_getMarketingPlanInfo = function (data) {
                this.channelInfo = data[0];
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editmarketingplan.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            editmarketingplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*关闭窗体*/
            editmarketingplan.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            editmarketingplan.prototype.save = function () {
                var self = editMarketingPlanSelf;
                if (!$(".m-formbox").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                this.action("/updateMarketingPlan/channelInfo");
            };
            editmarketingplan.prototype.on_updateMarketingPlan = function (data) {
                var _this = this;
                if (data.flag == 1) {
                    Dialog.Alert("保存成功！", 1);
                    parent.marketingPlanSelf.srcTgChannge();
                    setTimeout(function () {
                        _this.cancelBut();
                    }, 1000);
                }
                else if (data.flag == -1) {
                    Dialog.Alert("推广渠道名称已存在！", -1);
                }
                else if (data.flag == -2) {
                    Dialog.Alert("保存失败！", -1);
                }
            };
            return editmarketingplan;
        }(ap.core.page));
        admin.editmarketingplan = editmarketingplan;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var editMarketingPlanSelf = new allpasshve.admin.editmarketingplan("../workers/marketingplanbll.js");
