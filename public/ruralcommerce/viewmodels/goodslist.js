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
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var goodslist = /** @class */ (function (_super) {
            __extends(goodslist, _super);
            function goodslist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.parentProductIDs = new ap.scripts.common.acbbcommon().getQueryString("productIDs");
                _this.goodsList = [];
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.productIDs = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            goodslist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            goodslist.prototype.renderData = function () {
                var self = goodslistself;
                if (self.parentProductIDs != null && self.parentProductIDs != "") {
                    self.productIDs = self.parentProductIDs.split(',');
                }
                self.action("/getCreativeFundProductList/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            goodslist.prototype.initAtComplete = function () {
                var self = goodslistself;
            };
            /*初始化动态数据*/
            goodslist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            goodslist.prototype.on_getCreativeFundProductList = function (data) {
                var self = goodslistself;
                self.goodsList = data;
            };
            /**
             * 获取商品图片
             * @param productImg
             */
            goodslist.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 取消
             */
            goodslist.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            goodslist.prototype.btnConfrim = function () {
                var self = goodslistself;
                var tempProductList = [];
                self.goodsList.forEach(function (item) {
                    if (self.productIDs.indexOf(item.value) > -1) {
                        tempProductList.push({
                            ProductID: item.value,
                            ProductTitle: item.text,
                            ProductImg: item.ProductImg
                        });
                    }
                });
                if (tempProductList.length <= 0) {
                    Dialog.Alert("请至少选择1个商品", 8);
                    return;
                }
                parent["liveeditself"].bindLoadProduct(tempProductList);
                setTimeout(function () {
                    self.btnCancel();
                }, 500);
            };
            /**
             * 商品选择/取消
             * @param productID
             */
            goodslist.prototype.btnSelect = function (productID) {
                var self = this;
                var index = self.productIDs.indexOf(productID);
                if (index > -1) {
                    self.productIDs.splice(index, 1);
                }
                else {
                    self.productIDs.push(productID);
                }
            };
            return goodslist;
        }(ap.core.page));
        ruralcommerce.goodslist = goodslist;
    })(ruralcommerce = AllpassHVEDemo.ruralcommerce || (AllpassHVEDemo.ruralcommerce = {}));
})(AllpassHVEDemo || (AllpassHVEDemo = {}));
var goodslistself = new AllpassHVEDemo.ruralcommerce.goodslist("../workers/shopbll.js");
