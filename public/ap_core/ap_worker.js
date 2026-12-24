/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 何健伟
** 创建日期: 2017年12月15日 09时00分
** 描 述: Worker基类
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var core;
    (function (core) {
        var worker = /** @class */ (function () {
            //arr是自定义导入的js，pathlevel是目录层级，0指的是和ap_scripts同层级，pathlevel递增表示目录层级不断递增
            function worker(arr, pathlevel) {
                this.worker = [];
                this.baseurl = "";
                this.defaultScripts = ["../../ap_scripts/basic/axios.js",
                    "../../ap_scripts/basic/es6-promise.auto.js",
                    "../../ap_scripts/common/axioshelper.js"];
                this.defaultScripts.forEach(function (value, index, array) {
                    if (typeof pathlevel == "number" && pathlevel >= 0) {
                        var str = "";
                        for (var i = 0; i < pathlevel; i++) {
                            str += "../";
                        }
                        value = str + value.slice(6, value.length);
                    }
                    importScripts(value);
                });
                if (arr instanceof Array) {
                    arr.forEach(function (value, index, array) {
                        importScripts(value);
                    });
                }
                //初始化axios配置
                this.initaxios();
                //接收post数据
                this.onMessage();
            }
            /*webworker接收数据*/
            worker.prototype.onMessage = function () {
                var self = this;
                onmessage = function (evt) {
                    if (!evt.data)
                        return;
                    var tworker = evt.data;
                    if ((tworker.args) && (typeof tworker.args == "string")) {
                        try {
                            var obj = JSON.parse(tworker.args);
                            tworker.args = obj;
                        }
                        catch (e) {
                        }
                    }
                    ////实验信息
                    if (evt.data.tokenEntity != null) {
                        if (evt.data.tokenEntity.accessToken != undefined) {
                            axios.defaults.headers.common['Authorization'] = "Bearer " + evt.data.tokenEntity.accessToken;
                            axios.defaults.headers.common['RefreshToken'] = evt.data.tokenEntity.refreshToken;
                        }
                    }
                    self.worker.push(evt.data);
                    if (tworker.fn) {
                        self.handleData(tworker.fn, tworker.args, function (res) {
                            tworker.data = res;
                            postMessage(tworker);
                        });
                    }
                };
            };
            /*处理数据*/
            worker.prototype.handleData = function (fn, args, callback) {
                this[fn](args, callback);
            };
            /*初始化axios配置*/
            worker.prototype.initaxios = function () {
                //if (axios.defaults.baseURL)
                //    return;
                var self = this;
                return axios.get("../../ap_scripts/config/acbb_basicconfig.acg").then(function (response) {
                    axios.defaults.baseURL = location.protocol + "//" + response.data.webapi_IP;
                    axios.defaults.headers.post['Content-Type'] = 'application/json';
                    self.baseurl = location.protocol + "//" + response.data.file_IP + response.data.web_Name;
                }).catch(function (error) {
                    console.log(error);
                });
            };
            /*初始化service url*/
            worker.prototype.initService = function (name, callback) {
                var self = this;
                if (!this.baseurl) {
                    this.initaxios().then(function () {
                        axios.get(self.baseurl + "/ap_scripts/config/acbb_webapi.acg").then(function (response) {
                            var url = response.data['' + name + ''];
                            callback(url);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                }
                else {
                    axios.get(self.baseurl + "/ap_scripts/config/acbb_webapi.acg").then(function (response) {
                        var url = response.data['' + name + ''];
                        callback(url);
                    }).catch(function (error) {
                        console.log(error);
                    });
                }
            };
            return worker;
        }());
        core.worker = worker;
        /*分页信息:1、默认第一页  -1、默认总页数-1，为存储过程服务 10，、默认分页10条*/
        var PageInfo;
        (function (PageInfo) {
            PageInfo[PageInfo["pageIndex"] = 1] = "pageIndex";
            PageInfo[PageInfo["recordCount"] = -1] = "recordCount";
            PageInfo[PageInfo["pageSize"] = 10] = "pageSize";
        })(PageInfo = core.PageInfo || (core.PageInfo = {}));
    })(core = ap.core || (ap.core = {}));
})(ap || (ap = {}));
