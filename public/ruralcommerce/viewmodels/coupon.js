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
        var coupon = /** @class */ (function (_super) {
            __extends(coupon, _super);
            function coupon(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productList = [];
                _this.isRender = false;
                _this.couponList = [];
                _this.isSave = false;
                _this.couponType = 0;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.basicMarketingIDs = [];
                _this.searchEntity = {
                    basicMarketingID: acbbTips.GetValue("EmptyGUID"),
                    marketType: ap.common.commonenum.MarketType.优惠券,
                    couponType: 0,
                    experimentID: loginEntity.experimentID,
                };
                _this.saveEntity = {
                    BasicMarketingID: acbbTips.GetValue("EmptyGUID"),
                    CouponType: 0,
                    MarketType: ap.common.commonenum.MarketType.优惠券,
                    MarketInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    ProductIDs: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            coupon.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            coupon.prototype.renderData = function () {
                var self = couponself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.基础促销;
                self.action("/getBasicMarketingList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            coupon.prototype.initAtComplete = function () {
                var self = couponself;
            };
            /*初始化动态数据*/
            coupon.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 选择优惠券类别
             */
            coupon.prototype.btnCouponType = function (couponType) {
                var self = couponself;
                self.couponType = couponType;
                self.searchEntity.couponType = self.couponType;
                self.basicMarketingIDs = [];
                self.action("/getBasicMarketingList/searchEntity");
            };
            /**
             * 查询回调
             * @param data
             */
            coupon.prototype.on_getBasicMarketingList = function (data) {
                var self = couponself;
                self.couponList = [];
                data.forEach(function (item) {
                    var obj = JSON.parse(item.MarketInfo);
                    self.couponList.push({
                        BasicMarketingID: item.BasicMarketingID,
                        CouponType: item.CouponType,
                        CouponTitle: obj.CouponTitle,
                        CouponMoney: obj.CouponMoney,
                        CouponNum: obj.CouponNum,
                        CouponCondition: obj.CouponCondition,
                        BeginDate: obj.BeginDate,
                        EndDate: obj.EndDate,
                        CouponTime: commonFunction.stringDateToReplyDate(obj.BeginDate) + "~" + commonFunction.stringDateToReplyDate(obj.EndDate)
                    });
                });
                self.isRender = true;
            };
            /**
             * 绑定优惠券类型
             * @param couponType 优惠券类型
             */
            coupon.prototype.bindCouponType = function (couponType) {
                return ap.common.commonenum.CouponType[couponType];
            };
            /**
             * 添加优惠券
             */
            coupon.prototype.btnAddCoupon = function () {
                var self = couponself;
                window.location.href = "couponadd.html?basicMarketingID=" + acbbTips.GetValue("EmptyGUID");
            };
            /**
             * 添加优惠券
             */
            coupon.prototype.btnEditCoupon = function (basicMarketingID) {
                var self = couponself;
                window.location.href = "couponadd.html?basicMarketingID=" + basicMarketingID;
            };
            /**
            * 选择当前id
            * @param id 当前id
            */
            coupon.prototype.checkOne = function (id) {
                var self = couponself;
                if (self.isCheckOne(id)) {
                    var index = self.basicMarketingIDs.indexOf(id);
                    self.basicMarketingIDs.splice(index, 1);
                }
                else {
                    self.basicMarketingIDs.push(id);
                }
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            coupon.prototype.isCheckOne = function (id) {
                var self = couponself;
                var index = self.basicMarketingIDs.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            /**
             * 全选
             */
            coupon.prototype.checkAll = function () {
                var self = couponself;
                if (self.isCheckAll()) {
                    self.basicMarketingIDs = [];
                    return;
                }
                self.couponList.forEach(function (value) {
                    if (!self.isCheckOne(value.BasicMarketingID)) {
                        self.basicMarketingIDs.push(value.BasicMarketingID);
                    }
                });
            };
            /**
             * 是否全选
             */
            coupon.prototype.isCheckAll = function () {
                var self = couponself;
                if (self.couponList.length == 0) {
                    return false;
                }
                var flag = true;
                self.couponList.forEach(function (value) {
                    if (!self.isCheckOne(value.BasicMarketingID)) {
                        flag = false;
                    }
                });
                return flag;
            };
            /**
            * 删除优惠券
            */
            coupon.prototype.btnDel = function () {
                //获取选中的任务ID
                var self = couponself;
                if (self.basicMarketingIDs.length <= 0) {
                    Dialog.Alert("请选择需要删除的优惠券", 8);
                    return;
                }
                Dialog.DelAllMsg("优惠券", self.deleteData);
            };
            /**
             * 执行删除优惠券方法
             */
            coupon.prototype.deleteData = function () {
                var self = couponself;
                self.action("/delMaketing/" + self.basicMarketingIDs);
            };
            /**
             * 删除回调
             * @param data
             */
            coupon.prototype.on_delMaketing = function (data) {
                var self = couponself;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.action("/getBasicMarketingList/searchEntity");
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 8);
                }
            };
            return coupon;
        }(ap.core.page));
        ruralcommerce.coupon = coupon;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var couponself = new allpassdcsc.ruralcommerce.coupon("../workers/shopbll.js");
