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
** 创建日期: 2022年09月05日 11时41分
** 描 述:    客户服务与管理bll
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var customer;
    (function (customer) {
        importScripts("../../ap_core/ap_worker.js");
        var customerbll = /** @class */ (function (_super) {
            __extends(customerbll, _super);
            function customerbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取场景自动回复和问题自动回复列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.getAutoAnswerList = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.post(url + 'GetAutoAnswerList', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取自动回复实体
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.getCustomerAutoReplay = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.get(url + "GetCustomerAutoReplay", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存商品描述模板设计
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.updateAutoReplayInfo = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.post(url + 'UpdateAutoReplayInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取客户咨询列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.getConsultList = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.post(url + 'GetConsultList', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存客户咨询回复
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.updateConsultProcess = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.post(url + 'UpdateConsultProcess', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
            * 获取客户咨询列表
            * @param args 接口参数
            * @param callback 回调函数
            */
            customerbll.prototype.getOrderList = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.get(url + "GetOrderList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
            * 判断输入的物流编号是否正确
            * @param args 接口参数
            * @param callback 回调函数
            */
            customerbll.prototype.getCommonOrderLogistic = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.get(url + "GetCommonOrderLogistic", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 保存订单
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.updateOrderProcessInfo = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.post(url + 'UpdateOrderProcessInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 发送物流信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            customerbll.prototype.sendLogisticInfo = function (args, callback) {
                this.initService("CustomerAPI", function (url) {
                    axios.post(url + 'UpdateOrderProcessInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return customerbll;
        }(ap.core.worker));
        customer.customerbll = customerbll;
        var worker = new allpasshve.customer.customerbll();
    })(customer = allpasshve.customer || (allpasshve.customer = {}));
})(allpasshve || (allpasshve = {}));
