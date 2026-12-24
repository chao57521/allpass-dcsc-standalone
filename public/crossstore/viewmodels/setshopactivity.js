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
** 描 述:   店铺活动
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var setshopactivity = /** @class */ (function (_super) {
            __extends(setshopactivity, _super);
            function setshopactivity(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.shopActivityID = new ap.scripts.common.acbbcommon().getQueryString("shopActivityID");
                _this.value1 = '';
                _this.favorType = 1;
                //选择ID集合
                _this.ids = [];
                _this.isRender = false;
                _this.reduceFullTime = [];
                _this.isSave = false;
                _this.productList = [];
                _this.saveEntity = {
                    ShopActivityID: acbbTips.GetValue("EmptyGUID"),
                    ActivityName: "",
                    BeginDate: "",
                    EndDate: "",
                    CouponWay: 1,
                    CouponInfo: "",
                    ProductIDs: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.disCount = "";
                _this.fullReduceEntity = {
                    ReduceType: "",
                    FullPrice: "",
                    DisCountPrice: ""
                };
                _this.couponEntity = {
                    CouponValue: "",
                    Threshold: 0,
                    ThresholdValue: 0,
                    CouponNum: "",
                    Limit: 0,
                    LimitNum: 0
                };
                _this.thresholdValue = "";
                _this.limitNum = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            setshopactivity.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            setshopactivity.prototype.renderData = function () {
                var self = setshopactivityself;
                if (self.shopActivityID != null && self.shopActivityID != "") {
                    self.saveEntity.ShopActivityID = self.shopActivityID;
                    self.action("/getShopActivityInfo/" + self.shopActivityID);
                }
                else {
                    self.action("/getPlatformActivityProductList/" + loginEntity.experimentID);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            setshopactivity.prototype.initAtComplete = function () {
                var self = setshopactivityself;
            };
            /*初始化动态数据*/
            setshopactivity.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            setshopactivity.prototype.on_getShopActivityInfo = function (data) {
                var self = setshopactivityself;
                if (data != null && data != "") {
                    self.saveEntity.ActivityName = data.ActivityName;
                    self.saveEntity.CouponWay = data.CouponWay;
                    self.reduceFullTime.push(commonFunction.dateparse(data.BeginDate));
                    self.reduceFullTime.push(commonFunction.dateparse(data.EndDate));
                    self.ids = data.ProductIDs.split(",");
                    if (self.saveEntity.CouponWay == 1) {
                        self.disCount = data.CouponInfo;
                    }
                    else if (self.saveEntity.CouponWay == 2) {
                        self.fullReduceEntity = JSON.parse(data.CouponInfo);
                        self.fullReduceEntity = JSON.parse(data.CouponInfo);
                    }
                    else if (self.saveEntity.CouponWay == 3) {
                        self.couponEntity = JSON.parse(data.CouponInfo);
                        self.thresholdValue = self.couponEntity.ThresholdValue;
                        self.limitNum = self.couponEntity.LimitNum;
                    }
                }
                self.action("/getPlatformActivityProductList/" + loginEntity.experimentID);
            };
            setshopactivity.prototype.loadOrignInfo = function () {
                var self = setshopactivityself;
            };
            /**
             * 商品列表查询回调
             * @param data
             */
            setshopactivity.prototype.on_getPlatformActivityProductList = function (data) {
                var self = setshopactivityself;
                self.productList = data;
                self.productList.forEach(function (item, index) {
                    var minPrice = 0;
                    var maxPrice = 0;
                    var priceInfo = "";
                    var stockNum = 0;
                    JSON.parse(item.Specification).forEach(function (subItem, subIndex) {
                        var currentPrice = parseFloat(subItem.price);
                        if (subIndex == 0) {
                            minPrice = currentPrice;
                            maxPrice = currentPrice;
                        }
                        else {
                            if (currentPrice < minPrice) {
                                minPrice = currentPrice;
                            }
                            if (currentPrice > maxPrice) {
                                maxPrice = currentPrice;
                            }
                        }
                        stockNum += parseInt(subItem.inventory);
                    });
                    if (minPrice == maxPrice) {
                        priceInfo = minPrice.toFixed(2);
                    }
                    else {
                        priceInfo = minPrice.toFixed(2) + "-" + maxPrice.toFixed(2);
                    }
                    item.Price = priceInfo;
                    item.StockNum = stockNum;
                });
                self.isRender = true;
            };
            /**
            * 选择当前id
            * @param id 当前id
            */
            setshopactivity.prototype.checkOne = function (id) {
                var self = setshopactivityself;
                if (self.isCheckOne(id)) {
                    var index = self.ids.indexOf(id);
                    self.ids.splice(index, 1);
                }
                else {
                    self.ids.push(id);
                }
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            setshopactivity.prototype.isCheckOne = function (id) {
                var self = setshopactivityself;
                var index = self.ids.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            setshopactivity.prototype.checkAll = function () {
                var self = setshopactivityself;
                if (self.isCheckAll()) {
                    self.ids = [];
                    return;
                }
                self.productList.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID)) {
                        self.ids.push(value.ProductID);
                    }
                });
            };
            /**
             * 是否全选
             */
            setshopactivity.prototype.isCheckAll = function () {
                var self = setshopactivityself;
                if (self.productList.length == 0) {
                    return false;
                }
                var flag = true;
                self.productList.forEach(function (value) {
                    if (!self.isCheckOne(value.ProductID)) {
                        flag = false;
                    }
                });
                return flag;
            };
            /**
             * 取消
             */
            setshopactivity.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 活动规则 选择
             * @param index
             */
            setshopactivity.prototype.btnCouponWay = function (index) {
                var self = setshopactivityself;
                self.saveEntity.CouponWay = index;
                commonFunction.removeAllDomTips();
                // if (index == 1) {
                //     self.fullReduceEntity.ReduceType = "";
                //     self.fullReduceEntity.DisCountPrice = "";
                //     self.fullReduceEntity.FullPrice = "";
                //     self.couponEntity.CouponValue = "";
                //     self.thresholdValue = "";
                //     self.couponEntity.Threshold = 0;
                //     self.couponEntity.CouponNum = "";
                //     self.limitNum = "";
                // } else if (index == 2) {
                //     self.disCount = "";
                //     self.couponEntity.CouponValue = "";
                //     self.thresholdValue = "";
                //     self.couponEntity.Threshold = 0;
                //     self.couponEntity.CouponNum = "";
                //     self.limitNum = "";
                // } else if (index == 3) {
                //     self.disCount = "";
                //     self.fullReduceEntity.ReduceType = "";
                //     self.fullReduceEntity.DisCountPrice = "";
                //     self.fullReduceEntity.FullPrice = "";
                // }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidCouponWay"));
                });
            };
            /**
             * 满立减-具体折扣类型
             * @param index
             */
            setshopactivity.prototype.btnReduceType = function (index) {
                var self = setshopactivityself;
                self.fullReduceEntity.ReduceType = index;
                self.fullReduceEntity.DisCountPrice = "";
                self.fullReduceEntity.FullPrice = "";
                commonFunction.removeAllDomTipsByID("divCouponWay2", 1);
            };
            /**
             * 优惠券-使用门槛
             * @param index
             */
            setshopactivity.prototype.btnThreshold = function (index) {
                var self = setshopactivityself;
                self.couponEntity.Threshold = index;
                commonFunction.removeAllDomTipsByID("spanUseLimit", 1);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidThreshold"));
                });
            };
            /**
             * 优惠券-领取限制
             * @param index
             */
            setshopactivity.prototype.btnLimit = function (index) {
                var self = setshopactivityself;
                self.couponEntity.Limit = index;
                commonFunction.removeAllDomTipsByID("spanlimitlingqu", 1);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidLimit"));
                });
            };
            /**
             * 日期选择
             */
            setshopactivity.prototype.btnTime = function () {
                Vue.nextTick(function () {
                    $("#hidReduceFullTime").validate();
                });
            };
            /**
             * 确定
             */
            setshopactivity.prototype.btnConfirm = function () {
                var self = setshopactivityself;
                if (!$("#tbFullReduce").validate()) {
                    return;
                }
                if (self.ids.length <= 0) {
                    Dialog.Alert("至少选择1个活动商品", 8);
                    return;
                }
                if (self.saveEntity.CouponWay == 1) {
                    self.saveEntity.CouponInfo = self.disCount;
                }
                else if (self.saveEntity.CouponWay == 2) {
                    if (parseFloat(self.fullReduceEntity.DisCountPrice) > parseFloat(self.fullReduceEntity.FullPrice)) {
                        Dialog.AlertTime("满额必须大于减额", 8, 2000);
                        return;
                    }
                    self.saveEntity.CouponInfo = JSON.stringify(self.fullReduceEntity);
                }
                else if (self.saveEntity.CouponWay == 3) {
                    self.couponEntity.ThresholdValue = parseFloat(self.thresholdValue);
                    if (self.couponEntity.Limit == 1) {
                        self.couponEntity.LimitNum = parseInt(self.limitNum);
                    }
                    else {
                        self.limitNum = "";
                        self.couponEntity.LimitNum = 0;
                    }
                    self.saveEntity.CouponInfo = JSON.stringify(self.couponEntity);
                    if (self.couponEntity.Threshold == 1) {
                        if (parseFloat(self.couponEntity.CouponValue) > self.couponEntity.ThresholdValue) {
                            Dialog.AlertTime("优惠券的面额应该小于等于满额", 8, 2000);
                            return;
                        }
                    }
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.ProductIDs = self.ids.toString(",");
                    self.saveEntity.BeginDate = commonFunction.dateToReplyAll(self.reduceFullTime[0]);
                    self.saveEntity.EndDate = commonFunction.dateToReplyAll(self.reduceFullTime[1]);
                    self.action("/updateShopActivityInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            setshopactivity.prototype.on_updateShopActivityInfo = function (data) {
                var self = setshopactivityself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ShopActivityID = data.result;
                    parent["shopactivityself"].reLoadActivityList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else if (data.flag == -1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                else if (data.flag == -5) {
                    Dialog.Alert("最多创建10条店铺活动", 8);
                    return;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return setshopactivity;
        }(ap.core.page));
        crossstore.setshopactivity = setshopactivity;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var setshopactivityself = new allpassdcsc.crossstore.setshopactivity("../workers/activitybll.js");
