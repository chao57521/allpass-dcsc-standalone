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
** 创建日期: 2022年08月25日 09时52分
** 描 述:    客户服务与管理bll
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        importScripts("../../ap_core/ap_worker.js");
        var customerbll = /** @class */ (function (_super) {
            __extends(customerbll, _super);
            /**
             * 构造函数
             */
            function customerbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取自动回复列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.getAutoReplayList = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetAutoReplayList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/更新自动回复设置
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.updateAutoReplayInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateAutoReplayInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 根据自动回复编号获取自动回复设置信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.getAutoReplayInfo = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetAutoReplayInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 单个/批量删除
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.deleteAutoReplay = function (args, callback) {
                var self = this;
                var condition = {
                    autoReplaySetIDs: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "DeleteAutoReplay", { params: condition }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取自动回复列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            customerbll.prototype.getCustomerConsultList = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetCustomerConsultList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/更新客户咨询设置
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.updateCustomerConsultInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateCustomerConsultInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 根据问题设置编号获取客户咨询问题信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.getCommonCustomerInfo = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetCommonCustomerInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 单个/批量删除
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.deleteCustomerConsult = function (args, callback) {
                var self = this;
                var condition = {
                    questionSetIDs: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "DeleteCustomerConsult", { params: condition }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取订单处理列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            customerbll.prototype.getOrderList = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetOrderList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 添加/更新订单设置
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.updateOrderInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateOrderInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 根据订单编号获取订单信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.getCommonOrderInfo = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetCommonOrderInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 单个/批量删除
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.deleteOrder = function (args, callback) {
                var self = this;
                var condition = {
                    orderIDs: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "DeleteOrder", { params: condition }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 根据技能模块获取任务书列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            customerbll.prototype.getTaskMainList = function (args, callback) {
                var self = this;
                var conditions = {
                    skillsModule: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetTaskMainList", { params: conditions }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return customerbll;
        }(ap.core.worker));
        admin.customerbll = customerbll;
        var worker = new allpasshve.admin.customerbll();
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
