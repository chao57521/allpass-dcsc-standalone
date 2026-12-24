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
        var shopset = /** @class */ (function (_super) {
            __extends(shopset, _super);
            function shopset(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.imageUploadFile = "";
                _this.isNewUpload = false;
                _this.isSave = false;
                _this.options = [
                    { value: '服装时尚', label: '服装时尚' },
                    { value: '婴童用品', label: '婴童用品' },
                    { value: '鞋子箱包', label: '鞋子箱包' },
                    { value: '家居家电', label: '家居家电' },
                    { value: '美妆护肤', label: '美妆护肤' },
                    { value: '数码电子', label: '数码电子' }
                ];
                _this.navigationList = [];
                _this.moduleList = [];
                _this.navigationName = "";
                _this.moduleName = "";
                _this.fileFoleName = "";
                _this.shopLogo = {
                    ImgUrl: "",
                    Width: 0,
                    Height: 0
                };
                //店招
                _this.signageImg = {
                    ImgUrl: "",
                    Width: 0,
                    Height: 0
                };
                _this.saveEntity = {
                    ShopID: acbbTips.GetValue("EmptyGUID"),
                    ShopType: "",
                    ShopName: "",
                    ShopLogo: "",
                    ShopCateGory: "",
                    Signage: "",
                    Navigation: "",
                    ShopModules: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            shopset.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            shopset.prototype.renderData = function () {
                var self = crossshopsetself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.店铺设置;
                self.bindUpload("divShopLogo");
                self.bindUploadBtn("divSignage");
                switch (loginEntity.examinationName) {
                    case "服装时尚":
                        self.fileFoleName = "fzss";
                        break;
                    case "婴童用品":
                        self.fileFoleName = "ytyp";
                        break;
                    case "鞋子箱包":
                        self.fileFoleName = "xzxb";
                        break;
                    case "家居家电":
                        self.fileFoleName = "jjjd";
                        break;
                }
                self.action("/getShopSetInfo/" + loginEntity.experimentID);
            };
            /**
             * 查询回调
             * @param data
             */
            shopset.prototype.on_getShopSetInfo = function (data) {
                var self = crossshopsetself;
                if (data != null && data != "") {
                    self.saveEntity.ShopID = data.ShopID;
                    self.saveEntity.ShopName = data.ShopName;
                    self.saveEntity.ShopCateGory = data.ShopCateGory;
                    self.shopLogo = JSON.parse(data.ShopLogo);
                    document.getElementById("divShopLogo_border").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                    self.signageImg = JSON.parse(data.Signage);
                    self.navigationList = JSON.parse(data.Navigation);
                    self.navigationName = self.navigationList.toString();
                    self.moduleList = JSON.parse(data.ShopModules);
                    if (self.moduleList.length > 0) {
                        self.moduleName = "模块";
                    }
                }
            };
            /**
             * 店铺类目选择
             * @param value 类目
             */
            shopset.prototype.handleChange = function (value) {
                var self = crossshopsetself;
                self.saveEntity.ShopCateGory = value.toString();
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidShopCateGory"));
                });
            };
            /**
            * 初始化上传图片
            */
            shopset.prototype.bindUpload = function (id) {
                var self = crossshopsetself;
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
                    self.isNewUpload = true;
                    self.shopLogo.ImgUrl = response.NewFileName;
                    self.shopLogo.Width = width;
                    self.shopLogo.Height = height;
                    document.getElementById(id + "_border").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                    Vue.nextTick(function () {
                        ap.ui.widget.Validate.validInput(document.querySelector("#hid" + id));
                    });
                }, function () { }, null, function () { }, function () { });
            };
            /**
            * 初始化上传图片
            */
            shopset.prototype.bindUploadBtn = function (id) {
                var self = crossshopsetself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp(id, "uploadResources.html", function (file, response, images) {
                    var height;
                    var width;
                    images.forEach(function (value, index, arr) {
                        if (value.name == response.FileName && value.size == response.FileSize) {
                            height = value.height;
                            width = value.width;
                        }
                    });
                    self.isNewUpload = true;
                    self.signageImg.ImgUrl = response.NewFileName;
                    self.signageImg.Width = width;
                    self.signageImg.Height = height;
                    // document.getElementById(id + "_border").className = 'uploader-box wbcover f-left m-adpic u-small has_up';
                    Vue.nextTick(function () {
                        ap.ui.widget.Validate.validInput(document.querySelector("#hidSignage"));
                    });
                }, function () { }, null, function () { }, function () { });
            };
            /**
            * 重新上传
            */
            shopset.prototype.reupload = function () {
                var self = this;
                document.querySelector("#divSignage a").click();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            shopset.prototype.initAtComplete = function () {
                var self = crossshopsetself;
            };
            /*初始化动态数据*/
            shopset.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            shopset.prototype.uploadHeadClick = function () {
                var self = crossshopsetself;
                self.isHeadShow = true;
            };
            shopset.prototype.btnSetNav = function () {
                Dialog.Iframe("导航设置", 800, 200, 'setnav.html');
            };
            shopset.prototype.btnModule = function () {
                Dialog.Iframe("添加模块", 1000, 400, 'addshopmodules.html');
            };
            /**
             * 子页面调用--选择导航
             * @param obj 导航列表
             */
            shopset.prototype.bindNav = function (obj) {
                var self = crossshopsetself;
                self.navigationList = obj;
                if (self.navigationList.length > 0) {
                    self.navigationName = self.navigationList.toString();
                }
                else {
                    self.navigationName = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidNavigation"));
                });
            };
            /**
             * 子页面调用-添加模块
             * @param obj
             */
            shopset.prototype.bindModule = function (obj) {
                var self = crossshopsetself;
                self.moduleList.push(obj);
                if (self.moduleList.length > 0) {
                    self.moduleName = "模块";
                }
                else {
                    self.moduleName = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidModuleName"));
                });
            };
            /**
             * 删除模块
             * @param index 模块索引
             */
            shopset.prototype.btnDelModule = function (index) {
                var self = crossshopsetself;
                self.moduleList.splice(index, 1);
                if (self.moduleList.length <= 0) {
                    self.moduleName = "";
                    Vue.nextTick(function () {
                        ap.ui.widget.Validate.validInput(document.querySelector("#hidModuleName"));
                    });
                }
            };
            /**
            * 保存
            */
            shopset.prototype.btnSave = function () {
                var self = crossshopsetself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.ShopLogo = JSON.stringify(self.shopLogo);
                    self.saveEntity.Signage = JSON.stringify(self.signageImg);
                    self.saveEntity.Navigation = JSON.stringify(self.navigationList);
                    self.saveEntity.ShopModules = JSON.stringify(self.moduleList);
                    self.action("/updateShopSet/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            shopset.prototype.on_updateShopSet = function (data) {
                var self = crossshopsetself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ShopID = data.result;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return shopset;
        }(ap.core.page));
        crossstore.shopset = shopset;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var crossshopsetself = new allpassdcsc.crossstore.shopset("../workers/shopsetbll.js");
