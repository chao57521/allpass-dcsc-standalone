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
 ** 创建人:
 ** 创建日期: 2022年04月26日
 ** 描 述: 管理员
 **-----------------------------------------------------------------
 ******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var extensionoftime = /** @class */ (function (_super) {
            __extends(extensionoftime, _super);
            //实体查询条件
            function extensionoftime(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isAll = parseInt(new ap.scripts.common.acbbcommon().getQueryString("isAll"));
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                _this.studentID = new ap.scripts.common.acbbcommon().getQueryString("studentID");
                _this.isSave = false;
                //考试详情
                _this.experimentEntities = {};
                _this.time = "";
                //单个学生实践查询
                _this.searchEntity = {
                    experimentID: _this.experimentID,
                    studentID: _this.studentID
                };
                //新媒体单个延长
                _this.changePlanExamineeEndTimeEntity = {
                    experimentID: _this.experimentID,
                    endtime: "",
                    studentID: _this.studentID
                };
                //理论、新媒体整体延长
                _this.changePlanEndTimeEntity = {
                    experimentID: _this.experimentID,
                    endtime: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            extensionoftime.prototype.initAtInteractive = function () {
                var self = extensionoftimeself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            extensionoftime.prototype.renderData = function () {
                var self = extensionoftimeself;
                if (self.isAll == 1) {
                    self.action("/getExperimentOneDetail/" + self.experimentID);
                }
                else {
                    self.action("/getExperimentStudentOneDetail/searchEntity");
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            extensionoftime.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            extensionoftime.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*查询结束回调函数*/
            extensionoftime.prototype.on_getExperimentOneDetail = function (data) {
                var self = extensionoftimeself;
                if (data) {
                    var time = [];
                    self.experimentEntities = {
                        experimentName: data.ExperimentName,
                        StartTime: data.StartTime,
                        EndTime: data.EndTime
                    };
                }
            };
            extensionoftime.prototype.on_getExperimentStudentOneDetail = function (data) {
                var self = extensionoftimeself;
                self.experimentEntities = {
                    experimentName: data.ExperimentName,
                    StartTime: data.StartTime,
                    EndTime: data.EndTime
                };
            };
            /**
             * 获取当前竞赛详情的分钟数
             * @param index 索引
             */
            extensionoftime.prototype.getTimeDis = function () {
                var self = extensionoftimeself;
                if (self.experimentEntities.StartTime) {
                    var startTime = commonFunction.dateparse(self.experimentEntities.StartTime);
                    var endTime = commonFunction.dateparse(self.experimentEntities.EndTime);
                    var time_dis = commonFunction.time_dis(startTime, endTime);
                    return time_dis;
                }
            };
            //更改时间时触发
            extensionoftime.prototype.changeTime = function () {
                var self = extensionoftimeself;
                setTimeout(function () {
                    $('#hidTime').blur();
                }, 10);
            };
            /*保存学生信息*/
            extensionoftime.prototype.save = function () {
                var self = extensionoftimeself;
                if (!$(".ap-tableform").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                if (self.isAll == 1) {
                    self.changePlanEndTimeEntity.endtime = self.time;
                    self.action("/changePlanEndTime/changePlanEndTimeEntity");
                }
                else {
                    self.changePlanExamineeEndTimeEntity.endtime = self.time;
                    self.action("/changePlanStudentEndTime/changePlanExamineeEndTimeEntity");
                }
            };
            /**
           * 保存时间回调
           * @param data 返回值
           */
            extensionoftime.prototype.on_changePlanEndTime = function (data) {
                var self = extensionoftimeself;
                self.isSave = false;
                if (data.flag != 1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                Dialog.Alert("设置成功", 1);
                parent.testplanself.action("/getPlanPageList/searchEntity/");
                commonFunction.Delay2000(function () {
                    self.cancelBut();
                });
            };
            /**
           * 保存实践回调
           * @param data 返回值
           */
            extensionoftime.prototype.on_changePlanStudentEndTime = function (data) {
                var self = extensionoftimeself;
                self.isSave = false;
                Dialog.Alert("设置成功", 1);
                parent.examineemonitorself.action("/getExperimentStudentPageList/searchEntity");
                commonFunction.Delay2000(function () {
                    self.cancelBut();
                });
            };
            /*关闭窗体*/
            extensionoftime.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            return extensionoftime;
        }(ap.core.page));
        admin.extensionoftime = extensionoftime;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var extensionoftimeself = new allpassdcsc.admin.extensionoftime("../workers/testplanbll.js");
