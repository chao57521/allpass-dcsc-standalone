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
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var productmainten = /** @class */ (function (_super) {
            __extends(productmainten, _super);
            function productmainten(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isRender = false;
                //禁用ids
                _this.disIDS = [];
                //选择ID集合
                _this.ids = [];
                //删除的id
                _this.delIDS = "";
                _this.productList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                //商品上架下架实体
                _this.productShelfEntity = {
                    productIDs: "",
                    isShelf: 0,
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                //商品删除实体
                _this.deleteEntity = {
                    productIDs: "",
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productmainten.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            productmainten.prototype.renderData = function () {
                var self = productmaintenself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.商品维护;
                self.action("/getProductList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productmainten.prototype.initAtComplete = function () {
                var self = productmaintenself;
            };
            /*初始化动态数据*/
            productmainten.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            productmainten.prototype.on_getProductList = function (data) {
                var self = productmaintenself;
                self.productList = data;
                //禁用编号
                self.disIDS = [];
                self.productList.forEach(function (item, index) {
                    var minPrice = 0;
                    var maxPrice = 0;
                    var priceInfo = "";
                    var stockNum = 0;
                    if (item.Specification != null && item.Specification != "") {
                        JSON.parse(item.Specification).forEach(function (subItem, subIndex) {
                            var currentPrice = parseFloat(subItem.price);
                            if (subIndex == 0) {
                                minPrice = currentPrice;
                                maxPrice = currentPrice;
                            }
                            else {
                                if (currentPrice < minPrice) {
                                    minPrice = currentPrice;
                                }
                                if (currentPrice > maxPrice) {
                                    maxPrice = currentPrice;
                                }
                            }
                            stockNum += parseInt(subItem.inventory);
                        });
                    }
                    if (minPrice == maxPrice) {
                        priceInfo = minPrice.toFixed(2);
                    }
                    else {
                        priceInfo = minPrice.toFixed(2) + "-" + maxPrice.toFixed(2);
                    }
                    item.Price = priceInfo;
                    item.StockNum = stockNum;
                    //已上架
                    if (item.IsShelf == 1) {
                        self.disIDS.push(item.ProductID);
                    }
                });
                self.isRender = true;
            };
            /**
             * 编辑
             * @param productID
             */
            productmainten.prototype.btnEdit = function (productID) {
                window.location.href = 'productpublish.html?productID=' + productID + "&type=2";
            };
            /**
           * 上下架单个商品
           * @param productID 商品编号
           * @param isShelf 1、上架，2、下架
           */
            productmainten.prototype.btnShelf = function (productID, isShelf) {
                var self = productmaintenself;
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
             * 执行上下架
             */
            productmainten.prototype.ShelfData = function () {
                var self = productmaintenself;
                self.productShelfEntity.productIDs = self.delIDS;
                self.action("/productShelf/productShelfEntity");
            };
            /**
             * 上下架回调
             * @param data 返回值
             */
            productmainten.prototype.on_productShelf = function (data) {
                var self = productmaintenself;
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
             * 绑定价格
             * @param obj
             */
            productmainten.prototype.bindPrice = function (obj) {
                var self = productmaintenself;
                var specificationList = JSON.parse(obj);
                var minPrice = 0;
                var maxPrice = 0;
                specificationList.forEach(function (item, index) {
                    var currentPrice = parseFloat(item.price);
                    if (index == 0) {
                        minPrice = currentPrice;
                        maxPrice = currentPrice;
                    }
                    else {
                        if (currentPrice < minPrice) {
                            minPrice = currentPrice;
                        }
                        if (currentPrice > maxPrice) {
                            maxPrice = currentPrice;
                        }
                    }
                });
                if (minPrice == maxPrice) {
                    return minPrice.toFixed(2);
                }
                else {
                    return minPrice.toFixed(2) + "-" + maxPrice.toFixed(2);
                }
            };
            /**
             * 排序-降序
             * @param sortName 排序字段
             */
            productmainten.prototype.compare = function (sortName) {
                return function (a, b) {
                    var value1 = a[sortName];
                    var value2 = b[sortName];
                    if (value1 > value2) {
                        return -1;
                    }
                    else if (value1 < value2) {
                        return 1;
                    }
                    else {
                        return 0;
                    }
                };
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            productmainten.prototype.checkOne = function (id) {
                var self = productmaintenself;
                var productListindex = self.productList.findIndex(function (x) { return x.ProductID == id; });
                var IsShelf = self.productList[productListindex].IsShelf;
                if (IsShelf == 1) {
                    return;
                }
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
            productmainten.prototype.isCheckOne = function (id) {
                var self = productmaintenself;
                var productListindex = self.productList.findIndex(function (x) { return x.ProductID == id; });
                var IsShelf = self.productList[productListindex].IsShelf;
                if (IsShelf == 1) {
                    return false;
                }
                var index = self.ids.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            productmainten.prototype.checkAll = function () {
                var self = productmaintenself;
                if (self.isCheckAll()) {
                    self.ids = [];
                    return;
                }
                self.productList.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID) && value.IsShelf != 1) {
                        self.ids.push(value.ProductID);
                    }
                });
            };
            /**
             * 是否全选
             */
            productmainten.prototype.isCheckAll = function () {
                var self = productmaintenself;
                if (self.productList.length == 0) {
                    return false;
                }
                var checkCount = 0;
                var flag = true;
                self.productList.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID) && value.IsShelf != 1) {
                        flag = false;
                    }
                    if (self.isCheckOne(value.ProductID)) {
                        checkCount++;
                    }
                });
                if (flag) {
                    if (checkCount > 0) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
                return flag;
            };
            /**
             * 删除多个
             */
            productmainten.prototype.deleteAll = function () {
                var self = productmaintenself;
                //获取选中的任务ID
                if (self.ids.length == 0) {
                    Dialog.Alert("请选择需要删除的商品", 8);
                    return;
                }
                var isEmpty = 1;
                self.productList.forEach(function (item) {
                    if (self.isCheckOne(item.ProductID) && item.IsShelf != 1) {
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
             * 删除单个
             * @param id
             */
            productmainten.prototype.deleteOne = function (id) {
                var self = productmaintenself;
                self.delIDS = id;
                Dialog.DeleteMsg("商品", self.deleteData);
            };
            /**
             * 执行删除
             */
            productmainten.prototype.deleteData = function () {
                var self = productmaintenself;
                self.deleteEntity.productIDs = self.delIDS;
                self.action("/deleteProductInfo/deleteEntity");
            };
            /**
             * 删除回调
             * @param data 返回值
             */
            productmainten.prototype.on_deleteProductInfo = function (data) {
                var self = productmaintenself;
                if (data.flag > 0) {
                    self.ids = [];
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getProductList/searchEntity");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            return productmainten;
        }(ap.core.page));
        crossstore.productmainten = productmainten;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var productmaintenself = new allpassdcsc.crossstore.productmainten("../workers/productbll.js");
