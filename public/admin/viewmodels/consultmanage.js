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
** 创建日期: 2022年09月01日 09时45分
** 描 述:    客户咨询回复列表
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var consultmanage = /** @class */ (function (_super) {
            __extends(consultmanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function consultmanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                //删除id集合
                _this.Ids = "";
                //根据问题查询
                _this.question = "";
                //查询实体
                _this.searchEntity = {
                    question: "",
                    questionType: 1,
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 10
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            consultmanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.table = new ap.ui.widget.table("table");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /**
             * 初始化静态数据
             */
            consultmanage.prototype.renderData = function () {
                var self = consultmanageself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.任务查看;
                //设置表头和每列对应字段
                self.table.columns = [
                    {
                        'field': 'QuestionContent', 'text': '问题', 'classname': 'f-tal', title: true
                    },
                    {
                        'field': 'Answer', 'text': '正确答案', 'classname': 'f-tal', title: true
                    },
                    {
                        'field': 'QuestionCategory', 'text': '分类	', 'width': '100px', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            return ap.common.commonenum.QuestionCategory[value];
                        }
                    },
                    {
                        'field': 'operate', 'text': '操作', 'width': '100px', 'operations': [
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
                self.table.key = "QuestionSetID";
                self.pager.callback = function () {
                    self.action("/getCustomerConsultList/searchEntity/");
                };
                self.action("/getCustomerConsultList/searchEntity/");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            consultmanage.prototype.initAtComplete = function () {
                var self = this;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            consultmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 客户咨询回复 类型切换
             * @param key 类型key值
             */
            consultmanage.prototype.btnSwith = function (key) {
                var self = consultmanageself;
                self.searchEntity.questionType = key;
                self.pager.currentPage = 1;
                self.action("/getCustomerConsultList/searchEntity/");
            };
            /**
             * 列表查询-回调
             * @param data
             */
            consultmanage.prototype.on_getCustomerConsultList = function (data) {
                var self = consultmanageself;
                commonFunction.costPagers(self.table, self.pager, data);
                self.pager.pageCount = data.TotalPageCount;
                self.pager.pageTotalNum = data.TotalNum;
                this.table.operateClick = function (index, value, event) {
                    if (value == "edit") {
                        Dialog.Iframe('编辑', 700, 750, 'consultedit.html?questionSetID=' + consultmanageself.table.tabledata[index].QuestionSetID);
                    }
                    else if (value == 'delete') {
                        self.Ids = consultmanageself.table.tabledata[index].QuestionSetID;
                        Dialog.DeleteMsg('问题', self.deleteData);
                    }
                };
            };
            /**
             * 批量删除任务信息
             */
            consultmanage.prototype.btnDelBatch = function () {
                var self = consultmanageself;
                //获取选中的任务ID
                self.Ids = self.table.values;
                if (self.Ids == "" || self.Ids == null) {
                    Dialog.Alert("请选择需要删除的问题", 8);
                    return;
                }
                Dialog.DelAllMsg("问题", self.deleteData);
            };
            /**
             * 执行删除
             */
            consultmanage.prototype.deleteData = function () {
                var self = consultmanageself;
                self.action("/deleteCustomerConsult/" + self.Ids);
            };
            /**
             * 删除回调
             * @param data
             */
            consultmanage.prototype.on_deleteCustomerConsult = function (data) {
                var self = consultmanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getCustomerConsultList/searchEntity/");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            /**
             * 根据枚举key值获取文本
             * @param key
             * @returns 是否有干扰项文本
             */
            consultmanage.prototype.bindIsDistraction = function (key) {
                return ap.common.commonenum.IsDistraction[key];
            };
            /**
             * 模块切换
             * @param index 模块key值
             */
            consultmanage.prototype.btnSwithModule = function (index) {
            };
            /**
             * 执行查询
             */
            consultmanage.prototype.btnSearch = function () {
                var self = consultmanageself;
                self.searchEntity.question = self.question;
                self.pager.currentPage = 1;
                self.action("/getCustomerConsultList/searchEntity/");
            };
            /**
             * 重新加载
             */
            consultmanage.prototype.reload = function () {
                var self = consultmanageself;
                self.action("/getCustomerConsultList/searchEntity/");
            };
            /**
             * 添加
             */
            consultmanage.prototype.btnAdd = function () {
                Dialog.Iframe('添加', 700, 750, 'consultedit.html?questionSetID=' + acbbTips.GetValue("EmptyGUID"));
            };
            return consultmanage;
        }(ap.core.page));
        admin.consultmanage = consultmanage;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var consultmanageself = new allpasshve.admin.consultmanage("../workers/customerbll.js");
