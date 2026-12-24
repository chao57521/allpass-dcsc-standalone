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
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var productedit = /** @class */ (function (_super) {
            __extends(productedit, _super);
            function productedit(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productTitle = "";
                _this.parentObj = new ap.scripts.common.acbbcommon().getQueryString("parentObj");
                _this.basicMarketingID = new ap.scripts.common.acbbcommon().getQueryString("basicMarketingID");
                _this.parentProductIDs = new ap.scripts.common.acbbcommon().getQueryString("productIDs");
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    productTitle: "",
                    basicMarketingID: _this.basicMarketingID
                };
                _this.waitProductList = [];
                _this.isRender = false;
                _this.productIDs = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productedit.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            productedit.prototype.renderData = function () {
                var self = this;
                if (self.parentProductIDs != null && self.parentProductIDs != "") {
                    self.productIDs = self.parentProductIDs.split(',');
                }
                self.action("/getWaitMaketingProduct/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productedit.prototype.initAtComplete = function () {
                var self = producteditself;
            };
            /*初始化动态数据*/
            productedit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取待选择商品列表
             * @param data
             */
            productedit.prototype.on_getWaitMaketingProduct = function (data) {
                var self = producteditself;
                self.isRender = true;
                self.waitProductList = data;
                // if (data.Table1.length > 0) {
                //     data.Table1.forEach(item => {
                //         self.productIDs.push(item.ProductID);
                //     })
                // }
            };
            /**
             * 查询
             */
            productedit.prototype.btnSearch = function () {
                var self = producteditself;
                self.searchEntity.productTitle = self.productTitle;
                self.action("/getWaitMaketingProduct/searchEntity");
            };
            /**
            * 选择当前id
            * @param id 当前id
            */
            productedit.prototype.checkOne = function (id) {
                var self = producteditself;
                if (self.isCheckOne(id)) {
                    var index = self.productIDs.indexOf(id);
                    self.productIDs.splice(index, 1);
                }
                else {
                    self.productIDs.push(id);
                }
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            productedit.prototype.isCheckOne = function (id) {
                var self = producteditself;
                var index = self.productIDs.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            productedit.prototype.checkAll = function () {
                var self = producteditself;
                if (self.isCheckAll()) {
                    self.productIDs = [];
                    return;
                }
                self.waitProductList.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID)) {
                        self.productIDs.push(value.ProductID);
                    }
                });
            };
            /**
             * 是否全选
             */
            productedit.prototype.isCheckAll = function () {
                var self = producteditself;
                if (self.waitProductList.length == 0) {
                    return false;
                }
                var flag = true;
                self.waitProductList.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID)) {
                        flag = false;
                    }
                });
                return flag;
            };
            /**
             * 获取商品图片
             * @param productImg
             */
            productedit.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 获取价格
             * @param Specification 规格参数
             */
            productedit.prototype.getPriceList = function (Specification) {
                var price = "";
                try {
                    if (!Specification) {
                        return '';
                    }
                    JSON.parse(Specification).forEach(function (item) {
                        item.parameters.forEach(function (subitem) {
                            price += subitem.price + '/';
                        });
                    });
                    price = price.substr(0, price.length - 1);
                    return price;
                }
                catch (e) {
                    return '';
                }
            };
            /**
             * 价格转成数组
             * @param Specification
             */
            productedit.prototype.bindPriceList = function (Specification) {
                try {
                    if (!Specification) {
                        return [];
                    }
                    var tempPriceList_1 = [];
                    JSON.parse(Specification).forEach(function (item) {
                        item.parameters.forEach(function (subitem) {
                            tempPriceList_1.push({ OrginPrice: subitem.price, AtivePrice: "", LimitNum: "", BeginDate: "", EndDate: "" });
                        });
                    });
                    return tempPriceList_1;
                }
                catch (e) {
                    return '';
                }
            };
            /**
             * 取消
             */
            productedit.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            productedit.prototype.btnConfirm = function () {
                var self = producteditself;
                var tempProductList = [];
                if (self.parentObj == "limitpurchaseself" && parent[self.parentObj]["productGroupPriceList"].length > 0) {
                    var parentProductList_1 = parent[self.parentObj]["productGroupPriceList"];
                    self.waitProductList.forEach(function (item) {
                        if (self.productIDs.indexOf(item.ProductID) > -1) {
                            var tempList = parentProductList_1.filter(function (x) { return x.ProductID == item.ProductID; });
                            if (tempList.length > 0) {
                                tempProductList.push(tempList[0]);
                            }
                            else {
                                tempProductList.push({
                                    ProductID: item.ProductID,
                                    ProductTitle: item.ProductTitle,
                                    ProductImg: item.ProductImg,
                                    PriceInfo: self.getPriceList(item.Specification),
                                    ProductClassfyName: item.ProductClassfyName,
                                    ProductSubClassfyName: item.ProductSubClassfyName,
                                    Specification: item.Specification,
                                    BeginDate: "",
                                    EndDate: "",
                                    PriceList: self.bindPriceList(item.Specification)
                                });
                            }
                        }
                    });
                }
                else {
                    self.waitProductList.forEach(function (item) {
                        if (self.productIDs.indexOf(item.ProductID) > -1) {
                            tempProductList.push({
                                ProductID: item.ProductID,
                                ProductTitle: item.ProductTitle,
                                ProductImg: item.ProductImg,
                                PriceInfo: self.getPriceList(item.Specification),
                                ProductClassfyName: item.ProductClassfyName,
                                ProductSubClassfyName: item.ProductSubClassfyName,
                                Specification: item.Specification,
                                BeginDate: "",
                                EndDate: "",
                                PriceList: self.bindPriceList(item.Specification)
                            });
                        }
                    });
                }
                if (tempProductList.length <= 0) {
                    Dialog.Alert("请至少选择1个活动商品", 8);
                    return;
                }
                parent[self.parentObj]["productList"] = tempProductList;
                window.parent.commonFunction.removeAllDomTips();
                setTimeout(function () {
                    window.parent.Dialog.Close();
                }, 500);
            };
            return productedit;
        }(ap.core.page));
        ruralcommerce.productedit = productedit;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var producteditself = new allpassdcsc.ruralcommerce.productedit("../workers/shopbll.js");
