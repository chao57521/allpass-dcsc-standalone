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
** 创建日期: 2023年5月25日
** 描 述: 添加商品分类
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var productclassfyedit = /** @class */ (function (_super) {
            __extends(productclassfyedit, _super);
            function productclassfyedit(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productClassfyID = new ap.scripts.common.acbbcommon().getQueryString("ProductClassfyID");
                _this.orderNum = new ap.scripts.common.acbbcommon().getQueryString("OrderNum") == undefined ? 0 : parseInt(new ap.scripts.common.acbbcommon().getQueryString("OrderNum"));
                //长度限制
                _this.maxlength = 6;
                _this.isSave = false;
                _this.classfyName = "";
                //添加分类
                _this.saveEntity = {
                    classfyName: '',
                    orderNum: _this.orderNum,
                    experimentID: loginEntity.experimentID
                };
                //添加子分类
                _this.saveSubEntity = {
                    productClassfyID: _this.productClassfyID,
                    SubClassfyName: '',
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productclassfyedit.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            productclassfyedit.prototype.renderData = function () {
                var self = this;
                if (self.productClassfyID) {
                    self.maxlength = 5;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productclassfyedit.prototype.initAtComplete = function () {
                var self = productclassfyeditself;
            };
            /*初始化动态数据*/
            productclassfyedit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            productclassfyedit.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /*保存*/
            productclassfyedit.prototype.save = function () {
                var self = productclassfyeditself;
                if (!$(".m-formbox").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.saveEntity.classfyName = self.classfyName;
                self.isSave = true;
                if (self.productClassfyID) {
                    self.saveSubEntity.SubClassfyName = self.classfyName;
                    self.action("/updateSubClassfiyInfo/saveSubEntity");
                }
                else {
                    self.saveEntity.classfyName = self.classfyName;
                    self.action("/updateClassfiyInfo/saveEntity");
                }
            };
            productclassfyedit.prototype.on_updateClassfiyInfo = function (data) {
                var self = productclassfyeditself;
                self.isSave = false;
                if (data.flag != 1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                Dialog.Alert("保存成功", 1);
                parent.productself.action("/getProductClassfiyList/searchEntity");
                commonFunction.Delay1500(function () {
                    self.cancelBut();
                });
            };
            productclassfyedit.prototype.on_updateSubClassfiyInfo = function (data) {
                var self = productclassfyeditself;
                self.isSave = false;
                if (data.flag != 1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                Dialog.Alert("保存成功", 1);
                parent.productself.action("/getProductClassfiyList/searchEntity");
                commonFunction.Delay1500(function () {
                    self.cancelBut();
                });
            };
            return productclassfyedit;
        }(ap.core.page));
        ruralcommerce.productclassfyedit = productclassfyedit;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var productclassfyeditself = new allpasshve.ruralcommerce.productclassfyedit("../workers/productbll.js");
