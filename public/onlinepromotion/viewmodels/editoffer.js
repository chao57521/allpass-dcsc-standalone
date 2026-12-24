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
** 创建日期: 2022-09-13 10:18
** 描 述: 单个关键词出价编辑
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editoffer = /** @class */ (function (_super) {
            __extends(editoffer, _super);
            function editoffer(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.promokeywordsID = new ap.scripts.common.acbbcommon().getQueryString("PromokeywordsID");
                _this.datatype = new ap.scripts.common.acbbcommon().getQueryString("Type");
                _this.isSave = false;
                _this.isTip = false;
                _this.offer = '';
                _this.offer1 = '';
                _this.offer2 = '';
                _this.isSelPort = false;
                _this.radioIndex = 0;
                _this.ports = [
                    { id: 1, port: "PC端", isSel: false },
                    { id: 2, port: "移动端", isSel: false },
                ];
                _this.saveEntity = {
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    DataType: 0,
                    EquipType: "",
                    PromokeywordsID: "",
                    OfferType: 0,
                    OfferSelect: 1,
                    Offer: 0.0,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editoffer.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                self.adjustOffer = new ap.ui.widget.select("adjustOffer");
                self.adjustOffer2 = new ap.ui.widget.select("adjustOffer2");
            };
            /*初始化静态数据*/
            editoffer.prototype.renderData = function () {
                var self = this;
                self.adjustOffer.options = [
                    { value: "1", text: "提高" },
                    { value: "2", text: "降低" }
                ];
                self.adjustOffer.text = "提高";
                self.adjustOffer.value = "1";
                self.adjustOffer2.options = [
                    { value: "1", text: "提高" },
                    { value: "2", text: "降低" }
                ];
                self.adjustOffer2.text = "提高";
                self.adjustOffer2.value = "1";
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editoffer.prototype.initAtComplete = function () {
                var self = editofferself;
            };
            /*初始化动态数据*/
            editoffer.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消
             */
            editoffer.prototype.cancelBut = function () {
                setTimeout(function () {
                    window.parent.promomanageself.getKeyWordData();
                    window.parent.Dialog.Close();
                }, 10);
            };
            /**
             * 单选出价
             * @param index
             */
            editoffer.prototype.radioClick = function (index) {
                var self = editofferself;
                switch (index) {
                    case 1:
                        self.offer1 = "";
                        self.offer2 = "";
                        break;
                    case 2:
                        self.offer = "";
                        self.offer2 = "";
                        break;
                    case 3:
                        self.offer = "";
                        self.offer1 = "";
                        break;
                }
                commonFunction.removeAllDomTips();
                self.radioIndex = index;
                self.saveEntity.OfferType = Number(index);
            };
            /**
             * 保存
             */
            editoffer.prototype.saveBut = function () {
                var self = editofferself;
                if (!$(".m-formbox").validate()) {
                    return false;
                }
                self.saveEntity.EquipType = self.ports.filter(function (x) { return x.isSel == true; }).map(function (p) { return p.id; }).join(",");
                if (self.saveEntity.EquipType == "") {
                    Dialog.Alert("请选择出价端口！", -1);
                    return;
                }
                if (self.saveEntity.OfferType == 0) {
                    Dialog.Alert("请选择出价类型！", -1);
                    return;
                }
                self.saveEntity.PromokeywordsID = self.promokeywordsID;
                self.saveEntity.DataType = Number(self.datatype);
                if (self.saveEntity.OfferType == 1) {
                    self.saveEntity.Offer = Number(self.offer);
                }
                else if (self.saveEntity.OfferType == 2) {
                    self.saveEntity.OfferSelect = Number(self.adjustOffer.value);
                    self.saveEntity.Offer = Number(self.offer1);
                }
                else if (self.saveEntity.OfferType == 3) {
                    self.saveEntity.OfferSelect = Number(self.adjustOffer2.value);
                    self.saveEntity.Offer = Number(self.offer2);
                }
                if (self.saveEntity.Offer == 0) {
                    Dialog.Alert("价格不能为空！", -1);
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.action("/batchUpdatePromotionKeyWordsOffer/saveEntity");
            };
            /**
             * 保存回调
             * @param data
             */
            editoffer.prototype.on_batchUpdatePromotionKeyWordsOffer = function (data) {
                var self = editofferself;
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
            /**
             * 监听input变化
             */
            editoffer.prototype.handleOffer = function (index) {
                var self = editofferself;
                switch (index) {
                    case 1:
                        var validOffer = self.offer;
                        if (Number(validOffer) < 0.05 || Number(validOffer) > 99.99) {
                            self.isTip = true;
                        }
                        else {
                            self.isTip = false;
                        }
                        self.saveEntity.Offer = Number(self.offer);
                        break;
                    case 2:
                        self.saveEntity.Offer = Number(self.offer1);
                        break;
                    case 3:
                        self.saveEntity.Offer = Number(self.offer2);
                        break;
                }
            };
            /**
             * 选择端口
             * @param index
             */
            editoffer.prototype.SelProtClick = function (index) {
                var self = editofferself;
                self.ports[index].isSel = !self.ports[index].isSel;
            };
            return editoffer;
        }(ap.core.page));
        onlinestore.editoffer = editoffer;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var editofferself = new AllpassHVE.onlinestore.editoffer("../workers/onlinepromotionbll.js");
