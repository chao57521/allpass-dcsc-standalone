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
** 创建人:   ls
** 创建日期: 2023年07月10日 16时08分
** 描 述:    跨境店铺运营_商品管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        importScripts("../../ap_core/ap_worker.js");
        var productbll = /** @class */ (function (_super) {
            __extends(productbll, _super);
            function productbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取商品列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.getProductList = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetProductList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据商品id获取商品信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.getProductInfo = function (args, callback) {
                var param = {
                    productID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetProductInfo", { params: param }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 更新/添加商品信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            productbll.prototype.updateProductInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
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
                this.initService("CrossStoreAPI", function (url) {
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
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "DeleteProductInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return productbll;
        }(ap.core.worker));
        crossstore.productbll = productbll;
        var worker = new allpassdcsc.crossstore.productbll();
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
