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
** 创建日期: 2022年09月22日 13时42分
** 描 述:    学生实验任务入口bll
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var module;
    (function (module) {
        var base;
        (function (base) {
            importScripts("../../ap_core/ap_worker.js");
            var taskbll = /** @class */ (function (_super) {
                __extends(taskbll, _super);
                function taskbll() {
                    return _super.call(this) || this;
                }
                /**
                 * 获取实验模块任务信息列表
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                taskbll.prototype.getExperimentModuleList = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "GetExperimentModuleList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 练习模式-获取实验模块任务指定信息列表
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                taskbll.prototype.getExperimentModulePracticeList = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "GetExperimentModulePracticeList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 获取操作详情
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                taskbll.prototype.getOperationlist = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "GetOperationlist", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 统计
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                taskbll.prototype.getPracticeList = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "GetPracticeList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 重置任务
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                taskbll.prototype.resetTask = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + "ResetTask", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                /**
                * 进入任务（练习模式）
                * @param args 接口参数
                * @param callback 回调函数
                */
                taskbll.prototype.enterStudentExperimentTask = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + "EnterStudentExperimentTask", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //练习列表
                taskbll.prototype.enterPracticeExperiment = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + "EnterPracticeExperiment", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                return taskbll;
            }(ap.core.worker));
            base.taskbll = taskbll;
            var worker = new ap.module.base.taskbll();
        })(base = module.base || (module.base = {}));
    })(module = ap.module || (ap.module = {}));
})(ap || (ap = {}));
