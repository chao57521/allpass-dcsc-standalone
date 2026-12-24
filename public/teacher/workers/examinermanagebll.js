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
var allpasshve;
(function (allpasshve) {
    var jury;
    (function (jury) {
        importScripts("../../ap_core/ap_worker.js");
        var examinermanagebll = /** @class */ (function (_super) {
            __extends(examinermanagebll, _super);
            function examinermanagebll() {
                return _super.call(this) || this;
            }
            //查询竞赛计划列表
            examinermanagebll.prototype.getExaminerExaminationPlanPageList = function (args, callback) {
                this.initService("JuryAPI", function (url) {
                    axios.get(url + "GetExaminerExaminationPlanPageList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            //查询考试模块列表
            examinermanagebll.prototype.getCommonExperimentModuleDBList = function (args, callback) {
                var conf = { experimentID: args };
                this.initService("JuryAPI", function (url) {
                    axios.get(url + "GetCommonExperimentModuleDBList", { params: conf }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            //分页查询裁判考生列表
            examinermanagebll.prototype.getExaminerExamineeScorePageList = function (args, callback) {
                this.initService("JuryAPI", function (url) {
                    axios.get(url + "GetExaminerExamineeScorePageList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            //获取单个竞赛计划详情对象
            examinermanagebll.prototype.getAllExaminerExamineeScoreList = function (args, callback) {
                this.initService("JuryAPI", function (url) {
                    axios.get(url + "getAllExaminerExamineeScoreList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            //获取阅卷人评分详情
            examinermanagebll.prototype.getAllJudgeScoreSetList = function (args, callback) {
                var cong = { skillsModule: args };
                this.initService("JuryAPI", function (url) {
                    axios.get(url + "GetAllJudgeScoreSetList", { params: cong }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            //阅卷人保存单个学生成绩
            examinermanagebll.prototype.saveStudentScore = function (args, callback) {
                args.modelScoreDetail = JSON.parse(args.modelScoreDetail);
                this.initService("JuryAPI", function (url) {
                    axios.post(url + "SaveStudentScore", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            //阅卷人提交
            examinermanagebll.prototype.saveExaminerExperimentSubmit = function (args, callback) {
                this.initService("JuryAPI", function (url) {
                    axios.post(url + "SaveExaminerExperimentSubmit", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            //获取教师评分详情
            examinermanagebll.prototype.getExaminerExamineeScoreDetailComparisonList = function (args, callback) {
                this.initService("JuryAPI", function (url) {
                    axios.get(url + "GetExaminerExamineeScoreDetailComparisonList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            //获取学生作品
            examinermanagebll.prototype.getStudentWorks = function (args, callback) {
                this.initService("JuryAPI", function (url) {
                    axios.get(url + "GetStudentWorks", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return examinermanagebll;
        }(ap.core.worker));
        jury.examinermanagebll = examinermanagebll;
        var worker = new allpasshve.jury.examinermanagebll();
    })(jury = allpasshve.jury || (allpasshve.jury = {}));
})(allpasshve || (allpasshve = {}));
