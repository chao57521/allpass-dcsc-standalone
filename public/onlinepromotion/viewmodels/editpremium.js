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
** 创建人:  崔学全
** 创建日期: 2022-09-13 17:40
** 描 述: 修改溢价
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editpremium = /** @class */ (function (_super) {
            __extends(editpremium, _super);
            function editpremium(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.Premium = "";
                _this.isSave = false;
                _this.promoSelectedCrowdsID = new ap.scripts.common.acbbcommon().getQueryString("PromoSelectedCrowdsID");
                _this.protype = new ap.scripts.common.acbbcommon().getQueryString("Type");
                _this.saveEntity = {
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    SelectedCrowdsID: "",
                    Premium: 0,
                    type: Number(_this.protype)
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editpremium.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            editpremium.prototype.renderData = function () {
                var self = this;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editpremium.prototype.initAtComplete = function () {
                var self = editpremiumself;
            };
            /*初始化动态数据*/
            editpremium.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 按钮取消
             */
            editpremium.prototype.cancelBut = function () {
                setTimeout(function () {
                    window.parent.promomanageself.getSelectedCrowdsData();
                    window.parent.Dialog.Close();
                }, 10);
            };
            /**
             * 保存
             * @returns
             */
            editpremium.prototype.saveBut = function () {
                var self = editpremiumself;
                if (!$(".m-formbox").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.SelectedCrowdsID = self.promoSelectedCrowdsID;
                self.saveEntity.Premium = Number(self.Premium);
                self.action("/updatePromotionSelectedCrowds/saveEntity");
            };
            /**
             * 更新回调
             * @param data
             */
            editpremium.prototype.on_updatePromotionSelectedCrowds = function (data) {
                var self = editpremiumself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.promomanageself.getSelectedCrowdsData();
                        window.parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            return editpremium;
        }(ap.core.page));
        onlinestore.editpremium = editpremium;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var editpremiumself = new AllpassHVE.onlinestore.editpremium("../workers/onlinepromotionbll.js");
