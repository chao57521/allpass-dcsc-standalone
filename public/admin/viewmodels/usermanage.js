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
** 创建人: 陈坚
** 创建日期: 2018年6月27日 09时00分
** 描 述: 任务管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var usermanage = /** @class */ (function (_super) {
            __extends(usermanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function usermanage(businessName) {
                var _this = _super.call(this, businessName, "/getTeacherList/searchEntity") || this;
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                //实体查询条件
                _this.searchEntity = {
                    "userName": { isVue: true, refid: "txtSearch", key: "value" },
                    "pageIndex": { isVue: true, refid: "pager", key: "currentpage" },
                    "pageSize": 10
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            usermanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.txtSearch = new ap.ui.widget.input("txtSearch");
                self.table = new ap.ui.widget.table("table");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /**
             * 初始化静态数据
             */
            usermanage.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.用户管理;
                //设置表头和每列对应字段
                self.table.columns = [
                    {
                        'field': 'RealName', 'text': '姓名', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            return '<span class="f-toe w150">' + value + '</span>';
                        }
                    },
                    {
                        'field': 'SexType', 'text': '性别', 'width': '80px', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            if (value == 1) {
                                return "男";
                            }
                            else {
                                return "女";
                            }
                        }
                    },
                    {
                        'field': 'ClassName', 'text': '负责班级', 'classname': 'f-tal', 'width': '300px', title: true,
                        fn: function (value) {
                            if (value != "")
                                return '<span class="f-toe w300">' + value + '</span>';
                            else
                                return "--";
                        }
                    },
                    {
                        'field': 'TeacherNumber', 'text': '账号', 'classname': 'f-tal', title: true,
                        fn: function (val) {
                            return "<span class='f-toe w150 '>" + val + "</span>";
                        }
                    },
                    {
                        'field': 'LoginPassword', 'text': '密码', 'classname': 'f-tal', 'width': '100px', title: true,
                        fn: function (val) {
                            return "<span class='f-toe w150'>" + val + "</span>";
                        }
                    },
                    {
                        'field': 'Phone', 'text': '手机', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            if (value != "") {
                                return "<span class='f-toe w100'>" + value + "</span>";
                            }
                            else {
                                return "--";
                            }
                        }
                    },
                    {
                        'field': 'operate', 'text': '操作', 'classname': 'f-tal', 'operations': [
                            { 'type': 'manage', 'text': '管理' },
                            { 'type': 'edit', 'text': '编辑' },
                            { 'type': 'delete', 'text': '删除' }
                        ], 'fn': function (type, index, tabledata) {
                            if (type == 'delete' && tabledata[index].ClassName != "") {
                                return false;
                            }
                            return true;
                        }
                    }
                ];
                //设置表格全选按钮状态
                self.table.checkbox = {
                    'visible': true,
                    'width': '40px'
                };
                self.table.key = "TeacherID";
                self.pager.callback = function () {
                    usermanageself.action("/getTeacherList/searchEntity");
                };
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            usermanage.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            usermanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            usermanage.prototype.on_getTeacherList = function (data) {
                var self = this;
                commonFunction.costPagers(self.table, self.pager, data);
                this.table.operateClick = function (index, value, event) {
                    if (value == "edit") {
                        Dialog.Iframe('编辑教师', 520, 400, 'editteacher.html?id=' + usermanageself.table.tabledata[index].TeacherID);
                    }
                    else if (value == "manage") {
                        window.location.href = "classmanage.html?id=" + usermanageself.table.tabledata[index].TeacherID + '&RealName=' + self.table.tabledata[index].RealName;
                    }
                    else if (value == 'delete') {
                        self.Ids = usermanageself.table.tabledata[index].TeacherID;
                        Dialog.DeleteMsg('教师', self.deleteData);
                    }
                };
                //不可删除置灰
                var disabled = [];
                for (var j = 0; j < self.table.tabledata.length; j++) {
                    if (self.table.tabledata[j].ClassName != "") {
                        disabled.push({ "disabled": true });
                    }
                    else {
                        disabled.push({ "disabled": false });
                    }
                }
                this.table.disabled = disabled;
            };
            /**
             * 查询任务信息
             */
            usermanage.prototype.btnSearch = function () {
                var self = usermanageself;
                self.pager.currentPage = 1;
                self.action("/getTeacherList/searchEntity");
            };
            /**
             * 添加学生
             */
            usermanage.prototype.addTeacher = function () {
                Dialog.Iframe('添加教师', 520, 400, 'editteacher.html?id=' + acbbTips.GetValue("EmptyGUID"));
            };
            /**
             * 导入
             */
            usermanage.prototype.importfile = function () {
                Dialog.Iframe('导入', 500, 300, 'userimport.html');
            };
            /**
             * 批量删除任务信息
             */
            usermanage.prototype.deleteTeacherBatch = function () {
                var self = usermanageself;
                //获取选中的任务ID
                self.Ids = self.table.values;
                if (self.Ids == "" || self.Ids == null) {
                    Dialog.Alert("请选择需要删除的教师", 8);
                    return;
                }
                Dialog.DelAllMsg("教师", self.deleteData);
            };
            /**
             * 执行删除
             */
            usermanage.prototype.deleteData = function () {
                var self = usermanageself;
                self.action("/deleteTeacher/" + self.Ids);
            };
            /**
             * 删除回调
             * @param data
             */
            usermanage.prototype.on_deleteTeacher = function (data) {
                var self = usermanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getTeacherList/searchEntity");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            return usermanage;
        }(ap.core.page));
        admin.usermanage = usermanage;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var usermanageself = new allpassdcsc.admin.usermanage("../workers/usermanagebll.js");
