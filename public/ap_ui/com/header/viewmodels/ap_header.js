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
            var header = /** @class */ (function (_super) {
                __extends(header, _super);
                function header(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(header.prototype, "experimentStatus", {
                    get: function () {
                        return this._control["experimentStatus"];
                    },
                    set: function (value) {
                        this._control["experimentStatus"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(header.prototype, "minutes", {
                    get: function () {
                        return this._control["minutes"];
                    },
                    set: function (value) {
                        this._control["minutes"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(header.prototype, "second", {
                    get: function () {
                        return this._control["second"];
                    },
                    set: function (value) {
                        this._control["second"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(header.prototype, "islook", {
                    get: function () {
                        return this._control["islook"];
                    },
                    set: function (value) {
                        this._control["islook"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(header.prototype, "experimentType", {
                    get: function () {
                        return this._control["experimentType"];
                    },
                    set: function (value) {
                        this._control["experimentType"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                /**
                 * 查询任务信息回调
                 * @param data
                 */
                header.prototype.on_getStudentReportCount = function (data) {
                    var self = this;
                    self.loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                    if (data != "" && data != null) {
                        if (data > 0) {
                            window.open("../../base/views/skillreportdetail.html?studentID=" + this.loginEntity.userID, "_blank");
                        }
                        else {
                            Dialog.Alert("暂无报告", 8);
                        }
                    }
                    else {
                        Dialog.Alert("暂无报告", 8);
                    }
                };
                header.prototype.getSecond = function (myDate) {
                    var self = this;
                    if (self.experimentStatus == 3) {
                        self.minutes = '00';
                        self.second = '00';
                        self.islook = false;
                        return;
                    }
                    self.loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                    var minuSeconds = self.loginEntity.minuSeconds;
                    var endTime = commonFunction.dateparse(self.loginEntity.endTime);
                    if (!minuSeconds && !endTime) {
                        self.islook = false;
                        return;
                    }
                    var toatlSeconds = (endTime.getTime() - myDate.getTime()) / 1000 - minuSeconds;
                    toatlSeconds = toatlSeconds <= 0 ? 0 : toatlSeconds;
                    //计算出小时数
                    var leave1 = toatlSeconds; //计算天数后剩余的毫秒数            
                    //计算相差分钟数            
                    self.minutes = Math.floor(leave1 / (60)).toString();
                    //计算相差秒数
                    var leave3 = leave1 % (60); //计算分钟数后剩余的毫秒数
                    self.second = commonFunction.fillzero(Math.round(leave3).toString());
                    if (toatlSeconds > 0) {
                        setTimeout(function () {
                            var myDate = new Date();
                            self.getSecond(myDate);
                        }, 1000);
                    }
                    else {
                        self.islook = false;
                    }
                };
                header.prototype.monitoringExp = function (workself, data) {
                    var self = workself;
                    self.experimentStatus = data.ExperimentStatus;
                    if (self.experimentStatus == ap.common.commonenum.PlanStatus.已结束) {
                        return;
                    }
                    self.loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                    if (data.IsChangedEndTime > 0) {
                        self.loginEntity.endTime = new Date(data.EndTime);
                        ap.scripts.common.loginentity.instance.setLoginEntity(self.loginEntity);
                    }
                    var minuSeconds = self.loginEntity.minuSeconds;
                    var endTime = commonFunction.dateparse(self.loginEntity.endTime);
                    if (!minuSeconds && !endTime) {
                        return;
                    }
                    var toatlSeconds = (endTime.getTime() - new Date().getTime()) / 1000 - minuSeconds;
                    toatlSeconds = toatlSeconds <= 0 ? 0 : toatlSeconds;
                    if (!self.islook) {
                        self.islook = true;
                        var myDate = new Date();
                        self.getSecond(myDate);
                    }
                };
                header.prototype.init = function () {
                    var workself = this;
                    Vue.component("ap-header", {
                        template: Base64.decode(sessionStorage["ap-hvet-header"]),
                        data: function () {
                            return {
                                worker: "",
                                experimentStatus: 0,
                                experimentType: 0,
                                minutes: "00",
                                second: "00",
                                islook: false,
                                realName: "",
                                logoPath: '',
                                title: '',
                                step: 1
                            };
                        },
                        created: function () {
                            var self = this;
                            self.loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                            self.realName = self.loginEntity.realName;
                            self.title = self.loginEntity.backTitle;
                            self.logoPath = self.loginEntity.logoPath;
                            self.experimentType = self.loginEntity.experimentType;
                            workself.worker = new Worker("../../js/workers/ap_rightsidebarbll.js");
                            workself.worker.onmessage = function (evt) {
                                workself[evt.data.callback](evt.data.data);
                            };
                            if (window.location.href.indexOf("mypractice.html") > -1) {
                                self.step = 2;
                            }
                            else {
                                self.step = (self.experimentType == ap.common.commonenum.experimentType.练习模式 ? 2 : 1);
                            }
                            // else if (window.location.href.indexOf("student/views") > -1) {
                            //     self.step = 1;
                            // }
                            if (self.loginEntity && self.loginEntity.userID) {
                                if (self.experimentType == ap.common.commonenum.experimentType.考试模式) {
                                    if (self.loginEntity && self.loginEntity.experimentID) {
                                        commonFunction.monitoringGetStudentExperimentStateMessage(workself, self.loginEntity.experimentID, self.loginEntity.userID, workself.monitoringExp);
                                    }
                                }
                            }
                        },
                        methods: {
                            logoutClick: function () {
                                //  window.location.href = "../../base/views/stuexperimentlist.html";
                                window.location.href = "../../login.html";
                            },
                            btnPractice: function () {
                                var self = this;
                                self.loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                                self.loginEntity.experimentID = acbbBasicConfig.practice_ExperimentID;
                                self.loginEntity.experimentType = ap.common.commonenum.experimentType.练习模式;
                                ap.scripts.common.loginentity.instance.setLoginEntity(self.loginEntity);
                                window.location.href = "../../base/views/jobskill.html";
                            },
                            btnTest: function () {
                                var self = this;
                                self.loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                                self.loginEntity.experimentID = "";
                                self.loginEntity.experimentType = ap.common.commonenum.experimentType.考试模式;
                                ap.scripts.common.loginentity.instance.setLoginEntity(self.loginEntity);
                                window.location.href = "../../base/views/stuexperimentlist.html";
                            },
                            btnReport: function () {
                                var self = this;
                                //判断学生是否有报告
                                var obj = {
                                    StudentID: self.loginEntity.userID,
                                };
                                var msg = {};
                                msg.args = obj;
                                msg.fn = "getStudentReportCount";
                                msg.callback = "on_getStudentReportCount";
                                workself.worker.postMessage(msg);
                            },
                            feedback: function () {
                                Dialog.Iframe("问题反馈", 900, 520, '../../base/views/feedback.html');
                            },
                            btnproblem: function () {
                                window.open(acbbCommon.GetPath("/base/views/problem.html"), 'problem');
                            },
                            endProject: function () {
                                var self = this;
                                window.location.href = acbbCommon.GetPath("/base/views/stuexperimentlist.html");
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return header;
            }(ap.core.ui));
            com.header = header;
        })(com = ui.com || (ui.com = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
