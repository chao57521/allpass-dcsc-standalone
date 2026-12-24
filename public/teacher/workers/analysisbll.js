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
** 创建日期: 2022年09月23日 11时56分
** 描 述:    屏蔽词管理bll
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        importScripts("../../ap_core/ap_worker.js");
        var analysisbll = /** @class */ (function (_super) {
            __extends(analysisbll, _super);
            /**
             * 构造函数
             */
            function analysisbll() {
                return _super.call(this) || this;
            }
            /**
             * 学情分析
             * @param args 接口参数
             * @param callback 回调函数
             */
            analysisbll.prototype.getStudentAnalysis = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetStudentAnalysis", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取老师带的班级
             * @param args 接口参数
             * @param callback 回调函数
             */
            analysisbll.prototype.getClassList = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetClassList", { params: args }).then(function (response) {
                        callback(JSON.parse(response.data));
                    });
                });
            };
            /**
             * 分页获取班级里的学生
             * @param args 接口参数
             * @param callback 回调函数
             */
            analysisbll.prototype.getStudentReportList = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetStudentReportList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 分页获取班级里的学生
             * @param args 接口参数
             * @param callback 回调函数
             */
            analysisbll.prototype.getReportInfo = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetReportInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return analysisbll;
        }(ap.core.worker));
        admin.analysisbll = analysisbll;
        var worker = new allpasshve.admin.analysisbll();
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
