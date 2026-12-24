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
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var lbdevops = /** @class */ (function (_super) {
            __extends(lbdevops, _super);
            function lbdevops(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.list = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            lbdevops.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            lbdevops.prototype.renderData = function () {
                var self = lbdevopsself;
                self.rightsidebar.taskSort = ap.common.commonenum.LivebroadcastTaskName.直播营销;
                self.action("/getFlowList/");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            lbdevops.prototype.initAtComplete = function () {
                var self = lbdevopsself;
                new Swiper('.swiper-container', {
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                });
            };
            /*初始化动态数据*/
            lbdevops.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            lbdevops.prototype.on_getFlowList = function (data) {
                var self = lbdevopsself;
                self.list = data;
            };
            lbdevops.prototype.downloadLive = function () {
                window.open("../../template/直播营销客户端安装.msi");
            };
            lbdevops.prototype.openLive = function () {
                window.open("allpasslive://" + acbbBasicConfig.webapi_IP);
            };
            return lbdevops;
        }(ap.core.page));
        live.lbdevops = lbdevops;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var lbdevopsself = new allpasshve.live.lbdevops("../workers/livebll.js");
