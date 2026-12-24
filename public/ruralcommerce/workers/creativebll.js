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
** 创建日期: 2023年05月12日 17时42分
** 描 述:    农产品农产品选品
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        importScripts("../../ap_core/ap_worker.js");
        var creativebll = /** @class */ (function (_super) {
            __extends(creativebll, _super);
            function creativebll() {
                return _super.call(this) || this;
            }
            /**
             * 创意营销列表页
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativeInnovationType = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeInnovationType", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取对应营销方式下商品列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativeProductList = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeProductList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取拼团购信息和商品信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativeGroupInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeGroupInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取拼团购信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativeGroup = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeGroup", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/编辑拼团购
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.updateCreativeGroupInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateCreativeGroupInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取预售购信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativePreSale = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativePreSale", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/编辑预售
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.updateCreativePreSaleInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateCreativePreSaleInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取周期购信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativeCyclePurchase = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeCyclePurchase", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/编辑预售
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.updateCreativeCyclePurchaseInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateCreativeCyclePurchaseInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取众筹信息-产品回报列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativeFundProductList = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeFundProductList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取众筹信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.getCreativeCrowdFund = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeCrowdFund", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/编辑众筹
             * @param args 接口参数
             * @param callback 回调函数
             */
            creativebll.prototype.updateCreativeCrowdFundInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateCreativeCrowdFundInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return creativebll;
        }(ap.core.worker));
        ruralcommerce.creativebll = creativebll;
        var worker = new allpassdcsc.ruralcommerce.creativebll();
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
