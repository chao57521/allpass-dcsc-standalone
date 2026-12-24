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
** 创建日期: 2022-09-11
** 描 述: 批量编辑出价
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editpcoffer = /** @class */ (function (_super) {
            __extends(editpcoffer, _super);
            function editpcoffer(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isTip = false;
                _this.offer = "";
                _this.offer1 = "";
                _this.offer2 = "";
                _this.radioIndex = 0;
                _this.isSave = false;
                _this.datatype = new ap.scripts.common.acbbcommon().getQueryString("Type");
                _this.kind = new ap.scripts.common.acbbcommon().getQueryString("kind");
                _this.promotionkeywordsID = new ap.scripts.common.acbbcommon().getQueryString("PromokeywordsID");
                _this.keywordsData = {
                    KeyName: "",
                    Offer: "",
                    Home: 0,
                    Four: 0,
                    Five: 0,
                    After: 0
                };
                _this.Qua = "";
                _this.QualityScoreInfo = "";
                _this.saveEntity = {
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    DataType: 0,
                    EditType: 1,
                    PromokeywordsID: "",
                    EquipType: "",
                    Offer: 0,
                    MatchType: 0,
                    QualityScore: 0
                };
                _this.QualityScore = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editpcoffer.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            editpcoffer.prototype.renderData = function () {
                var self = this;
                self.action("/getPromotionKeyWordsInfo/" + self.promotionkeywordsID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editpcoffer.prototype.initAtComplete = function () {
                var self = editpcofferself;
            };
            /*初始化动态数据*/
            editpcoffer.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 关键词出价回调
             * @param data
             */
            editpcoffer.prototype.on_getPromotionKeyWordsInfo = function (data) {
                var self = editpcofferself;
                if (data != null) {
                    self.keywordsData.KeyName = data.KeyName;
                    // 1是pc 2是移动
                    if (self.kind == "1") {
                        self.keywordsData.Offer = data.PcOffer != 0 ? data.PcOffer < 0.05 ? 0.05 : data.PcOffer < 99.99 ? data.PcOffer : 99.99 : data.PcOffer;
                        self.keywordsData.Home = data.PcHome;
                        self.keywordsData.Four = data.PcFour;
                        self.keywordsData.Five = data.PcFive;
                        self.keywordsData.After = data.PcAfter;
                    }
                    else {
                        self.keywordsData.Offer = data.MbOffer != 0 ? data.MbOffer < 0.05 ? 0.05 : data.MbOffer < 99.99 ? data.MbOffer : 99.99 : data.MbOffer;
                        self.keywordsData.Home = data.MbHome;
                        self.keywordsData.Four = data.MbSeven;
                        self.keywordsData.Five = data.MbTen;
                        self.keywordsData.After = data.MbSixteen;
                    }
                    self.Qua = data.Qua;
                    if (self.kind == "1") {
                        self.QualityScoreInfo = data.QualityScorePC;
                    }
                    else if (self.kind == "2") {
                        self.QualityScoreInfo = data.QualityScore;
                    }
                }
            };
            /**
            * 监听input变化
            */
            editpcoffer.prototype.handleOffer = function () {
                var self = this;
                var validOffer = Number(self.offer);
                if (validOffer < 0.05 || validOffer > 99.99) {
                    self.isTip = true;
                }
                else {
                    self.isTip = false;
                }
            };
            /**
             * 单选出价
             * @param index
             */
            editpcoffer.prototype.radioClick = function (index) {
                var self = editpcofferself;
                if (index != 5) {
                    if (self.offer != "") {
                        if ((Number(self.offer) > 0 && Number(self.offer) < 0.05) || Number(self.offer) > 99.99) {
                            self.radioIndex = 5;
                        }
                        else {
                            self.offer = "";
                            self.radioIndex = index;
                        }
                    }
                    else {
                        self.radioIndex = index;
                    }
                    commonFunction.removeAllDomTips();
                }
                else {
                    self.radioIndex = index;
                }
                commonFunction.removeAllDomTips();
            };
            /**
             * 按钮取消
             */
            editpcoffer.prototype.cancelBut = function () {
                setTimeout(function () {
                    window.parent.promomanageself.getKeyWordData();
                    window.parent.Dialog.Close();
                }, 10);
            };
            /**
             * 保存按钮
             * @returns
             */
            editpcoffer.prototype.saveBut = function () {
                var self = editpcofferself;
                if (self.radioIndex == 0) {
                    Dialog.Alert("请选择出价", 8);
                    return;
                }
                //if (!$(".m-formbox").validate()) {
                if (!$("#checkDiv").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.PromokeywordsID = self.promotionkeywordsID;
                self.saveEntity.EquipType = self.kind;
                self.saveEntity.DataType = Number(self.datatype);
                switch (self.radioIndex) {
                    case 1:
                        self.saveEntity.Offer = Number(self.keywordsData.Home);
                        break;
                    case 2:
                        self.saveEntity.Offer = Number(self.keywordsData.Four);
                        break;
                    case 3:
                        self.saveEntity.Offer = Number(self.keywordsData.Five);
                        break;
                    case 4:
                        self.saveEntity.Offer = Number(self.keywordsData.After);
                        break;
                    case 5:
                        self.saveEntity.Offer = Number(self.offer);
                        break;
                }
                if (self.QualityScore == "") {
                    self.saveEntity.QualityScore = 0;
                }
                else {
                    self.saveEntity.QualityScore = parseFloat(self.QualityScore);
                }
                self.action("/updatePromotionKeyWords/saveEntity");
            };
            /**
             * 更新回调
             * @param data
             */
            editpcoffer.prototype.on_updatePromotionKeyWords = function (data) {
                var self = editpcofferself;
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
            return editpcoffer;
        }(ap.core.page));
        onlinestore.editpcoffer = editpcoffer;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var editpcofferself = new AllpassHVE.onlinestore.editpcoffer("../workers/onlinepromotionbll.js");
