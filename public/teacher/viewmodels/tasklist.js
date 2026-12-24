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
** 创建人:   刘淑
** 创建日期: 2022年08月18日 10时53分
** 描 述:    任务书管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var tasklist = /** @class */ (function (_super) {
            __extends(tasklist, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function tasklist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.skillModule = new ap.scripts.common.acbbcommon().getQueryString("skillModule");
                //任务书列表
                _this.taskMainList = [];
                _this.taskDataList = [];
                _this.taskList = [];
                _this.taskMainIndex = 0;
                _this.taskDataIndex = 0;
                //当前模块名称
                _this.moduleName = "";
                //任务资源列表
                _this.taskSourceTypeList = [];
                //任务书查询实体
                _this.taskSearchEnity = {
                    skillsModule: _this.skillModule
                };
                //保存实体
                _this.saveEntity = {
                    taskInfo: ""
                };
                //文件地址
                _this.officeUrl = acbbBasicConfig.GetPluginValueVideo("officeread");
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            tasklist.prototype.initAtInteractive = function () {
                var self = tasklistteacherself;
                self.butSave = new ap.ui.widget.button("butSave");
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /**
             * 初始化静态数据
             */
            tasklist.prototype.renderData = function () {
                var self = tasklistteacherself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.任务查看;
                self.taskSourceTypeList = commonFunction.enumArrayValue(ap.common.commonenum.TaskSourceType, "", 0);
                self.moduleName = ap.common.commonenum.SkillsModule[self.skillModule];
                self.action('/getTaskMainList/taskSearchEnity');
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            tasklist.prototype.initAtComplete = function () {
                var self = tasklistteacherself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            tasklist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 根据技能模块获取任务书列表-回调
             * @param data
             */
            tasklist.prototype.on_getTaskMainList = function (data) {
                var self = tasklistteacherself;
                //任务书列表
                self.taskMainList = data;
                //根据任务书编号获取考题
                if (self.taskMainList.length > 0) {
                    self.action("/getTaskDataListByTaskMainID/" + self.taskMainList[0].TaskMainID);
                }
            };
            /**
             * 根据任务书获取考题列表-回调
             * @param data
             */
            tasklist.prototype.on_getTaskDataListByTaskMainID = function (data) {
                var self = tasklistteacherself;
                self.taskDataList = data;
                //加载考题对应的考题内容
                if (self.taskDataList.length > 0) {
                    self.action("/getTaskListByTaskDataID/" + self.taskDataList[0].TaskDataID);
                }
            };
            /**
             * 根据获取任务列表-回调
             * @param data
             */
            tasklist.prototype.on_getTaskListByTaskDataID = function (data) {
                var self = tasklistteacherself;
                self.taskList = data;
                self.taskList.forEach(function (item, index) {
                    if (item.TaskSourceType == ap.common.commonenum.TaskSourceType.资源附件) {
                        if (item.SourceUrl != null && item.SourceUrl != "") {
                            item.SourceCnt = JSON.parse(item.SourceUrl).length;
                        }
                        else {
                            item.SourceCnt = 0;
                        }
                    }
                    else {
                        item.SourceCnt = 0;
                    }
                });
                Vue.nextTick(function () {
                    self.taskList.forEach(function (item, index) {
                        self.bindUpload("fileUpload" + +index, index);
                    });
                });
            };
            /**
             * 点击任务书
             * @param index 任务书索引
             */
            tasklist.prototype.btnTaskMain = function (index) {
                var self = tasklistteacherself;
                self.taskMainIndex = index;
                //重新加载任务书对应的考题
                self.taskDataIndex = 0;
                self.action("/getTaskDataListByTaskMainID/" + self.taskMainList[index].TaskMainID);
            };
            /**
             * 点击考题
             * @param index 考题索引
             */
            tasklist.prototype.btnTaskData = function (index) {
                var self = tasklistteacherself;
                self.taskDataIndex = index;
                //加载考题对应的考题内容
                self.action("/getTaskListByTaskDataID/" + self.taskDataList[index].TaskDataID);
            };
            /**
             * 绑定上传组件
             */
            tasklist.prototype.bindUpload = function (divID, index) {
                var self = tasklistteacherself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadTaskfile(divID, ap.common.commonenum.DownAndUpload.officeurl + '/' + self.skillModule, function (file, response, images) {
                    var tempArr = [];
                    if (self.taskList[index].SourceUrl != "") {
                        tempArr = JSON.parse(self.taskList[index].SourceUrl);
                        if (JSON.parse(self.taskList[index].SourceUrl).length >= 3) {
                            Dialog.Alert("最多上传3个资源", 8);
                            return;
                        }
                    }
                    tempArr.push({ "FileName": response.FileName, "FileUrl": response.NewFileName });
                    self.taskList[index].SourceUrl = JSON.stringify(tempArr);
                    self.taskList[index].SourceCnt = JSON.parse(self.taskList[index].SourceUrl).length;
                }, null, null);
            };
            /**
             * 根据文件后缀名，显示不同的标签
             * @param fileName
             * @returns 标签
             */
            tasklist.prototype.bindFileType = function (fileName) {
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
            };
            /**
             * 绑定任务资源,转换成列表
             * @param sourceUrl
             * @returns 返回列表
             */
            tasklist.prototype.bindFileUrl = function (sourceUrl) {
                var self = tasklistteacherself;
                if (sourceUrl != "" && sourceUrl != null) {
                    return JSON.parse(sourceUrl);
                }
            };
            /**
             * 任务资源单选框选择
             * @param index 任务索引
             * @param key 任务资源索引
             */
            tasklist.prototype.btnTaskSourceType = function (index, key) {
                var self = tasklistteacherself;
                self.taskList[index].TaskSourceType = key;
            };
            /**
             * 下载
             * @param url
             * @param strFileName
             */
            tasklist.prototype.downloadfile = function (url, strFileName) {
                var self = tasklistteacherself;
                commonFunction.downloadfile(self.officeUrl + self.skillModule + '/' + url, strFileName);
            };
            /**
             * 编辑任务书
             * @param taskID 任务书编号
             * @param index 任务索引
             */
            tasklist.prototype.btnEditTask = function (taskID, index) {
                Dialog.Iframe("编辑", 800, 600, 'taskedit.html?taskID=' + taskID + "&index=" + index);
            };
            /**
             * 删除
             */
            tasklist.prototype.btnDel = function (taskIndex, fileIndex) {
                var self = tasklistteacherself;
                var tempArr = JSON.parse(self.taskList[taskIndex].SourceUrl);
                tempArr.splice(fileIndex, 1);
                self.taskList[taskIndex].SourceUrl = JSON.stringify(tempArr);
            };
            /**
             * 保存
             */
            tasklist.prototype.btnSave = function () {
                var self = tasklistteacherself;
                self.taskList.forEach(function (item) {
                    if (item.TaskSourceType == ap.common.commonenum.TaskSourceType.无资源) {
                        item.SourceInfo = "";
                        item.SourceUrl = "";
                    }
                    else if (item.TaskSourceType == ap.common.commonenum.TaskSourceType.资源说明) {
                        item.SourceUrl = "";
                    }
                    else if (item.TaskSourceType == ap.common.commonenum.TaskSourceType.资源附件) {
                        item.SourceInfo = "";
                    }
                });
                self.saveEntity.taskInfo = JSON.stringify(self.taskList);
                self.action("/updateTaskInfo/saveEntity");
            };
            /**
             * 保存回调
             * @param data 返回结果
             */
            tasklist.prototype.on_updateTaskInfo = function (data) {
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 页面跳转
             * @param index 页面索引
             */
            tasklist.prototype.btnGotoUrl = function (index) {
                if (index == 1) {
                    window.location.href = "tasklist.html?skillModule=" + tasklistself.skillModule;
                }
                else {
                    window.location.href = "taskgrade.html?skillModule=" + tasklistself.skillModule;
                }
            };
            return tasklist;
        }(ap.core.page));
        teacher.tasklist = tasklist;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var tasklistteacherself = new allpassdcsc.teacher.tasklist("../workers/taskbll.js");
