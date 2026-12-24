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
** 创建日期: 2022年05月30日 09时35分
** 描 述: 管理员-用户管理bll
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var allpassdcsc;
    (function (allpassdcsc) {
        var admin;
        (function (admin) {
            importScripts("../../ap_core/ap_worker.js");
            var usermanagebll = /** @class */ (function (_super) {
                __extends(usermanagebll, _super);
                function usermanagebll() {
                    var _this = _super.call(this) || this;
                    importScripts("../../ap_scripts/basic/axiospackage.js");
                    return _this;
                }
                /**
                 * 检查密码正确性-管理员
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.checkAdminPwd = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "CheckAdminPwd", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 修改密码-管理员
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.updateAdminPwd = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "UpdateAdminPwd", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 检查密码正确性-教师
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.checkTeacherPwd = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "CheckTeacherPwd", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 修改密码-教师
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.updateTeacherPwd = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "UpdateTeacherPwd", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 添加/更新教师信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.updateTeacher = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.post(url + "UpdateTeacher", args).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 重置教师密码
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.resetTeacherPassWord = function (args, callback) {
                    var condition = { teacherID: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "ResetTeacherPassWord", { params: condition }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 获取教师信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.getTeacher = function (args, callback) {
                    var condition = { teacherID: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "getTeacher", { params: condition }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 分页获取教师列表信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.getTeacherList = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetTeacherList", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 删除教师信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.deleteTeacher = function (args, callback) {
                    var condition = { teacherIDs: args };
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "DeleteTeacher", { params: condition }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 导入教师
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.importTeacher = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "ImportTeacher", { params: args }).then(function (response) {
                            callback(JSON.parse(response.data));
                        });
                    });
                };
                /**
                 * 获取规则设置
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.getExamSetting = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "GetExamSetting", { params: args }).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                /**
                 * 保存规则设置
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                usermanagebll.prototype.updateExamSetting = function (args, callback) {
                    this.initService("AdminAPI", function (url) {
                        axios.get(url + "UpdateExamSetting", { params: args }).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                return usermanagebll;
            }(ap.core.worker));
            admin.usermanagebll = usermanagebll;
            var worker = new ap.allpassdcsc.admin.usermanagebll();
        })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
    })(allpassdcsc = ap.allpassdcsc || (ap.allpassdcsc = {}));
})(ap || (ap = {}));
