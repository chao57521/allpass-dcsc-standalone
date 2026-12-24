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
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var shopset = /** @class */ (function (_super) {
            __extends(shopset, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function shopset(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.imageUploadFile = "";
                _this.isNewUpload = false;
                _this.value = [];
                _this.isSave = false;
                _this.ruralCategoryList = [];
                _this.options = [{
                        value: '1',
                        label: '个人店',
                        children: [
                            {
                                value: '11',
                                label: ' 个人店'
                            }, {
                                value: '12',
                                label: '个体工商户'
                            }
                        ]
                    }, {
                        value: '2',
                        label: '企业店',
                        children: [{
                                value: '21',
                                label: ' 旗舰店'
                            }, {
                                value: '22',
                                label: '专卖店'
                            }, {
                                value: '23',
                                label: '专营店'
                            }, {
                                value: '24',
                                label: '普通店'
                            }]
                    }];
                _this.saveEntity = {
                    ShopID: acbbTips.GetValue("EmptyGUID"),
                    ShopType: "",
                    ShopName: "",
                    Introduction: "",
                    MainCategory: "",
                    BusinessLicense: "",
                    ProductionLicense: "",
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
                var self = shopsetself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                self.ruralCategoryList = commonFunction.enumArrayValue(ap.common.commonenum.RuralCategory, "", 0);
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.店铺设置;
                self.bindUpload("ImgUploadBusinessLicense");
                self.bindUpload("ImgUploadProductionLicense");
                self.action("/getShopInfo/" + loginEntity.experimentID);
            };
            /**
             * 店铺类型
             * @param value
             */
            shopset.prototype.btnHandleChange = function (value) {
                var self = shopsetself;
                self.saveEntity.ShopType = value.toString();
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidShopType"));
                });
            };
            /**
             * 初始化上传图片
             */
            shopset.prototype.bindUpload = function (id) {
                var self = shopsetself;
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
                    if (id == "ImgUploadBusinessLicense") {
                        self.saveEntity.BusinessLicense = response.NewFileName;
                        document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                        Vue.nextTick(function () {
                            ap.ui.widget.Validate.validInput(document.querySelector("#hidBusinessLicense"));
                        });
                    }
                    else {
                        self.saveEntity.ProductionLicense = response.NewFileName;
                        document.getElementById("divImageProductionLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                    }
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 主营类目-选择
             * @param key
             */
            shopset.prototype.btnMainCategory = function (key) {
                var self = shopsetself;
                self.saveEntity.MainCategory = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidMainCategory"));
                });
            };
            /**
             * 查询-回调
             * @param data
             */
            shopset.prototype.on_getShopInfo = function (data) {
                var self = shopsetself;
                if (data != null && data != "") {
                    self.saveEntity.ShopID = data.ShopID;
                    self.saveEntity.ShopType = data.ShopType;
                    self.saveEntity.ShopName = data.ShopName;
                    self.saveEntity.Introduction = data.Introduction;
                    self.saveEntity.MainCategory = data.MainCategory;
                    self.saveEntity.BusinessLicense = data.BusinessLicense;
                    self.saveEntity.ProductionLicense = data.ProductionLicense;
                    document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                    if (self.saveEntity.ProductionLicense != null && self.saveEntity.ProductionLicense != "") {
                        document.getElementById("divImageProductionLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                    }
                    self.value = data.ShopType.split(',');
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            shopset.prototype.initAtComplete = function () {
                var self = shopsetself;
            };
            /*初始化动态数据*/
            shopset.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 保存
             */
            shopset.prototype.btnSave = function () {
                var self = shopsetself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateShopInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            shopset.prototype.on_updateShopInfo = function (data) {
                var self = shopsetself;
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
        ruralcommerce.shopset = shopset;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var shopsetself = new allpasshve.ruralcommerce.shopset("../workers/shopbll.js");
