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
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var platactivity = /** @class */ (function (_super) {
            __extends(platactivity, _super);
            function platactivity(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.themeList = [];
                _this.platCtivityList = [];
                _this.isRender = false;
                //已经报名的活动名称集合
                _this.activityNames = "";
                //删除实体
                _this.deleteEntity = {
                    platformActivityID: "",
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            platactivity.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            platactivity.prototype.renderData = function () {
                var self = platactivityself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.平台活动;
                var tempList = new ap.common.commonjson().PlatActivityList;
                self.themeList = tempList.filter(function (x) { return x.taskName == loginEntity.examinationName; })[0].platList;
                self.action("/getPlatformActivityList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            platactivity.prototype.initAtComplete = function () {
                var self = platactivityself;
            };
            /*初始化动态数据*/
            platactivity.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 重新加载活动列表
             */
            platactivity.prototype.reLoadActivityList = function () {
                var self = platactivityself;
                self.action("/getPlatformActivityList/" + loginEntity.experimentID);
            };
            /**
             * 查询回调
             * @param data
             */
            platactivity.prototype.on_getPlatformActivityList = function (data) {
                var self = platactivityself;
                self.platCtivityList = data;
                self.activityNames = "";
                self.platCtivityList.forEach(function (item) {
                    var obj = self.themeList[item.ActivityName - 1];
                    item.NewActivityName = obj.ActivityName;
                    item.ActivityTime = obj.ActivityTime;
                    //item.ProductNum = item.ProductIDs.split(",").length;
                    self.activityNames += item.ActivityName + ",";
                });
                self.isRender = true;
            };
            /**
             * 绑定活动名称
             * @param activityName
             */
            platactivity.prototype.bindActivityName = function (activityName) {
                return ap.common.commonenum.ActivityName[activityName];
            };
            /**
             * 报名
             * @param index
             */
            platactivity.prototype.btnApply = function (index) {
                Dialog.Iframe("活动设置", 600, 500, 'setplatactivity.html?type=' + index);
            };
            /**
             * 编辑
             * @param platformActivityID 活动编号
             */
            platactivity.prototype.btnEdit = function (platformActivityID) {
                Dialog.Iframe("活动设置", 600, 500, 'setplatactivity.html?platformActivityID=' + platformActivityID);
            };
            /**
             * 删除
             * @param platformActivityID 活动编号
             */
            platactivity.prototype.btnDel = function (platformActivityID) {
                var self = platactivityself;
                self.deleteEntity.platformActivityID = platformActivityID;
                Dialog.DeleteMsg("平台活动", self.deleteData);
            };
            /**
            * 执行删除
            */
            platactivity.prototype.deleteData = function () {
                var self = platactivityself;
                self.action("/delPlatformActivity/deleteEntity");
            };
            /**
             * 删除回调
             * @param data
             */
            platactivity.prototype.on_delPlatformActivity = function (data) {
                var self = platactivityself;
                if (data.flag > 0) {
                    self.deleteEntity.platformActivityID = "";
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getPlatformActivityList/" + loginEntity.experimentID);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            return platactivity;
        }(ap.core.page));
        crossstore.platactivity = platactivity;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var platactivityself = new allpassdcsc.crossstore.platactivity("../workers/activitybll.js");
