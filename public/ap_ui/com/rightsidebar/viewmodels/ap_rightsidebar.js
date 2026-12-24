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
var ap;
(function (ap) {
    var ui;
    (function (ui) {
        var com;
        (function (com) {
            var rightsidebar = /** @class */ (function (_super) {
                __extends(rightsidebar, _super);
                function rightsidebar(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(rightsidebar.prototype, "isNext", {
                    get: function () {
                        return this._control["isNext"];
                    },
                    set: function (value) {
                        this._control["isNext"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(rightsidebar.prototype, "taskSort", {
                    get: function () {
                        return this._control["taskSort"];
                    },
                    set: function (value) {
                        this._control["taskSort"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(rightsidebar.prototype, "isShowTask", {
                    get: function () {
                        return this._control["isShowTask"];
                    },
                    set: function (value) {
                        this._control["isShowTask"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(rightsidebar.prototype, "taskInfo", {
                    get: function () {
                        return this._control["taskInfo"];
                    },
                    set: function (value) {
                        this._control["taskInfo"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(rightsidebar.prototype, "taskSourceList", {
                    get: function () {
                        return this._control["taskSourceList"];
                    },
                    set: function (value) {
                        this._control["taskSourceList"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(rightsidebar.prototype, "isTaskSave", {
                    get: function () {
                        return this._control["isTaskSave"];
                    },
                    set: function (value) {
                        this._control["isTaskSave"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(rightsidebar.prototype, "gotoUrl", {
                    get: function () {
                        return this._control["gotoUrl"];
                    },
                    set: function (value) {
                        this._control["gotoUrl"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                /**
                 * 提交任务回调
                 * @param data 提交结果
                 */
                rightsidebar.prototype.on_submitStudentExperimentTask = function (data) {
                    var self = this;
                    var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                    var returnUrl = "";
                    if (loginEntity.experimentType == 1) {
                        returnUrl = "../../base/views/mypractice.html";
                    }
                    else {
                        returnUrl = "../../base/views/tasklist.html";
                    }
                    if (data.flag == 1) {
                        self.isTaskSave = true;
                        Dialog.Alert("提交成功", 1);
                        if (self.isNext == true) {
                            setTimeout(function () {
                                //当前是最后一个任务
                                switch (loginEntity.skillsModule) {
                                    case ap.common.commonenum.SkillsModule.网店推广:
                                        if (self.taskSort < 2) {
                                            var taskUrlArr = commonFunction.getStudentTaskMenu();
                                            var gotoUrl = taskUrlArr[loginEntity.skillsModule - 1].href[self.taskSort];
                                            self.gotoUrl = gotoUrl;
                                            //进入后需要增加一条记录
                                            var obj = {
                                                StudentID: loginEntity.userID,
                                                ExperimentID: loginEntity.experimentID,
                                                TotalOrder: self.taskSort + 1,
                                                TaskDataID: loginEntity.taskDataID
                                            };
                                            var msg = {};
                                            msg.args = obj;
                                            msg.fn = "enterStudentExperimentTaskTwo";
                                            msg.callback = "on_enterStudentExperimentTaskTwo";
                                            self.worker.postMessage(msg);
                                        }
                                        else {
                                            // window.parent.location.href = '../../base/views/tasklist.html';
                                            window.parent.location.href = returnUrl;
                                        }
                                        break;
                                    case ap.common.commonenum.SkillsModule.客户服务与管理:
                                        if (self.taskSort < 3) {
                                            var taskUrlArr = commonFunction.getStudentTaskMenu();
                                            var gotoUrl = taskUrlArr[loginEntity.skillsModule - 1].href[self.taskSort];
                                            self.gotoUrl = gotoUrl;
                                            //进入后需要增加一条记录
                                            var obj = {
                                                StudentID: loginEntity.userID,
                                                ExperimentID: loginEntity.experimentID,
                                                TotalOrder: self.taskSort + 1,
                                                TaskDataID: loginEntity.taskDataID
                                            };
                                            var msg = {};
                                            msg.args = obj;
                                            msg.fn = "enterStudentExperimentTaskTwo";
                                            msg.callback = "on_enterStudentExperimentTaskTwo";
                                            self.worker.postMessage(msg);
                                            //window.location.href = "../../" + gotoUrl;
                                        }
                                        else {
                                            //window.parent.location.href = '../../base/views/tasklist.html';
                                            window.parent.location.href = returnUrl;
                                        }
                                        break;
                                    default:
                                        // window.parent.location.href = '../../base/views/tasklist.html';
                                        window.parent.location.href = returnUrl;
                                        break;
                                }
                            }, 2000);
                        }
                    }
                };
                /**
                 * 提交任务回调
                 * @param data 提交结果
                 */
                rightsidebar.prototype.on_enterStudentExperimentTaskTwo = function (data) {
                    var self = this;
                    window.location.href = "../../" + self.gotoUrl;
                };
                /**
                 * 查询任务信息回调
                 * @param data
                 */
                rightsidebar.prototype.on_getTaskInfo = function (data) {
                    var self = this;
                    if (data != "" && data != null) {
                        self.taskInfo = data;
                        if (data.SourceUrl != null && data.SourceUrl != "") {
                            self.taskSourceList = JSON.parse(data.SourceUrl);
                        }
                        else {
                            self.taskSourceList = [];
                        }
                    }
                };
                rightsidebar.prototype.init = function () {
                    var workself = this;
                    Vue.component("ap-rightsidebar", {
                        template: Base64.decode(sessionStorage["ap-hvet-rightsidebar"]),
                        data: function () {
                            return {
                                taskSort: 0,
                                taskInfo: {},
                                isShowTask: 2,
                                taskSource: "",
                                taskSourceList: [],
                                isTaskSave: true
                            };
                        },
                        props: {
                            callback: {
                                type: Function
                            }
                        },
                        created: function () {
                            var self = this;
                            self.loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                            workself.worker = new Worker("../../js/workers/ap_rightsidebarbll.js");
                            workself.worker.onmessage = function (evt) {
                                workself[evt.data.callback](evt.data.data);
                            };
                        },
                        methods: {
                            submitTask: function () {
                                var self = this;
                                if (self.isTaskSave) {
                                    self.isTaskSave = false;
                                    var labelTips = "是，返回任务列表";
                                    if (self.loginEntity.skillsModule == ap.common.commonenum.SkillsModule.客户服务与管理) {
                                        if (self.taskSort < 3) {
                                            labelTips = "是，进入下一个任务";
                                        }
                                    }
                                    else if (self.loginEntity.skillsModule == ap.common.commonenum.SkillsModule.网店推广) {
                                        if (self.taskSort < 2) {
                                            labelTips = "是，进入下一个任务";
                                        }
                                    }
                                    Dialog.ConfirmClose("提交任务", 500, 400, "确定要提交这个任务吗？", "是", labelTips, function () {
                                        self.isNext = false;
                                        self.submitTaskComplete();
                                    }, function () {
                                        self.isNext = true;
                                        self.submitTaskComplete();
                                    }, null, 3, function () {
                                        self.isTaskSave = true;
                                    });
                                }
                            },
                            submitTaskComplete: function () {
                                var self = this;
                                var obj = {
                                    StudentID: self.loginEntity.userID,
                                    ExperimentID: self.loginEntity.experimentID,
                                    TotalOrder: self.taskSort,
                                    TaskDataID: self.loginEntity.taskDataID
                                };
                                var msg = {};
                                msg.args = obj;
                                msg.fn = "submitStudentExperimentTask";
                                msg.callback = "on_submitStudentExperimentTask";
                                workself.worker.postMessage(msg);
                            },
                            btnReturnTask: function () {
                                if (this.loginEntity.experimentType == 1) {
                                    window.location.href = "../../base/views/mypractice.html";
                                }
                                else {
                                    window.location.href = "../../base/views/tasklist.html";
                                }
                            },
                            showTask: function (value) {
                                var self = this;
                                self.isShowTask = value;
                                if (value == 1) {
                                    //获取任务要求
                                    var msg = {};
                                    msg.args = {
                                        TaskDataID: this.loginEntity.taskDataID,
                                        TaskSort: this.taskSort
                                    };
                                    msg.fn = "getTaskInfo";
                                    msg.callback = "on_getTaskInfo";
                                    workself.worker.postMessage(msg);
                                }
                            },
                            bindFileUrl: function (sourceUrl) {
                                if (sourceUrl != "" && sourceUrl != null) {
                                    return JSON.parse(sourceUrl);
                                }
                            },
                            bindFileType: function (fileName) {
                                var fileTypeLength = fileName.lastIndexOf('.');
                                var fileType = fileName.substr(fileTypeLength).toLocaleLowerCase();
                                if (fileType == ".pdf") {
                                    return "iconfont icon-pdf";
                                }
                                else if (fileType == ".ppt" || fileType == ".pptx") {
                                    return "iconfont icon-ppt";
                                }
                                else if (fileType == ".doc" || fileType == ".docx") {
                                    return "iconfont icon-fileword";
                                }
                                else if (fileType == ".zip") {
                                    return "iconfont icon-zip";
                                }
                                else if (fileType == ".rar") {
                                    return "iconfont icon-rar";
                                }
                                else if (fileType == ".xls" || fileType == ".xlsx") {
                                    return "iconfont icon-fileexcel";
                                }
                            },
                            downloadfile: function (url, strFileName) {
                                var self = this;
                                var officeUrl = commonFunction.getOss_base_office_file_url();
                                //let officeUrl = acbbBasicConfig.GetPluginValueVideo("officeread");
                                commonFunction.downloadfile(officeUrl + self.loginEntity.skillsModule + '/' + url, strFileName);
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return rightsidebar;
            }(ap.core.ui));
            com.rightsidebar = rightsidebar;
        })(com = ui.com || (ui.com = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
