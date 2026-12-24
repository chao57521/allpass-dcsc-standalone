/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人:      张凌峰
** 创建日期:    2016年10月12日 10时01分
** 描 述:      浏览器验证
**----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var scripts;
    (function (scripts) {
        var common;
        (function (common) {
            var CheckBrowser = /** @class */ (function () {
                function CheckBrowser() {
                    this.Tips1 = "您的浏览器版本为{0}";
                    this.Tips2 = this.Tips1 + ",请下载兼容的浏览器版本";
                    this.UserAgent = navigator.userAgent.toLowerCase();
                    this.Browsers = [
                        {
                            Name: "IE",
                            Regex: /rv:([\d.]+)\) like gecko/,
                            AllowMixVersion: 11,
                            IsAllow: true
                        },
                        {
                            Name: "IE",
                            Regex: /msie ([\d.]+)/,
                            AllowMixVersion: 11,
                            IsAllow: true
                        },
                        {
                            Name: "Chrome",
                            Regex: /chrome\/([\d.]+)/,
                            AllowMixVersion: 48,
                            IsAllow: true
                        },
                        {
                            Name: "Firefox",
                            Regex: /firefox\/([\dBrowser.]+)/,
                            AllowMixVersion: 43,
                            IsAllow: true
                        },
                        {
                            Name: "Opera",
                            Regex: /opera.([\d.]+)/,
                            IsAllow: false
                        },
                        {
                            Name: "Safari",
                            Regex: /version\/([\d.]+).*safari/,
                            IsAllow: false
                        }
                    ];
                }
                CheckBrowser.prototype.Check = function () {
                    var ReturnValue = {
                        Name: null,
                        Version: null,
                        Tips: null,
                        IsAllow: true
                    };
                    for (var i = 0; i < this.Browsers.length; i++) {
                        var Browser = this.Browsers[i];
                        var s = this.UserAgent.match(Browser.Regex);
                        if (!s) {
                            continue;
                        }
                        if (!Browser.IsAllow) {
                            ReturnValue.Tips = this.Tips2.replace('{0}', Browser.Name);
                            ReturnValue.Name = Browser.Name;
                            ReturnValue.IsAllow = Browser.IsAllow;
                            break;
                        }
                        var version = s[1].split(".")[0];
                        if (Browser.AllowMixVersion) {
                            if (parseInt(version) >= Browser.AllowMixVersion) {
                                ReturnValue.Tips = '';
                                ReturnValue.Name = Browser.Name;
                                ReturnValue.Version = version;
                                ReturnValue.IsAllow = true;
                            }
                            else {
                                ReturnValue.Tips = this.Tips2.replace('{0}', Browser.Name + " " + version);
                                ReturnValue.Name = Browser.Name;
                                ReturnValue.Version = version;
                                ReturnValue.IsAllow = false;
                            }
                        }
                        else {
                            ReturnValue.Tips = this.Tips2.replace('{0}', Browser.Name + " " + version);
                            ReturnValue.Name = Browser.Name;
                            ReturnValue.Version = version;
                            ReturnValue.IsAllow = false;
                        }
                        break;
                    }
                    return ReturnValue;
                };
                return CheckBrowser;
            }());
            common.CheckBrowser = CheckBrowser;
        })(common = scripts.common || (scripts.common = {}));
    })(scripts = ap.scripts || (ap.scripts = {}));
})(ap || (ap = {}));
