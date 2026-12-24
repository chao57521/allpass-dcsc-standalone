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
        var productlist = /** @class */ (function (_super) {
            __extends(productlist, _super);
            function productlist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isRender = false;
                _this.list = [];
                //选择ID集合
                _this.ids = [];
                //删除的id
                _this.delIDS = "";
                _this.searchEntity = {
                    cateGoryModels: new ap.common.commonjson().RuralProductCategoryList,
                    searchType: { isVue: true, refid: "selProduct", key: "value" },
                    searchContent: "",
                    experimentID: loginEntity.experimentID
                };
                //商品上架下架实体
                _this.productShelfEntity = {
                    productIDs: "",
                    isShelf: 0,
                    experimentID: loginEntity.experimentID
                };
                //商品删除实体
                _this.deleteEntity = {
                    productIDs: "",
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productlist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.selProduct = new ap.ui.widget.select("selProduct");
            };
            /*初始化静态数据*/
            productlist.prototype.renderData = function () {
                var self = productlistself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.商品列表;
                //select
                self.selProduct.options = [
                    { value: 0, text: "请选择" },
                    { value: 1, text: "商品标题" },
                    { value: 2, text: "商品类目" },
                    { value: 3, text: "商品分类" }
                ];
                self.selProduct.text = self.selProduct.options[0].text;
                self.selProduct.value = self.selProduct.options[0].value;
                self.search();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productlist.prototype.initAtComplete = function () {
                var self = productlistself;
            };
            /*初始化动态数据*/
            productlist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            productlist.prototype.search = function () {
                var self = productlistself;
                self.action("/getProductList/searchEntity");
            };
            productlist.prototype.on_getProductList = function (data) {
                var self = productlistself;
                self.list = data;
                self.isRender = true;
            };
            productlist.prototype.getCateGoryName = function (value) {
                return ap.common.commonenum.RuralCategory[value];
            };
            /**
             * 根据主类目编号和子类目编号获取类目名称
             * @param cateGoryValue 主类目
             * @param subCateGoryValue 子类目
             */
            productlist.prototype.getSubCateGoryName = function (cateGoryValue, subCateGoryValue) {
                var name = "";
                var RuralProductCategoryList = new ap.common.commonjson().RuralProductCategoryList;
                RuralProductCategoryList.forEach(function (item) {
                    if (item.value == cateGoryValue) {
                        name += item.name + '/';
                        item.data.forEach(function (subItem) {
                            if (subItem.value == subCateGoryValue) {
                                name += subItem.name;
                            }
                        });
                    }
                });
                return name;
            };
            productlist.prototype.GetOne = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            productlist.prototype.productpublish = function () {
                window.location.href = 'productpublish.html';
            };
            productlist.prototype.productedit = function (productID) {
                window.location.href = 'productpublish.html?productID=' + productID;
            };
            /**
             * 上下架单个商品
             * @param productID 商品编号
             * @param isShelf 1、上架，2、下架
             */
            productlist.prototype.productShelfdata = function (productID, isShelf) {
                var self = productlistself;
                var msg = "";
                if (isShelf == 1) {
                    msg = "上架";
                }
                else {
                    msg = "下架";
                }
                self.delIDS = productID;
                self.productShelfEntity.isShelf = isShelf;
                Dialog.ShelfMsg(msg, self.ShelfData);
            };
            /**
             * 上下架所有商品
             * @param isShelf 1、上架，2、下架
             */
            productlist.prototype.productAllShelf = function (isShelf) {
                var self = productlistself;
                var msg = "";
                if (isShelf == 1) {
                    msg = "上架";
                }
                else {
                    msg = "下架";
                }
                self.productShelfEntity.isShelf = isShelf;
                var isEmpty = 1;
                self.list.forEach(function (item) {
                    if (self.isCheckOne(item.ProductID) && item.IsShelf != isShelf) {
                        isEmpty = 2;
                    }
                });
                //获取选中的任务ID
                if (self.ids.length == 0) {
                    Dialog.Alert("请选择需要" + msg + "的商品", 8);
                    return;
                }
                if (isEmpty == 1) {
                    Dialog.Alert("没有需要" + msg + "的商品", 8);
                    return;
                }
                self.delIDS = self.ids.toString(",");
                Dialog.ShelfAllMsg(msg, self.ShelfData);
            };
            /**
             * 执行上下架
             */
            productlist.prototype.ShelfData = function () {
                var self = productlistself;
                self.productShelfEntity.productIDs = self.delIDS;
                self.action("/productShelf/productShelfEntity");
            };
            /**
             * 上下架回调
             * @param data 返回值
             */
            productlist.prototype.on_productShelf = function (data) {
                var self = productlistself;
                if (data.flag > 0) {
                    self.ids = [];
                    if (self.productShelfEntity.isShelf == 1) {
                        Dialog.Alert("上架成功", 1);
                    }
                    else {
                        Dialog.Alert("下架成功", 1);
                    }
                    self.action("/getProductList/searchEntity");
                }
                else {
                    if (self.productShelfEntity.isShelf == 1) {
                        Dialog.Alert("上架失败", 8);
                    }
                    else {
                        Dialog.Alert("下架失败", 8);
                    }
                }
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            productlist.prototype.checkOne = function (id) {
                var self = productlistself;
                if (self.isCheckOne(id)) {
                    var index = self.ids.indexOf(id);
                    self.ids.splice(index, 1);
                }
                else {
                    self.ids.push(id);
                }
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            productlist.prototype.isCheckOne = function (id) {
                var self = productlistself;
                var index = self.ids.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            productlist.prototype.checkAll = function () {
                var self = productlistself;
                if (self.isCheckAll()) {
                    self.ids = [];
                    return;
                }
                self.list.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID)) {
                        self.ids.push(value.ProductID);
                    }
                });
            };
            /**
             * 是否全选
             */
            productlist.prototype.isCheckAll = function () {
                var self = productlistself;
                if (self.list.length == 0) {
                    return false;
                }
                var flag = true;
                self.list.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID)) {
                        flag = false;
                    }
                });
                return flag;
            };
            /**
             * 删除多个
             */
            productlist.prototype.deleteAll = function () {
                var self = productlistself;
                //获取选中的任务ID
                if (self.ids.length == 0) {
                    Dialog.Alert("请选择需要删除的商品", 8);
                    return;
                }
                var isEmpty = 1;
                self.list.forEach(function (item) {
                    if (self.isCheckOne(item.ProductID) && item.IsShelf == 2) {
                        isEmpty = 2;
                    }
                });
                if (isEmpty == 1) {
                    Dialog.Alert("只有下架的商品允许删除", 8);
                    return;
                }
                self.delIDS = self.ids.toString(",");
                Dialog.DelAllMsg("商品", self.deleteData);
            };
            /**
             * 执行删除
             */
            productlist.prototype.deleteData = function () {
                var self = productlistself;
                self.deleteEntity.productIDs = self.delIDS;
                self.action("/deleteProductInfo/deleteEntity");
            };
            /**
             * 删除回调
             * @param data 返回值
             */
            productlist.prototype.on_deleteProductInfo = function (data) {
                var self = productlistself;
                if (data.flag > 0) {
                    self.ids = [];
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getProductList/searchEntity");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            /**
             * 删除单个
             * @param id
             */
            productlist.prototype.deleteOne = function (id) {
                var self = productlistself;
                self.delIDS = id;
                Dialog.DeleteMsg("商品", self.deleteData);
            };
            /**
             * 获取价格
             * @param Specification 规格参数
             */
            productlist.prototype.getPriceList = function (Specification) {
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
            return productlist;
        }(ap.core.page));
        ruralcommerce.productlist = productlist;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var productlistself = new allpasshve.ruralcommerce.productlist("../workers/productbll.js");
