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
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var couponadd = /** @class */ (function (_super) {
            __extends(couponadd, _super);
            function couponadd(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productList = [];
                _this.isRender = false;
                _this.couponTypeList = [];
                _this.reduceFullTime = [];
                _this.isSave = false;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.basicMarketingID = new ap.scripts.common.acbbcommon().getQueryString("basicMarketingID");
                _this.searchEntity = {
                    basicMarketingID: _this.basicMarketingID,
                    marketType: ap.common.commonenum.MarketType.优惠券,
                    couponType: 0,
                    experimentID: loginEntity.experimentID,
                };
                _this.saveEntity = {
                    BasicMarketingID: _this.basicMarketingID,
                    CouponType: 0,
                    MarketType: ap.common.commonenum.MarketType.优惠券,
                    MarketInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    ProductIDs: ""
                };
                _this.marketInfoEntity = {
                    CouponTitle: "",
                    CouponMoney: "",
                    CouponNum: "",
                    CouponCondition: "",
                    BeginDate: "",
                    EndDate: "",
                    ProductIDs: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            couponadd.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            couponadd.prototype.renderData = function () {
                var self = couponaddself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.基础促销;
                self.couponTypeList = commonFunction.enumArrayValue(ap.common.commonenum.CouponType, "", 0);
                self.action("/getMaketingProduct/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            couponadd.prototype.initAtComplete = function () {
                var self = couponaddself;
            };
            /*初始化动态数据*/
            couponadd.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 查询回调
            * @param data
            */
            couponadd.prototype.on_getMaketingProduct = function (data) {
                var self = couponaddself;
                self.isRender = true;
                if (data.Table.length > 0) {
                    var obj = data.Table[0];
                    var marketEntity = JSON.parse(obj.MarketInfo);
                    self.saveEntity.BasicMarketingID = obj.BasicMarketingID;
                    self.saveEntity.CouponType = obj.CouponType;
                    self.marketInfoEntity.CouponCondition = marketEntity.CouponCondition;
                    self.marketInfoEntity.CouponMoney = marketEntity.CouponMoney;
                    self.marketInfoEntity.CouponNum = marketEntity.CouponNum;
                    self.marketInfoEntity.CouponTitle = marketEntity.CouponTitle;
                    self.marketInfoEntity.BeginDate = marketEntity.BeginDate;
                    self.marketInfoEntity.EndDate = marketEntity.EndDate;
                    self.reduceFullTime.push(commonFunction.dateparse(self.marketInfoEntity.BeginDate));
                    self.reduceFullTime.push(commonFunction.dateparse(self.marketInfoEntity.EndDate));
                }
                if (data.Table1.length > 0) {
                    self.productList = data.Table1;
                }
            };
            /**
             * 选择
             */
            couponadd.prototype.btnCouponType = function (couponType) {
                var self = couponaddself;
                self.saveEntity.CouponType = couponType;
                commonFunction.removeAllDomTips();
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidCouponType"));
                });
            };
            /**
             * 添加商品
             */
            couponadd.prototype.addProductClick = function () {
                var self = couponaddself;
                var ids = self.bindProductIDs();
                Dialog.Iframe("选择活动商品", 600, 400, "productedit.html?basicMarketingID=" + self.saveEntity.BasicMarketingID + "&parentObj=couponaddself&productIDs=" + ids);
            };
            /**
             * 绑定选中商品编号
             */
            couponadd.prototype.bindProductIDs = function () {
                var self = couponaddself;
                var ids = [];
                self.productList.forEach(function (item) {
                    ids.push(item.ProductID);
                });
                return ids;
            };
            /**
             * 获取商品图片
             * @param productImg
             */
            couponadd.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 获取价格
             * @param Specification 规格参数
             */
            couponadd.prototype.getPriceList = function (Specification) {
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
             * 日期选择
             */
            couponadd.prototype.btnTime = function () {
                Vue.nextTick(function () {
                    $("#hidReduceFullTime").validate();
                });
            };
            /**
             * 保存
             */
            couponadd.prototype.btnSave = function () {
                var self = couponaddself;
                if (!$("#tbCoupon").validate()) {
                    return;
                }
                //有效期不能超过60天
                var validityDay = commonFunction.dayDis(self.reduceFullTime[0], self.reduceFullTime[1]);
                var dateNow = new Date();
                dateNow = new Date(dateNow.toLocaleDateString());
                //最长可提前60天创建
                var advanceDay = commonFunction.dayDis(dateNow, self.reduceFullTime[0]);
                if (validityDay > 60) {
                    Dialog.Alert("有效期不能超过60天", 8);
                    return;
                }
                if (advanceDay > 60) {
                    Dialog.Alert("最长可提前60天创建", 8);
                    return;
                }
                if (self.productList.length == 0) {
                    Dialog.Alert("请至少选择1个商品", 8);
                    return;
                }
                var productIDs = "";
                self.productList.forEach(function (item, index) {
                    if (index == self.productList.length - 1) {
                        productIDs += item.ProductID;
                    }
                    else {
                        productIDs += item.ProductID + ",";
                    }
                });
                self.marketInfoEntity.ProductIDs = productIDs;
                self.marketInfoEntity.BeginDate = commonFunction.dateToReplyAll(self.reduceFullTime[0]);
                self.marketInfoEntity.EndDate = commonFunction.dateToReplyAll(self.reduceFullTime[1]);
                self.saveEntity.MarketInfo = JSON.stringify(self.marketInfoEntity);
                self.saveEntity.ProductIDs = productIDs;
                self.action("/updateMaketingInfo/saveEntity");
            };
            /**
             * 查询回调
             * @param data
             */
            couponadd.prototype.on_updateMaketingInfo = function (data) {
                var self = couponaddself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.BasicMarketingID = data.result;
                    setTimeout(function () {
                        self.isSave = false;
                        window.location.href = "coupon.html";
                    }, 1500);
                }
                else if (data.flag == -1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return couponadd;
        }(ap.core.page));
        ruralcommerce.couponadd = couponadd;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var couponaddself = new allpasshve.ruralcommerce.couponadd("../workers/shopbll.js");
