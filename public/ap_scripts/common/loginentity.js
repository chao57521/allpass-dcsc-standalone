var ap;
(function (ap) {
    var scripts;
    (function (scripts) {
        var common;
        (function (common) {
            var loginentity = /** @class */ (function () {
                function loginentity() {
                    this.loginEntity = {};
                    this.entityName = "LoginEntity";
                    this.acbbstore = new ap.utility.db.LocalStore("ACBB_hve", ap.utility.db.DbType.sessionStorage);
                }
                Object.defineProperty(loginentity, "instance", {
                    get: function () {
                        if (!this.obj)
                            this.obj = new loginentity();
                        return this.obj;
                    },
                    enumerable: false,
                    configurable: true
                });
                loginentity.prototype.getLoginEntity = function () {
                    if (!this.acbbstore.get(this.entityName)) {
                        if (window.location.href.toLowerCase().indexOf("login.html") < 0) {
                            window.location.href = acbbCommon.GetPath("/login.html");
                        }
                        return this.loginEntity;
                    }
                    var _loginEntity = JSON.parse(Base64.decode(this.acbbstore.get(this.entityName)));
                    if (_loginEntity && _loginEntity.userRole != 1) {
                        if (_loginEntity.userRole == 3) { //管理员
                            if (window.location.href.toLowerCase().indexOf("admin") < 0 && window.location.href.toLowerCase().indexOf("base") < 0 && window.location.href.toLowerCase().indexOf("/login.html") < 0) {
                                window.location.href = acbbCommon.GetPath("/login.html");
                            }
                        }
                        else if (_loginEntity.userRole == 2) { //教师
                            if (window.location.href.toLowerCase().indexOf("teacher") < 0 && window.location.href.toLowerCase().indexOf("base") < 0 && window.location.href.toLowerCase().indexOf("video") < 0 && window.location.href.toLowerCase().indexOf("/login.html") < 0) {
                                window.location.href = acbbCommon.GetPath("/login.html");
                            }
                        }
                        this.loginEntity.userRole = _loginEntity.userRole;
                        this.loginEntity.realName = _loginEntity.realName;
                        this.loginEntity.browserName = _loginEntity.browserName;
                        this.loginEntity.logoPath = _loginEntity.logoPath;
                        this.loginEntity.backTitle = _loginEntity.backTitle;
                        this.loginEntity.frontTitle = _loginEntity.frontTitle;
                        this.loginEntity.name = _loginEntity.name;
                        this.loginEntity.userID = _loginEntity.userID;
                    }
                    else if (_loginEntity && _loginEntity.userRole == 1) {
                        if (window.location.href.toLowerCase().indexOf(".html") < 0) {
                            window.location.href = acbbCommon.GetPath("/login.html");
                        }
                        if (!(window.location.href.toLowerCase().indexOf("base") > 0 || window.location.href.toLowerCase().indexOf("student") > 0 || window.location.href.toLowerCase().indexOf("commoditydescribe") > 0 || window.location.href.toLowerCase().indexOf("/live/") > 0 || window.location.href.toLowerCase().indexOf("customer") > 0 || window.location.href.toLowerCase().indexOf("softmarket") > 0 || window.location.href.toLowerCase().indexOf("onlinepromotion") > 0 || window.location.href.toLowerCase().indexOf("marketplan") > 0 || window.location.href.toLowerCase().indexOf("newmedia") > 0 || window.location.href.toLowerCase().indexOf("livebroadcast") > 0 || window.location.href.toLowerCase().indexOf("video") > 0 || window.location.href.toLowerCase().indexOf("ruralcommerce") > 0 || window.location.href.toLowerCase().indexOf("crossstore") > 0 || window.location.href.toLowerCase().indexOf("logistics") > 0) && window.location.href.toLowerCase().indexOf("/login.html") < 0) {
                            window.location.href = acbbCommon.GetPath("/login.html");
                        }
                        this.loginEntity.userRole = _loginEntity.userRole;
                        this.loginEntity.userID = _loginEntity.userID;
                        this.loginEntity.loginName = _loginEntity.loginName;
                        this.loginEntity.realName = _loginEntity.realName;
                        this.loginEntity.logoPath = _loginEntity.logoPath;
                        this.loginEntity.backTitle = _loginEntity.backTitle;
                        this.loginEntity.frontTitle = _loginEntity.frontTitle;
                        this.loginEntity.name = _loginEntity.name;
                        this.loginEntity.experimentID = _loginEntity.experimentID;
                        this.loginEntity.taskDataID = _loginEntity.taskDataID;
                        this.loginEntity.experimentName = _loginEntity.experimentName;
                        this.loginEntity.examinationName = _loginEntity.examinationName;
                        this.loginEntity.experimentType = _loginEntity.experimentType;
                        this.loginEntity.browserName = _loginEntity.browserName;
                        this.loginEntity.endTime = _loginEntity.endTime;
                        this.loginEntity.taskMainID = _loginEntity.taskMainID;
                        this.loginEntity.minuSeconds = _loginEntity.minuSeconds;
                        this.loginEntity.basicData = _loginEntity.basicData;
                        this.loginEntity.skillsModule = _loginEntity.skillsModule;
                    }
                    else {
                        if (!(window.location.href.toLowerCase().indexOf("login.html") > -1)) {
                            window.location.href = acbbCommon.GetPath("/login.html");
                        }
                    }
                    return this.loginEntity;
                };
                loginentity.prototype.setLoginEntity = function (responseData) {
                    responseData = Base64.encode(JSON.stringify(responseData));
                    this.acbbstore.set(this.entityName, responseData);
                };
                loginentity.prototype.clearLoginEntity = function () {
                    this.acbbstore.remove(this.entityName);
                };
                loginentity.obj = null;
                return loginentity;
            }());
            common.loginentity = loginentity;
            var tokenentity = /** @class */ (function () {
                function tokenentity() {
                    this.tokenEntity = {};
                    this.EntityName = "TokenEntity";
                    this.acbbstore = new ap.utility.db.LocalStore("ACBB_actb", ap.utility.db.DbType.sessionStorage);
                }
                Object.defineProperty(tokenentity, "instance", {
                    get: function () {
                        if (!this.obj)
                            this.obj = new tokenentity();
                        return this.obj;
                    },
                    enumerable: false,
                    configurable: true
                });
                tokenentity.prototype.getTokenEntity = function () {
                    if (!this.acbbstore.get(this.EntityName)) {
                        if (window.location.href.indexOf('login.html') > -1) {
                            return this.tokenEntity;
                        }
                    }
                    var _tokenEntity = JSON.parse(Base64.decode(this.acbbstore.get(this.EntityName)));
                    if (_tokenEntity) {
                        this.tokenEntity.accessToken = _tokenEntity.accessToken;
                        this.tokenEntity.refreshToken = _tokenEntity.refreshToken;
                    }
                    return this.tokenEntity;
                };
                tokenentity.prototype.setTokenEntity = function (responseData) {
                    responseData = Base64.encode(JSON.stringify(responseData));
                    this.acbbstore.set(this.EntityName, responseData);
                };
                tokenentity.prototype.clearTokenEntity = function () {
                    this.acbbstore.remove(this.EntityName);
                };
                tokenentity.obj = null;
                return tokenentity;
            }());
            common.tokenentity = tokenentity;
        })(common = scripts.common || (scripts.common = {}));
    })(scripts = ap.scripts || (ap.scripts = {}));
})(ap || (ap = {}));
