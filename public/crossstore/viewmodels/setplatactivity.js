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
        var setplatactivity = /** @class */ (function (_super) {
            __extends(setplatactivity, _super);
            function setplatactivity(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.platformActivityID = new ap.scripts.common.acbbcommon().getQueryString("platformActivityID");
                _this.themeList = [];
                _this.themeInfo = {
                    ActivityName: "",
                    ActivityTime: "",
                    Id: 0
                };
                _this.activityName = "";
                _this.activityTime = "";
                //选择ID集合
                _this.ids = [];
                _this.productList = [];
                _this.isRender = false;
                _this.isSave = false;
                _this.saveEntity = {
                    PlatformActivityID: acbbTips.GetValue("EmptyGUID"),
                    ActivityName: 0,
                    ProductIDs: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            setplatactivity.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            setplatactivity.prototype.renderData = function () {
                var self = setplatactivityself;
                var tempList = new ap.common.commonjson().PlatActivityList;
                self.themeList = tempList.filter(function (x) { return x.taskName == loginEntity.examinationName; })[0].platList;
                // self.themeList = new ap.common.commonjson().PlatActivityList;
                if (self.platformActivityID != null && self.platformActivityID != "") {
                    self.action("/getPlatformActivityInfo/" + self.platformActivityID);
                }
                else {
                    self.themeInfo = self.themeList[parseInt(self.type) - 1];
                    self.action("/getPlatformActivityProductList/" + loginEntity.experimentID);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            setplatactivity.prototype.initAtComplete = function () {
                var self = setplatactivityself;
            };
            /*初始化动态数据*/
            setplatactivity.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 操作内容回调
             * @param data
             */
            setplatactivity.prototype.on_getPlatformActivityInfo = function (data) {
                var self = setplatactivityself;
                if (data != null && data != null) {
                    self.saveEntity.ActivityName = data.ActivityName;
                    self.themeInfo = self.themeList[data.ActivityName - 1];
                    self.ids = data.ProductIDs.split(",");
                }
                //商品列表
                self.action("/getPlatformActivityProductList/" + loginEntity.experimentID);
            };
            /**
             * 商品列表查询回调
             * @param data
             */
            setplatactivity.prototype.on_getPlatformActivityProductList = function (data) {
                var self = setplatactivityself;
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
            setplatactivity.prototype.checkOne = function (id) {
                var self = setplatactivityself;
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
            setplatactivity.prototype.isCheckOne = function (id) {
                var self = setplatactivityself;
                var index = self.ids.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            setplatactivity.prototype.checkAll = function () {
                var self = setplatactivityself;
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
            setplatactivity.prototype.isCheckAll = function () {
                var self = setplatactivityself;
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
            setplatactivity.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            setplatactivity.prototype.btnConfirm = function () {
                var self = setplatactivityself;
                if (self.ids.length <= 0) {
                    Dialog.Alert("至少选择1个活动商品", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.ActivityName = self.themeInfo.Id;
                    self.saveEntity.ProductIDs = self.ids.toString(",");
                    self.action("/updatePlatformActivityInfo/saveEntity");
                }
            };
            /**
             * 确实回调
             * @param data
             */
            setplatactivity.prototype.on_updatePlatformActivityInfo = function (data) {
                var self = setplatactivityself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["platactivityself"].reLoadActivityList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return setplatactivity;
        }(ap.core.page));
        crossstore.setplatactivity = setplatactivity;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var setplatactivityself = new allpassdcsc.crossstore.setplatactivity("../workers/activitybll.js");
