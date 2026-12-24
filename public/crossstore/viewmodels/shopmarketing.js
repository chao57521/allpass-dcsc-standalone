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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var shopmarketing = /** @class */ (function (_super) {
            __extends(shopmarketing, _super);
            function shopmarketing(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.list = [];
                _this.zwlist = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            shopmarketing.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            shopmarketing.prototype.renderData = function () {
                var self = shopmarketingself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.店铺营销;
                self.action("/getShopMainList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            shopmarketing.prototype.initAtComplete = function () {
                var self = shopmarketingself;
            };
            /*初始化动态数据*/
            shopmarketing.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            shopmarketing.prototype.on_getShopMainList = function (data) {
                var self = shopmarketingself;
                if (data != null && data != "") {
                    data.forEach(function (item, index) {
                        if (index < 2) {
                            self.list.push(item);
                        }
                        else {
                            self.zwlist.push(item);
                        }
                    });
                }
            };
            shopmarketing.prototype.editClick = function (index) {
                if (index == 0) {
                    window.location.href = "editadpromo.html";
                }
                else if (index == 1) {
                    window.location.href = "editemailpromo.html";
                }
            };
            shopmarketing.prototype.editZWClick = function (index) {
                if (index == 0) {
                    window.location.href = "editsearchengine.html";
                }
                else if (index == 1) {
                    window.location.href = "editsocialmedia.html";
                }
            };
            return shopmarketing;
        }(ap.core.page));
        crossstore.shopmarketing = shopmarketing;
    })(crossstore = allpasshve.crossstore || (allpasshve.crossstore = {}));
})(allpasshve || (allpasshve = {}));
var shopmarketingself = new allpasshve.crossstore.shopmarketing("../workers/activitybll.js");
