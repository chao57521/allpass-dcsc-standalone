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
** 创建日期: 2022年09月02日 10时53分
** 描 述:    订单处理列表
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var ordermanage = /** @class */ (function (_super) {
            __extends(ordermanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function ordermanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.curIndex = 1;
                _this.replyType = 1;
                _this.autoReplayList = [];
                _this.customerMessage = "";
                //删除id集合
                _this.Ids = "";
                _this.searchEntity = {
                    customerMessage: "",
                    tobeProcessedStatus: 0,
                    shouldHandleStatus: 0,
                    questionType: 1,
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 10
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            ordermanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.table = new ap.ui.widget.table("table");
                self.pager = new ap.ui.widget.pager("pager");
                self.selTobeProcessedStatus = new ap.ui.widget.select("selTobeProcessedStatus");
                self.selShouldHandleStatus = new ap.ui.widget.select("selShouldHandleStatus");
            };
            /**
             * 初始化静态数据
             */
            ordermanage.prototype.renderData = function () {
                var self = ordermanageself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.任务查看;
                self.selTobeProcessedStatus.options = commonFunction.enumToOptions(ap.common.commonenum.TobeProcessedStatus, "请选择订单进度");
                self.selTobeProcessedStatus.text = "请选择订单状态";
                self.selTobeProcessedStatus.value = 0;
                self.selShouldHandleStatus.options = commonFunction.enumToOptions(ap.common.commonenum.ShouldHandleStatus, "请选择任务项");
                self.selShouldHandleStatus.text = "请选择任务项";
                self.selShouldHandleStatus.value = 0;
                //设置表头和每列对应字段
                self.table.columns = [
                    {
                        'field': 'TobeProcessedStatus', 'text': '订单进度', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            return ap.common.commonenum.TobeProcessedStatus[value];
                        }
                    },
                    {
                        'field': 'ShouldHandleStatus', 'text': '任务项', 'width': '100px', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            return ap.common.commonenum.ShouldHandleStatus[value];
                        }
                    },
                    {
                        'field': 'CustomerMessage', 'text': '客户留言', 'classname': 'f-tal', title: true
                    },
                    {
                        'field': 'OrderStatus', 'text': '订单状态	', 'width': '300px', 'classname': 'f-tal', title: true,
                        fn: function (value) {
                            if (value == "") {
                                return '--';
                            }
                            else {
                                return value;
                            }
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
                self.table.key = "OrderID";
                self.pager.callback = function () {
                    self.action("/getOrderList/searchEntity/");
                };
                self.action("/getOrderList/searchEntity/");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            ordermanage.prototype.initAtComplete = function () {
                var self = this;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            ordermanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 客户咨询回复 类型切换
             * @param key 类型key值
             */
            ordermanage.prototype.btnSwith = function (key) {
                var self = ordermanageself;
                self.searchEntity.questionType = key;
                self.pager.currentPage = 1;
                self.action("/getOrderList/searchEntity/");
            };
            /**
             * 列表查询-回调
             * @param data
             */
            ordermanage.prototype.on_getOrderList = function (data) {
                var self = ordermanageself;
                commonFunction.costPagers(self.table, self.pager, data);
                self.pager.pageCount = data.TotalPageCount;
                self.pager.pageTotalNum = data.TotalNum;
                this.table.operateClick = function (index, value, event) {
                    if (value == "edit") {
                        Dialog.Iframe('编辑', 700, 560, 'orderedit.html?orderID=' + ordermanageself.table.tabledata[index].OrderID);
                    }
                    else if (value == 'delete') {
                        self.Ids = ordermanageself.table.tabledata[index].OrderID;
                        Dialog.DeleteMsg('订单', self.deleteData);
                    }
                };
            };
            /**
             * 批量删除任务信息
             */
            ordermanage.prototype.btnDelBatch = function () {
                var self = ordermanageself;
                //获取选中的任务ID
                self.Ids = self.table.values;
                if (self.Ids == "" || self.Ids == null) {
                    Dialog.Alert("请选择需要删除的订单", 8);
                    return;
                }
                Dialog.DelAllMsg("订单", self.deleteData);
            };
            /**
             * 执行删除
             */
            ordermanage.prototype.deleteData = function () {
                var self = ordermanageself;
                self.action("/deleteOrder/" + self.Ids);
            };
            /**
             * 删除回调
             * @param data
             */
            ordermanage.prototype.on_deleteOrder = function (data) {
                var self = ordermanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getOrderList/searchEntity/");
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
            ordermanage.prototype.bindIsDistraction = function (key) {
                return ap.common.commonenum.IsDistraction[key];
            };
            /**
             * 模块切换
             * @param index 模块key值
             */
            ordermanage.prototype.btnSwithModule = function (index) {
            };
            /**
             * 执行查询
             */
            ordermanage.prototype.btnSearch = function () {
                var self = ordermanageself;
                self.searchEntity.customerMessage = self.customerMessage;
                self.searchEntity.shouldHandleStatus = parseInt(self.selShouldHandleStatus.value);
                self.searchEntity.tobeProcessedStatus = parseInt(self.selTobeProcessedStatus.value);
                self.pager.currentPage = 1;
                self.action("/getOrderList/searchEntity/");
            };
            /**
             * 重新加载
             */
            ordermanage.prototype.reload = function () {
                var self = ordermanageself;
                self.action("/getOrderList/searchEntity/");
            };
            /**
             * 添加
             */
            ordermanage.prototype.btnAdd = function () {
                Dialog.Iframe('编辑', 700, 560, 'addReply.html?autoReplaySetID=' + acbbTips.GetValue("EmptyGUID"));
            };
            return ordermanage;
        }(ap.core.page));
        admin.ordermanage = ordermanage;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var ordermanageself = new allpasshve.admin.ordermanage("../workers/customerbll.js");
