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
        var shopactivity = /** @class */ (function (_super) {
            __extends(shopactivity, _super);
            function shopactivity(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isRender = false;
                _this.shopActivityList = [];
                //删除实体
                _this.deleteEntity = {
                    shopActivityID: "",
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            shopactivity.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            shopactivity.prototype.renderData = function () {
                var self = shopactivityself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.店铺活动;
                self.action("/getShopActivityList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            shopactivity.prototype.initAtComplete = function () {
                var self = shopactivityself;
            };
            /*初始化动态数据*/
            shopactivity.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取店铺活动列表
             * @param data
             */
            shopactivity.prototype.on_getShopActivityList = function (data) {
                var self = shopactivityself;
                self.shopActivityList = data;
                self.shopActivityList.forEach(function (item, index) {
                    item.DataTime = commonFunction.stringDateToReplyDate(item.BeginDate) + '-' + commonFunction.stringDateToReplyDate(item.EndDate);
                    var ruleInfo = "";
                    if (item.CouponWay == 1) {
                        ruleInfo = "单品折扣：" + item.CouponInfo + '折';
                    }
                    else if (item.CouponWay == 2) {
                        var obj = JSON.parse(item.CouponInfo);
                        if (obj.ReduceType == 1) {
                            ruleInfo += "满立减：满$" + obj.FullPrice + "减$" + obj.DisCountPrice;
                        }
                        else if (obj.ReduceType == 2) {
                            ruleInfo += "满件折：满" + obj.FullPrice + "件" + obj.DisCountPrice + "折";
                        }
                        else if (obj.ReduceType == 3) {
                            ruleInfo += "满包邮：满" + obj.FullPrice + "件包邮";
                        }
                    }
                    else if (item.CouponWay == 3) {
                        var obj = JSON.parse(item.CouponInfo);
                        if (obj.Threshold == 2) {
                            ruleInfo = "优惠券：面额$" + obj.CouponValue + "，无门槛";
                        }
                        else {
                            ruleInfo = "优惠券：面额$" + obj.CouponValue + "，满$" + obj.ThresholdValue + "可用";
                        }
                    }
                    item.RuleInfo = ruleInfo;
                    // item.ProductNum = item.ProductIDs.split(",").length;
                });
                self.isRender = true;
            };
            /**
             * 重新加载店铺活动列表
             */
            shopactivity.prototype.reLoadActivityList = function () {
                var self = shopactivityself;
                self.action("/getShopActivityList/" + loginEntity.experimentID);
            };
            /**
             * 添加店铺活动
             */
            shopactivity.prototype.btnAddActivity = function () {
                var self = shopactivityself;
                if (self.shopActivityList.length < 10) {
                    Dialog.Iframe("店铺活动设置", 800, 600, 'setshopactivity.html');
                }
                else {
                    Dialog.Alert("最多创建10条店铺活动", 8);
                    return;
                }
            };
            /**
             * 编辑店铺活动
             * @param shopActivityID
             */
            shopactivity.prototype.btnEditActivity = function (shopActivityID) {
                Dialog.Iframe("店铺活动设置", 800, 600, 'setshopactivity.html?shopActivityID=' + shopActivityID);
            };
            /**
            * 删除店铺活动
            * @param shopActivityID
            */
            shopactivity.prototype.btnDelActivity = function (shopActivityID) {
                var self = shopactivityself;
                self.deleteEntity.shopActivityID = shopActivityID;
                Dialog.DeleteMsg("店铺活动", self.deleteData);
                //
            };
            /**
          * 执行删除
          */
            shopactivity.prototype.deleteData = function () {
                var self = shopactivityself;
                self.action("/delShopActivity/deleteEntity");
            };
            /**
             * 删除回调
             * @param data
             */
            shopactivity.prototype.on_delShopActivity = function (data) {
                var self = shopactivityself;
                if (data.flag > 0) {
                    self.deleteEntity.shopActivityID = "";
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getShopActivityList/" + loginEntity.experimentID);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            return shopactivity;
        }(ap.core.page));
        crossstore.shopactivity = shopactivity;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var shopactivityself = new allpassdcsc.crossstore.shopactivity("../workers/activitybll.js");
