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
        var liveMarketManage = /** @class */ (function (_super) {
            __extends(liveMarketManage, _super);
            function liveMarketManage(businessName) {
                var _this = 
                //super(businessName, '/queryStudent/searchEntity');
                _super.call(this, businessName, '') || this;
                _this.delEntity = {
                    blockWordID: ""
                };
                _this.blockWordID = "";
                _this.blockList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            liveMarketManage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /*初始化静态数据*/
            liveMarketManage.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.任务查看;
                self.action("/getBlockWordList/");
            };
            /**
             * 查询回调
             * @param data 屏蔽词列表
             */
            liveMarketManage.prototype.on_getBlockWordList = function (data) {
                var self = livemarketmanageself;
                self.blockList = data;
            };
            /**
             * 绑定屏蔽词分组
             * @param classify 屏蔽词分组key值
             */
            liveMarketManage.prototype.bindClassify = function (classify) {
                return ap.common.commonenum.ClassifyAll[classify];
            };
            /**
             * 子页面回调
             */
            liveMarketManage.prototype.reload = function () {
                var self = livemarketmanageself;
                self.action("/getBlockWordList/");
            };
            /**
             * 删除
             * @param blockWordID 屏蔽词编号
             */
            liveMarketManage.prototype.btnDel = function (blockWordID) {
                var self = livemarketmanageself;
                self.delEntity.blockWordID = blockWordID;
                Dialog.DelAllMsg("屏蔽词", self.deleteData);
            };
            /**
             * 执行删除方法
             */
            liveMarketManage.prototype.deleteData = function () {
                var self = livemarketmanageself;
                self.action("/delBlockWordInfo/delEntity");
            };
            /**
             * 删除回调
             * @param data 删除结果
             */
            liveMarketManage.prototype.on_delBlockWordInfo = function (data) {
                var self = livemarketmanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getBlockWordList/");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            /**
             * 添加
             * @param classify 屏蔽词分组
             */
            liveMarketManage.prototype.btnAdd = function (classify) {
                Dialog.Iframe("添加屏蔽词", 550, 250, 'blockwordgroup.html?classify=' + classify);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            liveMarketManage.prototype.initAtComplete = function () {
                var self = this;
            };
            /*初始化动态数据*/
            liveMarketManage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            return liveMarketManage;
        }(ap.core.page));
        admin.liveMarketManage = liveMarketManage;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var livemarketmanageself = new allpassdcsc.admin.liveMarketManage("../workers/blockwordbll.js");
