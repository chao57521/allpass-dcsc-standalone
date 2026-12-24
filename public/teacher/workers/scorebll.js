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
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        importScripts("../../ap_core/ap_worker.js");
        var blockwordbll = /** @class */ (function (_super) {
            __extends(blockwordbll, _super);
            /**
             * 构造函数
             */
            function blockwordbll() {
                return _super.call(this) || this;
            }
            /**
             * 同步成绩
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.syncScore = function (args, callback) {
                var self = this;
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "SyncScore", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 考试计划下所有学生成绩
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.getStudentScoreList = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.post(url + "GetStudentScoreList", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 考试计划下所有学生成绩
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.getExperimentSynchronize = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetExperimentSynchronize", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 导出成绩
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.exportScore = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.post(url + "ExportScore", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 根据学生编号和考试计划获取学生多次考试成绩详情
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.getStudentScoreDetail = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetStudentScoreDetail", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 获取学生某个模块系统得分详情、阅卷人得分详情
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.getStudentSystemJudgeScoreDetail = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetStudentSystemJudgeScoreDetail", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return blockwordbll;
        }(ap.core.worker));
        teacher.blockwordbll = blockwordbll;
        var worker = new allpassdcsc.teacher.blockwordbll();
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
