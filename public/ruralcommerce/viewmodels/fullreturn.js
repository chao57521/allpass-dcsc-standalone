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
        var fullreturn = /** @class */ (function (_super) {
            __extends(fullreturn, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function fullreturn(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productList = [];
                _this.isRender = false;
                _this.reduceFullTime = [];
                _this.isSave = false;
                _this.gradientList = [{ fullNum: "", reduceNum: "" }];
                _this.basicMarketingID = new ap.scripts.common.acbbcommon().getQueryString("basicMarketingID");
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.searchEntity = {
                    basicMarketingID: _this.basicMarketingID
                };
                _this.saveEntity = {
                    BasicMarketingID: acbbTips.GetValue("EmptyGUID"),
                    CouponType: 0,
                    MarketType: ap.common.commonenum.MarketType.跨店满返,
                    MarketInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    ProductIDs: ""
                };
                _this.marketInfo = {
                    FullreduceInfo: "",
                    BeginDate: "",
                    EndDate: "",
                    ProductIDs: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            fullreturn.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            fullreturn.prototype.renderData = function () {
                var self = fullreturnself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.基础促销;
                self.isRender = true;
                if (self.basicMarketingID != acbbTips.GetValue("EmptyGUID")) {
                    self.action("/getMaketingProduct/searchEntity");
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            fullreturn.prototype.initAtComplete = function () {
                var self = fullreturnself;
            };
            /*初始化动态数据*/
            fullreturn.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            fullreturn.prototype.on_getMaketingProduct = function (data) {
                var self = fullreturnself;
                if (data.Table[0] != null && data.Table[0] != "") {
                    var obj = data.Table[0];
                    if (obj.BasicMarketingID != null) {
                        var marketEntity = JSON.parse(obj.MarketInfo);
                        self.saveEntity.BasicMarketingID = obj.BasicMarketingID;
                        self.marketInfo.BeginDate = marketEntity.BeginDate;
                        self.marketInfo.EndDate = marketEntity.EndDate;
                        self.reduceFullTime.push(commonFunction.dateparse(self.marketInfo.BeginDate));
                        self.reduceFullTime.push(commonFunction.dateparse(self.marketInfo.EndDate));
                        self.gradientList = JSON.parse(marketEntity.FullreduceInfo);
                    }
                }
                if (data.Table1.length > 0) {
                    self.productList = data.Table1;
                }
            };
            /**
             * 添加商品
             */
            fullreturn.prototype.addProductClick = function () {
                var self = fullreturnself;
                var ids = self.bindProductIDs();
                Dialog.Iframe("选择活动商品", 600, 400, "productedit.html?basicMarketingID=" + self.saveEntity.BasicMarketingID + "&parentObj=fullreturnself&productIDs=" + ids);
            };
            /**
             * 绑定选中商品编号
             */
            fullreturn.prototype.bindProductIDs = function () {
                var self = fullreturnself;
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
            fullreturn.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 获取价格
             * @param Specification 规格参数
             */
            fullreturn.prototype.getPriceList = function (Specification) {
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
             * 添加梯度
             */
            fullreturn.prototype.btnAddGradient = function () {
                var self = fullreturnself;
                if (self.gradientList.length >= 5) {
                    Dialog.Alert("最多添加5条满减信息", 8);
                    return;
                }
                self.gradientList.push({ fullNum: "", reduceNum: "" });
                commonFunction.removeAllDomTips();
            };
            /**
            * 删除梯度
            * @param index 数组列表
            */
            fullreturn.prototype.btnDelGradient = function (index) {
                var self = fullreturnself;
                self.gradientList.splice(index, 1);
                commonFunction.removeAllDomTips();
            };
            /**
             * 日期选择
             */
            fullreturn.prototype.btnTime = function () {
                Vue.nextTick(function () {
                    $("#hidReduceFullTime").validate();
                });
            };
            /**
             * 保存
             */
            fullreturn.prototype.btnSave = function () {
                var self = fullreturnself;
                if (!$("#tbFullReduce").validate()) {
                    return;
                }
                var isRigh = true;
                self.gradientList.forEach(function (item) {
                    if (parseFloat(item.reduceNum) >= parseFloat(item.fullNum)) {
                        isRigh = false;
                        return;
                    }
                });
                if (!isRigh) {
                    Dialog.Alert("满额必须大于返额", 8);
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
                self.marketInfo.ProductIDs = productIDs;
                self.marketInfo.BeginDate = commonFunction.dateToReplyAll(self.reduceFullTime[0]);
                self.marketInfo.EndDate = commonFunction.dateToReplyAll(self.reduceFullTime[1]);
                self.marketInfo.FullreduceInfo = JSON.stringify(self.gradientList);
                self.saveEntity.MarketInfo = JSON.stringify(self.marketInfo);
                self.saveEntity.ProductIDs = productIDs;
                self.action("/updateMaketingInfo/saveEntity");
            };
            /**
             * 保存回调
             * @param data
             */
            fullreturn.prototype.on_updateMaketingInfo = function (data) {
                var self = fullreturnself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.BasicMarketingID = data.result;
                    commonFunction.Delay1500(function () {
                        window.location.href = "../views/fullreturnlist.html";
                    });
                }
                else if (data.flag == -1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return fullreturn;
        }(ap.core.page));
        ruralcommerce.fullreturn = fullreturn;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var fullreturnself = new allpassdcsc.ruralcommerce.fullreturn("../workers/shopbll.js");
