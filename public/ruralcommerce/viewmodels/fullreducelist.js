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
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var fullreducelist = /** @class */ (function (_super) {
            __extends(fullreducelist, _super);
            function fullreducelist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productList = [];
                _this.isRender = false;
                //选择ID集合
                _this.ids = [];
                //删除的id
                _this.delIDS = "";
                _this.searchEntity = {
                    basicMarketingID: acbbTips.GetValue("EmptyGUID"),
                    marketType: ap.common.commonenum.MarketType.店铺满减,
                    couponType: 0,
                    experimentID: loginEntity.experimentID,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            fullreducelist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            fullreducelist.prototype.renderData = function () {
                var self = fullreducelistself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.基础促销;
                self.action("/getBasicMarketingList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            fullreducelist.prototype.initAtComplete = function () {
                var self = fullreducelistself;
            };
            /*初始化动态数据*/
            fullreducelist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            fullreducelist.prototype.on_getBasicMarketingList = function (data) {
                var self = fullreducelistself;
                self.productList = [];
                data.forEach(function (item) {
                    var marketInfo = JSON.parse(item.MarketInfo);
                    var fullreduceList = JSON.parse(marketInfo.FullreduceInfo);
                    var fullreduceInfo = "";
                    fullreduceList.forEach(function (list) {
                        fullreduceInfo += '满' + list.fullNum + '减' + list.reduceNum + "；";
                    });
                    fullreduceInfo = fullreduceInfo.substr(0, fullreduceInfo.length - 1);
                    self.productList.push({
                        BasicMarketingID: item.BasicMarketingID,
                        BeginDate: commonFunction.stringDateToReplyDate(marketInfo.BeginDate),
                        EndDate: commonFunction.stringDateToReplyDate(marketInfo.EndDate),
                        FullreduceInfo: fullreduceInfo,
                        ProductNum: marketInfo.ProductIDs.split(',').length
                    });
                });
                self.isRender = true;
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            fullreducelist.prototype.checkOne = function (id) {
                var self = fullreducelistself;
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
            fullreducelist.prototype.isCheckOne = function (id) {
                var self = fullreducelistself;
                var index = self.ids.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            fullreducelist.prototype.checkAll = function () {
                var self = fullreducelistself;
                if (self.isCheckAll()) {
                    self.ids = [];
                    return;
                }
                self.productList.forEach(function (value) {
                    if (!self.isCheckOne(value.BasicMarketingID)) {
                        self.ids.push(value.BasicMarketingID);
                    }
                });
            };
            /**
             * 是否全选
             */
            fullreducelist.prototype.isCheckAll = function () {
                var self = fullreducelistself;
                if (self.productList.length == 0) {
                    return false;
                }
                var flag = true;
                self.productList.forEach(function (value) {
                    if (!self.isCheckOne(value.BasicMarketingID)) {
                        flag = false;
                    }
                });
                return flag;
            };
            /**
            * 删除
            */
            fullreducelist.prototype.btnDel = function () {
                //获取选中的任务ID
                var self = fullreducelistself;
                if (self.ids.length <= 0) {
                    Dialog.Alert("请选择需要删除的店铺满减活动", 8);
                    return;
                }
                self.delIDS = self.ids.toString();
                Dialog.DelAllMsg("店铺满减", self.deleteData);
            };
            /**
             * 执行删除方法
             */
            fullreducelist.prototype.deleteData = function () {
                var self = fullreducelistself;
                self.action("/delMaketing/" + self.ids);
            };
            /**
             * 删除回调
             * @param data
             */
            fullreducelist.prototype.on_delMaketing = function (data) {
                var self = fullreducelistself;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getBasicMarketingList/searchEntity");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            /**
             * 删除回调
             * @param data 返回值
             */
            fullreducelist.prototype.on_deleteProductInfo = function (data) {
                var self = fullreducelistself;
                if (data.flag > 0) {
                    self.ids = [];
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getBasicMarketingList/searchEntity");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            /**
             * 删除单个
             * @param id
             */
            fullreducelist.prototype.deleteOne = function (id) {
                var self = fullreducelistself;
                self.delIDS = id;
                Dialog.DeleteMsg("店铺满减", self.deleteData);
            };
            /**
             * 编辑
             * @param id
             */
            fullreducelist.prototype.btnEdit = function (id) {
                window.location.href = "fullreduce.html?basicMarketingID=" + id;
            };
            /**
             * 添加
             * @param id
             */
            fullreducelist.prototype.btnAdd = function (id) {
                window.location.href = "fullreduce.html?basicMarketingID=" + acbbTips.GetValue("EmptyGUID");
            };
            fullreducelist.prototype.addProductClick = function () {
                Dialog.Iframe("选择促销商品", 600, 400, 'productedit.html');
            };
            fullreducelist.prototype.addClick = function (index) {
                var self = fullreducelistself;
                window.location.href = "fullreduce.html";
            };
            return fullreducelist;
        }(ap.core.page));
        ruralcommerce.fullreducelist = fullreducelist;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var fullreducelistself = new allpasshve.ruralcommerce.fullreducelist("../workers/shopbll.js");
