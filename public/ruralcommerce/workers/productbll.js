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
** 创建人:   cj
** 创建日期: 2023年05月25日 17时42分
** 描 述:    商品管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        importScripts("../../ap_core/ap_worker.js");
        var productbll = /** @class */ (function (_super) {
            __extends(productbll, _super);
            function productbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取商品分类列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.getProductClassfiyList = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetProductClassfiyList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加分类
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.updateClassfiyInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateClassfiyInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加子分类
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.updateSubClassfiyInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateSubClassfiyInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除分类
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.deleteClassfiy = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "DeleteClassfiy", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除子分类
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.deleteSubClassfiyInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "DeleteSubClassfiyInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取商品分类列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.classfiyMove = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "ClassfiyMove", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取商品分类列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.getProductList = function (args, callback) {
                args.cateGoryModels = JSON.parse(args.cateGoryModels);
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "GetProductList", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取商品分类列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            productbll.prototype.getProductInfo = function (args, callback) {
                var entity = { productID: args };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetProductInfo", { params: entity }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取商品分类列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.updateProductInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateProductInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 商品上下架
            * @param args 接口参数
            * @param callback 回调函数
            */
            productbll.prototype.productShelf = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "ProductShelf", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取商品分类列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            productbll.prototype.deleteProductInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "DeleteProductInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return productbll;
        }(ap.core.worker));
        ruralcommerce.productbll = productbll;
        var worker = new allpassdcsc.ruralcommerce.productbll();
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
