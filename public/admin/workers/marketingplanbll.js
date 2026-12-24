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
** 创建人:   崔学全
** 创建日期: 2022年08月24日 15时07分
** 描 述:   标签库管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        importScripts("../../ap_core/ap_worker.js");
        var marketingplanbll = /** @class */ (function (_super) {
            __extends(marketingplanbll, _super);
            function marketingplanbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取标签技能考试模块列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketingplanbll.prototype.getTagLibrary = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetTagLibrary").then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取推广渠道列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketingplanbll.prototype.getMarketingPlanList = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetMarketingPlanList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取推广实施保障列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketingplanbll.prototype.getPromotionGuaranteeList = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetPromotionGuaranteeList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 推广实施保障编辑
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketingplanbll.prototype.updatePromotionGuarante = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + "UpdatePromotionGuarante", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 推广实施保障删除
            * @param args 接口参数
            * @param callback 回调函数
           */
            marketingplanbll.prototype.deletePromotionGuarantee = function (args, callback) {
                var res = {
                    guaranteeID: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "DeletePromotionGuarantee", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取推广渠道信息
            * @param args 接口参数
            * @param callback 回调函数
            */
            marketingplanbll.prototype.getMarketingPlanInfo = function (args, callback) {
                var res = {
                    channelId: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetMarketingPlanInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 推广渠道信息编辑
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketingplanbll.prototype.updateMarketingPlan = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + "UpdateMarketingPlan", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 推广渠道删除
             * @param args 接口参数
             * @param callback 回调函数
            */
            marketingplanbll.prototype.deleteMarketingPlan = function (args, callback) {
                var res = {
                    channelId: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "DeleteMarketingPlan", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return marketingplanbll;
        }(ap.core.worker));
        admin.marketingplanbll = marketingplanbll;
        var worker = new allpasshve.admin.marketingplanbll();
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
