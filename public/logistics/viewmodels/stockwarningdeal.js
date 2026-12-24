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
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var logistics;
    (function (logistics) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var stockwarningdeal = /** @class */ (function (_super) {
            __extends(stockwarningdeal, _super);
            function stockwarningdeal(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.status = 1;
                _this.isSave = false;
                _this.warningGoodID = new ap.scripts.common.acbbcommon().getQueryString("warningGoodID");
                _this.goodsNum = "";
                _this.presellDay = "";
                _this.expectedDay = loginEntity.basicData.ExpectedDay;
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    warningGoodID: _this.warningGoodID
                };
                _this.saveEntity = {
                    WarningID: acbbTips.GetValue("EmptyGUID"),
                    WarningGoodID: _this.warningGoodID,
                    GoodsNum: 0,
                    PromotionWay: "",
                    GoodStatus: "",
                    PresellDay: 0,
                    ExpectedDay: _this.expectedDay,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            stockwarningdeal.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            stockwarningdeal.prototype.renderData = function () {
                var self = this;
                self.action("/getWaringInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            stockwarningdeal.prototype.initAtComplete = function () {
                var self = stockwarningdealself;
            };
            /*初始化动态数据*/
            stockwarningdeal.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            stockwarningdeal.prototype.on_getWaringInfo = function (data) {
                var self = stockwarningdealself;
                if (data != null && data != "") {
                    self.saveEntity = data;
                    if (self.saveEntity.GoodStatus == "下架") {
                        self.presellDay = "";
                    }
                    else {
                        self.presellDay = (self.saveEntity.PresellDay == 0 ? '' : self.saveEntity.PresellDay);
                    }
                    self.goodsNum = (self.saveEntity.GoodsNum == 0 ? '' : self.saveEntity.GoodsNum);
                }
            };
            /**
            * 单选选择
            * @param tag
            * @param index
            */
            stockwarningdeal.prototype.btnRadio = function (tag, index) {
                var self = stockwarningdealself;
                self.saveEntity[tag] = index;
                if (tag == "GoodStatus") {
                    commonFunction.removeAllDomTipsByID("divGoodStatus", 1);
                }
                // Vue.nextTick(function () {
                //     ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                // });
            };
            /**
               * 取消
               */
            stockwarningdeal.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            stockwarningdeal.prototype.btnConfirm = function () {
                var self = stockwarningdealself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if ((self.goodsNum == "" || self.goodsNum == 0)
                    && (self.saveEntity.PromotionWay == 0 || self.saveEntity.PromotionWay == "")
                    && (self.saveEntity.GoodStatus == "" || self.saveEntity.GoodStatus == 0)) {
                    Dialog.Alert("请至少进行一种措施处理", 8);
                    return;
                }
                if (self.goodsNum == "") {
                    self.saveEntity.GoodsNum = 0;
                }
                else {
                    self.saveEntity.GoodsNum = parseInt(self.goodsNum);
                }
                if (self.saveEntity.GoodStatus == "下架") {
                    self.saveEntity.PresellDay = 0;
                }
                else {
                    if (self.presellDay == "") {
                        self.saveEntity.PresellDay = 0;
                    }
                    else {
                        self.saveEntity.PresellDay = parseInt(self.presellDay);
                    }
                }
                self.action("/updateWaringInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            stockwarningdeal.prototype.on_updateWaringInfo = function (data) {
                var self = stockwarningdealself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["inventorywaringself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            stockwarningdeal.prototype.radioClick = function (index) {
                var self = stockwarningdealself;
                self.status = index;
            };
            return stockwarningdeal;
        }(ap.core.page));
        logistics.stockwarningdeal = stockwarningdeal;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var stockwarningdealself = new allpassdcsc.logistics.stockwarningdeal("../workers/logisticwarehousebll.js");
