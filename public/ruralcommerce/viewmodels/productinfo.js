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
        var productinfo = /** @class */ (function (_super) {
            __extends(productinfo, _super);
            function productinfo(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                //商品类目
                _this.cateGory = parseInt(new ap.scripts.common.acbbcommon().getQueryString("cateGory"));
                _this.subCateGory = parseInt(new ap.scripts.common.acbbcommon().getQueryString("subCateGory"));
                _this.hasAddAttr = false;
                _this.attrText = "添加参数";
                //private selProduct: ap.ui.widget.select;
                //private selSpecies: ap.ui.widget.select;
                _this.species = '';
                _this.speciesStr = '';
                _this.speciesData = new ap.common.commonjson().SpeciesList;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.OssVideoUrl = commonFunction.getOss_base_video_file_url();
                _this.IsOnline = acbbBasicConfig.GetValue("isonline");
                _this.VideoReadInfo = acbbBasicConfig.GetPluginValueVideoImg("videoreadimg");
                _this.VideoReadUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                _this.ruralProductCategoryList = [];
                _this.secondList = [];
                _this.currentCateGory = 0;
                _this.currentSubCateGory = 0;
                _this.value = [];
                _this.productCategory = "";
                _this.options = [];
                _this.innovationType = "";
                _this.innovationTypeData = new ap.common.commonjson().InnovationTypeData;
                _this.isInnovation = 0;
                _this.isInnovationStr = "";
                //商品主图
                _this.productImg = [];
                _this.productImgStr = "";
                //商品详情图片
                _this.detailImg = [];
                _this.detailImgStr = "";
                //商品分类列表
                _this.productClassfyList = [];
                _this.packgeWay = 0; //包装方式;
                _this.storageMethod = 0; //储藏方式:1、常温，2、冷藏，3、冷冻
                _this.packgeWayStr = '';
                _this.storageMethodStr = "";
                _this.specification = [];
                //承诺送达时间
                _this.deliveryTime = 0;
                _this.deliveryTimeStr = "";
                _this.promise = [];
                _this.promiseStr = "";
                //溯源信息
                _this.traceSourceInfo = [];
                _this.isNewUpload = false;
                _this.isSave = false;
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID
                };
                _this.saveEntity = {
                    productID: acbbTips.GetValue("EmptyGUID"),
                    experimentID: loginEntity.experimentID,
                    cateGory: _this.cateGory,
                    subCateGory: _this.subCateGory,
                    productClassfyID: "",
                    productSubClassfyID: "",
                    productTitle: "",
                    sellPoints: "",
                    productImg: "",
                    detailImg: "",
                    variety: "",
                    orginPlace: "",
                    species: 0,
                    packgeWay: 0,
                    storageMethod: 0,
                    specification: "",
                    isInnovation: 0,
                    innovationType: 0,
                    traceSourceInfo: "",
                    DeliveryTime: 0,
                    Promise: "",
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productinfo.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            productinfo.prototype.renderData = function () {
                var self = productinfoself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.商品列表;
                self.traceSourceInfo = eval("new ap.common.commonjson().TraceSourceInfo" + self.cateGory);
                self.bindUpload("ImgUploadProductImg");
                self.bindUpload("ImgUploadProductDetailImg");
                //获取商品分类
                self.action("/getProductClassfiyList/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productinfo.prototype.initAtComplete = function () {
                var self = productinfoself;
            };
            /*初始化动态数据*/
            productinfo.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询-回调
             * @param data
             */
            productinfo.prototype.on_getProductClassfiyList = function (data) {
                var self = productinfoself;
                self.productClassfyList = data;
                self.ruralProductCategoryList = [];
                data.forEach(function (item) {
                    var SubProductClassfiy = [];
                    item.productSubClassfiys.forEach(function (subitem) {
                        SubProductClassfiy.push({ value: subitem.ProductSubClassfyID, name: subitem.SubClassfyName });
                    });
                    self.ruralProductCategoryList.push({ value: item.ProductClassfyID, name: item.ClassfyName, data: SubProductClassfiy });
                });
                if (self.productID) {
                    self.action("/getProductInfo/" + self.productID);
                }
            };
            productinfo.prototype.on_getProductInfo = function (data) {
                var self = productinfoself;
                if (data) {
                    self.currentCateGory = data.CateGory;
                    self.saveEntity.productID = data.ProductID;
                    self.value = [data.ProductClassfyID, data.ProductSubClassfyID];
                    if (self.value.length > 0) {
                        self.productCategory = "1";
                    }
                    else {
                        self.productCategory = "";
                    }
                    self.saveEntity.productTitle = data.ProductTitle;
                    self.saveEntity.sellPoints = data.SellPoints;
                    self.productImg = data.ProductImg.split(',');
                    if (self.productImg.length > 0) {
                        self.productImgStr = "1";
                    }
                    else {
                        self.productImgStr = "";
                    }
                    self.detailImg = data.DetailImg.split(',');
                    if (self.detailImg.length > 0) {
                        self.detailImgStr = "1";
                    }
                    else {
                        self.detailImgStr = "";
                    }
                    //如果类目不变该数据赋值
                    if (data.CateGory == self.cateGory) {
                        self.saveEntity.variety = data.Variety;
                        self.saveEntity.orginPlace = data.OrginPlace;
                        self.species = data.Species.toString();
                        self.speciesStr = data.Species.toString();
                        self.packgeWay = data.PackgeWay;
                        self.packgeWayStr = data.PackgeWay.toString();
                        self.storageMethod = data.StorageMethod;
                        self.storageMethodStr = data.StorageMethod.toString();
                    }
                    self.specification = JSON.parse(data.Specification);
                    self.isInnovation = data.IsInnovation;
                    self.isInnovationStr = data.IsInnovation.toString();
                    self.innovationType = data.InnovationType;
                    //如果类目不变该数据赋值
                    if (data.CateGory == self.cateGory) {
                        self.traceSourceInfo = JSON.parse(data.TraceSourceInfo);
                    }
                    self.inittraceSource();
                    self.deliveryTime = data.DeliveryTime;
                    self.deliveryTimeStr = data.DeliveryTime.toString();
                    data.Promise.split(",").forEach(function (item) {
                        self.promise.push(parseInt(item));
                    });
                    if (self.promise.length > 0) {
                        self.promiseStr = self.promise.toString();
                    }
                    else {
                        self.promiseStr = "";
                    }
                    // self.saveEntity.packgeWay = self.packgeWay;
                    // self.saveEntity.storageMethod = self.storageMethod;
                    // self.saveEntity.specification = JSON.stringify(self.specification)
                    // self.saveEntity.isInnovation = self.isInnovation;
                    // self.saveEntity.innovationType = parseInt(self.innovationType);
                    // self.saveEntity.traceSourceInfo = JSON.stringify(self.traceSourceInfo);
                    // self.saveEntity.DeliveryTime = self.deliveryTime;
                    // self.saveEntity.Promise = self.promise.toString();
                }
            };
            /*保存*/
            productinfo.prototype.save = function () {
                var self = productinfoself;
                if (!$(".m-ruralcommerce").validate()) {
                    return false;
                }
                var isEmpty = 1;
                self.traceSourceInfo.forEach(function (item) {
                    if (item.isChoose == 1) {
                        isEmpty = 2;
                    }
                });
                if (isEmpty == 1) {
                    Dialog.Alert("请至少选择一个溯源信息", 8);
                    return;
                }
                if (self.specification.length == 0) {
                    Dialog.Alert("请至少选择一个规格", 8);
                    return;
                }
                isEmpty = 2;
                //是否存在相同的规格类型
                var isSametype = 2;
                //每个规格类型下是否存在相同的参数
                var isSameName = 2;
                for (var i = 0; i < self.specification.length; i++) {
                    if (self.specification[i].parameters.length <= 0) {
                        isEmpty = 1;
                    }
                    var type = self.specification[i].type;
                    for (var j = (i + 1); j < self.specification.length; j++) {
                        var othertype = self.specification[j].type;
                        if (type == othertype) {
                            isSametype = 1;
                        }
                    }
                    // //然后判断里面的规格参数唯一
                    // for (var h = 0; h < self.specification[i].parameters.length; h++) {
                    //     var name = self.specification[i].parameters[h].name;
                    //     for (var k = (h+1); k < self.specification[i].parameters.length; k++) {
                    //         var othername = self.specification[i].parameters[k].name;
                    //             if(name==othername)
                    //             {
                    //                 isSameName=1;
                    //             }
                    //     }
                    // }
                }
                if (isEmpty == 1) {
                    Dialog.Alert("每个规格类型下必须要添加一个规格参数", 8);
                    return;
                }
                if (isSametype == 1) {
                    Dialog.Alert("存在相同的规格类型", 8);
                    return;
                }
                // if (isSameName == 1) {
                //     Dialog.Alert("每个规格类型下的规格参数不允许相同", 8);
                //     return;
                // }
                //判断必须要添加一个商品规格
                if (self.isSave) {
                    return;
                }
                self.saveEntity.productClassfyID = self.value[0];
                self.saveEntity.productSubClassfyID = self.value[1];
                self.saveEntity.productImg = self.productImg.toString();
                self.saveEntity.detailImg = self.detailImg.toString();
                self.saveEntity.species = self.species == '' ? 0 : parseInt(self.species);
                self.saveEntity.packgeWay = self.packgeWay;
                self.saveEntity.storageMethod = self.storageMethod;
                self.saveEntity.specification = JSON.stringify(self.specification);
                self.saveEntity.isInnovation = self.isInnovation;
                self.saveEntity.innovationType = self.innovationType == "" ? 0 : parseInt(self.innovationType);
                //把没有选择溯源数据清空
                self.traceSourceInfo.forEach(function (item) {
                    if (item.isChoose == 2) {
                        if (item.controltype == 1) {
                            item.text = '';
                        }
                        else if (item.controltype == 2) {
                            item.text = [];
                            item.textStr = '';
                        }
                        else if (item.controltype == 3) {
                            item.text = [];
                            item.textStr = '';
                        }
                        else if (item.controltype == 4) {
                            item.text = '';
                            item.textStr = '';
                        }
                    }
                });
                self.saveEntity.traceSourceInfo = JSON.stringify(self.traceSourceInfo);
                self.saveEntity.DeliveryTime = self.deliveryTime;
                self.saveEntity.Promise = self.promise.toString();
                self.action("/updateProductInfo/saveEntity");
            };
            productinfo.prototype.on_updateProductInfo = function (data) {
                var self = productinfoself;
                self.isSave = false;
                if (data.flag != 1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                Dialog.Alert("保存成功", 1);
                commonFunction.Delay1500(function () {
                    window.location.href = "../views/productlist.html";
                });
            };
            //添加参数
            productinfo.prototype.editAttrClick = function () {
                var self = productinfoself;
                self.hasAddAttr = true;
            };
            productinfo.prototype.blurAttrClick = function () {
                var self = productinfoself;
                self.hasAddAttr = false;
            };
            productinfo.prototype.focusAttrClick = function () {
                var self = productinfoself;
                self.attrText = "";
            };
            productinfo.prototype.handleChange = function (value) {
                // alert(1)
                var self = productinfoself;
                if (self.value.length > 0) {
                    self.productCategory = "1";
                }
                else {
                    self.productCategory = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidproductCategory"));
                });
            };
            //溯源信息
            productinfo.prototype.addClick = function () {
                Dialog.Iframe("溯源信息", 700, 400, 'addtraceability.html');
            };
            /**
             * 添加参数
             */
            productinfo.prototype.addParameter = function (index) {
                var self = productinfoself;
                if (self.specification[index].parameters.length >= 5) {
                    Dialog.Alert("最多添加5个参数", 8);
                    return;
                }
                self.specification[index].parameters.push({ name: '', isSave: 2, inventory: '100', price: '' });
                ap.ui.widget.Validate.RemoveAllTips();
            };
            /**
             * 添加参数
             * @param index
             * @param subindex
             */
            productinfo.prototype.saveParameters = function (index, subindex) {
                var self = productinfoself;
                if (!$('#parameter' + index + subindex).validate()) {
                    return false;
                }
                ap.ui.widget.Validate.RemoveAllTips();
                //判断当前是否有相同的参数
                //获取值
                var currentparameter = self.specification[index].parameters[subindex].name;
                var isSame = 2;
                self.specification[index].parameters.forEach(function (item, inx, array) {
                    if (item.isSave == 1 && inx != subindex && item.name == currentparameter) {
                        isSame = 1;
                    }
                });
                if (isSame == 1) {
                    layer.tips('存在相同参数', '#parameter' + index + subindex, {
                        tips: [1, '#F90'],
                        time: 2000 //2秒后自动关闭
                    });
                    return;
                }
                self.specification[index].parameters[subindex].isSave = 1;
            };
            /**
             * 移除参数
             * @param index
             * @param subindex
             */
            productinfo.prototype.removeParameter = function (index, subindex) {
                var self = productinfoself;
                self.specification[index].parameters.splice(subindex, 1);
            };
            productinfo.prototype.removeSpecification = function (index) {
                var self = productinfoself;
                self.specification.splice(index, 1);
                ap.ui.widget.Validate.RemoveAllTips();
            };
            /**
             * 获取有效参数
             * @param index
             */
            productinfo.prototype.getSaveParametersLength = function (index) {
                var self = productinfoself;
                var length = 0;
                self.specification[index].parameters.forEach(function (item) {
                    if (item.isSave == 1) {
                        length++;
                    }
                });
                return length;
            };
            productinfo.prototype.addSpecification = function () {
                var self = productinfoself;
                if (self.specification.length >= 3) {
                    Dialog.Alert("最多添加3个规格类型", 8);
                    return;
                }
                self.specification.push({ type: "", parameters: [] });
                ap.ui.widget.Validate.RemoveAllTips();
            };
            /**
             * 选择包装方式
             * @param packgeWay
             */
            productinfo.prototype.changePackgeWay = function (packgeWay) {
                var self = productinfoself;
                self.packgeWay = packgeWay;
                self.packgeWayStr = packgeWay.toString();
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidpackgeWay"));
                });
            };
            productinfo.prototype.changeStorageMethod = function (storageMethod) {
                var self = productinfoself;
                self.storageMethod = storageMethod;
                self.storageMethodStr = storageMethod.toString();
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidstorageMethod"));
                });
            };
            /**
             * 初始化上传图片
             */
            productinfo.prototype.bindUpload = function (id, traceSourceInfoindex) {
                var self = productinfoself;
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
                    if (id == "ImgUploadProductImg") {
                        self.productImg.push(response.NewFileName);
                        if (self.productImg.length > 0) {
                            self.productImgStr = "1";
                        }
                        else {
                            self.productImgStr = "";
                        }
                        //document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                        // Vue.nextTick(function () {
                        //     ap.ui.widget.Validate.validInput(document.querySelector("#hidProductImg"));
                        // });
                        ap.ui.widget.Validate.RemoveAllTips();
                    }
                    if (id == "ImgUploadProductDetailImg") {
                        self.detailImg.push(response.NewFileName);
                        if (self.detailImg.length > 0) {
                            self.detailImgStr = "1";
                        }
                        else {
                            self.detailImgStr = "";
                        }
                        //document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                        // Vue.nextTick(function () {
                        //     ap.ui.widget.Validate.validInput(document.querySelector("#hidProductDetailImg"));
                        // });
                        ap.ui.widget.Validate.RemoveAllTips();
                    }
                    if (traceSourceInfoindex) {
                        self.traceSourceInfo[traceSourceInfoindex].text.push(response.NewFileName);
                        if (self.traceSourceInfo[traceSourceInfoindex].text.length > 0) {
                            self.traceSourceInfo[traceSourceInfoindex].textStr = "1";
                        }
                        else {
                            self.traceSourceInfo[traceSourceInfoindex].textStr = "";
                        }
                        //document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                        // Vue.nextTick(function () {
                        //     ap.ui.widget.Validate.validInput(document.querySelector("#hidtraceSourceImg" + traceSourceInfoindex));
                        // });
                        ap.ui.widget.Validate.RemoveAllTips();
                    }
                }, function () { }, null, function () { }, function () { });
            };
            /*初始化上传图片*/
            productinfo.prototype.bindUploadVideo = function (id, traceSourceInfoindex) {
                var self = productinfoself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVideoSpecial(id, "imageButton.html", function (file, response, images) {
                    //self.saveEntity.VideoUrl = self.VideoReadUrl + response.NewFileName;
                    var video = new AllPass.Widget.Video();
                    video.getVideoInfoUrl = self.VideoReadInfo + response.NewFileName;
                    video.OnSuccess = function (data) {
                        //封面图片地址
                        self.traceSourceInfo[traceSourceInfoindex].text = response.NewFileName;
                        //self.traceSourceInfo[traceSourceInfoindex].textStr = response.NewFileName
                        document.getElementById(id).className = 'm-adpic u-small has_up';
                        Vue.nextTick(function () {
                            ap.ui.widget.Validate.validInput(document.querySelector("#hidtraceSourceVideo" + traceSourceInfoindex));
                        });
                    };
                    video.getVideoInfo();
                }, function () { }, null, function () {
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                });
            };
            productinfo.prototype.changeSpecies = function () {
                var self = productinfoself;
                self.speciesStr = "1";
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidspecies"));
                });
            };
            productinfo.prototype.changeInnovationType = function () {
                var self = productinfoself;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidInnovationType"));
                });
            };
            productinfo.prototype.changeIsInnovation = function (isInnovation) {
                var self = productinfoself;
                if (self.isInnovation == isInnovation) {
                    return;
                }
                if (isInnovation == 1) {
                    self.innovationType = '';
                }
                ap.ui.widget.Validate.RemoveAllTips();
                self.isInnovation = isInnovation;
                self.isInnovationStr = isInnovation.toString();
            };
            productinfo.prototype.changeDeliveryTime = function (deliveryTime) {
                var self = productinfoself;
                self.deliveryTime = deliveryTime;
                self.deliveryTimeStr = deliveryTime.toString();
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hiddeliveryTime"));
                });
            };
            productinfo.prototype.checkPromise = function (promise) {
                var self = productinfoself;
                if (!self.isCheckPromise(promise)) {
                    self.promise.push(promise);
                }
                else {
                    var index = self.promise.indexOf(promise);
                    self.promise.splice(index, 1);
                }
                if (self.promise.length > 0) {
                    self.promiseStr = self.promise.toString();
                }
                else {
                    self.promiseStr = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidpromise"));
                });
            };
            productinfo.prototype.isCheckPromise = function (promise) {
                var self = productinfoself;
                if (self.promise.indexOf(promise) > -1) {
                    return true;
                }
                else {
                    return false;
                }
            };
            productinfo.prototype.changepicker = function (index) {
                var self = productinfoself;
                if (self.traceSourceInfo[index].text.length > 0) {
                    self.traceSourceInfo[index].textStr = "1";
                }
                else {
                    self.traceSourceInfo[index].textStr = "";
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidtrace" + index));
                });
            };
            productinfo.prototype.goBack = function () {
                var self = productinfoself;
                if (self.productID) {
                    window.location.href = "../views/productpublish.html?productID" + self.productID + "&cateGory=" + self.cateGory + "&subCateGory=" + self.subCateGory;
                }
                else {
                    window.location.href = "../views/productpublish.html?cateGory=" + self.cateGory + "&subCateGory=" + self.subCateGory;
                }
            };
            /**
             * 设置溯源信息
             */
            productinfo.prototype.settraceability = function (list) {
                var self = productinfoself;
                self.traceSourceInfo = [];
                list.forEach(function (item) {
                    item.data.forEach(function (subitem) {
                        self.traceSourceInfo.push(subitem);
                    });
                });
                //self.traceSourceInfo=JSON.parse(JSON.stringify(self.traceSourceInfo));
                self.inittraceSource();
                ap.ui.widget.Validate.RemoveAllTips();
            };
            productinfo.prototype.inittraceSource = function () {
                var self = productinfoself;
                self.traceSourceInfo.forEach(function (item, index, array) {
                    if (item.isChoose == 1) {
                        if (item.controltype == 3) {
                            Vue.nextTick(function () {
                                self.bindUpload("traceSourceImg" + index, index);
                            });
                        }
                        if (item.controltype == 4) {
                            Vue.nextTick(function () {
                                self.bindUploadVideo("traceSourceVideo" + index, index);
                            });
                        }
                    }
                });
            };
            productinfo.prototype.removeproductImg = function (index) {
                var self = productinfoself;
                self.productImg.splice(index, 1);
                if (self.productImg.length > 0) {
                    self.productImgStr = "1";
                }
                else {
                    self.productImgStr = "";
                }
                //document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidProductImg"));
                });
            };
            productinfo.prototype.removedetailImg = function (index) {
                var self = productinfoself;
                self.detailImg.splice(index, 1);
                if (self.detailImg.length > 0) {
                    self.detailImgStr = "1";
                }
                else {
                    self.detailImgStr = "";
                }
                //document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidProductDetailImg"));
                });
            };
            productinfo.prototype.removetraceSourceImage = function (index, subindex) {
                var self = productinfoself;
                self.traceSourceInfo[index].text.splice(subindex, 1);
                if (self.traceSourceInfo[index].text.length > 0) {
                    self.traceSourceInfo[index].textStr = "1";
                }
                else {
                    self.traceSourceInfo[index].textStr = "";
                }
                //document.getElementById("divImageBusinessLicense").className = 'uploader-box wbcover m-adpic u-small has_up';
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidtraceSourceImg" + index));
                });
            };
            /**
             * 视频预览
             */
            productinfo.prototype.previewClick = function (index) {
                var self = productinfoself;
                if (self.traceSourceInfo[index].text != '')
                    Dialog.Iframe("预览视频", 800, 600, "../../newmedia/views/previewvideo.html?videourl=" + self.traceSourceInfo[index].text);
                else
                    Dialog.Alert("视频未上传,请先上传视频！", -1);
            };
            /**
             * 删除视频
             */
            productinfo.prototype.delVideo = function (traceSourceInfoindex) {
                var self = productinfoself;
                Dialog.Confirm('提示', 300, 100, '确定删除视频？', '取消', '确定', function () { }, function () {
                    self.traceSourceInfo[traceSourceInfoindex].text = "";
                    document.getElementById('traceSourceVideo' + traceSourceInfoindex).className = '';
                }, 8);
            };
            return productinfo;
        }(ap.core.page));
        ruralcommerce.productinfo = productinfo;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var productinfoself = new allpasshve.ruralcommerce.productinfo("../workers/productbll.js");
