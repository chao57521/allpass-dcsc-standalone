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
** 创建人: 刘淑
** 创建日期: 2022年5月27日 11时28分
** 描 述: 登录
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var login;
    (function (login) {
        var LoginEntity = ap.scripts.common.loginentity;
        var loginmain = /** @class */ (function (_super) {
            __extends(loginmain, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function loginmain(businessName) {
                var _this = _super.call(this, businessName, "/getCopyRight/copyRightSearch") || this;
                _this.loginEntity = {};
                _this.loginplaceholder = "账号";
                //版本提示
                _this.browserTips = "";
                _this.browserName = "";
                //系统版权信息
                _this.title = "";
                _this.systemName = "";
                _this._KEY = "12345678900000001234567890000000"; //32位
                _this._IV = "1234567890000000"; //16位
                //验证码
                _this.codeBase = "";
                _this.code = "";
                //系统版权信息
                _this.backTitle = "";
                _this.frontTitle = "";
                _this.logo = "";
                _this.copyRightName = "";
                _this.supportUnit = "";
                //版权查找实体
                _this.copyRightSearch = {
                    isDefault: ap.common.commonenum.IsDefault.非默认
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            loginmain.prototype.initAtInteractive = function () {
                var self = this;
                self.txtUsername = new ap.ui.widget.input("txtUsername");
                self.txtPassword = new ap.ui.widget.input("txtPassword");
            };
            /**
             * 初始化静态数据
             */
            loginmain.prototype.renderData = function () {
                var self = this;
                this.CheckBrowser();
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            loginmain.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            loginmain.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 获取版权信息回调
            * @param data
            */
            loginmain.prototype.on_getCopyRight = function (data) {
                var self = this;
                self.backTitle = data.BackTitle;
                self.frontTitle = data.FrontTitle;
                self.copyRightName = data.CopyRightName;
                self.supportUnit = data.SupportUnit;
                self.logo = acbbBasicConfig.GetPluginValueImg("imgread") + data.LogoPath;
                document.title = data.FrontTitle;
                self.action("/createCheckCodeImage/");
            };
            /**
             * 回调-查询验证码回调
             * @param data
             */
            loginmain.prototype.on_createCheckCodeImage = function (data) {
                var self = loginself;
                self.codeBase = data.ImageBase;
                self.loginEntity.imageKey = data.ImageKey;
            };
            /**
             * 重新生成验证码
             */
            loginmain.prototype.replaceImage = function () {
                var self = loginself;
                self.action("/createCheckCodeImage/");
            };
            /**
             * 登录
             */
            loginmain.prototype.loginClick = function () {
                var self = loginself;
                if (!$("#loginform").validate()) {
                    return;
                }
                self.loginEntity.loginName = self.Encrypt(self.txtUsername.value);
                self.loginEntity.loginPassword = self.Encrypt(self.txtPassword.value);
                // self.loginEntity.loginName = self.txtUsername.value;
                // self.loginEntity.loginPassword = self.txtPassword.value;
                self.loginEntity.imageValue = self.code;
                //  self.action("/studentLogin/loginEntity");
                self.action("/getUserByLogin/loginEntity");
            };
            /**
            * 回调-登录验证
            * @param data
            */
            loginmain.prototype.on_getUserByLogin = function (data) {
                var self = loginself;
                if (data.flag == 1) {
                    sessionStorage.version = acbbBasicConfig.version;
                    if (data.token) { ap.scripts.common.tokenentity.instance.setTokenEntity(data.token); }
                    var response = JSON.parse(data.result);
                    //将模板存进session
                    var template = new ap.utility.template.handletemplate();
                    template.SaveTemplate(function () {
                        var responseData = {
                            userID: JSON.parse(data.result).UserID,
                            loginName: JSON.parse(data.result).LoginName,
                            realName: response.RealName,
                            userRole: response.UserRole,
                            logoPath: self.logo,
                            backTitle: self.backTitle,
                            frontTitle: self.frontTitle,
                        };
                        if (response.UserRole == ap.common.commonenum.UserType.管理员) {
                            LoginEntity.instance.setLoginEntity(responseData);
                            window.location.href = acbbCommon.GetPath("/admin/views/usermanage.html");
                        }
                        else if (response.UserRole == ap.common.commonenum.UserType.教师) {
                            //  window.location.href = acbbCommon.GetPath("/jury/views/tasklist.html");
                            LoginEntity.instance.setLoginEntity(responseData);
                            window.location.href = acbbCommon.GetPath("/teacher/views/classmanage.html");
                        }
                        else {
                            // responseData.experimentID = acbbBasicConfig.practice_ExperimentID;
                            responseData.experimentType = ap.common.commonenum.experimentType.练习模式;
                            LoginEntity.instance.setLoginEntity(responseData);
                            // window.location.href = acbbCommon.GetPath("/base/views/mypractice.html");
                            window.location.href = acbbCommon.GetPath("/base/views/jobskill.html");
                        }
                    });
                }
                else if (data.flag == -1) {
                    Dialog.Alert(acbbTips.GetValue("NameOrPasswordError"), 8);
                }
                else if (data.flag == -2) {
                    Dialog.Alert("验证码已过期", 8);
                }
                else if (data.flag == -3) {
                    Dialog.Alert("验证码错误", 8);
                }
            };
            /**
             * 加密
             * @param str
             */
            loginmain.prototype.Encrypt = function (str) {
                var key = CryptoJS.enc.Utf8.parse(this._KEY);
                var iv = CryptoJS.enc.Utf8.parse(this._IV);
                var encrypted = '';
                var srcs = CryptoJS.enc.Utf8.parse(str);
                encrypted = CryptoJS.AES.encrypt(srcs, key, {
                    iv: iv,
                    mode: CryptoJS.mode.CBC,
                    padding: CryptoJS.pad.Pkcs7
                });
                return encrypted.ciphertext.toString();
            };
            /**
             * 回车登录方法
             */
            loginmain.prototype.enter = function () {
                setTimeout(function () {
                    loginself.loginClick();
                }, 10);
            };
            /**
             * 检测浏览器版本
             */
            loginmain.prototype.CheckBrowser = function () {
                var checkBrowser = new ap.scripts.common.CheckBrowser();
                var browser = checkBrowser.Check();
                this.browserName = browser.Name;
                //兼容低版本浏览器
                if (!browser.IsAllow) {
                    var tipDom = document.getElementsByClassName('m-versiontip');
                    if (tipDom.length > 0) {
                        tipDom[0].style.display = '';
                        var txtDom = tipDom[0].getElementsByTagName("p");
                        if (txtDom.length > 0) {
                            txtDom[0].innerHTML = browser.Tips;
                        }
                    }
                }
                this.browserTips = browser.Tips;
            };
            return loginmain;
        }(ap.core.page));
        login.loginmain = loginmain;
    })(login = allpasssvp.login || (allpasssvp.login = {}));
})(allpasssvp || (allpasssvp = {}));
var loginself = new allpasssvp.login.loginmain("ap_module_login/workers/loginbll.js");
