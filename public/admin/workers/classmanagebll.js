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
** 创建日期: 2022年05月31日 11时00分
** 描 述: 管理员-班级管理bll
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var allpassdcsc;
    (function (allpassdcsc) {
        var admin;
        (function (admin) {
            importScripts("../../ap_core/ap_worker.js");
            var classmanagebll = /** @class */ (function (_super) {
                __extends(classmanagebll, _super);
                function classmanagebll() {
                    return _super.call(this) || this;
                }
                /**
                 * 添加/编辑班级信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.updateClass = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "UpdateClass", { params: args }).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                /**
                 * 获取班级信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.getClass = function (args, callback) {
                    var condition = { classID: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetClass", { params: condition }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 获取老师带的班级
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.getClassList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetClassList", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 删除班级
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.deleteClass = function (args, callback) {
                    var condition = { ClassID: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "deleteClass", { params: condition }).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                /**
                 * 分页查询学生列表
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.getStudentList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "getStudentList", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 重置学生密码
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.resetStudentPassWord = function (args, callback) {
                    var condition = { studentID: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "ResetStudentPassWord", { params: condition }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 添加/更新学生信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.updateStudent = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "UpdateStudent", args).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 删除学生
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.deleteStudent = function (args, callback) {
                    var condition = { studentIDs: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "deleteStudent", { params: condition }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 根据学生编号获取学生信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.getStudent = function (args, callback) {
                    var condition = { StudentID: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "getStudent", { params: condition }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 导入学生
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                classmanagebll.prototype.importStu = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "importStu", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                return classmanagebll;
            }(ap.core.worker));
            admin.classmanagebll = classmanagebll;
            var worker = new ap.allpassdcsc.admin.classmanagebll();
        })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
    })(allpassdcsc = ap.allpassdcsc || (ap.allpassdcsc = {}));
})(ap || (ap = {}));
