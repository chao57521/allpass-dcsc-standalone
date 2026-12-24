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
** 创建日期: 20220309
** 描 述: 直播规划与定位
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var storepromoplan = /** @class */ (function (_super) {
            __extends(storepromoplan, _super);
            function storepromoplan(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.promotionTargetList = [];
                _this.onsiteFreeList = [];
                _this.onsitePayList = [];
                _this.outsiteFreeList = [];
                _this.outsitePayList = [];
                _this.lawList = [];
                _this.onsiteAnaysisList = [];
                _this.outsiteAnaysisList = [];
                _this.onsiteAnaysisListFree = [];
                _this.outsiteAnaysisListFree = [];
                _this.onsiteBuget = "0";
                _this.outsiteBuget = "0";
                _this.searchEntity = {
                    experimentID: loginentity.experimentID,
                    taskDataID: loginentity.taskDataID
                };
                _this.saveEntity = {
                    PromotionTarget: "",
                    OnsiteFree: "",
                    OnsitePay: "",
                    OnsiteBuget: 0,
                    OutsiteFree: "",
                    OutsitePay: "",
                    OutsiteBuget: 0,
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                _this.lawEntity = {
                    LawID: "",
                    UserContent: "",
                    ExperimentID: loginentity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            storepromoplan.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            storepromoplan.prototype.renderData = function () {
                var self = storepromoplanself;
                self.rightsidebar.taskSort = ap.common.commonenum.StoreplanTaskName.网店营销策划方案;
                self.promotionTargetList = commonFunction.enumToOptions(ap.common.commonenum.PromotionTarget, "");
                self.onsiteFreeList = commonFunction.enumToOptions(ap.common.commonenum.FreeInPromotionWay, "");
                self.onsitePayList = commonFunction.enumToOptions(ap.common.commonenum.PayInPromotionWay, "");
                self.outsiteFreeList = commonFunction.enumToOptions(ap.common.commonenum.FreeOutPromotionWay, "");
                self.outsitePayList = commonFunction.enumToOptions(ap.common.commonenum.PayOutPromotionWay, "");
                self.action("/getPromotionStrategyInfo/searchEntity");
            };
            /**
             * 查询结束回调函数
             * @param data
             */
            storepromoplan.prototype.on_getPromotionStrategyInfo = function (data) {
                var self = storepromoplanself;
                if (data.Table != null && data.Table.length > 0) {
                    var objPromotion = data.Table[0];
                    self.saveEntity.PromotionTarget = objPromotion.PromotionTarget + ",";
                    self.saveEntity.OnsiteBuget = objPromotion.OnsiteBuget;
                    self.saveEntity.OnsiteFree = objPromotion.OnsiteFree + ",";
                    self.saveEntity.OnsitePay = objPromotion.OnsitePay + ",";
                    self.saveEntity.OutsiteBuget = objPromotion.OutsiteBuget;
                    self.saveEntity.OutsiteFree = objPromotion.OutsiteFree + ",";
                    self.saveEntity.OutsitePay = objPromotion.OutsitePay + ",";
                    self.onsiteBuget = objPromotion.OnsiteBuget;
                    self.outsiteBuget = objPromotion.OutsiteBuget;
                }
                // self.lawList = data.Table1;
                // self.lawList.forEach((x, index) => {
                //     let sizearr = [];
                //     let guaranteList = [{ value: '', text: "请选择" }];
                //     JSON.parse(x.LawOption).forEach((options, row) => {
                //         let guaranteoption = {
                //             value: row + 1,
                //             text: options,
                //             content: options.length > 15 ? options.substring(0, 13) + "..." : options
                //         }
                //         sizearr.push(options.length + 2);
                //         guaranteList.push(guaranteoption)
                //     });
                //     x.GuaranteoptionList = guaranteList;
                //     var size = Math.max.apply(null, sizearr) * 14;
                //     x.UserContent=(x.UserContent=='请选择'?'':x.UserContent);
                //     let redvalue = '<input id="guant' + index + '" type="text" value="' + x.UserContent + '" class="f-mgl10"  style="width:' + size + 'px" readonly>'
                //     x.LawContent = x.LawContent.replace('（）', redvalue);
                // })
                if (data.Table2 != null && data.Table2.length > 0) {
                    self.onsiteAnaysisList = JSON.parse(data.Table2[0].OnsiteInfo);
                    self.outsiteAnaysisList = JSON.parse(data.Table2[0].OutSiteInfo);
                    self.onsiteAnaysisListFree = JSON.parse(data.Table2[0].OnsiteInfoFree);
                    self.outsiteAnaysisListFree = JSON.parse(data.Table2[0].OutSiteInfoFree);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            storepromoplan.prototype.initAtComplete = function () {
                var self = storepromoplanself;
            };
            /*初始化动态数据*/
            storepromoplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 复选框选中/取消
            * @param titleName 字段
            * @param index 值
            */
            storepromoplan.prototype.btnCheck = function (titleName, value) {
                var self = storepromoplanself;
                self.saveEntity[titleName] = commonFunction.getMultipleChoiceResult(self.saveEntity[titleName], value);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 下拉选项绑定
             * @param lawOption
             */
            storepromoplan.prototype.bindLawOption = function (lawOption) {
                return JSON.parse(lawOption);
            };
            /**
             * 下拉选项内容过长，截取
             * @param lawContent
             */
            storepromoplan.prototype.bindContentSplit = function (lawContent) {
                if (lawContent.length > 15) {
                    return;
                }
            };
            /**
            * 推广实施保障下拉选择
            * @param $event 事件
            * @param index 数据索引
            */
            storepromoplan.prototype.btnPromoGuaranteSelected = function ($event, index) {
                debugger;
                var self = this;
                var selectedIndex = $event.currentTarget.options.selectedIndex;
                var value = self.lawList[index].GuaranteoptionList[selectedIndex].text;
                document.getElementById("guant" + index).value = value;
                self.lawList[index].UserContent = value;
                self.lawEntity.LawID = self.lawList[index].LawID;
                self.lawEntity.UserContent = value;
                self.action("/updateGuaranteLawsInfo/lawEntity");
            };
            /**
             * 推广实施保障下拉选择-回调
             * @param data
             */
            storepromoplan.prototype.on_updateGuaranteLawsInfo = function (data) {
            };
            /**
             * 保存
             */
            storepromoplan.prototype.btnSave = function () {
                var self = storepromoplanself;
                if (!$("#tbForm").validate()) {
                    return false;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.OnsiteBuget = parseFloat(self.onsiteBuget);
                    self.saveEntity.OutsiteBuget = parseFloat(self.outsiteBuget);
                    self.action("/updatePromotionInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            storepromoplan.prototype.on_updatePromotionInfo = function (data) {
                var self = storepromoplanself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "proposalwrite.html";
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 站内推广-付费渠道情报分析
             */
            storepromoplan.prototype.btnOnsite = function () {
                Dialog.Iframe("渠道情报分析", 800, 300, 'channelonanalysis.html');
            };
            /**
             * 站内推广-免费渠道情报分析
             */
            storepromoplan.prototype.btnFreeOnsite = function () {
                Dialog.Iframe("渠道情报分析", 800, 300, 'channelonanalysisfree.html?type=1');
            };
            /**
             * 站外推广-付费渠道情报分析
             */
            storepromoplan.prototype.btnOutsite = function () {
                Dialog.Iframe("渠道情报分析", 800, 300, 'channeloutanalysis.html');
            };
            storepromoplan.prototype.btnFreeOutsite = function () {
                Dialog.Iframe("渠道情报分析", 800, 300, 'channelonanalysisfree.html?type=2');
            };
            return storepromoplan;
        }(ap.core.page));
        marketplan.storepromoplan = storepromoplan;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var storepromoplanself = new allpasshve.marketplan.storepromoplan("../workers/marketplanbll.js");
