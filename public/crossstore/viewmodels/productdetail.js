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
        var crossproductdetail = /** @class */ (function (_super) {
            __extends(crossproductdetail, _super);
            function crossproductdetail(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.isNewUpload = false;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                _this.pcImgList = [];
                _this.mobileImgList = [];
                _this.pcImg = "";
                _this.mobileImg = "";
                _this.saveEntity = {
                    ProductID: _this.productID,
                    ModuleName: ap.common.commonenum.ProductModuleName.详细设计,
                    ProductDetail: "",
                    ExperimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.producInfoEntity = {
                    UserLanguage: "",
                    PCImg: "",
                    MobileImg: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            crossproductdetail.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.selLanguage = new ap.ui.widget.select("selLanguage");
            };
            /*初始化静态数据*/
            crossproductdetail.prototype.renderData = function () {
                var self = crossproductdetailself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.商品发布;
                //select
                this.selLanguage.options = [
                    { value: '0', text: "英语（原发语言）" },
                    { value: '1', text: "法语" },
                    { value: '2', text: "日语" },
                    { value: '3', text: "韩语" },
                    { value: '4', text: "俄语" },
                ];
                self.bindUpload("ImgUploadProductImg");
                if (self.productID != null && self.productID != "") {
                    self.action("/getProductInfo/" + self.productID);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            crossproductdetail.prototype.initAtComplete = function () {
                var self = crossproductdetailself;
            };
            /*初始化动态数据*/
            crossproductdetail.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
            * 初始化上传图片
            */
            crossproductdetail.prototype.bindUpload = function (id) {
                var self = crossproductdetailself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp(id, "productimageupload.html", function (file, response, images) {
                    var height;
                    var width;
                    images.forEach(function (value, index, arr) {
                        if (value.name == response.FileName && value.size == response.FileSize) {
                            height = value.height;
                            width = value.width;
                        }
                    });
                    self.isNewUpload = true;
                    self.pcImgList.push(response.NewFileName);
                    if (self.pcImgList.length == 0) {
                        self.pcImg = "";
                    }
                    else {
                        self.pcImg = "pc有图";
                    }
                    ap.ui.widget.Validate.RemoveAllTips();
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 查询回调
             * @param data
             */
            crossproductdetail.prototype.on_getProductInfo = function (data) {
                var self = crossproductdetailself;
                if (data != null && data != '') {
                    if (data.PCImg != null && data.PCImg != "") {
                        self.producInfoEntity.UserLanguage = data.UserLanguage;
                        self.pcImgList = JSON.parse(data.PCImg);
                        self.mobileImgList = JSON.parse(data.MobileImg);
                        if (self.pcImgList.length == 0) {
                            self.pcImg = "";
                        }
                        else {
                            self.pcImg = "pc有图";
                        }
                        if (self.mobileImgList.length == 0) {
                            self.mobileImg = "";
                        }
                        else {
                            self.mobileImg = "moble有图";
                        }
                        self.selLanguage.text = self.producInfoEntity.UserLanguage;
                    }
                    else {
                        self.selLanguage.text = "英语（原发语言）";
                    }
                }
                else {
                    self.selLanguage.text = "英语（原发语言）";
                }
            };
            /**
             * 语言选择
             */
            crossproductdetail.prototype.btnLanguage = function () {
                var self = crossproductdetailself;
                self.producInfoEntity.UserLanguage = self.selLanguage.text;
            };
            /**
             * 删除图片
             * @param index
             */
            crossproductdetail.prototype.btnDelImg = function (index) {
                var self = crossproductdetailself;
                self.pcImgList.splice(index, 1);
                if (self.pcImgList.length == 0) {
                    self.pcImg = "";
                }
                else {
                    self.pcImg = "pc有图";
                }
            };
            /**
             * 同步pc图片
             */
            crossproductdetail.prototype.btnSyncPc = function () {
                var self = crossproductdetailself;
                self.mobileImgList = JSON.parse(JSON.stringify(self.pcImgList));
                if (self.mobileImgList.length == 0) {
                    self.mobileImg = "";
                }
                else {
                    self.mobileImg = "moble有图";
                    Vue.nextTick(function () {
                        ap.ui.widget.Validate.validInput(document.querySelector("#hidMobileImg"));
                    });
                }
            };
            /**
            * 上一步
            */
            crossproductdetail.prototype.btnBeforeStep = function () {
                var self = crossproductdetailself;
                window.location.href = "priceinventory.html?productID=" + self.productID + "&type=" + self.type;
            };
            /**
             * 确定并下一步
             */
            crossproductdetail.prototype.btnNextStep = function () {
                var self = crossproductdetailself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.producInfoEntity.PCImg = JSON.stringify(self.pcImgList);
                    self.producInfoEntity.MobileImg = JSON.stringify(self.mobileImgList);
                    self.producInfoEntity.UserLanguage = self.selLanguage.text;
                    self.saveEntity.ProductDetail = JSON.stringify(self.producInfoEntity);
                    self.action("/updateProductInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            crossproductdetail.prototype.on_updateProductInfo = function (data) {
                var self = crossproductdetailself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ProductID = data.result;
                    self.productID = data.result;
                    setTimeout(function () {
                        window.location.href = "productlogistics.html?productID=" + self.productID + "&type=" + self.type;
                    }, 500);
                }
                else if (data.flag == -4) {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return crossproductdetail;
        }(ap.core.page));
        crossstore.crossproductdetail = crossproductdetail;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var crossproductdetailself = new allpassdcsc.crossstore.crossproductdetail("../workers/productbll.js");
