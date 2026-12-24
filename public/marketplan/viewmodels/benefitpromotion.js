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
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var benefitpromotion = /** @class */ (function (_super) {
            __extends(benefitpromotion, _super);
            function benefitpromotion(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.promoList = [];
                // private selPlatWay: ap.ui.widget.select;
                _this.promoType = 0; //选择促销类型
                _this.platType = 0; //选择平台活动
                _this.index = new ap.scripts.common.acbbcommon().getQueryString("index");
                _this.subindex = new ap.scripts.common.acbbcommon().getQueryString("subindex");
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.benefitID = new ap.scripts.common.acbbcommon().getQueryString("benefitID");
                _this.isSave = false;
                _this.activityType = "店铺活动";
                _this.activityTypeList = [];
                _this.shopActivityWay = "";
                _this.platActivityWay = "";
                //店铺活动
                _this.shopActivityList = [];
                //平台活动
                _this.platActivityList = [];
                //活动方式
                _this.activityWay = "";
                //================优惠券==============
                //优惠券-类型
                _this.couponType = "代金券";
                //使用条件
                _this.userCondition = "";
                _this.couponamount = "";
                //优惠金额
                _this.couponvalue = "";
                //优惠折扣
                _this.coupondiscount = "";
                //================满减================
                _this.fullReduceType = "满额减";
                //满额减使用条件和优惠金额
                _this.reduceCondition = "";
                _this.reduceamount = "";
                //满件减使用条件和优惠金额
                _this.fullpieceCondition = "";
                _this.fullpieceamount = "";
                //==============满送赠品===============
                _this.fullSendType = "满额送"; //满送
                _this.fullSendamount = "";
                _this.fullSendCondition = "";
                //==============限时折扣===============
                _this.eventdiscounts = ""; //活动折扣
                //================返现=================
                _this.redpackets = ""; //返现红包
                //================买送================
                _this.buysend = ""; //买送
                //==============预售活动===============
                _this.downPayment = "";
                _this.balanceTimeLimit = "";
                //==============跨店满减===============
                _this.spendingEnough = "";
                _this.derate = "";
                //==============超级红包===============
                _this.superPacket = "";
                _this.actType = -1;
                _this.searchEntity = {
                    BenefitID: _this.benefitID
                };
                _this.searchProductEntity = {
                    ProductID: _this.productID,
                    ExperimentID: loginentity.experimentID
                };
                //保存实体
                _this.saveEntity = {
                    BenefitID: _this.benefitID,
                    ProductID: _this.productID,
                    PromotionBenefit: "",
                    PromotionBenefitInfo: "",
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                //考试时间
                _this.examTime = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            benefitpromotion.prototype.initAtInteractive = function () {
                var self = benefitpromotionself;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                self.selActivityWay = new ap.ui.widget.select("selActivityWay");
                // self.selPlatWay = new ap.ui.widget.select("selPlatWay");
            };
            /*初始化静态数据*/
            benefitpromotion.prototype.renderData = function () {
                var self = benefitpromotionself;
                // let parentObj = parent["promotiondesignself"].productList[parseInt(self.index)];
                // self.productID = parentObj.ProductID;
                // self.benefitList = parentObj.BenefitList;
                // self.benefitInfoList = parentObj.BenefitInfoList;
                self.shopActivityList = [
                    { value: 1, text: "优惠券" },
                    { value: 2, text: "满减" },
                    { value: 3, text: "满送赠品" },
                    { value: 4, text: "限时折扣" },
                    { value: 5, text: "返现" },
                    { value: 6, text: "买送" }
                ];
                self.platActivityList = [
                    { value: 1, text: "预售活动" },
                    { value: 2, text: "跨店满减" },
                    { value: 3, text: "超级红包" }
                ];
                // self.selPlatWay.text = "请选择";
                self.activityTypeList = commonFunction.enumArrayValue(ap.common.commonenum.ActivityType, "", 0);
                //  self.action("/getMarketProductInfo/searchEntity");
                self.action("/getBenefitPointInfo/searchEntity");
            };
            /**
            * 查询回调
            * @param data
            */
            benefitpromotion.prototype.on_getBenefitPointInfo = function (data) {
                var self = benefitpromotionself;
                if (data != null && data != "") {
                    if (data.PromotionBenefit != null && data.PromotionBenefit != "") {
                        // let benefitList = JSON.parse(data.PromotionBenefit);
                        var objBenefit = JSON.parse(data.PromotionBenefit);
                        if (objBenefit != null) {
                            self.activityType = objBenefit.ActivityType;
                            self.activityWay = objBenefit.ActivityWay;
                            self.selActivityWay.text = self.activityWay;
                            if (self.activityType == "店铺活动") {
                                self.selActivityWay.options = self.shopActivityList;
                                switch (self.activityWay) {
                                    case '优惠券':
                                        self.couponType = objBenefit.CouponType;
                                        self.userCondition = objBenefit.UserCondition;
                                        if (self.couponType == '代金券') {
                                            self.couponvalue = objBenefit.ConponInfo;
                                        }
                                        else {
                                            self.coupondiscount = objBenefit.ConponInfo;
                                        }
                                        if (self.userCondition == "满额") {
                                            self.couponamount = objBenefit.Couponamount;
                                        }
                                        break;
                                    case '满减':
                                        self.fullReduceType = objBenefit.FullReduceType;
                                        if (self.fullReduceType == '满额减') {
                                            self.reduceCondition = objBenefit.ReduceCondition;
                                            self.reduceamount = objBenefit.Couponamount;
                                        }
                                        else {
                                            self.fullpieceCondition = objBenefit.ReduceCondition;
                                            self.fullpieceamount = objBenefit.Couponamount;
                                        }
                                        break;
                                    case '满送赠品':
                                        self.fullSendType = objBenefit.FullSendType;
                                        if (self.fullSendType == '满额送') {
                                            self.fullSendamount = objBenefit.FullFreebies;
                                        }
                                        else {
                                            self.fullSendCondition = objBenefit.FullFreebies;
                                        }
                                        break;
                                    case '限时折扣':
                                        self.eventdiscounts = objBenefit.Eventdiscounts;
                                        break;
                                    case '返现':
                                        self.redpackets = objBenefit.Redpackets;
                                        break;
                                    case '买送':
                                        self.buysend = objBenefit.Buysend;
                                        break;
                                }
                            }
                            else {
                                self.selActivityWay.options = self.platActivityList;
                                switch (self.activityWay) {
                                    case '预售活动':
                                        self.downPayment = objBenefit.DownPayment;
                                        self.balanceTimeLimit = objBenefit.BalanceTimeLimit;
                                        break;
                                    case '跨店满减':
                                        self.spendingEnough = objBenefit.SpendingEnough;
                                        self.derate = objBenefit.Derate;
                                        break;
                                    case '超级红包':
                                        self.superPacket = objBenefit.SuperPacket;
                                        break;
                                }
                            }
                        }
                    }
                    else {
                        self.selActivityWay.options = self.shopActivityList;
                        self.selActivityWay.text = "请选择";
                    }
                }
                else {
                    self.selActivityWay.options = self.shopActivityList;
                    self.selActivityWay.text = "请选择";
                }
                self.action("/GetExamTime/" + loginentity.experimentID);
            };
            /**
             * 获取考试时间
             * @param data
             */
            benefitpromotion.prototype.on_GetExamTime = function (data) {
                var self = benefitpromotionself;
                if (data != null && data != "") {
                    self.examTime = data.ExperimentTime;
                }
            };
            //平台活动
            benefitpromotion.prototype.selPlatWayClick = function () {
                var self = benefitpromotionself;
                self.platType = self.selPlatWay.value;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            benefitpromotion.prototype.initAtComplete = function () {
                var self = benefitpromotionself;
            };
            /*初始化动态数据*/
            benefitpromotion.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            benefitpromotion.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
            * 单选框选择-活动类型
            */
            benefitpromotion.prototype.btnRadio = function (tag, value) {
                var self = benefitpromotionself;
                self.activityType = value;
                if (value == "平台活动") {
                    self.selActivityWay.options = self.platActivityList;
                }
                else {
                    self.selActivityWay.options = self.shopActivityList;
                }
                $("#selActivityWay .scroll-list")[0].style.top = "0px";
                // this.$el.querySelector(".scroll-list").style.top = ((this._top / this.max * (this.h - this.H)) >> 0) + "px";
                self.selActivityWay.text = "请选择";
                self.activityWay = "";
                commonFunction.removeAllDomTips();
            };
            /**
             * 活动方式
             */
            benefitpromotion.prototype.btnActivityWay = function () {
                var self = benefitpromotionself;
                self.activityWay = self.selActivityWay.text;
                commonFunction.removeAllDomTips();
                Vue.nextTick(function () {
                    $("#hidActivityWay").validate();
                });
            };
            /**
             * 选择优惠券
             * @param value
             * @param type 1-类型 ，2-使用条件
             */
            benefitpromotion.prototype.btnCoupon = function (value, type) {
                var self = benefitpromotionself;
                if (type == 1) {
                    if (value != self.couponType) {
                        self.coupondiscount = "";
                        self.couponvalue = "";
                    }
                    self.couponType = value;
                }
                else {
                    self.userCondition = value;
                    if (value == "不限制") {
                        self.couponamount = "";
                    }
                }
                commonFunction.removeAllDomTips();
            };
            /**
             * 满减
             * @param value
             */
            benefitpromotion.prototype.btnFullReduce = function (value) {
                var self = benefitpromotionself;
                if (value != self.fullReduceType) {
                    self.reduceCondition = "";
                    self.reduceamount = "";
                    self.fullpieceCondition = "";
                    self.fullpieceamount = "";
                }
                self.fullReduceType = value;
                commonFunction.removeAllDomTips();
            };
            //满送
            benefitpromotion.prototype.fullSendClick = function (index) {
                var self = benefitpromotionself;
                self.fullSendType = index;
                commonFunction.removeAllDomTips();
            };
            //活动类型
            benefitpromotion.prototype.actClick = function (index) {
                var self = benefitpromotionself;
                self.actType = index;
            };
            /**
             * 确定
             */
            benefitpromotion.prototype.btnComfirm = function () {
                var self = benefitpromotionself;
                if (!$("#tbform").validate()) {
                    return false;
                }
                var objActivity = {};
                var contentInfo = "【" + self.activityType.replace('活动', '') + "】";
                if (self.activityType == "店铺活动") {
                    switch (self.activityWay) {
                        case '优惠券':
                            if (self.couponType == '代金券' && self.userCondition == "满额") {
                                if (parseFloat(self.couponamount) <= parseFloat(self.couponvalue)) {
                                    Dialog.Alert("优惠金额应小于满减金额", 8);
                                    return;
                                }
                            }
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                CouponType: self.couponType,
                                UserCondition: self.userCondition,
                                Couponamount: self.couponamount,
                                ConponInfo: self.couponType == '代金券' ? self.couponvalue : self.coupondiscount,
                            };
                            contentInfo += self.couponType + " ";
                            if (self.userCondition == "不限制") {
                                contentInfo += "不限制使用条件";
                            }
                            else {
                                contentInfo += "满" + self.couponamount + '元';
                            }
                            contentInfo += (self.couponType == '代金券' ? '减' + self.couponvalue + '元' : '打' + self.coupondiscount + '折');
                            break;
                        case '满减':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                FullReduceType: self.fullReduceType,
                                ReduceCondition: self.fullReduceType == '满额减' ? self.reduceCondition : self.fullpieceCondition,
                                Couponamount: self.fullReduceType == '满额减' ? self.reduceamount : self.fullpieceamount
                            };
                            if (self.fullReduceType == '满额减') {
                                if (parseFloat(self.reduceCondition) <= parseFloat(self.reduceamount)) {
                                    Dialog.Alert("优惠金额应小于满减金额", 8);
                                    return;
                                }
                            }
                            contentInfo += self.fullReduceType + (self.fullReduceType == "满额减" ? ' 满' + self.reduceCondition + '元减' + self.reduceamount + '元' : ' 满' + self.fullpieceCondition + '件打' + self.fullpieceamount + '折');
                            break;
                        case '满送赠品':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                FullSendType: self.fullSendType,
                                FullFreebies: self.fullSendType == '满额送' ? self.fullSendamount : self.fullSendCondition
                            };
                            contentInfo += self.fullSendType + (self.fullSendType == "满额送" ? ' 满' + self.fullSendamount + '元可送赠品' : ' 满' + self.fullSendCondition + '件可送赠品');
                            break;
                        case '限时折扣':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                Eventdiscounts: self.eventdiscounts
                            };
                            contentInfo += self.activityWay + " 活动折扣" + self.eventdiscounts + "折";
                            break;
                        case '返现':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                Redpackets: self.redpackets
                            };
                            contentInfo += self.activityWay + " 拍下返" + self.redpackets + "元红包";
                            break;
                        case '买送':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                Buysend: self.buysend
                            };
                            contentInfo += self.activityWay + " 满" + self.buysend + "件送1件";
                            break;
                    }
                }
                else {
                    switch (self.activityWay) {
                        case '预售活动':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                DownPayment: self.downPayment,
                                BalanceTimeLimit: self.balanceTimeLimit
                            };
                            contentInfo += '预售活动' + " 预付定金" + self.downPayment + "元 尾款时限" + self.balanceTimeLimit + "天";
                            break;
                        case '跨店满减':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                SpendingEnough: self.spendingEnough,
                                Derate: self.derate
                            };
                            contentInfo += self.activityWay + " 满" + self.spendingEnough + "元减" + self.derate + "元";
                            if (parseFloat(self.spendingEnough) <= parseFloat(self.derate)) {
                                Dialog.Alert("满元金额必须大于减元金额", 8);
                                return;
                            }
                            break;
                        case '超级红包':
                            objActivity = {
                                ActivityType: self.activityType,
                                ActivityWay: self.activityWay,
                                SuperPacket: self.superPacket
                            };
                            contentInfo += self.activityWay + " 满" + self.superPacket + "元可用红包抵扣";
                            break;
                    }
                }
                //新增一个利益点
                // if (self.subindex == "-1") {
                //     self.benefitList.push(objActivity);
                //     self.benefitInfoList.push(contentInfo);
                // } else {
                //     //编辑
                //     // self.benefitList[self.subindex] = JSON.parse(JSON.stringify(objActivity));
                //     self.benefitList[self.subindex] = objActivity;
                //     self.benefitInfoList[self.subindex] = contentInfo;
                // }
                self.saveEntity.PromotionBenefitInfo = contentInfo;
                self.saveEntity.PromotionBenefit = JSON.stringify(objActivity);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateBenefitPointInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            benefitpromotion.prototype.on_updateBenefitPointInfo = function (data) {
                var self = benefitpromotionself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    // parent["promotiondesignself"].reLoad();
                    self.action("/getBenefitList/searchProductEntity");
                }
                else {
                    Dialog.AlertTime(data.ErrorMessage, 8, 2000);
                }
            };
            benefitpromotion.prototype.on_getBenefitList = function (data) {
                var self = benefitpromotionself;
                var parentBenefitList = parent["promotiondesignself"].productList;
                parentBenefitList.forEach(function (item) {
                    if (item.ProductID == self.productID) {
                        if (data.length == 0) {
                            item.BenefitList = [];
                            item.BenefitList = [];
                        }
                        else {
                            item.BenefitList = data;
                            // item.BenefitList = tempPromotionBenfitList.PromotionBenefit;
                            //item.BenefitInfoList = tempPromotionBenfitList.PromotionBenefitInfo;
                        }
                        //  item.BenefitList = data.PromotionBenefit;
                        // item.BenefitInfoList = data.PromotionBenefitInfo;
                    }
                });
                setTimeout(function () {
                    // self.productID = parentObj.ProductID;
                    // parentObj.BenefitList = JSON.parse(self.saveEntity.PromotionBenefit);
                    // parentObj.BenefitInfoList = JSON.parse(self.saveEntity.PromotionBenefitInfo);
                    window.parent.Dialog.Close();
                }, 1000);
            };
            return benefitpromotion;
        }(ap.core.page));
        marketplan.benefitpromotion = benefitpromotion;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var benefitpromotionself = new allpasshve.marketplan.benefitpromotion("../workers/marketplanbll.js");
