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
** 创建人:   刘淑
** 创建日期: 2022年09月13日 11时41分
** 描 述:    直播营销bll
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var livebroadcast;
    (function (livebroadcast) {
        importScripts("../../ap_core/ap_worker.js");
        var livebll = /** @class */ (function (_super) {
            __extends(livebll, _super);
            function livebll() {
                return _super.call(this) || this;
            }
            /**
             * 获取直播流程策划和单品脚本策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getLiveMarketList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetLiveMarketList", {
                        params: args
                    }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取直播流程策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getLiveProcessList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetLiveProcessList", {
                        params: args
                    }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 根据题目获取选项
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getLiveDesignList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetLiveDesignList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存直播流程策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.updateLivePlanInfo = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdateLivePlanInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存1条单品脚本策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.UpdaeScirptPlanSingle = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdaeScirptPlanSingle', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存多条单品脚本策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.UpdateScriptPlanMulti = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdateScriptPlanMulti', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 删除单品脚本策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.delScriptPlan = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdateScriptPlanMulti', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取单品脚本策划列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getScirptPlanList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetScirptPlanList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取宝贝、优惠券、抽奖、 秒杀推送、屏蔽管理、弹幕回答、情景处理等信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getLivePerformList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetLivePerformList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取屏蔽词列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getShieldList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetShieldList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取弹幕回答列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getBarrageAnswerList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetBarrageAnswerList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取情景处理列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getScenList = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetScenList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存宝贝/优惠券/抽奖/秒杀推送
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.updatePerformInfo = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdatePerformInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存屏蔽管理
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.updatePerformBlockWordInfo = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdatePerformBlockWordInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存弹幕
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.updateBarrageAnswerInfo = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdateBarrageAnswerInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存情景处理
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.updateSceneDealInfo = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdateSceneDealInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 直播执行-直播执行操作状态
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.liveBroadOperation = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "LiveBroadOperation", { params: args }).then(function (response) {
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
            * 直播运维-获取直播运维数据信息
            * @param args 接口参数
            * @param callback 回调函数
            */
            livebll.prototype.getLiveOperation = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.get(url + "GetLiveOperation", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 直播运维-保存订单处理
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.updateOrderDeal = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdateOrderDeal', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 直播运维-保存弹幕数据分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.updateLiveOperation = function (args, callback) {
                this.initService("LiveBroadcastAPI", function (url) {
                    axios.post(url + 'UpdateLiveOperation', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return livebll;
        }(ap.core.worker));
        livebroadcast.livebll = livebll;
        var worker = new allpasshve.livebroadcast.livebll();
    })(livebroadcast = allpasshve.livebroadcast || (allpasshve.livebroadcast = {}));
})(allpasshve || (allpasshve = {}));
