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
** 创建日期: 2022年08月24日 15时07分
** 描 述:    登录页bll
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var module;
    (function (module) {
        var login;
        (function (login) {
            importScripts("../../ap_core/ap_worker.js");
            var loginbll = /** @class */ (function (_super) {
                __extends(loginbll, _super);
                function loginbll() {
                    return _super.call(this) || this;
                }
                /**
                 * 根据是否默认查询版权信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                loginbll.prototype.getCopyRight = function (args, callback) {
                    this.initService("LoginAPI", function (url) {
                        axios.get(url + "GetCopyRight", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 学生登录
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                loginbll.prototype.studentLogin = function (args, callback) {
                    this.initService("LoginAPI", function (url) {
                        axios.post(url + "StudentLogin", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                /**
                 * 管理员/阅卷人登录
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                loginbll.prototype.adminLogin = function (args, callback) {
                    this.initService("LoginAPI", function (url) {
                        axios.post(url + "AdminLogin", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                /**
                 * 全体登录
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                loginbll.prototype.getUserByLogin = function (args, callback) {
                    this.initService("LoginAPI", function (url) {
                        axios.post(url + "GetUserByLogin", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                /**
                 * 生成获取验证码
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                loginbll.prototype.createCheckCodeImage = function (args, callback) {
                    this.initService("LoginAPI", function (url) {
                        axios.get(url + "createCheckCodeImage", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                return loginbll;
            }(ap.core.worker));
            login.loginbll = loginbll;
            var worker = new ap.module.login.loginbll();
        })(login = module.login || (module.login = {}));
    })(module = ap.module || (ap.module = {}));
})(ap || (ap = {}));
