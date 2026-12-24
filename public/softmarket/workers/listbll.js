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
** 创建人: 朱桂海
** 创建日期: 2020年05月06日 09时00分
** 描 述: 列表数据访问
**-----------------------------------------------------------------
******************************************************************/
var allpassnmm;
(function (allpassnmm) {
    var student;
    (function (student) {
        importScripts("../../ap_core/ap_worker.js");
        var listbll = /** @class */ (function (_super) {
            __extends(listbll, _super);
            function listbll() {
                return _super.call(this) || this;
                //importScripts("../../ap_scripts/basic/axiospackage.js");
            }
            /*获取所有分类*/
            listbll.prototype.getAllTweetsClassifyList = function (args, callback) {
                this.initService("TweetsAPI", function (url) {
                    axios.get(url + 'getAllTweetsClassifyList', { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*获取推文列表数据*/
            listbll.prototype.getpageTweetsList = function (args, callback) {
                this.initService("TweetsAPI", function (url) {
                    axios.get(url + 'getpageTweetsList', { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*根据ID获取一条推文或软文信息*/
            listbll.prototype.getTweetsInfoByID = function (args, callback) {
                if (args == '' || args == null) {
                    callback(null);
                    return;
                }
                var params = { tweetsID: args };
                this.initService("TweetsAPI", function (url) {
                    axios.get(url + 'getTweetsInfoByID', { params: params }).then(function (response) {
                        var dataobj = response.data;
                        callback(dataobj);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*获取推文分类列表*/
            listbll.prototype.getTweetsCategory = function (args, callback) {
                this.initService("TweetsAPI", function (url) {
                    axios.get(url + 'getTweetsCategoryList', { params: args }).then(function (response) {
                        var dataobj = JSON.parse(response.data);
                        callback(dataobj);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*编辑推文保存*/
            listbll.prototype.editTweetsInfo = function (args, callback) {
                args.TweetsType = 1;
                if (args.AddDate == "" || typeof (args.AddDate) == "undefined") {
                    args.AddDate = new Date();
                }
                if (args.UpdateDate == "" || typeof (args.UpdateDate) == "undefined") {
                    args.UpdateDate = new Date();
                }
                this.initService("TweetsAPI", function (url) {
                    axios.post(url + 'editTweetsInfo', args).then(function (response) {
                        var dataobj = response.data;
                        callback(dataobj);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*编辑推文保存*/
            listbll.prototype.editTweetsInfoContent = function (args, callback) {
                args.TweetsType = 1;
                if (args.AddDate == "" || typeof (args.AddDate) == "undefined") {
                    args.AddDate = new Date();
                }
                if (args.UpdateDate == "" || typeof (args.UpdateDate) == "undefined") {
                    args.UpdateDate = new Date();
                }
                this.initService("TweetsAPI", function (url) {
                    axios.post(url + 'editTweetsInfoContent', args).then(function (response) {
                        var dataobj = response.data;
                        callback(dataobj);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*只修改设置信息*/
            listbll.prototype.updateUpSet = function (args, callback) {
                //var params = { tweetsInfo: JSON.stringify(args) };
                args.TweetsType = 1;
                if (args.AddDate == "") {
                    args.AddDate = new Date();
                }
                if (args.UpdateDate == "") {
                    args.UpdateDate = new Date();
                }
                this.initService("TweetsAPI", function (url) {
                    axios.post(url + 'updateUpSet', args).then(function (response) {
                        var dataobj = JSON.parse(response.data);
                        callback(dataobj);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*删除推文*/
            listbll.prototype.deleteTweetsList = function (args, callback) {
                var con = { ids: args };
                this.initService("TweetsAPI", function (url) {
                    axios.post(url + 'deleteTweetsList', con).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /*获取推文基础文案*/
            listbll.prototype.getbaseinfo = function (args, callback) {
                var condition = {
                    taskMaterialID: args
                };
                this.initService("MarketingAPI", function (url) {
                    axios.get(url + 'GetBasicTweetsContent', { params: condition }).then(function (response) {
                        callback(JSON.parse(response.data));
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            listbll.prototype.SavePublish = function (args, callback) {
                this.initService("ImageAPI", function (url) {
                    axios.get(url + 'SavePublish', { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            listbll.prototype.GetPublishInfo = function (args, callback) {
                this.initService("ImageAPI", function (url) {
                    axios.get(url + 'GetPublishInfo', { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            listbll.prototype.SavePublishByID = function (args, callback) {
                this.initService("ImageAPI", function (url) {
                    axios.get(url + 'SavePublishByID', { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return listbll;
        }(ap.core.worker));
        student.listbll = listbll;
        var worker = new allpassnmm.student.listbll();
    })(student = allpassnmm.student || (allpassnmm.student = {}));
})(allpassnmm || (allpassnmm = {}));
