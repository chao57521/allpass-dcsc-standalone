/// <reference path="../../ap_widget_function/db/ap_widget_db.ts" />
/// <reference path="../../ap_widget_function/ajax/ap_widget_ajax.ts" />
var ap;
(function (ap) {
    var scripts;
    (function (scripts) {
        var common;
        (function (common) {
            var acbbcommon = /** @class */ (function () {
                function acbbcommon() {
                    this.LoadUrl = "";
                    this.GetLocationHref();
                }
                acbbcommon.prototype.JsonParse = function (val) {
                    return JSON.parse(val);
                };
                acbbcommon.prototype.JsonStringify = function (val) {
                    return JSON.stringify(val);
                };
                //获取WebSite
                acbbcommon.prototype.GetLocationHref = function () {
                    var strurl = window.location.toString();
                    var Sites = strurl.split('/');
                    this.webSite = location.protocol + "//" + location.host + "/" + (Sites[3] || "");
                };
                //例如需要返回：http://192.168.0.1/ACBB/ap_script/s.js
                //传递的值path = /ap_script/s.js
                acbbcommon.prototype.GetPath = function (path) {
                    return this.webSite + path;
                };
                acbbcommon.prototype.getQueryString = function (name) {
                    var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
                    var r = window.location.search.substr(1).match(reg);
                    if (r != null) {
                        return decodeURI(r[2]);
                    }
                    return null;
                };
                acbbcommon.prototype.getLoadUrlQueryString = function (name) {
                    if (this.LoadUrl != "") {
                        var reg = new RegExp("(^|&|\\?)" + name + "=([^&]*)(&|$)"), r;
                        if (r = this.LoadUrl.substr(1).match(reg))
                            return unescape(r[2]);
                        return null;
                    }
                };
                acbbcommon.prototype.DataString = function (str) {
                    var d = eval('new ' + str.substr(1, str.length - 2));
                    var ar_date = [d.getFullYear(), d.getMonth() + 1, d.getDate()];
                    for (var i = 0; i < ar_date.length; i++) {
                        ar_date[i] = this.DateFormat(ar_date[i]);
                    }
                    return ar_date.join('-');
                };
                acbbcommon.prototype.DateFormat = function (i) {
                    return i < 10 ? "0" + i.toString() : i;
                };
                return acbbcommon;
            }());
            common.acbbcommon = acbbcommon;
        })(common = scripts.common || (scripts.common = {}));
    })(scripts = ap.scripts || (ap.scripts = {}));
})(ap || (ap = {}));
acbbCommon = new ap.scripts.common.acbbcommon();
