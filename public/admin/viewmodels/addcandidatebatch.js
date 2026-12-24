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
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var addcandidatebatch = /** @class */ (function (_super) {
            __extends(addcandidatebatch, _super);
            //实体查询条件
            function addcandidatebatch(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.searchBatchEntity = {
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 10,
                };
                _this.testBatchList = [];
                _this.ids = [];
                _this.isRender = false;
                _this.testBatchArray = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            addcandidatebatch.prototype.initAtInteractive = function () {
                var self = addcandidatebatchself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /*初始化静态数据*/
            addcandidatebatch.prototype.renderData = function () {
                var self = addcandidatebatchself;
                self.ids = (window.parent && window.parent !== window && parent.testplanaddself && parent.testplanaddself.testBatch) ? parent.testplanaddself.testBatch.slice() : [];
                self.pager.callback = function () {
                    self.action("/getTestBatchPageList/searchBatchEntity");
                };
                self.action("/getTestBatchPageList/searchBatchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            addcandidatebatch.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            addcandidatebatch.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            addcandidatebatch.prototype.on_getTestBatchPageList = function (data) {
                var self = addcandidatebatchself;
                self.testBatchList = data.Items;
                self.pager.pageCount = data.TotalPageCount;
            };
            /*保存考生批次*/
            addcandidatebatch.prototype.save = function () {
                var self = addcandidatebatchself;
                if (self.ids.length <= 0) {
                    Dialog.Alert("请选择一个实验班级", 8);
                    return;
                }
                parent.testplanaddself.setTestBatch(self.ids);
                self.cancelBut();
            };
            /*关闭窗体*/
            addcandidatebatch.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            addcandidatebatch.prototype.checkOne = function (id) {
                var self = addcandidatebatchself;
                if (self.isCheckOne(id)) {
                    var index = self.ids.indexOf(id);
                    self.ids.splice(index, 1);
                }
                else {
                    self.ids.push(id);
                }
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            addcandidatebatch.prototype.isCheckOne = function (id) {
                var self = addcandidatebatchself;
                var index = self.ids.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            addcandidatebatch.prototype.checkAll = function () {
                var self = addcandidatebatchself;
                if (self.isCheckAll()) {
                    self.ids = [];
                    return;
                }
                self.testBatchList.forEach(function (value) {
                    if (!self.isCheckOne(value.TestBatchID)) {
                        self.ids.push(value.TestBatchID);
                    }
                });
            };
            /**
             * 是否全选
             */
            addcandidatebatch.prototype.isCheckAll = function () {
                var self = addcandidatebatchself;
                if (self.testBatchList.length == 0) {
                    return false;
                }
                var flag = true;
                self.testBatchList.forEach(function (value) {
                    if (!self.isCheckOne(value.TestBatchID)) {
                        flag = false;
                    }
                });
                return flag;
            };
            return addcandidatebatch;
        }(ap.core.page));
        admin.addcandidatebatch = addcandidatebatch;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var addcandidatebatchself = new allpasshve.admin.addcandidatebatch("../workers/testplanbll.js");
