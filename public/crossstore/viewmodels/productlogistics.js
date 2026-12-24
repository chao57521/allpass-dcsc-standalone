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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var productlogistics = /** @class */ (function (_super) {
            __extends(productlogistics, _super);
            function productlogistics(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.isSave = false;
                _this.postageFee = "";
                _this.saveEntity = {
                    ProductID: _this.productID,
                    ModuleName: ap.common.commonenum.ProductModuleName.物流,
                    ProductDetail: "",
                    ExperimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.producInfoEntity = {
                    DeliveryWay: "海外仓",
                    ShipWay: "",
                    PostageWay: "",
                    PostageFee: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productlogistics.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            productlogistics.prototype.renderData = function () {
                var self = productlogisticsself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.商品发布;
                if (self.productID != null && self.productID != "") {
                    self.action("/getProductInfo/" + self.productID);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productlogistics.prototype.initAtComplete = function () {
                var self = productlogisticsself;
            };
            /*初始化动态数据*/
            productlogistics.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            productlogistics.prototype.on_getProductInfo = function (data) {
                var self = productlogisticsself;
                if (data != null && data != '') {
                    if (data.DeliveryWay != null && data.DeliveryWay != "") {
                        self.producInfoEntity.DeliveryWay = data.DeliveryWay;
                        self.producInfoEntity.ShipWay = data.ShipWay;
                        self.producInfoEntity.PostageWay = data.PostageWay;
                        self.producInfoEntity.PostageFee = data.PostageFee;
                        self.postageFee = data.PostageFee;
                    }
                }
            };
            /**
             * radio 选择
             * @param name 对应参数
             * @param value 选择值
             */
            productlogistics.prototype.btnRadio = function (name, value) {
                var self = this;
                self.producInfoEntity[name] = value;
                if (name == "PostageWay") {
                    commonFunction.removeDomTipsByID("txtPostageFee");
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + name));
                });
            };
            /**
             * 上一步
             */
            productlogistics.prototype.btnBeforeStep = function () {
                var self = productlogisticsself;
                window.location.href = "productdetail.html?productID=" + self.productID + "&type=" + self.type;
            };
            /**
             * 确定并下一步
             */
            productlogistics.prototype.btnNextStep = function () {
                var self = productlogisticsself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    if (self.postageFee != "") {
                        self.producInfoEntity.PostageFee = self.postageFee;
                    }
                    self.saveEntity.ProductDetail = JSON.stringify(self.producInfoEntity);
                    self.action("/updateProductInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            productlogistics.prototype.on_updateProductInfo = function (data) {
                var self = productlogisticsself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ProductID = data.result;
                    self.productID = data.result;
                    setTimeout(function () {
                        window.location.href = "productmainten.html";
                    }, 500);
                }
                else if (data.flag == -4) {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return productlogistics;
        }(ap.core.page));
        crossstore.productlogistics = productlogistics;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var productlogisticsself = new allpassdcsc.crossstore.productlogistics("../workers/productbll.js");
