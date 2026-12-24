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
** 创建日期: 2022年07月29日 10时44分
** 描 述:    班级管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var classmanage = /** @class */ (function (_super) {
            __extends(classmanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function classmanage(businessName) {
                var _this = _super.call(this, businessName, "/getClassList/searchClassEntity") || this;
                //班级列表
                _this.classList = [];
                //暂无数据
                _this.isNodata = false;
                //教师名称
                _this.TeacherName = "";
                //判断是否要刷新
                _this.tempClassID = "";
                _this.isRender = false;
                //实体查询条件
                _this.searchClassEntity = {
                    "TeacherID": loginEntity.userID
                };
                //学生实体查询条件
                _this.searchEntity = {
                    "pageIndex": { isVue: true, refid: "pager", key: "currentpage" },
                    "pageSize": 10,
                    "classID": acbbTips.GetValue("EmptyGUID"),
                    "studentContent": { isVue: true, refid: "txtSearch", key: "value" }
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            classmanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.toolbar = new ap.ui.com.toolbar("toolbar");
                self.txtSearch = new ap.ui.widget.input("txtSearch");
                self.table = new ap.ui.widget.table("table");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /**
             * 初始化静态数据
             */
            classmanage.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.班级管理;
                //设置表头和每列对应字段
                self.table.columns = [
                    {
                        'field': 'StudentNumber', 'text': '学号', 'classname': 'f-tal', title: true,
                        fn: function (val) {
                            return '<span class="f-toe w150">' + val + '</span>';
                        }
                    },
                    {
                        'field': 'RealName', 'text': '姓名', 'classname': 'f-tal', title: true,
                        fn: function (val) {
                            return '<span class="f-toe w120">' + val + '</span>';
                        }
                    },
                    {
                        'field': 'SexType', 'text': '性别', 'classname': 'f-tac', 'width': '80px', title: true,
                        fn: function (value) {
                            return ap.common.commonenum.EnumUserSex[value];
                        }
                    },
                    {
                        'field': 'LoginPassword', 'text': '密码', 'classname': 'f-limit w120 f-tal', title: true,
                        fn: function (value) {
                            return value;
                        }
                    },
                    {
                        'field': 'EMail', 'text': '邮箱', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            if (value != "") {
                                return '<span class="f-toe w150">' + value + '</span>';
                            }
                            else {
                                return "--";
                            }
                        }
                    },
                    {
                        'field': 'Phone', 'text': '手机', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            if (value != "") {
                                return "<span class='f-toe w100 '>" + value + "</span>";
                            }
                            else {
                                return "--";
                            }
                        }
                    },
                    {
                        'field': 'operate', 'text': '操作', 'classname': 'f-tal', 'operations': [
                            { 'type': 'edit', 'text': '编辑' },
                            { 'type': 'delete', 'text': '删除' }
                        ]
                    }
                ];
                //设置表格全选按钮状态
                self.table.checkbox = {
                    'visible': true,
                    'width': '40px'
                };
                self.table.key = "StudentID";
                self.pager.callback = function () {
                    self.action("/getStudentList/searchEntity");
                };
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            classmanage.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            classmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取班级列表回调
             * @param data 班级列表
             */
            classmanage.prototype.on_getClassList = function (data) {
                var self = this;
                self.classList = data;
                self.isRender = true;
                if (self.searchEntity.classID == acbbTips.GetValue("EmptyGUID") && self.classList.length > 0) {
                    self.classClick(self.classList[0].ClassID);
                }
                else {
                    self.classClick(self.searchEntity.classID);
                }
            };
            /**
             * 添加班级
             * @param id 班级编号
             */
            classmanage.prototype.addClass = function () {
                Dialog.Iframe('添加班级', 480, 300, 'addclass.html?ClassID=' + acbbTips.GetValue("EmptyGUID") + '&TeacherID=' + loginEntity.userID);
            };
            /**
             * 编辑班级
             * @param id 班级编号
             */
            classmanage.prototype.editClass = function (id) {
                Dialog.Iframe('编辑班级', 480, 300, 'addclass.html?ClassID=' + id + '&TeacherID=' + loginEntity.userID);
            };
            /**
             * 删除班级
             * @param id 班级编号
             */
            classmanage.prototype.deleteClassClick = function (id) {
                Dialog.DeleteMsg('班级', function () {
                    if (classmanageselft.searchEntity.classID == id) {
                        classmanageselft.searchEntity.classID = acbbTips.GetValue("EmptyGUID");
                    }
                    classmanageselft.action("/deleteClass/" + id);
                });
            };
            /**
             * 点击班级切换班级对应的学生
             * @param id 班级编号
             */
            classmanage.prototype.classClick = function (id) {
                var self = this;
                self.searchEntity.classID = id;
                self.txtSearch.value = "";
                self.pager.currentPage = 1;
                self.action("/getStudentList/searchEntity/");
            };
            /**
             * 添加学生
             */
            classmanage.prototype.addStudent = function () {
                var self = this;
                if (self.classList.length == 0) {
                    Dialog.Alert("请先添加班级", 8);
                    return;
                }
                Dialog.Iframe('添加学生', 520, 400, 'editstudent.html?ClassID=' + self.searchEntity.classID + '&StudentID=00000000-0000-0000-0000-000000000000');
            };
            /**
             * 获取学生列表回调
             * @param data 学生信息
             */
            classmanage.prototype.on_getStudentList = function (data) {
                var self = this;
                commonFunction.costPagers(self.table, self.pager, data);
                this.table.operateClick = function (index, value, event) {
                    if (value == "edit") {
                        Dialog.Iframe('编辑学生', 520, 400, 'editstudent.html?ClassID=' + self.searchEntity.classID + '&StudentID=' + self.table.tabledata[index].StudentID);
                    }
                    else if (value == 'delete') {
                        self.Ids = self.table.tabledata[index].StudentID;
                        Dialog.DeleteMsg('学生', self.deleteData);
                    }
                };
            };
            /**
             * 批量删除学生
             */
            classmanage.prototype.deleteTeacherBatch = function () {
                var self = classmanageselft;
                //获取选中的任务ID
                self.Ids = self.table.values;
                if (self.Ids == "" || self.Ids == null) {
                    Dialog.Alert("请选择需要删除的学生", 8);
                    return;
                }
                Dialog.DelAllMsg("学生", self.deleteData);
            };
            /**
             * 执行删除学生
             */
            classmanage.prototype.deleteData = function () {
                var self = classmanageselft;
                self.action("/deleteStudent/" + self.Ids);
            };
            /**
             * 学生删除回调
             * @param data
             */
            classmanage.prototype.on_deleteStudent = function (data) {
                var self = this;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    //self.action("/getStudentList/searchEntity");
                    self.action("/getClassList/searchClassEntity/");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            /**
             * 班级删除回调
             */
            classmanage.prototype.on_deleteClass = function () {
                var self = this;
                Dialog.Alert("删除成功", 1);
                self.txtSearch.value = "";
                self.action("/getClassList/searchClassEntity/");
            };
            /**
             * 查询任务信息
             */
            classmanage.prototype.btnSearch = function () {
                var self = classmanageselft;
                self.pager.currentPage = 1;
                self.action("/getStudentList/searchEntity");
            };
            /**
             * 导入学生
             */
            classmanage.prototype.importfile = function () {
                var self = this;
                if (self.classList.length == 0) {
                    Dialog.Alert("请先添加班级", 8);
                    return;
                }
                Dialog.Iframe('导入', 500, 300, 'stuimport.html?ClassID=' + self.searchEntity.classID);
            };
            return classmanage;
        }(ap.core.page));
        teacher.classmanage = classmanage;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var classmanageselft = new allpassdcsc.teacher.classmanage("../../admin/workers/classmanagebll.js");
