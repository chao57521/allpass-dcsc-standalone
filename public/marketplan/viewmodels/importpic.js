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
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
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
        var importpic = /** @class */ (function (_super) {
            __extends(importpic, _super);
            function importpic(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.moduleList = [
                    { id: "divShop", title: "网店基本情况描述", isSel: false },
                    { id: "divFund", title: "资金基础规划", isSel: false },
                    { id: "divSwot", title: "市场SWOT分析", isSel: false },
                    { id: "divCompetion", title: "竞品分析", isSel: false },
                    { id: "divTargetCrowd", title: "目标人群分析", isSel: false },
                    { id: "divMarket", title: "市场潜力分析", isSel: false },
                    { id: "divProduct", title: "商品定价", isSel: false },
                    { id: "divBenefit", title: "促销利益点设计", isSel: false },
                    { id: "divPromotion", title: "推广策略设计", isSel: false },
                    { id: "divBudget", title: "费用预算", isSel: false }
                ];
                _this.showLen = 0;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.searchEntity = {
                    experimentID: loginentity.experimentID,
                    taskDataID: loginentity.taskDataID
                };
                _this.viewShopEntity = {
                    ShopName: "",
                    BusinessCategory: "",
                    ShopCategory: "",
                    MainCommodity: "",
                    Age: "",
                    Occupation: "",
                    Purchase: "",
                    Interest: "",
                    Sex: "",
                    MediaPreference: "",
                    OnsiteFree: "",
                    OnsitePay: "",
                    OutsiteFree: "",
                    OutsitePay: ""
                };
                //资金规划
                _this.fundPlanList = [];
                _this.totalFund = "--";
                _this.competionProductList = [];
                _this.marketProductList = [];
                _this.productList = [];
                //费用预算
                _this.budgetList = [];
                _this.budgetCount = 7;
                _this.totalBudget = "--";
                //swot
                _this.swotList = [];
                _this.isCheckAll = false;
                //生成图片列表
                _this.imagePathList = [];
                //生成64位图片
                _this.imgeExportList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            importpic.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            importpic.prototype.renderData = function () {
                var self = this;
                self.action("/getExportImagesInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            importpic.prototype.initAtComplete = function () {
                var self = importpicself;
            };
            /*初始化动态数据*/
            importpic.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            importpic.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            importpic.prototype.okBut = function () {
                window.parent.Dialog.Close();
            };
            importpic.prototype.selClick = function (index) {
                var self = importpicself;
                self.moduleList[index].isSel = !self.moduleList[index].isSel;
                self.moduleList[index].isSel ? self.showLen++ : self.showLen--;
                var checkLength = self.moduleList.filter(function (x) { return x.isSel == true; }).length;
                if (checkLength == self.moduleList.length) {
                    self.isCheckAll = true;
                }
                else {
                    self.isCheckAll = false;
                }
            };
            importpic.prototype.findMatchingFieldValues = function (arr, field, str, caseSensitive) {
                if (caseSensitive === void 0) { caseSensitive = true; }
                // 输入验证
                if (!Array.isArray(arr) || typeof field !== 'string' || typeof str !== 'string') {
                    return '';
                }
                // 处理大小写
                var targetStr = caseSensitive ? str : str.toLowerCase();
                // 筛选匹配的字段值并转换为空格分隔的字符串
                return arr
                    .filter(function (item) {
                    // 检查对象是否有指定字段且为字符串类型
                    if (typeof item[field] !== 'string') {
                        return false;
                    }
                    var fieldValue = caseSensitive ? item[field] : item[field].toLowerCase();
                    return targetStr.includes(fieldValue);
                })
                    .map(function (item) { return item[field]; })
                    .join(' '); // 关键：将数组用空格连接成字符串
            };
            /**
             * 查询回调
             * @param data
             */
            importpic.prototype.on_getExportImagesInfo = function (data) {
                var self = importpicself;
                if (data.Table != null && data.Table.length > 0) {
                    var objShopEntity = data.Table[0];
                    //利益点
                    var benefitList_1 = data.Table6;
                    //网店基本情况描述
                    if (objShopEntity.ShopName != null && objShopEntity.ShopName != "") {
                        self.viewShopEntity.ShopName = objShopEntity.ShopName;
                        self.viewShopEntity.BusinessCategory = objShopEntity.BusinessCategory;
                        self.viewShopEntity.ShopCategory = objShopEntity.ShopCategory;
                        self.viewShopEntity.MainCommodity = objShopEntity.MainCommodity.replaceAll(',', '；');
                    }
                    else {
                        self.viewShopEntity.ShopName = "--";
                        self.viewShopEntity.BusinessCategory = "--";
                        self.viewShopEntity.ShopCategory = "--";
                        self.viewShopEntity.MainCommodity = "--";
                    }
                    //目标人群分析
                    if (objShopEntity.Age != null && objShopEntity.Age != "") {
                        var tempAgeList = new ap.common.commonjson().storeplanAge;
                        var newAgeArr = __spreadArrays(tempAgeList);
                        // 移除第一个元素并返回它
                        var firstElement = newAgeArr.shift();
                        // 将移除的第一个元素添加到数组末尾
                        newAgeArr.push(firstElement);
                        // let tempOccupationList = new ap.common.commonjson().storeplanOccupationNew;
                        // const newOccupationArr = [...tempOccupationList];
                        // // 移除第一个元素并返回它
                        // const firstOccupationElement = newOccupationArr.shift();
                        // // 将移除的第一个元素添加到数组末尾
                        // newOccupationArr.push(firstOccupationElement);
                        self.viewShopEntity.Age = self.findMatchingFieldValues(newAgeArr, 'value', objShopEntity.Age, false);
                        self.viewShopEntity.Occupation = self.findMatchingFieldValues(new ap.common.commonjson().storeplanOccupationNew, 'value', objShopEntity.Occupation, false);
                        self.viewShopEntity.Purchase = self.findMatchingFieldValues(new ap.common.commonjson().storeplanPurchasingPowerNew, 'value', objShopEntity.Purchase, false);
                        self.viewShopEntity.Interest = self.findMatchingFieldValues(new ap.common.commonjson().storeplanUserInterestsNew, 'value', objShopEntity.Interest, false);
                        self.viewShopEntity.MediaPreference = self.findMatchingFieldValues(new ap.common.commonjson().mediaPreference, 'text', objShopEntity.MediaPreference, false);
                        // self.viewShopEntity.Age = objShopEntity.Age.replaceAll(',', ' ');
                        // self.viewShopEntity.Occupation = objShopEntity.Occupation.replaceAll(',', ' ');
                        // self.viewShopEntity.Purchase = objShopEntity.Purchase.replaceAll(',', ' ');
                        // self.viewShopEntity.Interest = objShopEntity.Interest.replaceAll(',', ' ');
                        self.viewShopEntity.Sex = objShopEntity.Sex;
                        // self.viewShopEntity.MediaPreference = objShopEntity.MediaPreference.replaceAll(',', ' ');
                    }
                    else {
                        self.viewShopEntity.Age = "--";
                        self.viewShopEntity.Occupation = "--";
                        self.viewShopEntity.Purchase = "--";
                        self.viewShopEntity.Interest = "--";
                        self.viewShopEntity.Sex = "--";
                        self.viewShopEntity.MediaPreference = "--";
                    }
                    //资金基础规划
                    if (objShopEntity.BudgetInfo != null && objShopEntity.BudgetInfo != "") {
                        var tempFundList = JSON.parse(objShopEntity.BudgetInfo);
                        var totalFund_1 = 0;
                        tempFundList.forEach(function (item) {
                            if (item.EstimatedFee != "" && item.EstimatedFee != 0) {
                                item.EstimatedFee = parseFloat(item.EstimatedFee);
                                totalFund_1 += item.EstimatedFee;
                                item.EstimatedFee = item.EstimatedFee.toFixed(2);
                            }
                        });
                        self.totalFund = totalFund_1.toFixed(2);
                        self.fundPlanList = tempFundList;
                    }
                    else {
                        self.bindFundInfo();
                    }
                    //市场SWOT分析
                    if (objShopEntity.SwotInfo != null && objShopEntity.SwotInfo != "") {
                        self.swotList = JSON.parse(objShopEntity.SwotInfo);
                    }
                    //竞品分析
                    self.competionProductList = data.Table1;
                    self.competionProductList.forEach(function (item) {
                        item.ShopList = JSON.parse(item.ShopInfo);
                    });
                    //市场潜力分析
                    self.marketProductList = data.Table2;
                    self.marketProductList.forEach(function (item) {
                        if (item.MarketHotMap == "请选择" || item.MarketHotMap == "") {
                            item.MarketHotMap = "--";
                        }
                        if (item.MarketCompetionStatus == "请选择" || item.MarketCompetionStatus == "") {
                            item.MarketCompetionStatus = "--";
                        }
                    });
                    //商品定价
                    self.productList = data.Table3;
                    self.productList.forEach(function (item) {
                        if (item.Pricing != null && item.Pricing != "") {
                            item.PriceRange = item.PriceFloor + "~" + item.PriceCeiling + '元';
                        }
                        else {
                            item.Pricing = '--';
                            item.CostEstimation = '--';
                            item.PriceRange = "--";
                            item.PriceRemarks = "--";
                        }
                        item.ProductTitle = (item.ProductTitle == '' ? '--' : item.ProductTitle);
                        item.ProductSellPoint = (item.ProductSellPoint == '' ? '--' : item.ProductSellPoint);
                        var stuBenefitList = benefitList_1.filter(function (x) { return x.ProductID == item.ProductID; });
                        if (stuBenefitList.length > 0) {
                            item.PromotionBenefitInfo = "";
                            stuBenefitList.forEach(function (x, row) {
                                item.PromotionBenefitInfo += x.PromotionBenefitInfo;
                                if (row < stuBenefitList.length - 1) {
                                    item.PromotionBenefitInfo += "，";
                                }
                            });
                        }
                        else {
                            item.PromotionBenefitInfo = "--";
                        }
                        // if (item.PromotionBenefit != '' && item.PromotionBenefit != null) {
                        //     item.PromotionBenefitInfo = JSON.parse(item.PromotionBenefitInfo).toString();
                        // } else {
                        //     item.PromotionBenefitInfo = "--";
                        // }
                    });
                    //推广策略设计
                    if (data.Table4 != null && data.Table4.length > 0) {
                        var objStrategyDesign = data.Table4[0];
                        if (objStrategyDesign.OnsiteFree != null && objStrategyDesign.OnsiteFree != '') {
                            self.viewShopEntity.OnsiteFree = objStrategyDesign.OnsiteFree;
                            self.viewShopEntity.OnsitePay = objStrategyDesign.OnsitePay;
                            self.viewShopEntity.OutsiteFree = objStrategyDesign.OutsiteFree;
                            self.viewShopEntity.OutsitePay = objStrategyDesign.OutsitePay;
                        }
                        else {
                            self.viewShopEntity.OnsiteFree = '--';
                            self.viewShopEntity.OnsitePay = '--';
                            self.viewShopEntity.OutsiteFree = '--';
                            self.viewShopEntity.OutsitePay = '--';
                        }
                    }
                    //费用预算
                    if (data.Table5 != null && data.Table5.length > 0) {
                        if (data.Table5[0].BudgetInfo != null && data.Table5[0].BudgetInfo != '') {
                            self.budgetList = JSON.parse(data.Table5[0].BudgetInfo);
                            var totalCount_1 = 0;
                            var totalBudget_1 = 0;
                            self.budgetList.forEach(function (item) {
                                item.SubInfo.forEach(function (list) {
                                    list.SubFeeBudget = parseFloat(list.SubFeeBudget).toFixed(2);
                                });
                                totalCount_1 += item.SubInfo.length;
                                if (item.TotalBudget != "" && item.TotalBudget != 0 && item.TotalBudget != "--") {
                                    item.TotalBudget = parseFloat(item.TotalBudget);
                                    totalBudget_1 += item.TotalBudget;
                                    item.TotalBudget = item.TotalBudget.toFixed(2);
                                }
                            });
                            self.budgetCount = totalCount_1;
                            self.totalBudget = totalBudget_1.toFixed(2);
                        }
                        else {
                            self.bindBudgetInfo();
                        }
                    }
                    else {
                        self.bindBudgetInfo();
                    }
                }
            };
            /**
             * 初始化费用预算
             */
            importpic.prototype.bindBudgetInfo = function () {
                var self = importpicself;
                //初始化费用预算
                self.budgetList = [
                    {
                        BudgetName: "采购预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "商品采购预算", SubFeeBudget: "" },
                            { SubBudgetName: "商品物流预算", SubFeeBudget: "" }]
                    },
                    {
                        BudgetName: "网店预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "员工工资预算", SubFeeBudget: "" },
                            { SubBudgetName: "网店装修预算", SubFeeBudget: "" }]
                    },
                    {
                        BudgetName: "推广预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "站内推广预算", SubFeeBudget: "" },
                            { SubBudgetName: "站外推广预算", SubFeeBudget: "" }]
                    },
                    {
                        BudgetName: "其他预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "", SubFeeBudget: "" }]
                    },
                ];
            };
            /**
             * 初始化资金基础规划
             */
            importpic.prototype.bindFundInfo = function () {
                var self = importpicself;
                //初始化资金基础规划
                self.fundPlanList = [
                    {
                        BudgetName: "采购预算",
                        FeeRate: "",
                        EstimatedFee: ""
                    },
                    {
                        BudgetName: "网店预算",
                        FeeRate: "",
                        EstimatedFee: ""
                    },
                    {
                        BudgetName: "推广预算",
                        FeeRate: "",
                        EstimatedFee: ""
                    },
                    {
                        BudgetName: "其他预算",
                        FeeRate: "",
                        EstimatedFee: ""
                    }
                ];
            };
            /**
            * 指定内容生成图片
            * @param containID
            */
            importpic.prototype.bindDowImg = function (obj) {
                var self = importpicself;
                document.getElementById("divReview").style.height = "";
                html2canvas($("#" + obj.id), {
                    onrendered: function (canvas) {
                        canvas.toBlob(function (blob) {
                            //saveAs(blob, "1.jpg");
                            self.imgeExportList.push({ Img: blob, ImgName: obj.title });
                            // document.getElementById(obj.id).style.display = "none";
                            // document.getElementById("divReview").style.height = "";
                            if (self.imagePathList.length > 1) {
                                self.imagePathList.shift();
                                self.bindDowImg(self.imagePathList[0]);
                            }
                            else {
                                document.getElementById("divReview").style.height = "433px";
                                // 初始化一个zip打包对象
                                var zip = new JSZip();
                                // 创建一个名为images的新的文件目录
                                var img = zip.folder("images");
                                self.imgeExportList.forEach(function (x, index) {
                                    img.file(x.ImgName + ".jpg", x.Img, { base64: true });
                                });
                                zip.generateAsync({ type: "blob" }).then(function (content) {
                                    saveAs(content, '营销方案策划.zip');
                                    Dialog.Alert("导出成功", 1);
                                    setTimeout(function () {
                                        exportimgself.btnCancel();
                                    }, 2000);
                                });
                            }
                        });
                    }
                });
            };
            /**
             * 确定
             */
            importpic.prototype.btnExport = function () {
                var self = importpicself;
                self.imagePathList = [];
                self.imgeExportList = [];
                self.imagePathList = self.moduleList.filter(function (x) { return x.isSel == true; });
                if (self.imagePathList.length <= 0) {
                    Dialog.Alert("至少选择1个模块导出", 8);
                    return;
                }
                self.bindDowImg(self.imagePathList[0]);
            };
            ;
            /**
             * 全选
             */
            importpic.prototype.btnCheckAll = function () {
                var self = importpicself;
                self.isCheckAll = !self.isCheckAll;
                if (self.isCheckAll) {
                    self.moduleList.forEach(function (x) {
                        x.isSel = true;
                    });
                    self.showLen = self.moduleList.length;
                }
                else {
                    self.moduleList.forEach(function (x) {
                        x.isSel = false;
                    });
                    self.showLen = 0;
                }
            };
            return importpic;
        }(ap.core.page));
        marketplan.importpic = importpic;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var importpicself = new allpasshve.marketplan.importpic("../workers/marketplanbll.js");
