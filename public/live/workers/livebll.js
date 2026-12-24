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
             * 获取直播开场策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getOpenPlanInfo = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.get(url + "GetOpenPlanInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取单个直播开场策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getOpenPlanInfoOne = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.get(url + "GetOpenPlanInfoOne", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存单个直播开场策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.saveOpenPlanInfo = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'SaveOpenPlanInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取商品讲解策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getProductExpPlan = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.get(url + "GetProductExpPlan", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 添加单个直播开场策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.addProductExpPlan = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'AddProductExpPlan', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存单个直播开场策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.saveProductExpPlan = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'SaveProductExpPlan', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 移动单个直播开场策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.moveProductExpPlan = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'MoveProductExpPlan', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 删除单个直播开场策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.removeProductExpPlan = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'RemoveProductExpPlan', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取直播结尾策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getPlanEndInfo = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.get(url + "GetPlanEndInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存直播结尾策划，这里同时需要保存商品讲解策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.savePlanEndInfo = function (args, callback) {
                args.ControlTechniquesIDs = JSON.parse(args.ControlTechniquesIDs);
                args.productExpPlanEntities = JSON.parse(args.productExpPlanEntities);
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'SavePlanEndInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存直播结尾策划结尾话术
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.SavePlanEndScriptInfo = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'SavePlanEndScriptInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取营销活动
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getMarketingPlan = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.get(url + "GetMarketingPlan", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存营销活动策划
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.saveMarketingPlan = function (args, callback) {
                args.MarketingPlanEntitys = JSON.parse(args.MarketingPlanEntitys);
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'SaveMarketingPlan', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 选择营销活动策划，主要是勾选
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.chooseMarketingPlan = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.post(url + 'ChooseMarketingPlan', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取直播须知及流程
             * @param args 接口参数
             * @param callback 回调函数
             */
            livebll.prototype.getFlowList = function (args, callback) {
                this.initService("LiveAPI", function (url) {
                    axios.get(url + "GetFlowList", { params: null }).then(function (response) {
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
