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
** 创建日期: 2022年08月29日 15时07分
** 描 述:   软文营销管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        importScripts("../../ap_core/ap_worker.js");
        var marketplanbll = /** @class */ (function (_super) {
            __extends(marketplanbll, _super);
            function marketplanbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取市场环境分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getMaketPlaceList = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetMaketPlaceList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存/添加/删除swot信息
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateSwotInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateSwotInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 更新/添加市场环境分析
            * @param args
            * @param callback
            */
            marketplanbll.prototype.updateMarketPlaceInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateMarketPlaceInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 更新/添加市场环境分析
            * @param args
            * @param callback
            */
            marketplanbll.prototype.updateMarketPlaceInfoNext = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateMarketPlaceInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取商品潜力分析信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getCapacityList = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetCapacityList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 商品情报分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getMarketProductList = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetMarketProductList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 用户情报分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getUserCrowdList = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetUserCrowdList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存竞品分析信息
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateCompetionProductInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateCompetionProductInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存目标人群分析
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateTargetCrowdInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateTargetCrowdInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存市场潜力分析
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateMarketProductInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateMarketProductInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取网店促销设计信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getProductPricingList = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetProductPricingList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取网店促销设计-单个商品详情
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getMarketProductInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetMarketProductInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存商品定价
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateProductPricingInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateProductPricingInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取单个促销利益点
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getBenefitPointInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetBenefitPointInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除促销利益点
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.delBenefitPointInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "DelBenefitPointInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取商品添加的利益点列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getBenefitList = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "GetBenefitList", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 利益点添加/编辑
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateBenefitPointInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateBenefitPointInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存促销利益点设计-商品标题和商品定位
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateBenefitDesign = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateBenefitDesign", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取考试时间
            * @param args 接口参数
            * @param callback 回调函数
            */
            marketplanbll.prototype.GetExamTime = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("BaseAPI", function (url) {
                    axios.get(url + "GetExamTime", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取网店推广策划信息和法律法规相关信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getPromotionStrategyInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetPromotionStrategyInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存网店推广策划信息
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updatePromotionInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdatePromotionInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 推广实施保障-保存，单条
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateGuaranteLawsInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateGuaranteLawsInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取营销方案撰写信息（费用预算信息、PPT上传信息）
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getProposalWrite = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetProposalWrite", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取网店营销方案内容
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getProposalWriteEntity = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetProposalWriteEntity", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存费用预算
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateBudgetInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateBudgetInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
           * 删除预算
           * @param args
           * @param callback
           */
            marketplanbll.prototype.delProposalWrite = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateBudgetInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存网店营销方案撰写
             * @param args
             * @param callback
             */
            marketplanbll.prototype.updateProposalWrite = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.post(url + "UpdateProposalWrite", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 导出图片内容
             * @param args 接口参数
             * @param callback 回调函数
             */
            marketplanbll.prototype.getExportImagesInfo = function (args, callback) {
                this.initService("MarketPlanAPI", function (url) {
                    axios.get(url + "GetExportImagesInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return marketplanbll;
        }(ap.core.worker));
        marketplan.marketplanbll = marketplanbll;
        var worker = new allpasshve.marketplan.marketplanbll();
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
