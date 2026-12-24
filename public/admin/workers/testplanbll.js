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
** 创建人: cj
** 创建日期: 2022年08月31日
** 描 述: 管理员
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var module;
    (function (module) {
        var admin;
        (function (admin) {
            importScripts("../../ap_core/ap_worker.js");
            var testplanbll = /** @class */ (function (_super) {
                __extends(testplanbll, _super);
                function testplanbll() {
                    return _super.call(this) || this;
                }
                //分页查询考试计划列表
                testplanbll.prototype.getPlanPageList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        //原来GetPlanPageList改成GetExperimentPageList
                        axios.get(url + "GetExperimentPageList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //获取单个考试计划详情
                testplanbll.prototype.getPlanOneDetail = function (args, callback) {
                    if (!args) {
                        return;
                    }
                    var condition = { id: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetPlanOneDetail", { params: condition }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //获取任务书列表和对应的考题
                testplanbll.prototype.getTaskMainListAndTaskData = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetTaskMainListAndTaskData", { params: null }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //分页查询考生批次列表
                testplanbll.prototype.getTestBatchPageList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetTestBatchPageList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //查询所有考生批次列表
                testplanbll.prototype.getTestBatchList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetTestBatchList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //保存考试计划
                testplanbll.prototype.savePlan = function (args, callback) {
                    args.experimentEntities = JSON.parse(args.experimentEntities);
                    args.testBatch = JSON.parse(args.testBatch);
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "SavePlan", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //删除考试计划
                testplanbll.prototype.deletePlan = function (args, callback) {
                    var condition = { ids: args };
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "DeletePlan", condition).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //删除考试计划
                testplanbll.prototype.deleteExperiment = function (args, callback) {
                    var condition = { ids: args };
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "DeleteExperiment", condition).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //分页查询考试计划实验列表
                testplanbll.prototype.getExperimentPageList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetExperimentPageList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //获取实验详情
                testplanbll.prototype.getExperimentOneDetail = function (args, callback) {
                    var condition = { id: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetExperimentOneDetail", { params: condition }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //分页查询竞赛计划考生列表
                testplanbll.prototype.getExaminationPlanExamineePageList = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "GetExaminationPlanExamineePageList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //延长实验时间 整体延长
                testplanbll.prototype.changePlanEndTime = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "ChangePlanEndTime", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //延长实验单个学生时间
                testplanbll.prototype.changePlanStudentEndTime = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "ChangePlanStudentEndTime", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //获取单个学生实验结束时间
                testplanbll.prototype.getExperimentStudentOneDetail = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetExperimentStudentOneDetail", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //学生列表
                testplanbll.prototype.getExperimentStudentPageList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetExperimentStudentPageList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                // 查询实验技能模块列表
                testplanbll.prototype.getCommonExperimentModuleDBList = function (args, callback) {
                    var condition = { experimentID: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetCommonExperimentModuleDBList", { params: condition }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //查询分组信息
                testplanbll.prototype.getCommonExperimentExaminerGroupOne = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetCommonExperimentExaminerGroupOne", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //分页查询竞赛计划裁判列表
                testplanbll.prototype.getExaminationPlanExaminerPageList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetExaminationPlanExaminerPageList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //开始评分
                testplanbll.prototype.startScore = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "StartScore", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //删除竞赛计划裁判
                testplanbll.prototype.deleteExaminationPlanExaminer = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "DeleteExaminationPlanExaminer", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //获取阅卷人考生评分比对列表
                testplanbll.prototype.getExaminerExamineeScoreDetailComparisonList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetExaminerExamineeScoreDetailComparisonList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                return testplanbll;
            }(ap.core.worker));
            admin.testplanbll = testplanbll;
            var worker = new ap.module.admin.testplanbll();
        })(admin = module.admin || (module.admin = {}));
    })(module = ap.module || (ap.module = {}));
})(ap || (ap = {}));
