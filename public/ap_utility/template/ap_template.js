/// <reference path="../../ap_scripts/basic/base64.d.ts" />
var ap;
(function (ap) {
    var utility;
    (function (utility) {
        var template;
        (function (template) {
            var handletemplate = /** @class */ (function () {
                function handletemplate() {
                    this._components = ["ap-hvet-backheader", "ap-hvet-toolbar", "ap-hvet-backmenu", "ap-hvet-menu", "ap-hvet-header", "ap-hvet-rightsidebar", "ap-hvet-table", "ap-hvet-pager", "ap-hvet-datepicker", "ap-hvet-slider", "ap-hvet-time", "ap-hvet-splitpager"];
                }
                handletemplate.prototype.SetTemplateToSession = function (name, path) {
                    axios.get(path).then(function (response) {
                        var data = Base64.encode(response.data);
                        sessionStorage.setItem(name, data);
                    });
                };
                handletemplate.prototype.GetTemplateFromSession = function (name) {
                    return sessionStorage.getItem(name);
                };
                handletemplate.prototype.SaveTemplate = function (callback) {
                    var self = this;
                    var flag = true;
                    this._components.forEach(function (value, index, arr) {
                        if (!sessionStorage.getItem(value)) {
                            flag = false;
                        }
                    });
                    var url = "";
                    if (window.location.href.indexOf("admin/login.html") > -1) {
                        url = "../";
                    }
                    if (!flag) {
                        axios.all([
                            axios.get(url + "ap_ui/com/header/views/backheader_template.html"),
                            axios.get(url + "ap_ui/com/toolbar/views/toolbar_template.html"),
                            axios.get(url + "ap_ui/com/menu/views/backmenu_template.html"),
                            axios.get(url + "ap_ui/com/menu/views/menu_template.html"),
                            axios.get(url + "ap_ui/com/header/views/header_template.html"),
                            axios.get(url + "ap_ui/com/rightsidebar/views/rightsidebar.html"),
                            axios.get(url + "ap_ui/widget/table/views/table_template.html"),
                            axios.get(url + "ap_ui/widget/pager/views/pager_template.html"),
                            axios.get(url + "ap_ui/widget/datepicker/views/template.html"),
                            axios.get(url + "ap_ui/widget/slider/views/template.html"),
                            axios.get(url + "ap_ui/widget/datepicker/views/ap_timetemplate.html"),
                            axios.get(url + "ap_ui/widget/pager/views/pager_splittemplate.html")
                        ]).then(function (response) {
                            response.forEach(function (value, index, arr) {
                                sessionStorage.setItem(self._components[index], Base64.encode(value.data));
                            });
                            callback();
                        });
                    }
                    else {
                        callback();
                    }
                };
                return handletemplate;
            }());
            template.handletemplate = handletemplate;
        })(template = utility.template || (utility.template = {}));
    })(utility = ap.utility || (ap.utility = {}));
})(ap || (ap = {}));
