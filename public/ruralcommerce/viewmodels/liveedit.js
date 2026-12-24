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
        var liveedit = /** @class */ (function (_super) {
            __extends(liveedit, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function liveedit(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.livePromotionID = new ap.scripts.common.acbbcommon().getQueryString("livePromotionID");
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.imageUploadFile = "";
                _this.isNewUpload = false;
                _this.liveDate = [];
                _this.labelList = [];
                _this.label = "";
                _this.productList = [];
                _this.productValidate = "";
                _this.saveEntity = {
                    LivePromotionID: _this.livePromotionID,
                    Direction: 0,
                    CoverImg: "",
                    LiveTitle: "",
                    Anchor: "",
                    LiveBeginDate: "",
                    LiveEndDate: "",
                    LiveTag: "",
                    ProductIDs: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            liveedit.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.hidLabel = new ap.ui.widget.input("hidLabel");
            };
            /*初始化静态数据*/
            liveedit.prototype.renderData = function () {
                var self = liveeditself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.直播推广;
                self.bindUpload();
                if (self.livePromotionID != acbbTips.GetValue("EmptyGUID")) {
                    self.action("/getRuralLivePromotionInfo/" + self.livePromotionID);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            liveedit.prototype.initAtComplete = function () {
                var self = liveeditself;
            };
            /*初始化动态数据*/
            liveedit.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 初始化上传图片
            */
            liveedit.prototype.bindUpload = function () {
                var self = liveeditself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp("ImgUploadCoverImg", "imageButton.html", function (file, response, images) {
                    var height;
                    var width;
                    images.forEach(function (value, index, arr) {
                        if (value.name == response.FileName && value.size == response.FileSize) {
                            height = value.height;
                            width = value.width;
                        }
                    });
                    self.isNewUpload = true;
                    self.saveEntity.CoverImg = response.NewFileName;
                    document.getElementById("divCoverImg").className = 'uploader-box wbcover upimg f-left m-adpic u-small has_up';
                    Vue.nextTick(function () {
                        ap.ui.widget.Validate.validInput(document.querySelector("#hidCoverImg"));
                    });
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 查询回调
             * @param data
             */
            liveedit.prototype.on_getRuralLivePromotionInfo = function (data) {
                var self = liveeditself;
                if (data.RuralLivePromotionEntity != null && data.RuralLivePromotionEntity != "") {
                    var obj = data.RuralLivePromotionEntity;
                    self.saveEntity.LivePromotionID = obj.LivePromotionID;
                    self.saveEntity.Direction = obj.Direction;
                    self.saveEntity.CoverImg = obj.CoverImg;
                    self.saveEntity.LiveTitle = obj.LiveTitle;
                    self.saveEntity.Anchor = obj.Anchor;
                    self.saveEntity.Direction = obj.Direction;
                    self.saveEntity.LiveBeginDate = obj.LiveBeginDate;
                    self.saveEntity.LiveEndDate = obj.LiveEndDate;
                    self.liveDate.push(commonFunction.dateparse(self.saveEntity.LiveBeginDate));
                    self.liveDate.push(commonFunction.dateparse(self.saveEntity.LiveEndDate));
                    self.labelList = JSON.parse(obj.LiveTag);
                    self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                    document.getElementById("divCoverImg").className = 'uploader-box wbcover upimg f-left m-adpic u-small has_up';
                }
                if (data.RuralProductInfo != null && data.RuralProductInfo != "") {
                    self.productList = data.RuralProductInfo;
                    if (self.productList.length > 0) {
                        self.productValidate = self.productList.length.toFixed();
                    }
                    else {
                        self.productValidate = "";
                    }
                }
            };
            /**
            * 获取商品图片
            * @param productImg
            */
            liveedit.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 画面方向
             * @param index
             */
            liveedit.prototype.btnDirection = function (index) {
                var self = liveeditself;
                self.saveEntity.Direction = index;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidDirection"));
                });
            };
            /**
            * 保存
            */
            liveedit.prototype.btnSave = function () {
                var self = liveeditself;
                if (self.productList.length > 0) {
                    self.productValidate = self.productList.length.toFixed();
                }
                else {
                    self.productValidate = "";
                }
                if (!$("#tbLivePromotion").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    var productIDs_1 = "";
                    self.productList.forEach(function (item, index) {
                        if (index == self.productList.length - 1) {
                            productIDs_1 += item.ProductID;
                        }
                        else {
                            productIDs_1 += item.ProductID + ",";
                        }
                    });
                    self.saveEntity.ProductIDs = productIDs_1;
                    self.saveEntity.LiveBeginDate = commonFunction.dateToReplyAll(self.liveDate[0]);
                    self.saveEntity.LiveEndDate = commonFunction.dateToReplyAll(self.liveDate[1]);
                    self.saveEntity.LiveTag = JSON.stringify(self.labelList);
                    self.action("/updateLivePromotionInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            liveedit.prototype.on_updateLivePromotionInfo = function (data) {
                var self = liveeditself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.LivePromotionID = data.result;
                    setTimeout(function () {
                        window.location.href = "livelist.html";
                    }, 500);
                }
                else if (data.flag == -1) {
                    Dialog.Alert(data.result, 8);
                    return;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
            * 添加标签
            */
            liveedit.prototype.btnAddLabel = function () {
                var self = liveeditself;
                if (self.labelList.length >= 5) {
                    Dialog.Alert("最多添加5个标签", 8);
                    return;
                }
                if (self.label == "") {
                    Dialog.Alert("请填写标签内容", 8);
                    return;
                }
                commonFunction.removeAllDomTips();
                self.labelList.push(self.label);
                self.label = "";
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
            };
            /**
             * 删除标签
             * @param index
             */
            liveedit.prototype.btnDelLabel = function (index) {
                var self = liveeditself;
                self.labelList.splice(index, 1);
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                if (self.labelList.length == 0) {
                    commonFunction.removeAllDomTips();
                }
            };
            /**
             * 添加宝贝
             */
            liveedit.prototype.btnAddProduct = function () {
                var self = liveeditself;
                var ids = self.bindProductIDs();
                Dialog.Iframe("商品选择", 800, 600, "goodslist.html?productIDs=" + ids);
            };
            /**
             * 绑定选中商品编号
             */
            liveedit.prototype.bindProductIDs = function () {
                var self = liveeditself;
                var ids = [];
                self.productList.forEach(function (item) {
                    ids.push(item.ProductID);
                });
                return ids;
            };
            /**
             * 删除宝贝
             * @param index
             */
            liveedit.prototype.btnDelProduct = function (index) {
                var self = liveeditself;
                self.productList.splice(index, 1);
                if (self.productList.length > 0) {
                    self.productValidate = self.productList.length.toFixed();
                }
                else {
                    self.productValidate = "";
                }
            };
            /**
             * 父页面加载
             * @param productInfo
             */
            liveedit.prototype.bindLoadProduct = function (productInfo) {
                var self = liveeditself;
                self.productList = productInfo;
                if (self.productList.length > 0) {
                    self.productValidate = self.productList.length.toFixed();
                }
                else {
                    self.productValidate = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidProduct"));
                });
            };
            /**
             * 直播时间 验证
             */
            liveedit.prototype.btnDateTime = function () {
                var self = liveeditself;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidLiveDate"));
                });
            };
            return liveedit;
        }(ap.core.page));
        ruralcommerce.liveedit = liveedit;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var liveeditself = new allpassdcsc.ruralcommerce.liveedit("../workers/shopbll.js");
