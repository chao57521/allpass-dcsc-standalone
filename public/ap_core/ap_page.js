/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 何健伟
** 创建日期: 2017年12月15日 09时00分
** 描 述: 页面基类
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var core;
    (function (core) {
        var page = /** @class */ (function () {
            function page(businessName, methods) {
                var _this = this;
                this._businessName = "";
                this._components = ["ap-svp-backheader", "ap-svp-backmenu", "ap-svp-header", "ap-svp-rightsidebar", "ap-svp-table", "ap-svp-pager", "ap-svp-datepicker"];
                var self = this;
                //sessionstrorage丢失直接跳转到登录页
                window.addEventListener("storage", function (e) {
                    if (e.oldValue && self._components.indexOf(e.key) > 0)
                        window.location.href = acbbCommon.GetPath("/login.html");
                });
                this._businessName = businessName;
                this._methods = methods;
                document.addEventListener("readystatechange", function (ev) { _this.initControl(_this); }, false);
                document.addEventListener("DOMContentLoaded", function (ev) { _this.initData(_this); }, false);
            }
            /*初始化组件*/
            page.prototype.initControl = function (current) {
                var self = this;
                if (document.readyState == "interactive") {
                    current.initAtInteractive();
                    if (typeof (ap.scripts.common.loginentity) != "undefined" && ap.scripts.common.loginentity.instance.getLoginEntity()) {
                        if (window.location.href.indexOf('login.html') > -1) {
                            // if (ap.scripts.common.loginentity.instance.getLoginEntity().frontTitle && ap.scripts.common.loginentity.instance.getLoginEntity().frontTitle != "undefined") {
                            //     document.title = ap.scripts.common.loginentity.instance.getLoginEntity().frontTitle;
                            // }else{
                            //     document.title = ap.common.commonenum.SoftwareName[1];
                            // }
                        }
                        else {
                            document.title = ap.scripts.common.loginentity.instance.getLoginEntity().backTitle;
                        }
                    }
                    else {
                        document.title = ap.common.commonenum.SoftwareName[1];
                    }
                    var head = document.getElementsByTagName('head')[0], linkTag = document.createElement('link');
                    linkTag.id = 'dynamic-style';
                    linkTag.href = '../../favicon.ico';
                    linkTag.setAttribute('rel', 'icon shortcut bookmark');
                    linkTag.setAttribute('type', 'image/png');
                    head.appendChild(linkTag);
                    //<link rel="icon shortcut bookmark" type="image/png" href="../../favicon.ico">
                    var oMeta = document.createElement('meta');
                    oMeta.setAttribute('name', 'renderer');
                    oMeta.setAttribute('context', 'webkit');
                    head.appendChild(oMeta);
                    var oMeta2 = document.createElement('meta');
                    oMeta2.setAttribute('name', 'force-rendering');
                    oMeta2.setAttribute('context', 'webkit');
                    head.appendChild(oMeta2);
                    var oMeta3 = document.createElement('meta');
                    oMeta3.setAttribute('http-equiv', 'X-UA-Compatible');
                    oMeta3.setAttribute('context', 'IE=edge,chrome=1');
                    head.appendChild(oMeta3);
                    this._container = new Vue({
                        el: "form",
                        data: {
                            context: self
                        },
                        //用于页面DOM元素渲染完成后重新初始化滚动条
                        updated: function () {
                            this.$nextTick(function () {
                                for (var p in this.context) {
                                    if (p.indexOf("scroll") >= 0) {
                                        if (typeof (this.context[p]) === "object" && typeof (this.context[p].scrollinit) !== "undefined") {
                                            this.context[p].scrollinit = true;
                                        }
                                    }
                                }
                            });
                        }
                    });
                }
                else if (document.readyState == "complete") {
                    current.initAtComplete();
                }
            };
            /*向bll层发送数据*/
            page.prototype.postMessage = function (msg) {
                this._worker.postMessage(msg);
            };
            /*初始化数据*/
            page.prototype.initData = function (current) {
                //var ref = current;
                if (current._businessName) {
                    this._worker = new Worker(current._businessName);
                    this.action(this._methods);
                    this._worker.onmessage = function (evt) {
                        if (evt.data.data && (evt.data.data.code == 401 || evt.data.data.code == 403)) {
                            Dialog.Alert(evt.data.data.message, 5);
                            setTimeout(function () {
                                var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                                // if (loginEntity.userRole != 1) {
                                //     parent.window.location.href = acbbCommon.GetPath("/admin/login.html");
                                // }
                                // else {
                                parent.window.location.href = acbbCommon.GetPath("/login.html");
                                // }
                            }, 1000);
                        }
                        else if (evt.data.data && evt.data.data.flag == -100) {
                            evt.data.data.ErrorMessage = "异常";
                            //Dialog.Alert(evt.data.data.message, 5);
                            current.renderDataAsync(evt);
                        }
                        else {
                            //如果是string类型
                            if (typeof (evt.data.data) == 'string') {
                                evt.data.data = JSON.parse(evt.data.data);
                                if (evt.data.data && evt.data.data.code == 401) {
                                    Dialog.Alert(evt.data.data.message, 5);
                                    setTimeout(function () {
                                        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                                        // if (loginEntity.userRole != 1) {
                                        //     parent.window.location.href = acbbCommon.GetPath("/admin/login.html");
                                        // }
                                        // else {
                                        //     parent.window.location.href = acbbCommon.GetPath("/login.html");
                                        // }
                                        parent.window.location.href = acbbCommon.GetPath("/login.html");
                                    }, 1000);
                                }
                            }
                            //接受消息：页面回调函数
                            if (evt.data.data.AccessToken && evt.data.data.RefreshToken) {
                                var tokenResponse = {
                                    accessToken: evt.data.data.AccessToken,
                                    refreshToken: evt.data.data.RefreshToken
                                };
                                ap.scripts.common.tokenentity.instance.setTokenEntity(tokenResponse);
                            }
                            if (evt.data.data.hasOwnProperty('Data')) {
                                evt.data.data = evt.data.data.Data;
                            }
                            current.renderDataAsync(evt);
                        }
                    };
                }
                current.renderData();
            };
            /*提供的向bll层传递数据的扩展方法*/
            page.prototype.action = function (methods) {
                if (!methods)
                    return;
                var self = this;
                var arr = methods.split("/");
                if (arr.length > 0) {
                    if (this[arr[1]]) {
                        this[arr[1]](arr[2]);
                    }
                    else {
                        var worker = {};
                        worker.fn = arr[1];
                        //处理传的参数
                        if (self[arr[2]]) {
                            var temp = {};
                            for (var key in self[arr[2]]) {
                                var value = self[arr[2]][key];
                                if (typeof value == "object" && value != null) {
                                    if (value.isVue) {
                                        //temp[key] = self.getValue(value.refid, value.key);
                                        if (typeof (self.getValue(value.refid, value.key)) && typeof (self.getValue(value.refid, value.key)) == 'string') {
                                            temp[key] = self.getValue(value.refid, value.key).trim();
                                        }
                                        else {
                                            temp[key] = self.getValue(value.refid, value.key);
                                        }
                                    }
                                    else {
                                        temp[key] = JSON.stringify(value);
                                    }
                                }
                                else {
                                    temp[key] = value;
                                }
                            }
                            worker.args = temp;
                        }
                        else {
                            worker.args = arr[2];
                        }
                        if (typeof (ap.scripts.common.tokenentity) != "undefined") {
                            worker.tokenEntity = ap.scripts.common.tokenentity.instance.getTokenEntity();
                        }
                        worker.callback = "on_" + arr[1];
                        this._worker.postMessage(worker);
                    }
                }
            };
            /*获取Vue对象的参数的值*/
            page.prototype.getValue = function (refid, key) {
                return ap.core.ui.CONTROLS[refid]._control[key];
            };
            /*设置Vue对象中的值*/
            page.prototype.setValue = function (vue, key, value) {
                //vue.$emit("setValue", key, value, this._container);
            };
            /*设置Vue对象里的方法*/
            page.prototype.setMethods = function (refid, key, callback) {
                this._container.$children.filter(function (x) { return x.$el.id == refid; })[0][key] = callback;
            };
            return page;
        }());
        core.page = page;
    })(core = ap.core || (ap.core = {}));
})(ap || (ap = {}));
