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
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var newmedia = /** @class */ (function (_super) {
            __extends(newmedia, _super);
            function newmedia(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.newMediaList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            newmedia.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            newmedia.prototype.renderData = function () {
                var self = newmediaself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品新媒体营销;
                self.action("/getNewMediaList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            newmedia.prototype.initAtComplete = function () {
                var self = newmediaself;
            };
            /*初始化动态数据*/
            newmedia.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            newmedia.prototype.on_getNewMediaList = function (data) {
                var self = newmediaself;
                self.newMediaList = data;
            };
            /**
             * 创建
             */
            newmedia.prototype.btnCreat = function (platName) {
                var url = "";
                switch (platName) {
                    case "微博":
                        url = "newmediablog.html";
                        break;
                    case "微信":
                        url = "newmediawechat.html";
                        break;
                    case "抖音":
                        url = "newmediatokit.html";
                        break;
                    case "小红书":
                        url = "newmediared.html";
                        break;
                    case "头条号":
                        url = "newmediaheadline.html";
                        break;
                }
                window.location.href = url;
            };
            return newmedia;
        }(ap.core.page));
        ruralcommerce.newmedia = newmedia;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var newmediaself = new allpassdcsc.ruralcommerce.newmedia("../workers/newmediabll.js");
