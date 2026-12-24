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
** 描 述:   网店推广管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var onlinepromotion;
    (function (onlinepromotion) {
        importScripts("../../ap_core/ap_worker.js");
        var onlinepromotionbll = /** @class */ (function (_super) {
            __extends(onlinepromotionbll, _super);
            function onlinepromotionbll() {
                return _super.call(this) || this;
            }
            /**
            * 获取商品标题与图片数据
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.getBasicOnlinePromotionInfo = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetBasicOnlinePromotionInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
           * 商品标题与图片更新
           * @param args 接口参数
           * @param callback 回调函数
           */
            onlinepromotionbll.prototype.updatetOnlinePromotionInfo = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdatetOnlinePromotionInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 商品标题与图片更新-关键词分类
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.updateOnlinePromotionKeyWords = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdateOnlinePromotionKeyWords", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
              * 商品标题与图片更新-标题组合
              * @param args 接口参数
              * @param callback 回调函数
              */
            onlinepromotionbll.prototype.updateOnlinePromotionTitleCombo = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdateOnlinePromotionTitleCombo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取推广计划基础设置数据和推广单元设置数据
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.getOnlinePlanInfo = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetOnlinePlanInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取投放平台 地域 时间基础数据
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.getOnlinePlanSetUpBasicInfo = function (args, callback) {
                var res = {
                    taskDataID: args
                };
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetOnlinePlanSetUpBasicInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取推广计划设置数据
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.getOnlinePlanDBInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetOnlinePlanDBInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 模块更新推广计划基础设置
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.updateOnlinePlanBasic = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdateOnlinePlanBasic", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 查询内置推广单元数据列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.getPromotionUnits = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetPromotionUnits", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 新建推广单元数据
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.insertPromotionUnits = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "InsertPromotionUnits", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 删除推广单元
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.deleletPromotionUnits = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "DeleletPromotionUnits", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取关键词表
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.getPromotionKeyWords = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "GetPromotionKeyWords", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 新增关键词表
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.insertPromotionKeyWords = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "InsertPromotionKeyWords", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            *  获取编辑的关键词信息
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.getPromotionKeyWordsInfo = function (args, callback) {
                if (!args || args == undefined) {
                    return;
                }
                var res = {
                    promokeywordsID: args
                };
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetPromotionKeyWordsInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            *  单个修改出价和批量修改匹配方式
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.updatePromotionKeyWords = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdatePromotionKeyWords", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            *  批量修改关键词出价
            * @param args 接口参数
            * @param callback 回调函数
            */
            onlinepromotionbll.prototype.batchUpdatePromotionKeyWordsOffer = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "BatchUpdatePromotionKeyWordsOffer", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  关键字批量删除
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.deletePromotionKeyWords = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "DeletePromotionKeyWords", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  关键字批量删除
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.resetDeletePromotionKeyWords = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "ResetDeletePromotionKeyWords", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  获取精选人群信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.getPromotionSelectedCrowds = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "GetPromotionSelectedCrowds", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  批量更新推广人群溢价
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.updatePromotionSelectedCrowds = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdatePromotionSelectedCrowds", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  批量删除推广人群
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.deletePromotionSelectedCrowds = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "DeletePromotionSelectedCrowds", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  批量删除推广人群
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.resetDeletePromotionSelectedCrowds = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "ResetDeletePromotionSelectedCrowds", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  添加基础访客人群
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.insertPromotionSelectedCrowds = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "InsertPromotionSelectedCrowds", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  修改基础访客人群
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.updateSelectedCrowds = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdateSelectedCrowds", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  添加特殊访客人群
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.insertPromotionSpecialSelectedCrowds = function (args, callback) {
                args.selectedCorwds = JSON.parse(args.selectedCorwds);
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "InsertPromotionSpecialSelectedCrowds", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 非内置特殊属性人群
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.getBuiltSelectedCrowds = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetBuiltSelectedCrowds", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据推广人群查询
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.getSelectedCrowdsEntity = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetSelectedCrowdsEntity", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 获取推广单元创意列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.getPromotionCreatives = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "GetPromotionCreatives", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  获取推广创意方式
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.getPromotionCreativesType = function (args, callback) {
                var res = {
                    PromotionUnitsID: args
                };
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "GetPromotionCreativesType", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  添加推广单元创意
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.insertPromotionCreatives = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "InsertPromotionCreatives", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  删除推广单元创意
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.deletePromotionCreatives = function (args, callback) {
                var res = {
                    CreativeID: args.CreativeID,
                    ExperimentID: args.ExperimentID,
                    TaskDataID: args.TaskDataID,
                    PromoUnitsID: args.PromoUnitsID
                };
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.get(url + "DeletePromotionCreatives", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             *  更新推广创意方式
             * @param args 接口参数
             * @param callback 回调函数
             */
            onlinepromotionbll.prototype.updatePromotionCreativeType = function (args, callback) {
                this.initService("OnlinepromotionAPI", function (url) {
                    axios.post(url + "UpdatePromotionCreativeType", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return onlinepromotionbll;
        }(ap.core.worker));
        onlinepromotion.onlinepromotionbll = onlinepromotionbll;
        var worker = new allpasshve.onlinepromotion.onlinepromotionbll();
    })(onlinepromotion = allpasshve.onlinepromotion || (allpasshve.onlinepromotion = {}));
})(allpasshve || (allpasshve = {}));
