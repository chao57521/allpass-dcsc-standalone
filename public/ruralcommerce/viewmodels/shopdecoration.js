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
        var shopdecoration = /** @class */ (function (_super) {
            __extends(shopdecoration, _super);
            function shopdecoration(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.imageUploadFile = "";
                _this.isSave = false;
                _this.productList = [];
                _this.hotProductList = [];
                //转换视频第一针图片地址
                _this.videoImg = acbbBasicConfig.GetPluginValueVideoImg("videoreadimg");
                //视频封面地址
                _this.videoUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                //内置工具封面地址
                _this.coverImageUrl = location.protocol + "//" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.coverImageUrl;
                //视频上传
                _this.isNewUpload = false;
                //视频文件
                _this.file = null;
                //上传状态 -1-未上传过 0-开始上传 1-视频上传成功，获取参数中
                _this.uploadStatus = -1;
                _this.moduleType = 1; //模块选择
                _this.isHeadComponent = false; //头部组件
                _this.headComponentCon = false;
                _this.headComponentList = [];
                _this.headComponent = [
                    { id: 1, title: '视频模块', isSel: false },
                    { id: 2, title: '店铺公告', isSel: false },
                    { id: 3, title: '优惠信息', isSel: false }
                ];
                _this.productId = "";
                _this.hasHeadComplete = false; //头确定
                _this.hasHeadComponentComplete = false; //更多头部组件
                _this.hasModuleComplete = false;
                _this.saveShopSetEntity = {
                    Logo: "",
                    BackGroudImg: ""
                };
                _this.shopInfo = {
                    ShopName: "",
                    Introduction: ""
                };
                _this.saveHeadSetEntity = {
                    HeadComponent: "",
                    VideoCoverUrl: "",
                    VideoUrl: "",
                    Notice: "",
                    CouponInfo: ""
                };
                _this.saveModuleEntity = {
                    ShopPosterInfo: "",
                    ProductPosterInfo: "",
                    AtivePosterInfo: "",
                    ProductID: "",
                    HotProduct: 0,
                    Promise: 0
                };
                _this.saveEntity = {
                    DecorationID: acbbTips.GetValue("EmptyGUID"),
                    DecorationInfo: "",
                    ModuleName: 0,
                    ExperimentID: loginEntity.experimentID,
                    IndustryName: loginEntity.examinationName
                };
                //logo
                _this.LogoImg = {
                    ImgUrl: "",
                    Width: 0,
                    Height: 0
                };
                //背景
                _this.BackGroudImg = {
                    ImgUrl: "",
                    Width: 0,
                    Height: 0
                };
                //店铺海报
                _this.ShopPosterImg = {
                    ImgUrl: "",
                    Width: 0,
                    Height: 0
                };
                //主推商品海报
                _this.MainPosterImg = {
                    ImgUrl: "",
                    Width: 0,
                    Height: 0
                };
                //活动商品海报
                _this.AtivePosterImg = {
                    ImgUrl: "",
                    Width: 0,
                    Height: 0
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            shopdecoration.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.selProduct = new ap.ui.widget.select("selProduct");
            };
            /*初始化静态数据*/
            shopdecoration.prototype.renderData = function () {
                var self = shopdecorationself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.店铺装修;
                self.headComponentList = commonFunction.enumArrayValue(ap.common.commonenum.HeadComponent, "", 0);
                self.bindUpload("ImgLogo");
                self.bindUpload("ImgBackGroudImg");
                self.bindUpload("ShopPosterImg");
                self.bindUpload("MainPosterImg");
                self.bindUpload("AtivePosterImg");
                self.bindVideoUpload();
                self.action("/getShopDecorationInfo/" + loginEntity.experimentID);
            };
            /**
             * 查询-回调
             * @param data
             */
            shopdecoration.prototype.on_getShopDecorationInfo = function (data) {
                var self = shopdecorationself;
                if (data != null && data != "") {
                    if (data.Logo != null && data.Logo != "") {
                        self.saveShopSetEntity.Logo = data.Logo;
                        self.saveShopSetEntity.BackGroudImg = data.BackGroudImg;
                        self.hasHeadComplete = true;
                        self.LogoImg = JSON.parse(data.Logo);
                        self.BackGroudImg = JSON.parse(data.BackGroudImg);
                        document.getElementById("divImgLogo").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                        document.getElementById("divImgBackGroudImg").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                    }
                    //头部组件-视频模块
                    if (data.VideoCoverUrl != null && data.VideoCoverUrl != "") {
                        self.isNewUpload = true;
                        self.hasHeadComponentComplete = true;
                        self.saveHeadSetEntity.VideoCoverUrl = data.VideoCoverUrl;
                        self.saveHeadSetEntity.VideoUrl = data.VideoUrl;
                        self.saveHeadSetEntity.HeadComponent = data.HeadComponent;
                    }
                    //头部组件-店铺公告
                    if (data.Notice != null && data.Notice != "") {
                        self.hasHeadComponentComplete = true;
                        self.saveHeadSetEntity.HeadComponent = data.HeadComponent;
                        self.saveHeadSetEntity.Notice = data.Notice;
                    }
                    //头部组件-优惠信息
                    if (data.CouponInfo != null && data.CouponInfo != "") {
                        self.hasHeadComponentComplete = true;
                        self.saveHeadSetEntity.HeadComponent = data.HeadComponent;
                        self.saveHeadSetEntity.CouponInfo = data.CouponInfo;
                    }
                    if (data.ShopPosterInfo != "" && data.ShopPosterInfo != null) {
                        self.hasModuleComplete = true;
                        self.MainPosterImg = JSON.parse(data.ProductPosterInfo);
                        self.AtivePosterImg = JSON.parse(data.AtivePosterInfo);
                        self.ShopPosterImg = JSON.parse(data.ShopPosterInfo);
                        self.saveModuleEntity.ProductID = data.ProductID;
                        self.saveModuleEntity.ProductPosterInfo = data.ProductPosterInfo;
                        self.saveModuleEntity.ShopPosterInfo = data.ShopPosterInfo;
                        self.saveModuleEntity.AtivePosterInfo = data.AtivePosterInfo;
                        self.saveModuleEntity.Promise = data.Promise;
                        self.saveModuleEntity.HotProduct = data.HotProduct;
                        self.productId = data.ProductID;
                        document.getElementById("divShopPosterImg").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                        document.getElementById("divMainPosterImg").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                        document.getElementById("divAtivePosterImg").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                    }
                }
                //热销商品
                self.action("/getDecorationProduct/" + loginEntity.experimentID);
            };
            /**
             * 视频预览
             */
            shopdecoration.prototype.videoPlay = function () {
                var self = this;
                Dialog.Iframe("视频预览", 850, 600, '../../base/views/videourlplay.html?FileUrl=' + self.videoUrl + self.saveHeadSetEntity.VideoUrl);
            };
            /**
             * 初始化上传图片
             */
            shopdecoration.prototype.bindUpload = function (id) {
                var self = shopdecorationself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp(id, "imageButton.html", function (file, response, images) {
                    var height;
                    var width;
                    images.forEach(function (value, index, arr) {
                        if (value.name == response.FileName && value.size == response.FileSize) {
                            height = value.height;
                            width = value.width;
                        }
                    });
                    if (id == "ImgLogo") {
                        self.LogoImg.ImgUrl = response.NewFileName;
                        self.LogoImg.Width = width;
                        self.LogoImg.Height = height;
                    }
                    else if (id == "ImgBackGroudImg") {
                        self.BackGroudImg.ImgUrl = response.NewFileName;
                        self.BackGroudImg.Width = width;
                        self.BackGroudImg.Height = height;
                    }
                    else if (id == "ShopPosterImg") {
                        self.ShopPosterImg.ImgUrl = response.NewFileName;
                        self.ShopPosterImg.Width = width;
                        self.ShopPosterImg.Height = height;
                    }
                    else if (id == "MainPosterImg") {
                        self.MainPosterImg.ImgUrl = response.NewFileName;
                        self.MainPosterImg.Width = width;
                        self.MainPosterImg.Height = height;
                    }
                    else if (id == "AtivePosterImg") {
                        self.AtivePosterImg.ImgUrl = response.NewFileName;
                        self.AtivePosterImg.Width = width;
                        self.AtivePosterImg.Height = height;
                    }
                    document.getElementById("div" + id).className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                    Vue.nextTick(function () {
                        ap.ui.widget.Validate.validInput(document.querySelector("#hid" + id));
                    });
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 初始化上传
             */
            shopdecoration.prototype.bindVideoUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVideoSpecial("videoUpload", "videoupload.html", function (file, response, images) {
                    self.file = file;
                    var urlList = response.NewFileName.split('.');
                    urlList[1] = "png";
                    self.saveHeadSetEntity.VideoUrl = response.NewFileName;
                    self.uploadStatus = 1;
                    var video = new AllPass.Widget.Video();
                    video.getVideoInfoUrl = self.videoImg + response.NewFileName;
                    video.OnSuccess = function (data) {
                        self.saveHeadSetEntity.VideoCoverUrl = urlList.join(".");
                        // self.saveEntity.VideoPeriod=parseFloat(data.Duration.TotalSeconds);
                        self.isNewUpload = true;
                        Vue.nextTick(function () {
                            ap.ui.widget.Validate.validInput(document.querySelector("#hidVideo"));
                        });
                        Dialog.Alert("上传成功", 1);
                    };
                    video.getVideoInfo();
                }, function () { }, null, function () { self.uploadStatus = 0; self.saveHeadSetEntity.VideoCoverUrl = ""; self.isNewUpload = false; }, function () { });
            };
            /* 刷新封面图片 */
            shopdecoration.prototype.refreshImg = function () {
                var self = shopdecorationself;
                if (self.uploadStatus >= 2) {
                    $("#videoCover").attr("src", "../../images/video/nocover.png");
                }
                if (self.uploadStatus > 0 && self.uploadStatus < 2) {
                    var url = URL.createObjectURL(self.file);
                    var videoElement_1 = document.createElement('video');
                    videoElement_1.src = url;
                    videoElement_1.currentTime = 1;
                    videoElement_1.setAttribute('width', 240);
                    videoElement_1.setAttribute('height', 160);
                    // videoElement.addEventListener('loadedmetadata', function () {
                    //     // 视频时长值的获取要等到这个匿名函数执行完毕才产生
                    //     alert(videoElement.duration); //得到时长为秒，小数，182.36
                    // });
                    videoElement_1.addEventListener('loadeddata', function () {
                        var canvas = document.createElement("canvas");
                        var width = videoElement_1.width;
                        var height = videoElement_1.height;
                        canvas.width = width;
                        canvas.height = height;
                        canvas.getContext("2d").drawImage(videoElement_1, 0, 0, width, height);
                        var dataURL = canvas.toDataURL('image/png');
                        $("#videoCover").attr("src", dataURL);
                    });
                    window.setTimeout(function () {
                        self.saveHeadSetEntity.VideoCoverUrl = self.saveHeadSetEntity.VideoCoverUrl.split("?")[0] + "?" + Math.random();
                    }, 2000);
                    self.uploadStatus++;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            shopdecoration.prototype.initAtComplete = function () {
                var self = shopdecorationself;
            };
            /*初始化动态数据*/
            shopdecoration.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            //选择模块
            shopdecoration.prototype.moduleClick = function (index) {
                var self = shopdecorationself;
                self.moduleType = index;
                commonFunction.removeAllDomTips();
            };
            /**
             * 获取商品-回调
             * @param data
             */
            shopdecoration.prototype.on_getDecorationProduct = function (data) {
                var self = shopdecorationself;
                var productName = "";
                if (data.Table.length > 0) {
                    self.productList = data.Table.filter(function (x) { return x.IsDelete == 2 && x.IsShelf == 1; });
                    var tempProductList_1 = [];
                    //IsShelf=1 已上架
                    self.productList.forEach(function (item) {
                        tempProductList_1.push({ value: item.ProductID, text: item.ProductTitle });
                        if (item.ProductID == self.saveModuleEntity.ProductID) {
                            productName = item.ProductTitle;
                        }
                    });
                    self.selProduct.options = tempProductList_1;
                    if (productName != "") {
                        self.selProduct.text = productName;
                        self.selProduct.value = self.saveModuleEntity.ProductID;
                    }
                    else {
                        self.selProduct.text = "请选择";
                        self.selProduct.value = "";
                    }
                }
                else {
                    self.selProduct.text = "请选择";
                    self.selProduct.value = "";
                }
                if (data.Table1.length > 0) {
                    var shopEntity = data.Table1[0];
                    self.shopInfo.Introduction = shopEntity.Introduction;
                    self.shopInfo.ShopName = shopEntity.ShopName;
                }
            };
            /**
            * 获取价格
            * @param Specification 规格参数
            */
            shopdecoration.prototype.getPriceList = function (Specification) {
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
                    return price.split('/')[0];
                }
                catch (e) {
                    return '';
                }
            };
            /**
             * 获取商品图片
             * @param productImg
             */
            shopdecoration.prototype.GetProductImg = function (productImg) {
                var ProductImgs = productImg.split(",");
                return ProductImgs[0];
            };
            /**
             * 重新上传
             */
            shopdecoration.prototype.reupload = function () {
                var self = this;
                document.querySelector("#videoUpload a").click();
            };
            /**
             * 主推商品-选择
             */
            shopdecoration.prototype.btnProduct = function () {
                var self = shopdecorationself;
                self.productId = self.selProduct.value;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("hidProduct"));
                });
            };
            /**
             * 热卖商品/卖家承诺选择
             * @param tagName
             */
            shopdecoration.prototype.btnChange = function (tagName) {
                var self = shopdecorationself;
                if (self.saveModuleEntity[tagName] == 1) {
                    self.saveModuleEntity[tagName] = 2;
                }
                else {
                    self.saveModuleEntity[tagName] = 1;
                }
            };
            //头部组件
            shopdecoration.prototype.btnHeadComponent = function (index) {
                var self = shopdecorationself;
                self.saveHeadSetEntity.HeadComponent = commonFunction.getMultipleChoiceResult(self.saveHeadSetEntity.HeadComponent, index);
                commonFunction.removeAllDomTips();
            };
            /**
             * 店铺设置
             */
            shopdecoration.prototype.btnShopSetSave = function () {
                var self = shopdecorationself;
                if (!$("#tbShopSet").validate()) {
                    return;
                }
                self.hasHeadComplete = true;
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveShopSetEntity.Logo = JSON.stringify(self.LogoImg);
                    self.saveShopSetEntity.BackGroudImg = JSON.stringify(self.BackGroudImg);
                    self.saveEntity.ModuleName = 1;
                    self.saveEntity.DecorationInfo = JSON.stringify(self.saveShopSetEntity);
                    self.action("/updateDecorationInfo/saveEntity");
                }
            };
            /**
             * 头部组件
             */
            shopdecoration.prototype.btnHeadSetSave = function () {
                var self = shopdecorationself;
                if (!$("#tbHeadSet").validate()) {
                    return;
                }
                if (self.saveHeadSetEntity.HeadComponent == "") {
                    Dialog.Alert("至少选择1个头部组件", 8);
                    return;
                }
                self.hasHeadComponentComplete = true;
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.ModuleName = 2;
                    self.saveEntity.DecorationInfo = JSON.stringify(self.saveHeadSetEntity);
                    self.action("/updateDecorationInfo/saveEntity");
                }
            };
            /**
             * 模块装修
             */
            shopdecoration.prototype.btnModuleSave = function () {
                var self = shopdecorationself;
                if (!$("#tbModule").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.ModuleName = 3;
                    self.saveModuleEntity.ShopPosterInfo = JSON.stringify(self.ShopPosterImg);
                    self.saveModuleEntity.ProductPosterInfo = JSON.stringify(self.MainPosterImg);
                    self.saveModuleEntity.AtivePosterInfo = JSON.stringify(self.AtivePosterImg);
                    self.saveModuleEntity.ProductID = self.selProduct.value;
                    self.saveEntity.DecorationInfo = JSON.stringify(self.saveModuleEntity);
                    self.action("/updateDecorationInfo/saveEntity");
                }
            };
            /**
             * 查询回调
             * @param data
             */
            shopdecoration.prototype.on_updateDecorationInfo = function (data) {
                var self = shopdecorationself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.DecorationID = data.result;
                    if (self.moduleType == 1) {
                        self.logoImg = self.LogoImg.ImgUrl;
                        self.backgroudImg = self.BackGroudImg.ImgUrl;
                    }
                    if (self.moduleType == 3) {
                        self.hasModuleComplete = true;
                    }
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
            };
            return shopdecoration;
        }(ap.core.page));
        ruralcommerce.shopdecoration = shopdecoration;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var shopdecorationself = new allpassdcsc.ruralcommerce.shopdecoration("../workers/shopbll.js");
