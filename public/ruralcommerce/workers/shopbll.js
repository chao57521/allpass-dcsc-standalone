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
        var shopbll = /** @class */ (function (_super) {
            __extends(shopbll, _super);
            function shopbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取学生做的店铺设置
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getShopInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetShopInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑店铺设置
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.updateShopInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateShopInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取学生做的店铺装修
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getShopDecorationInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetShopDecorationInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取装修的商品列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getDecorationProduct = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetDecorationProduct", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑店铺装修
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.updateDecorationInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateDecorationInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取待促销的商品信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getWaitMaketingProduct = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "GetWaitMaketingProduct", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 根据基础促销编号获取促销信息列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            shopbll.prototype.getBasicMarketingList = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetBasicMarketingList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取当前促销活动（促销信息、促销商品信息）
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getMaketingProduct = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetMaketingProduct", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑基础促销
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.updateMaketingInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateMaketingInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除限时限量购(更新限时限量购)
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.delMaketingInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "DelMaketingInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除优惠券
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.delMaketing = function (args, callback) {
                var res = {
                    ids: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "DelMaketing", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取直播推广列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getLivePromotionList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetLivePromotionList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据id获取直播推广实体和商品列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getRuralLivePromotionInfo = function (args, callback) {
                var res = {
                    livePromotionID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetRuralLivePromotionInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/编辑直播推广
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.updateLivePromotionInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateLivePromotionInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取创建直播-添加宝贝列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopbll.prototype.getCreativeFundProductList = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetCreativeFundProductList", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return shopbll;
        }(ap.core.worker));
        ruralcommerce.shopbll = shopbll;
        var worker = new allpassdcsc.ruralcommerce.shopbll();
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
