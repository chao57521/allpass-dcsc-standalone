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
        var promotiondesign = /** @class */ (function (_super) {
            __extends(promotiondesign, _super);
            function promotiondesign(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productList = [];
                _this.isSave = false;
                _this.delProductIndex = -1;
                _this.delBenefitIndex = -1;
                _this.searchEntity = {
                    experimentID: loginentity.experimentID,
                    taskDataID: loginentity.taskDataID
                };
                //保存实体
                _this.saveEntity = {
                    BenefitPromotionInfo: "",
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                //删除促销利益点实体
                _this.delBenefitEntity = {
                    BenefitID: "",
                    TaskDataID: loginentity.taskDataID,
                    ExperimentID: loginentity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            promotiondesign.prototype.initAtInteractive = function () {
                var self = promotiondesignself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            promotiondesign.prototype.renderData = function () {
                var self = promotiondesignself;
                self.rightsidebar.taskSort = ap.common.commonenum.StoreplanTaskName.网店营销策划方案;
                self.action("/getProductPricingList/searchEntity");
            };
            /**
             * 重新加载页面
             */
            promotiondesign.prototype.reLoad = function () {
                var self = promotiondesignself;
                self.action("/getProductPricingList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            promotiondesign.prototype.initAtComplete = function () {
                var self = promotiondesignself;
            };
            /*初始化动态数据*/
            promotiondesign.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 查询结束回调函数
            * @param data
            */
            promotiondesign.prototype.on_getProductPricingList = function (data) {
                var tempCompetionList = data.Table1;
                var self = promotiondesignself;
                var tempProductList = data.Table;
                var promotionBenfitList = data.Table2;
                var marketProductList = data.Table3;
                tempProductList.forEach(function (item) {
                    if (item.Pricing != null && item.Pricing != "") {
                        item.PriceRange = item.PriceFloor + "~" + item.PriceCeiling;
                    }
                    else {
                        item.CostEstimation = '--';
                        item.PriceRange = "--";
                        item.PriceRemarks = "--";
                    }
                    if (promotionBenfitList.length == 0) {
                        item.BenefitList = [];
                        // item.BenefitInfoList = [];
                    }
                    else {
                        var tempPromotionBenfitList = promotionBenfitList.filter(function (x) { return x.ProductID == item.ProductID; });
                        if (tempPromotionBenfitList.length == 0) {
                            item.BenefitList = [];
                            // item.BenefitInfoList = [];
                        }
                        else {
                            item.BenefitList = tempPromotionBenfitList;
                            // item.BenefitList = tempPromotionBenfitList.PromotionBenefit;
                            //item.BenefitInfoList = tempPromotionBenfitList.PromotionBenefitInfo;
                        }
                    }
                    // if (item.PromotionBenefit != '' && item.PromotionBenefit != null) {
                    //     item.BenefitList = JSON.parse(item.PromotionBenefit);
                    //     item.BenefitInfoList = JSON.parse(item.PromotionBenefitInfo);
                    // } else {
                    //     item.BenefitList = [];
                    //     item.BenefitInfoList = [];
                    // }
                    var competionEntity = tempCompetionList.filter(function (x) { return x.GoodsName == item.ProductName; });
                    if (competionEntity.length > 0) {
                        item.CompetPriceRange = competionEntity[0].CompetPriceRange;
                    }
                    else {
                        item.CompetPriceRange = "--";
                    }
                    var marketEntity = marketProductList.filter(function (x) { return x.GoodsName == item.ProductName; });
                    if (marketEntity.length > 0) {
                        item.MarketHotMap = marketEntity[0].MarketHotMap;
                        item.MarketCompetionStatus = marketEntity[0].MarketCompetionStatus;
                    }
                    else {
                        item.MarketHotMap = "--";
                        item.MarketCompetionStatus = "--";
                    }
                    var filter = self.productList.filter(function (item_2) { return item.ProductID == item_2.ProductID; });
                    if (filter.length > 0 && item.ProductSellPoint != filter[0].ProductSellPoint) {
                        item.ProductSellPoint = filter[0].ProductSellPoint;
                    }
                });
                self.productList = tempProductList;
            };
            /**
             * 绑定利益点-暂时不用
             * @param index
             * @param subindex
             */
            promotiondesign.prototype.bindBenefitInfo = function (item) {
                var self = promotiondesignself;
                var contentInfo = "【" + item.ActivityType.replace('活动', '') + "】";
                switch (item.ActivityWay) {
                    case "优惠券":
                        contentInfo += item.CouponType + " ";
                        if (item.UserCondition == "不限制") {
                            contentInfo += "不限制使用条件";
                        }
                        else {
                            contentInfo += "满" + item.Couponamount + '元';
                        }
                        contentInfo += (item.CouponType == '代金券' ? '减' + item.ConponInfo + '元' : '打' + item.ConponInfo + '折');
                        break;
                    case "满减":
                        contentInfo += item.FullReduceType + (item.FullReduceType == "满额减" ? '  满' + item.ReduceCondition + '元减' + item.Couponamount + '元' : '  满' + item.ReduceCondition + '件打' + item.Couponamount + '折');
                        break;
                    case "满送赠品":
                        contentInfo += item.FullSendType + (item.FullSendType == "满额减" ? '  满' + item.FullFreebies + '元可送赠品' + item.Couponamount + '元' : '  满' + item.FullFreebies + '件可送赠品');
                        break;
                    case "限时折扣":
                        contentInfo += item.ActivityWay + "  活动折扣" + item.Eventdiscounts + "折";
                        break;
                    case "返现":
                        contentInfo += item.ActivityWay + "  拍下返" + item.Redpackets + "元红包";
                        break;
                    case "买送":
                        contentInfo += item.ActivityWay + "  满" + item.Buysend + "件送1件";
                        break;
                    case "预售活动":
                        contentInfo += '预售' + "  预售定金" + item.DownPayment + "元 尾款时限" + item.BalanceTimeLimit + "天";
                        break;
                    case "跨店满减":
                        contentInfo += item.ActivityWay + "  满" + item.SpendingEnough + "元减" + item.Derate + "元";
                        break;
                    case "超级红包":
                        contentInfo += item.ActivityWay + "  满" + item.SuperPacket + "元可用红包抵扣";
                        break;
                }
                return contentInfo;
            };
            /**
             * 商品定价
             */
            promotiondesign.prototype.btnPricing = function (index) {
                Dialog.Iframe("价格设置", 1000, 600, "setprice.html?index=" + index);
            };
            /**
             * 编辑促销利益点
             * @param index
             * @param subindex
             */
            promotiondesign.prototype.btnBenefitpromotion = function (productID, benefitID) {
                Dialog.Iframe("编辑利益点设置", 600, 400, "benefitpromotion.html?productID=" + productID + "&benefitID=" + benefitID);
            };
            /**
             * 添加促销利益点
             * @param index
             * @param subindex
             */
            promotiondesign.prototype.btnAddBenefitpromotion = function (productID) {
                Dialog.Iframe("添加利益点设置", 600, 400, "benefitpromotion.html?productID=" + productID + "&benefitID=" + acbbTips.GetValue("EmptyGUID"));
            };
            /**
             * 删除促销利益点
             * @param benefitID
             */
            promotiondesign.prototype.btnDelBenefit = function (benefitID, index, subindex) {
                var self = promotiondesignself;
                self.delBenefitEntity.BenefitID = benefitID;
                self.delProductIndex = index;
                self.delBenefitIndex = subindex;
                Dialog.DeleteMsg("促销利益点", self.bindDelBenefit);
            };
            /**
             * 执行删除促销利益点方法
             */
            promotiondesign.prototype.bindDelBenefit = function () {
                var self = promotiondesignself;
                if (!self.isSave) {
                    self.isSave = true;
                    self.productList[self.delProductIndex].BenefitList.splice(self.delBenefitIndex, 1);
                    self.action("/delBenefitPointInfo/delBenefitEntity");
                }
            };
            /**
             * 删除促销利益点-回调
             * @param data
             */
            promotiondesign.prototype.on_delBenefitPointInfo = function (data) {
                var self = promotiondesignself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert("删除成功", 1);
                    //self.action("/getProductPricingList/searchEntity");
                }
                else {
                    Dialog.Alert("删除失败", 5);
                }
            };
            /**
             * 保存并下一步：只保存 促销利益点设计 中的商品标题和商品定位
             */
            promotiondesign.prototype.btnSave = function () {
                var self = promotiondesignself;
                var tempBenefitList = [];
                if (!$("#tbform").validate()) {
                    return false;
                }
                self.productList.forEach(function (item) {
                    tempBenefitList.push({
                        ProductID: item.ProductID,
                        //ProductTitle: item.ProductTitle,
                        ProductTitle: item.ProductName,
                        ProductSellPoint: item.ProductSellPoint
                    });
                });
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.BenefitPromotionInfo = JSON.stringify(tempBenefitList);
                    self.action("/updateBenefitDesign/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            promotiondesign.prototype.on_updateBenefitDesign = function (data) {
                var self = promotiondesignself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "storepromoplan.html";
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return promotiondesign;
        }(ap.core.page));
        marketplan.promotiondesign = promotiondesign;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var promotiondesignself = new allpasshve.marketplan.promotiondesign("../workers/marketplanbll.js");
