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
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var addshopmodules = /** @class */ (function (_super) {
            __extends(addshopmodules, _super);
            function addshopmodules(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.moduleName = "";
                _this.fileFoleName = "";
                _this.objModule = {
                    KeyNum: 0,
                    ModuleName: "",
                    ImgUrl: "",
                    ShowUrl: ""
                };
                _this.shopModuleList = [
                    { KeyNum: 1, ModuleName: "单列图文", ImgUrl: "longpic.jpg", },
                    { KeyNum: 2, ModuleName: "两列图文", ImgUrl: "longpic-two.jpg" },
                    { KeyNum: 3, ModuleName: "热区图文", ImgUrl: "hotarea.jpg" },
                    { KeyNum: 4, ModuleName: "热销榜单", ImgUrl: "hostlist.jpg" },
                    { KeyNum: 5, ModuleName: "轮播图", ImgUrl: "lunbo.jpg" },
                    { KeyNum: 6, ModuleName: "视频模块", ImgUrl: "video.jpg" },
                    { KeyNum: 7, ModuleName: "新品推荐", ImgUrl: "newrecommend.jpg" },
                    { KeyNum: 8, ModuleName: "商品列表", ImgUrl: "productlist.jpg" }
                ];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            addshopmodules.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            addshopmodules.prototype.renderData = function () {
                var self = this;
                switch (loginEntity.examinationName) {
                    case "服装时尚":
                        self.fileFoleName = "fzss";
                        break;
                    case "婴童用品":
                        self.fileFoleName = "ytyp";
                        break;
                    case "鞋子箱包":
                        self.fileFoleName = "xzxb";
                        break;
                    case "家居家电":
                        self.fileFoleName = "jjjd";
                        break;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            addshopmodules.prototype.initAtComplete = function () {
                var self = addshopmodulesself;
            };
            /*初始化动态数据*/
            addshopmodules.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消
             */
            addshopmodules.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            addshopmodules.prototype.btnComfrim = function () {
                var self = addshopmodulesself;
                if (self.moduleName == "") {
                    Dialog.Alert("至少选择1个模块", 8);
                    return;
                }
                if (parent["crossshopsetself"]["moduleList"].length >= 8) {
                    Dialog.Alert("最多选择8个模块", 8);
                    return;
                }
                parent["crossshopsetself"].bindModule(self.objModule);
                // parent["crossshopsetself"]["moduleList"].push({ moduleName: self.objModule.moduleName, imgUrl: self.objModule.imgUrl });
                self.btnCancel();
            };
            /**
             * 选择
             * @param moduleName
             */
            addshopmodules.prototype.btnRadio = function (index) {
                var self = addshopmodulesself;
                self.objModule = self.shopModuleList[index];
                self.moduleName = self.objModule.ModuleName;
            };
            return addshopmodules;
        }(ap.core.page));
        crossstore.addshopmodules = addshopmodules;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var addshopmodulesself = new allpassdcsc.crossstore.addshopmodules("");
