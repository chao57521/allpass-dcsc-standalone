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
        var creativeproduct = /** @class */ (function (_super) {
            __extends(creativeproduct, _super);
            function creativeproduct(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.innovationType = new ap.scripts.common.acbbcommon().getQueryString("innovationType");
                _this.nonSetNum = 0;
                _this.isRender = false;
                _this.productList = [];
                _this.titleName = "";
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    innovationType: _this.innovationType
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            creativeproduct.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            creativeproduct.prototype.renderData = function () {
                var self = creativeproductself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.创意营销;
                self.titleName = ap.common.commonenum.InnovationType[self.innovationType];
                self.action("/getCreativeProductList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            creativeproduct.prototype.initAtComplete = function () {
                var self = creativeproductself;
            };
            /*初始化动态数据*/
            creativeproduct.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            creativeproduct.prototype.addProductClick = function () {
                Dialog.Iframe("选择活动商品", 600, 400, 'productedit.html');
            };
            /**
             * 查询回调
             * @param data
             */
            creativeproduct.prototype.on_getCreativeProductList = function (data) {
                var self = creativeproductself;
                self.productList = data;
                self.nonSetNum = self.productList.filter(function (x) { return x.CreativeID == acbbTips.GetValue("EmptyGUID"); }).length;
                self.isRender = true;
            };
            /**
             * 获取商品图片
             * @param productImg
             */
            creativeproduct.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 获取价格
             * @param Specification 规格参数
             */
            creativeproduct.prototype.getPriceList = function (Specification) {
                var price = "";
                try {
                    if (!Specification) {
                        return '';
                    }
                    JSON.parse(Specification).forEach(function (item) {
                        item.parameters.forEach(function (subitem) {
                            price += subitem.price + '/';
                        });
                    });
                    price = price.substr(0, price.length - 1);
                    return price;
                }
                catch (e) {
                    return '';
                }
            };
            /**
             * 设置
             * @param productID 商品编号
             */
            creativeproduct.prototype.btnCreativeSet = function (productID, creativeID) {
                var self = creativeproductself;
                var url = "";
                var idName = "";
                switch (parseInt(self.innovationType)) {
                    case ap.common.commonenum.InnovationType.拼团:
                        url = "creativegroup.html";
                        idName = "groupID";
                        break;
                    case ap.common.commonenum.InnovationType.预售:
                        url = "creativepresale.html";
                        idName = "preSaleID";
                        break;
                    case ap.common.commonenum.InnovationType.周期购:
                        url = "creativecyclepurchase.html";
                        idName = "groupID";
                        break;
                    case ap.common.commonenum.InnovationType.众筹:
                        url = "creativecrowdfund.html";
                        idName = "groupID";
                        break;
                }
                window.location.href = url + "?productID=" + productID + "&" + idName + "=" + creativeID;
            };
            return creativeproduct;
        }(ap.core.page));
        ruralcommerce.creativeproduct = creativeproduct;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var creativeproductself = new allpassdcsc.ruralcommerce.creativeproduct("../workers/creativebll.js");
