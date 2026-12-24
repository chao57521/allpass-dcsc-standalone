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
** 创建日期: 2022-09-15
** 描 述: 修改关键词匹配方式
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editmatch = /** @class */ (function (_super) {
            __extends(editmatch, _super);
            function editmatch(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.radioIndex = 0;
                _this.isSave = false;
                _this.promokeywordsID = new ap.scripts.common.acbbcommon().getQueryString("PromokeywordsID");
                _this.datatype = new ap.scripts.common.acbbcommon().getQueryString("Type");
                _this.saveEntity = {
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    DataType: 0,
                    EditType: 2,
                    PromokeywordsID: "",
                    EquipType: "0",
                    Offer: 0,
                    MatchType: 0
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editmatch.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            editmatch.prototype.renderData = function () {
                var self = this;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editmatch.prototype.initAtComplete = function () {
                var self = editmatchself;
            };
            /*初始化动态数据*/
            editmatch.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 单选
             * @param index
             */
            editmatch.prototype.radioClick = function (index) {
                var self = editmatchself;
                self.radioIndex = index;
                self.saveEntity.MatchType = index;
            };
            /**
             * 取消
             */
            editmatch.prototype.cancelBut = function () {
                setTimeout(function () {
                    window.parent.promomanageself.getKeyWordData();
                    window.parent.Dialog.Close();
                }, 10);
            };
            /**
             * 保存
             * @returns
             */
            editmatch.prototype.saveBut = function () {
                var self = editmatchself;
                if (self.radioIndex == 0) {
                    Dialog.Alert("请选择匹配方式！", -1);
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.PromokeywordsID = self.promokeywordsID;
                self.saveEntity.DataType = Number(self.datatype);
                self.action("/updatePromotionKeyWords/saveEntity");
            };
            /**
             * 保存回调
             * @param data
             */
            editmatch.prototype.on_updatePromotionKeyWords = function (data) {
                var self = editmatchself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.promomanageself.getKeyWordData();
                        window.parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            return editmatch;
        }(ap.core.page));
        onlinestore.editmatch = editmatch;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var editmatchself = new AllpassHVE.onlinestore.editmatch("../workers/onlinepromotionbll.js");
