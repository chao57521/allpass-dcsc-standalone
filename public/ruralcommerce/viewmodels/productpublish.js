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
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var productpublish = /** @class */ (function (_super) {
            __extends(productpublish, _super);
            function productpublish(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                //商品类目
                _this.cateGory = parseInt(new ap.scripts.common.acbbcommon().getQueryString("cateGory"));
                _this.subCateGory = parseInt(new ap.scripts.common.acbbcommon().getQueryString("subCateGory"));
                _this.ruralProductCategoryList = new ap.common.commonjson().RuralProductCategoryList;
                _this.secondList = [];
                _this.currentCateGory = 0;
                _this.currentSubCateGory = 0;
                _this.oldCateGory = 0;
                _this.isSave = false;
                _this.saveEntity = {
                    productID: acbbTips.GetValue("EmptyGUID"),
                    CateGory: 0,
                    SubCateGory: 0,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productpublish.prototype.initAtInteractive = function () {
                var self = this;
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            productpublish.prototype.renderData = function () {
                var self = productpublishself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.商品列表;
                //新增时从下一步返回
                if (!self.productID) {
                    if (!isNaN(self.cateGory)) {
                        self.currentCateGory = self.cateGory;
                        self.secondList = self.ruralProductCategoryList[self.currentCateGory - 1].data;
                        if (!isNaN(self.subCateGory)) {
                            self.currentSubCateGory = self.subCateGory;
                        }
                    }
                }
                if (self.productID) {
                    self.action("/getProductInfo/" + self.productID);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productpublish.prototype.initAtComplete = function () {
                var self = productpublishself;
            };
            /*初始化动态数据*/
            productpublish.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            productpublish.prototype.on_getProductInfo = function (data) {
                var self = productpublishself;
                if (data) {
                    if (!isNaN(self.cateGory)) {
                        self.currentCateGory = self.cateGory;
                    }
                    else {
                        self.currentCateGory = data.CateGory;
                    }
                    self.secondList = self.ruralProductCategoryList[self.currentCateGory - 1].data;
                    if (!isNaN(self.subCateGory)) {
                        self.currentSubCateGory = self.subCateGory;
                    }
                    else {
                        self.currentSubCateGory = data.SubCateGory;
                    }
                    self.saveEntity.productID = data.ProductID;
                    self.oldCateGory = data.CateGory;
                }
            };
            // 一级分类
            productpublish.prototype.selCateGory = function (value) {
                var self = productpublishself;
                self.currentCateGory = value;
                self.secondList = self.ruralProductCategoryList[value - 1].data;
                self.currentSubCateGory = 0;
            };
            //二级分类
            productpublish.prototype.selSubCateGory = function (value) {
                var self = productpublishself;
                self.currentSubCateGory = value;
            };
            productpublish.prototype.save = function () {
                var self = productpublishself;
                if (self.currentCateGory == 0) {
                    Dialog.Alert("请选择一级类目", 8);
                    return;
                }
                if (self.currentSubCateGory == 0) {
                    Dialog.Alert("请选择二级类目", 8);
                    return;
                }
                if (self.oldCateGory != 0 && self.oldCateGory != self.currentCateGory) {
                    Dialog.changeCateGoryMsg('分类', function () {
                        if (self.productID) {
                            window.location.href = "../views/productinfo.html?productID=" + self.productID + "&cateGory=" + self.currentCateGory + "&subCateGory=" + self.currentSubCateGory;
                        }
                        else {
                            window.location.href = "../views/productinfo.html?cateGory=" + self.currentCateGory + "&subCateGory=" + self.currentSubCateGory;
                        }
                    });
                    return;
                }
                //
                if (self.productID) {
                    window.location.href = "../views/productinfo.html?productID=" + self.productID + "&cateGory=" + self.currentCateGory + "&subCateGory=" + self.currentSubCateGory;
                }
                else {
                    window.location.href = "../views/productinfo.html?cateGory=" + self.currentCateGory + "&subCateGory=" + self.currentSubCateGory;
                }
                // self.saveEntity.CateGory=self.currentCateGory;
                // self.saveEntity.SubCateGory=self.currentSubCateGory;
                // if (!self.isSave) {
                //     self.isSave = true;
                //     self.action("/updateProductCategory/saveEntity")
                // }
            };
            productpublish.prototype.on_updateProductCategory = function (data) {
                var self = productpublishself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    commonFunction.Delay2000(function () {
                        window.location.href = "../views/productinfo.html?productID" + data.result;
                    });
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return productpublish;
        }(ap.core.page));
        ruralcommerce.productpublish = productpublish;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var productpublishself = new allpasshve.ruralcommerce.productpublish("../workers/productbll.js");
