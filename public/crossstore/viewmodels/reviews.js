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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var reviews = /** @class */ (function (_super) {
            __extends(reviews, _super);
            function reviews(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.commentList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.saveEntity = {
                    ReviewsID: acbbTips.GetValue("EmptyGUID"),
                    GoodOrderID: "",
                    GoodReason: "",
                    BadOrderID: "",
                    BadReason: "",
                    Suggestion: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                _this.productList = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            reviews.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.favorComment = new ap.ui.widget.select("favorComment");
                self.poorComment = new ap.ui.widget.select("poorComment");
            };
            /*初始化静态数据*/
            reviews.prototype.renderData = function () {
                var self = reviewsself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.Reviews;
                self.action("/getReviewList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            reviews.prototype.initAtComplete = function () {
                var self = reviewsself;
            };
            /*初始化动态数据*/
            reviews.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            reviews.prototype.on_getReviewList = function (data) {
                var self = reviewsself;
                //列表
                self.commentList = data.ReviewList;
                var tempArr = [];
                //下拉框取值
                self.commentList.forEach(function (item, index) {
                    if (tempArr.toString().indexOf(item.ProductNum) <= -1) {
                        tempArr.push(item.ProductNum);
                        if (self.productList) {
                            self.productList.push({ value: item.ProductNum, text: item.ProductNum });
                        }
                    }
                });
                self.poorComment.options = self.productList;
                self.favorComment.options = self.productList;
                if (data.ReviewInfo != null && data.ReviewInfo != "") {
                    var reviewEntity = data.ReviewInfo;
                    self.saveEntity.ReviewsID = reviewEntity.ReviewsID;
                    self.saveEntity.GoodReason = reviewEntity.GoodReason;
                    self.saveEntity.BadReason = reviewEntity.BadReason;
                    self.saveEntity.Suggestion = reviewEntity.Suggestion;
                    self.saveEntity.GoodOrderID = reviewEntity.GoodOrderID;
                    self.saveEntity.BadOrderID = reviewEntity.BadOrderID;
                    self.favorComment.value = self.saveEntity.GoodOrderID;
                    self.favorComment.text = self.saveEntity.GoodOrderID;
                    self.poorComment.value = reviewEntity.BadOrderID;
                    self.poorComment.text = reviewEntity.BadOrderID;
                }
                else {
                    self.favorComment.text = "请选择";
                    self.poorComment.text = "请选择";
                }
            };
            /**
             * 翻译
             * @param index
             */
            reviews.prototype.btnTranslate = function (index) {
                var self = reviewsself;
                self.commentList[index].IsShowTag = 1;
                commonFunction.removeAllDomTips();
            };
            /**
             * 好评最多的商品选择
             */
            reviews.prototype.btnFavor = function () {
                var self = reviewsself;
                self.saveEntity.GoodOrderID = self.favorComment.value;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidGoodOrderID"));
                });
            };
            /**
             * 差评最多的商品选择
             */
            reviews.prototype.btnPoor = function () {
                var self = reviewsself;
                self.saveEntity.BadOrderID = self.poorComment.value;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidBadOrderID"));
                });
            };
            /**
             * 保存
             */
            reviews.prototype.btnSave = function () {
                var self = reviewsself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.GoodOrderID = self.favorComment.value;
                    self.saveEntity.BadOrderID = self.poorComment.value;
                    self.action("/updateReviewInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            reviews.prototype.on_updateReviewInfo = function (data) {
                var self = reviewsself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ReviewsID = data.result;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return reviews;
        }(ap.core.page));
        crossstore.reviews = reviews;
    })(crossstore = allpasshve.crossstore || (allpasshve.crossstore = {}));
})(allpasshve || (allpasshve = {}));
var reviewsself = new allpasshve.crossstore.reviews("../workers/evaluatebll.js");
