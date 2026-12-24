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
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVEDemo;
(function (AllpassHVEDemo) {
    var crossstore;
    (function (crossstore) {
        var setnav = /** @class */ (function (_super) {
            __extends(setnav, _super);
            function setnav(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.ids = new ap.scripts.common.acbbcommon().getQueryString("ids");
                _this.navlist = [
                    { id: 1, name: "Home", isSel: false },
                    { id: 2, name: "All Products", isSel: false },
                    { id: 3, name: "Top Selling", isSel: false },
                    { id: 4, name: "Sales Items", isSel: false },
                    { id: 5, name: "The Product Category", isSel: false },
                    { id: 6, name: "Feedback", isSel: false },
                    { id: 7, name: "About us", isSel: false },
                ];
                _this.navlistBak = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            setnav.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            setnav.prototype.renderData = function () {
                var self = this;
                var parentList = (window.parent && window.parent !== window && parent["crossshopsetself"] && parent["crossshopsetself"]["navigationList"]) || ["Home", "All Products", "Top Selling"];
                var parentNavigations = parentList.join(',');
                self.navlist.forEach(function (item) {
                    if (parentNavigations.indexOf(item.name) > -1) {
                        item.isSel = true;
                    }
                });
            };
            /*页面js,css加载完成，相当于window.onload()*/
            setnav.prototype.initAtComplete = function () {
                var self = setnavself;
            };
            /*初始化动态数据*/
            setnav.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消
             */
            setnav.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            setnav.prototype.btnComfrim = function () {
                var self = setnavself;
                var selectList = self.navlist.filter(function (p) { return p.isSel == true; });
                if (selectList.length <= 0) {
                    Dialog.Alert("至少选择1个导航", 8);
                    return;
                }
                else if (selectList.length > 5) {
                    Dialog.Alert("最多选择5个导航", 8);
                    return;
                }
                else {
                    var obj = selectList.map(function (item) {
                        return item.name;
                    });
                    parent["crossshopsetself"].bindNav(obj);
                }
                self.btnCancel();
            };
            setnav.prototype.btnCheck = function (index) {
                var self = setnavself;
                self.navlist[index].isSel = !self.navlist[index].isSel;
            };
            return setnav;
        }(ap.core.page));
        crossstore.setnav = setnav;
    })(crossstore = AllpassHVEDemo.crossstore || (AllpassHVEDemo.crossstore = {}));
})(AllpassHVEDemo || (AllpassHVEDemo = {}));
var setnavself = new AllpassHVEDemo.crossstore.setnav("");
