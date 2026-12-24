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
    var newmedia;
    (function (newmedia) {
        var contentclassfy = /** @class */ (function (_super) {
            __extends(contentclassfy, _super);
            function contentclassfy(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.conlist = [{ id: 1, name: "商品规格", isActive: true },
                    { id: 2, name: "商品特色", isActive: true },
                    { id: 3, name: "商品优势", isActive: true },
                    { id: 4, name: "活动信息", isActive: true },
                    { id: 5, name: "售后服务", isActive: true },
                    { id: 6, name: "企业信息", isActive: true },
                    { id: 7, name: "安全认证", isActive: true },
                    { id: 8, name: "买家必读", isActive: true },
                    { id: 9, name: "邮资说明", isActive: true },
                    { id: 10, name: "商品描述", isActive: true },
                    { id: 11, name: "商品功能", isActive: true }];
                _this.curRadio = -1;
                _this.currentVal = "";
                _this.disRadio = false;
                _this.ids = new ap.scripts.common.acbbcommon().getQueryString("ids") || "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            contentclassfy.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            contentclassfy.prototype.renderData = function () {
                var self = this;
                if (self.ids.length > 0)
                    self.ids.split(',').forEach(function (id) {
                        var hit = self.conlist.filter(function (p) { return p.id == Number(id); })[0];
                        if (hit) hit.isActive = false;
                    });
                self.conlist = self.conlist.filter(function (p) { return p.isActive == true; });
            };
            /*页面js,css加载完成，相当于window.onload()*/
            contentclassfy.prototype.initAtComplete = function () {
                var self = contentclassfyself;
            };
            /*初始化动态数据*/
            contentclassfy.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消
             */
            contentclassfy.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 选中样式
             * @param id
             */
            contentclassfy.prototype.selEle = function (id) {
                var self = this;
                self.curRadio = id;
            };
            /**
             * 确认
             */
            contentclassfy.prototype.okBut = function () {
                var self = this;
                var con = self.conlist.filter(function (p) { return p.id == self.curRadio; });
                if (con.length > 0) {
                    con[0].isActive = false;
                    //self.conlist.filter(p => p.isActive == true)
                    parent.prodreleaseself.saveConElement(con[0].id, con[0].name);
                    window.parent.Dialog.Close();
                }
                else {
                    Dialog.Alert("请选择内容要素！", -1);
                }
            };
            return contentclassfy;
        }(ap.core.page));
        newmedia.contentclassfy = contentclassfy;
    })(newmedia = AllpassHVEDemo.newmedia || (AllpassHVEDemo.newmedia = {}));
})(AllpassHVEDemo || (AllpassHVEDemo = {}));
var contentclassfyself = new AllpassHVEDemo.newmedia.contentclassfy("");
