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
        var productpublish = /** @class */ (function (_super) {
            __extends(productpublish, _super);
            function productpublish(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.isNewUpload = false;
                _this.cateGory = "";
                _this.productImgList = [];
                _this.productImgStr = "";
                _this.value = [];
                _this.options = new ap.common.commonjson().ProductCateGoryList;
                _this.propsList = [];
                _this.loadCateGory = "";
                _this.loadPropertyInfo = [];
                _this.oldCateGory = "";
                //视频文件
                _this.file = null;
                //上传状态 -1-未上传过 0-开始上传 1-视频上传成功，获取参数中
                _this.uploadStatus = -1;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.videoUrl = commonFunction.getOss_base_video_file_url();
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.saveEntity = {
                    ProductID: acbbTips.GetValue("EmptyGUID"),
                    ModuleName: ap.common.commonenum.ProductModuleName.商品基本信息,
                    ProductDetail: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                _this.producInfoEntity = {
                    CateGory: "",
                    ProductTitle: "",
                    ProductImg: "",
                    VideoName: "",
                    VideoUrl: "",
                    PropertyInfo: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productpublish.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            productpublish.prototype.renderData = function () {
                var self = crossproductpublishself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.商品发布;
                self.bindUpload("ImgUploadProductImg");
                self.bindVideoUpload();
                //EE0B72C9-CB52-488F-8C20-B7AD8EF8C54C
                if (self.productID != null && self.productID != "") {
                    self.action("/getProductInfo/" + self.productID);
                    self.saveEntity.ProductID = self.productID;
                }
            };
            /**
             * 查询回调
             * @param data
             */
            productpublish.prototype.on_getProductInfo = function (data) {
                var self = crossproductpublishself;
                if (data != null && data != '') {
                    self.producInfoEntity.CateGory = data.CateGory;
                    self.producInfoEntity.ProductTitle = data.ProductTitle;
                    self.producInfoEntity.VideoName = data.VideoName;
                    self.producInfoEntity.VideoUrl = data.VideoUrl;
                    self.propsList = JSON.parse(data.PropertyInfo);
                    self.value = data.CateGory.split(',');
                    self.cateGory = data.CateGory;
                    self.productImgList = JSON.parse(data.ProductImg);
                    self.loadCateGory = data.CateGory;
                    self.loadPropertyInfo = JSON.parse(data.PropertyInfo);
                    self.oldCateGory = data.CateGory;
                    if (self.productImgList.length > 0) {
                        self.productImgStr = "1";
                    }
                    else {
                        self.productImgStr = "";
                    }
                }
            };
            /**
             * 类目选择
             * @param data
             */
            productpublish.prototype.btnCategory = function (data) {
                var self = crossproductpublishself;
                self.cateGory = data[0];
                var tag = 0;
                if (self.oldCateGory != "") {
                    if (data[0] == self.oldCateGory.split(",")[0]) {
                        tag = 1;
                    }
                }
                if (tag == 0) {
                    if (self.loadCateGory != "" && data.toString() == self.loadCateGory) {
                        self.propsList = self.loadPropertyInfo;
                    }
                    else {
                        self.propsList = self.options.filter(function (x) { return x.label == self.cateGory; })[0].props;
                    }
                }
                self.cateGory = data.toString();
                self.oldCateGory = data.toString();
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidCateGory"));
                });
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productpublish.prototype.initAtComplete = function () {
                var self = crossproductpublishself;
            };
            /*初始化动态数据*/
            productpublish.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 初始化上传图片
             */
            productpublish.prototype.bindUpload = function (id) {
                var self = crossproductpublishself;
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
                    self.productImgList.push(response.NewFileName);
                    if (self.productImgList.length > 0) {
                        self.productImgStr = "1";
                    }
                    else {
                        self.productImgStr = "";
                    }
                    ap.ui.widget.Validate.RemoveAllTips();
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 初始化上传-视频
             */
            productpublish.prototype.bindVideoUpload = function () {
                var self = crossproductpublishself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVideoSpecial("videoUpload", "videoupload.html", function (file, response, images) {
                    self.file = file;
                    self.producInfoEntity.VideoUrl = response.NewFileName;
                    self.producInfoEntity.VideoName = response.FileName;
                    self.uploadStatus = 1;
                    var video = new AllPass.Widget.Video();
                    video.OnSuccess = function (data) {
                        self.isNewUpload = true;
                        Vue.nextTick(function () {
                            ap.ui.widget.Validate.validInput(document.querySelector("#hidVideo"));
                        });
                        Dialog.Alert("上传成功", 1);
                        commonFunction.removeAllDomTips();
                    };
                    video.getVideoInfo();
                    ap.ui.widget.Validate.RemoveAllTips();
                }, function () { }, null, function () { self.uploadStatus = 0; self.producInfoEntity.VideoName = ""; self.isNewUpload = false; }, function () { });
            };
            /**
             * 删除图片
             * @param index
             */
            productpublish.prototype.btnDelproductImg = function (index) {
                var self = crossproductpublishself;
                self.productImgList.splice(index, 1);
                if (self.productImgList.length > 0) {
                    self.productImgStr = "1";
                }
                else {
                    self.productImgStr = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidProductImg"));
                });
            };
            /**
             * 保存
             */
            productpublish.prototype.btnSave = function () {
                var self = crossproductpublishself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.producInfoEntity.CateGory = self.cateGory;
                    self.producInfoEntity.ProductImg = JSON.stringify(self.productImgList);
                    self.producInfoEntity.PropertyInfo = JSON.stringify(self.propsList);
                    self.saveEntity.ProductDetail = JSON.stringify(self.producInfoEntity);
                    self.action("/updateProductInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            productpublish.prototype.on_updateProductInfo = function (data) {
                var self = crossproductpublishself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ProductID = data.result;
                    self.productID = data.result;
                    setTimeout(function () {
                        window.location.href = "priceinventory.html?productID=" + self.productID + "&type=" + self.type;
                    }, 500);
                }
                else if (data.flag == -1) {
                    Dialog.Alert("商品标题已存在", 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return productpublish;
        }(ap.core.page));
        crossstore.productpublish = productpublish;
    })(crossstore = allpasshve.crossstore || (allpasshve.crossstore = {}));
})(allpasshve || (allpasshve = {}));
var crossproductpublishself = new allpasshve.crossstore.productpublish("../workers/productbll.js");
