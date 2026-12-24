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
** 创建人: dmj
** 创建日期: 2017年1月3日 09时00分
** 描 述: 班级管理逻辑
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var ui;
    (function (ui) {
        var com;
        (function (com) {
            importScripts("../../ap_core/ap_worker.js");
            var ap_rightsidebarbll = /** @class */ (function (_super) {
                __extends(ap_rightsidebarbll, _super);
                function ap_rightsidebarbll() {
                    var _this = _super.call(this) || this;
                    importScripts("../../ap_scripts/basic/axiospackage.js");
                    return _this;
                }
                /**
                 * 提交任务
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                ap_rightsidebarbll.prototype.submitStudentExperimentTask = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + 'SubmitStudentExperimentTask', args).then(function (response) {
                            callback(JSON.parse(response.data));
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 提交任务
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                ap_rightsidebarbll.prototype.enterStudentExperimentTaskTwo = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + 'EnterStudentExperimentTaskTwo', args).then(function (response) {
                            callback(JSON.parse(response.data));
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 根据任务编号获取任务信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                ap_rightsidebarbll.prototype.getTaskInfo = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + 'GetTaskInfo', args).then(function (response) {
                            callback(JSON.parse(response.data));
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                * 根据学生编号获取学生是否有报告
                * @param args 接口参数
                * @param callback 回调函数
                */
                ap_rightsidebarbll.prototype.getStudentReportCount = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + 'GetStudentReportCount', args).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                return ap_rightsidebarbll;
            }(ap.core.worker));
            com.ap_rightsidebarbll = ap_rightsidebarbll;
            var worker = new ap.ui.com.ap_rightsidebarbll();
        })(com = ui.com || (ui.com = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
