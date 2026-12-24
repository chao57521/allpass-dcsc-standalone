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
** 创建人: 崔学全
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var softmarket;
    (function (softmarket) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var softtextplan = /** @class */ (function (_super) {
            __extends(softtextplan, _super);
            function softtextplan(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.ContentElements = new ap.common.commonjson().softmarketContentElements;
                //选中的内容要素
                _this.ids = [];
                _this.imgUrl = '';
                _this.hidesoft = '';
                _this.hidePriceType = '';
                _this.hidePurchase = '';
                _this.hideLinkLocation = '';
                _this.MarketDescribeRequest = {
                    ModuleName: 2,
                    ExperimentID: loginentity.experimentID,
                    UserID: "",
                    TaskDataID: loginentity.taskDataID,
                    DescriptionInfo: ""
                };
                //保存实体
                _this.saveEntity = {
                    ContentElements: "",
                    GoodsTitle: "",
                    GoodsPriceType: 0,
                    GoodsPrice: "",
                    GoodsImageUrl: "",
                    GoodsImageSize: "",
                    GoodsImageKb: 0,
                    StoreName: "",
                    Purchase: 0,
                    LinkLocation: 0
                };
                _this.uploadFile = {
                    url: "",
                    type: "1"
                };
                _this.imgReadUrl = acbbBasicConfig.GetPluginValueImg("imgread");
                _this.IsOnline = acbbBasicConfig.GetValue("isonline");
                _this.ImageUrl = commonFunction.getOss_base_file_url();
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            softtextplan.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化上传图片*/
            softtextplan.prototype.bindUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp("ImgUpload", "imageButton.html", function (file, response, images) {
                    var height;
                    var width;
                    images.forEach(function (value, index, arr) {
                        if (value.name == response.FileName && value.size == response.FileSize) {
                            height = value.height;
                            width = value.width;
                        }
                    });
                    //self.saveEntity.GoodsImageUrl = response.NewFileName;
                    self.saveEntity.GoodsImageSize = width + 'px' + '*' + height + 'px';
                    self.saveEntity.GoodsImageKb = Math.round(response.FileSize / 1000);
                    document.getElementById('ImgUpload').className = 'm-adpic u-small has_up';
                    if (self.IsOnline) {
                        self.uploadFile.url = self.imgReadUrl + response.NewFileName;
                        self.action("/uploadFileToOss/uploadFile");
                    }
                    else {
                        self.imgUrl = self.ImageUrl + response.NewFileName;
                        self.saveEntity.GoodsImageUrl = response.NewFileName;
                    }
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 上传阿里云回调
             * @param data
             */
            softtextplan.prototype.on_uploadFileToOss = function (data) {
                var self = softtextplanself;
                self.imgUrl = self.ImageUrl + data;
                self.saveEntity.GoodsImageUrl = data;
            };
            /*初始化静态数据*/
            softtextplan.prototype.renderData = function () {
                var self = softtextplanself;
                self.rightsidebar.taskSort = ap.common.commonenum.SoftmarketTaskName.软文营销;
                self.bindUpload();
                self.action("/getSoftMarketInfoByUser/" + loginentity.experimentID);
            };
            /*查询结束回调函数*/
            softtextplan.prototype.on_getSoftMarketInfoByUser = function (data) {
                var self = softtextplanself;
                if (data != null) {
                    self.saveEntity.ContentElements = data.ContentElements;
                    var id = data.ContentElements != null ? data.ContentElements.split(',') : [];
                    if (id != '') {
                        id.forEach(function (ele) {
                            self.ids.push(+ele);
                        });
                        self.hidesoft = self.saveEntity.ContentElements;
                    }
                    ;
                    self.saveEntity.GoodsTitle = data.GoodsTitle;
                    self.saveEntity.GoodsPriceType = data.GoodsPriceType;
                    self.hidePriceType = data.GoodsPriceType == 0 ? "" : data.GoodsPriceType;
                    self.saveEntity.GoodsPrice = data.GoodsPrice == 0 ? "" : data.GoodsPrice;
                    self.saveEntity.GoodsImageUrl = data.GoodsImageUrl;
                    self.saveEntity.GoodsImageSize = data.GoodsImageSize;
                    self.saveEntity.GoodsImageKb = data.GoodsImageKb;
                    if (data.GoodsImageUrl.length > 0) {
                        if (data.GoodsImageUrl.indexOf('jpg') > -1 || data.GoodsImageUrl.indexOf('png') > -1 || data.GoodsImageUrl.indexOf('jpeg') > -1) {
                            document.getElementById('ImgUpload').className = 'm-adpic u-small has_up';
                            self.imgUrl = self.ImageUrl + data.GoodsImageUrl;
                        }
                    }
                    self.saveEntity.StoreName = data.StoreName;
                    self.saveEntity.Purchase = data.Purchase;
                    self.hidePurchase = data.Purchase == 0 ? "" : data.Purchase;
                    self.saveEntity.LinkLocation = data.LinkLocation;
                    self.hideLinkLocation = data.LinkLocation == 0 ? "" : data.LinkLocation;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            softtextplan.prototype.initAtComplete = function () {
                var self = softtextplanself;
            };
            /*初始化动态数据*/
            softtextplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 单选
             * @param index
             * @param type 1-价格 2-购买 3-链接插入位置
             */
            softtextplan.prototype.selectClick = function (index, type) {
                var self = softtextplanself;
                if (type == 1) {
                    self.saveEntity.GoodsPriceType = index;
                    if (index == 1) {
                        self.saveEntity.GoodsPrice = "";
                        commonFunction.removeInputTipsByID("priceShow");
                    }
                    self.hidePriceType = index;
                    if (index == 2) {
                        Vue.nextTick(function () {
                            $("#hidePriceType").validate();
                        });
                    }
                }
                else if (type == 2) {
                    self.saveEntity.Purchase = index;
                    self.hidePurchase = index;
                    Vue.nextTick(function () {
                        $("#hidePurchase").validate();
                    });
                }
                else if (type == 3) {
                    self.saveEntity.LinkLocation = index;
                    self.hideLinkLocation = index;
                    Vue.nextTick(function () {
                        $("#hideLinkLocation").validate();
                    });
                }
            };
            /**
             * 内容要素选择
             * @param id
             */
            softtextplan.prototype.selectMuilt = function (id) {
                var self = softtextplanself;
                var index = self.ids.indexOf(id);
                if (index > -1)
                    self.ids.splice(index, 1);
                else
                    self.ids.push(id);
                self.saveEntity.ContentElements = self.ids.sort().toString();
                self.hidesoft = self.ids.sort().toString();
                Vue.nextTick(function () {
                    $("#hidesoft").validate();
                });
            };
            /**
             * 是否选中
             * @param id
             * @returns
             */
            softtextplan.prototype.isSelected = function (id) {
                var self = this;
                return self.ids.indexOf(id) > -1 ? true : false;
            };
            /**
             * 保存
             * @returns
             */
            softtextplan.prototype.save = function () {
                var self = softtextplanself;
                if (!$(".m-stuconbox").validate()) {
                    return false;
                }
                if (self.saveEntity.GoodsImageUrl == "") {
                    Dialog.Alert("图片未上传！", -1);
                    return;
                }
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateSoftMarketInfo/MarketDescribeRequest");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            softtextplan.prototype.on_updateSoftMarketInfo = function (data) {
                var self = softtextplanself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "softtextcreate.html";
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                    self.action("/getSoftMarketInfoByUser/" + self.MarketDescribeRequest.ExperimentID);
                }
            };
            return softtextplan;
        }(ap.core.page));
        softmarket.softtextplan = softtextplan;
    })(softmarket = allpasshve.softmarket || (allpasshve.softmarket = {}));
})(allpasshve || (allpasshve = {}));
var softtextplanself = new allpasshve.softmarket.softtextplan("../workers/articlemarketingbll.js");
