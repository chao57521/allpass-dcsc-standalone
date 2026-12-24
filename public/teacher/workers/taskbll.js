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
** 描 述:    任务管理bll
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        importScripts("../../ap_core/ap_worker.js");
        var taskbll = /** @class */ (function (_super) {
            __extends(taskbll, _super);
            /**
             * 构造函数
             */
            function taskbll() {
                return _super.call(this) || this;
            }
            /**
             * 根据是否默认查询版权信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.getSkillModule = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetSkillModule", { params: null }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据技能模块获取任务书列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.getTaskMainList = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetTaskMainList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据任务书获取考题列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.getTaskDataListByTaskMainID = function (args, callback) {
                var self = this;
                //查询条件
                var conditions = {
                    taskMainID: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetTaskDataListByTaskMainID", { params: conditions }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据获取任务列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.getTaskListByTaskDataID = function (args, callback) {
                var self = this;
                //查询条件
                var conditions = {
                    taskDataID: args
                };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetTaskListByTaskDataID", { params: conditions }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存背景和任务要求
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.updateTaskBackGroundInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateTaskBackGroundInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 更新任务信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.updateTaskInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateTaskInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取系统设置评分列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.getSystemScoreFunctionList = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetSystemScoreFunctionList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据技能模块获取评委打分项
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.getJudgeScoreSetList = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetJudgeScoreSetList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存评分管理
             * @param args 接口参数
             * @param callback 回调函数
             */
            taskbll.prototype.updateJudgeScoreInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateJudgeScoreInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return taskbll;
        }(ap.core.worker));
        admin.taskbll = taskbll;
        var worker = new allpasshve.admin.taskbll();
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
