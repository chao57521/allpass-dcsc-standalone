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
** 创建人:   刘淑
** 创建日期: 2022年08月24日 13时36分
** 描 述:    商品描述模板设计
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var exam;
    (function (exam) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var templatedesign = /** @class */ (function (_super) {
            __extends(templatedesign, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function templatedesign(businessName) {
                var _this = _super.call(this, businessName) || this;
                //模块
                _this.designType = 1;
                _this.subDesignType = 0;
                //按钮名称
                _this.btnSaveName = "确定并下一模块";
                //上传图片
                _this.imageUploadFile = "";
                //是否保存
                _this.isSave = true;
                _this.isNewUpload = false;
                _this.isMessageTips = true;
                //商品信息管理
                _this.goodsTitle = "";
                _this.coupDiscount = "";
                //使用条件
                _this.fullDiscount = 0;
                //满减满额
                //折扣金额条件：1.打 2.满
                _this.coponFullAmount = "";
                _this.couponUseAmount = "";
                _this.couponBeginTime = "";
                _this.couponEndTime = "";
                _this.promotionImageInfo = "";
                //=================商品信息管理====================
                //商品信息
                _this.commodityDescriptionList = [];
                //装修
                _this.designDescriptionList = [];
                //装修商品标题
                _this.designTitle = "";
                //商品图片
                _this.commodityImageUrl = "";
                //是否显示装修模块中显示商品信息管理
                _this.isDesignCommdity = false;
                //=================商品促销模块管理=================
                //图片
                _this.promotionImage = "";
                _this.promotionWidth = 0;
                //促销活动类别
                _this.promotionTypeList = [];
                _this.promotionType = 1;
                //=========优惠券=========
                _this.couponInfo = {
                    FileName: ""
                };
                _this.couponTime = [];
                //优惠券样式
                _this.couponStyle = 0;
                //优惠券金额
                _this.couponAmount = "";
                //使用条件
                _this.coponUseType = "";
                //满减金额
                _this.fullAmount = "";
                //========限时折扣========
                _this.disCountInfo = {
                    FileName: ""
                };
                _this.disCountTime = [];
                //折扣金额条件：1.打 2.满
                _this.discountCondition = 1;
                //折扣/元
                _this.discount = "";
                //使用条件
                _this.disCountUseType = "";
                //单人限购件数
                _this.limitNum = "";
                //折扣金额单位
                _this.discountUnit = "折";
                //========满减========
                _this.reduceCouponInfo = {
                    FileName: ""
                };
                _this.reduceFullTime = [];
                //使用条件
                _this.fullCondition = "";
                //满
                _this.reduceCouponAmount = "";
                //减
                _this.reduceDiscountAmount = "";
                //满
                _this.discountCouponAmount = "";
                //减
                _this.discountDiscountAmount = "";
                //=================详情展示模块管理=================
                //尺寸选择：1.750px*950px  2.1920px*700px
                // private sizeType: string = "";
                //品牌名称
                _this.brandName = "";
                //商品名称
                _this.goodsName = "";
                //详情图片
                _this.detailImageInfo = "";
                //图片
                _this.detailImage = "";
                //=================细节展示模块管理=================
                _this.digitalShowEntity = {
                    StyleType: 0,
                    DisplayStrategy: 0,
                    ShowContent: "",
                    DigitalShowImageInfo: "",
                    DigitalShowImage: ""
                };
                _this.digitalShowInfoList = [
                    {
                        StyleType: 0,
                        DisplayStrategy: 0,
                        ShowContent: "",
                        DigitalShowImageInfo: "",
                        DigitalShowImage: ""
                    }
                ];
                // this.digitalShowInfoList.push(this.digitalShowEntity);
                //展示策略列表
                _this.showStrategyList = [];
                _this.digitalIndex = 0;
                _this.styleType = 0;
                _this.displayStrategy = "";
                _this.showStrategy = "";
                _this.digitalShowImageInfo = "";
                _this.digitalImage = "";
                //==================购物辅助模块管理=================
                _this.auxiliaryContentList = [];
                //辅助内容
                _this.auxiliaryContent = "";
                //图片设计
                _this.auxiliaryImageInfo = "";
                _this.auxiliaryImage = "";
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID
                };
                _this.saveEntity = {
                    PromotionImageInfo: ""
                };
                /**
                 * 模块保存实体
                 */
                _this.saveModuleEntity = {
                    ModuleName: ap.common.commonenum.CommodityDescribeFunctionName.商品信息管理,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.uploadFile = {
                    url: "",
                    type: "1",
                    height: 0,
                    width: 0,
                    moduleType: 0
                };
                //头像
                _this.photoUrl = "";
                //图片路径
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.imgReadUrl = acbbBasicConfig.GetPluginValueImg("imgread");
                _this.IsOnline = acbbBasicConfig.GetValue("isonline");
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            templatedesign.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /**
             * 初始化静态数据
             */
            templatedesign.prototype.renderData = function () {
                var self = templatedesignself;
                self.rightsidebar.taskSort = ap.common.commonenum.CommoditydescribeTaskName.商品描述模板设计;
                self.promotionTypeList = commonFunction.enumArrayValue(ap.common.commonenum.PromotionType, "", 0);
                self.showStrategyList = commonFunction.enumToOptions(ap.common.commonenum.ShowStrategy, "请选择");
                self.auxiliaryContentList = commonFunction.enumArrayValue(ap.common.commonenum.AuxiliaryContent, "", 0);
                for (var i = 0; i < 3; i++) {
                    self.digitalShowInfoList.push({
                        StyleType: 0,
                        DisplayStrategy: 0,
                        ShowContent: "",
                        DigitalShowImageInfo: "",
                        DigitalShowImage: ""
                    });
                }
                self.action("/getCommodityDescription/" + loginEntity.taskDataID);
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            templatedesign.prototype.initAtComplete = function () {
                var self = templatedesignself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            templatedesign.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             */
            templatedesign.prototype.on_getDescriptionTemplateInfoByUser = function (data) {
                var self = templatedesignself;
                if (data != null && data != "") {
                    if (data.GoodsTitle != "" && data.GoodsTitle != null) {
                        self.goodsTitle = data.GoodsTitle;
                        self.isDesignCommdity = true;
                        self.designTitle = self.goodsTitle;
                    }
                    //商品促销模块管理
                    self.promotionType = data.PromotionType == 0 ? ap.common.commonenum.PromotionType.优惠券 : data.PromotionType;
                    if (self.promotionType == ap.common.commonenum.PromotionType.优惠券) {
                        if (data.CouponInfo != null && data.CouponInfo != "") {
                            self.couponInfo = JSON.parse(data.CouponInfo);
                            self.promotionImage = self.couponInfo.FileName;
                            self.promotionWidth = self.couponInfo.Width;
                            self.couponStyle = self.couponInfo.CouponStyle;
                            self.couponAmount = self.couponInfo.CouponAmount;
                            self.coponUseType = self.couponInfo.CouponUseType;
                            if (self.coponUseType == "2") {
                                self.fullAmount = self.couponInfo.FullReduceAmout;
                            }
                            self.couponTime.push(commonFunction.dateparse(self.couponInfo.CouponBeginTime));
                            self.couponTime.push(commonFunction.dateparse(self.couponInfo.CouponEndTime));
                            //   self.couponInfo.FileName = self.couponInfo.FileName;
                        }
                    }
                    else if (self.promotionType == ap.common.commonenum.PromotionType.限时折扣) {
                        self.disCountInfo = JSON.parse(data.DiscountInfo);
                        self.promotionImage = self.disCountInfo.FileName;
                        self.promotionWidth = self.disCountInfo.Width;
                        self.discountCondition = self.disCountInfo.DiscountAmountType;
                        self.discount = self.disCountInfo.DiscountAmount;
                        self.disCountUseType = (self.disCountInfo.CouponUseType == 0 ? "" : self.disCountInfo.CouponUseType);
                        if (self.disCountInfo.CouponUseType == 1) {
                            self.limitNum = "";
                        }
                        else {
                            self.limitNum = self.disCountInfo.PurchasAmount;
                        }
                        if (self.discountCondition == ap.common.commonenum.DiscountCondition.打) {
                            self.discountUnit = "折";
                        }
                        else {
                            self.discountUnit = "元";
                        }
                        //  self.disCountInfo.FileName = self.promotionImage;
                        self.disCountTime.push(commonFunction.dateparse(self.disCountInfo.CouponBeginTime));
                        self.disCountTime.push(commonFunction.dateparse(self.disCountInfo.CouponEndTime));
                    }
                    else if (self.promotionType == ap.common.commonenum.PromotionType.满减) {
                        self.reduceCouponInfo = JSON.parse(data.FullRedureInfo);
                        self.fullCondition = self.reduceCouponInfo.CouponUseType;
                        self.promotionImage = self.reduceCouponInfo.FileName;
                        self.promotionWidth = self.reduceCouponInfo.Width;
                        if (parseInt(self.fullCondition) == ap.common.commonenum.DiscountCondition.打) {
                            self.discountCouponAmount = self.reduceCouponInfo.FullAmount;
                            self.discountDiscountAmount = self.reduceCouponInfo.ReduceDiscount;
                        }
                        else {
                            self.reduceCouponAmount = self.reduceCouponInfo.FullAmount;
                            self.reduceDiscountAmount = self.reduceCouponInfo.ReduceDiscount;
                        }
                        //  self.reduceCouponInfo.FileName = self.promotionImage;
                        self.reduceFullTime.push(commonFunction.dateparse(self.reduceCouponInfo.CouponBeginTime));
                        self.reduceFullTime.push(commonFunction.dateparse(self.reduceCouponInfo.CouponEndTime));
                    }
                    //详情展示模块管理
                    // self.sizeType = (data.SizeType == 0 ? "" : data.SizeType);
                    self.brandName = data.BrandName == null ? "" : data.BrandName;
                    self.goodsName = data.GoodsName == null ? "" : data.GoodsName;
                    self.detailImageInfo = data.DetailImageInfo;
                    if (self.detailImageInfo != "" && self.detailImageInfo != null) {
                        self.detailImage = JSON.parse(self.detailImageInfo).FileName;
                    }
                    //细节展示模块管理
                    if (data.DigitalShowInfo != null && data.DigitalShowInfo != "") {
                        self.digitalShowInfoList = JSON.parse(data.DigitalShowInfo);
                    }
                    //购物辅助模块管理
                    self.auxiliaryContent = data.AuxiliaryContent == null ? "" : data.AuxiliaryContent + ",";
                    self.auxiliaryImageInfo = data.AuxiliaryImageInfo;
                    if (self.auxiliaryImageInfo != "" && self.auxiliaryImageInfo != null) {
                        self.auxiliaryImage = JSON.parse(self.auxiliaryImageInfo).FileName;
                    }
                }
            };
            /**
             * 查询商品基础信息回调
             * @param data
             */
            templatedesign.prototype.on_getCommodityDescription = function (data) {
                var self = templatedesignself;
                if (data != null && data != "") {
                    self.commodityDescriptionList = JSON.parse(data.CommodityDescription);
                    self.designDescriptionList = JSON.parse(data.ShortDescription);
                    self.commodityImageUrl = data.ImageUrl;
                }
                self.action("/getDescriptionTemplateInfoByUser/searchEntity");
            };
            /**
             * 绑定重新上传样式
             * @param id 上传控件id
             * @param fileName 文件名称
             */
            templatedesign.prototype.bindIsReUpload = function (id, fileName) {
                if (fileName != "") {
                    Vue.nextTick(function () {
                        document.getElementById(id).className = 'm-adpic u-small has_up';
                    });
                }
            };
            /**
             * 切换描述模板
             * @param index
             */
            templatedesign.prototype.btnDesign = function (index, arrIndex) {
                var self = templatedesignself;
                try {
                    commonFunction.removeAllDomTips();
                }
                catch (e) {
                }
                self.designType = index;
                self.subDesignType = arrIndex;
                self.saveModuleEntity.ModuleName = index;
                self.bindUpload("ImgCommodity", index);
                switch (index) {
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品信息管理:
                        self.btnSaveName = "确定并下一模块";
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品促销模块:
                        self.btnSaveName = "确定并下一模块";
                        // if (self.promotionType == ap.common.commonenum.PromotionType.优惠券) {
                        //     self.imageUploadFile = self.couponInfo.FileName;
                        // } else if (self.promotionType == ap.common.commonenum.PromotionType.限时折扣) {
                        //     self.imageUploadFile = self.disCountInfo.FileName;
                        // } else if (self.promotionType == ap.common.commonenum.PromotionType.满减) {
                        //     self.imageUploadFile = self.reduceCouponInfo.FileName;
                        // }
                        self.imageUploadFile = self.promotionImage;
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品详情展示模块:
                        self.imageUploadFile = self.detailImage;
                        self.btnSaveName = "确定并下一模块";
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块:
                        self.btnSaveName = "确定并下一模块";
                        self.digitalIndex = arrIndex;
                        self.styleType = self.digitalShowInfoList[self.digitalIndex].StyleType;
                        var displayStrategy = self.digitalShowInfoList[self.digitalIndex].DisplayStrategy;
                        if (displayStrategy == 0 || displayStrategy == null) {
                            self.displayStrategy = "";
                        }
                        else {
                            self.displayStrategy = parseInt(self.digitalShowInfoList[self.digitalIndex].DisplayStrategy);
                        }
                        self.showStrategy = self.digitalShowInfoList[self.digitalIndex].ShowContent;
                        self.digitalImage = self.digitalShowInfoList[self.digitalIndex].DigitalShowImage;
                        self.imageUploadFile = self.digitalImage;
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.购物辅助模块:
                        self.imageUploadFile = self.auxiliaryImage;
                        self.btnSaveName = "确定";
                        break;
                }
                if (self.imageUploadFile != "" && self.imageUploadFile != null) {
                    document.getElementById("ImgCommodity").className = 'm-adpic u-small has_up';
                }
            };
            /**
             *保存
             */
            templatedesign.prototype.btnSave = function () {
                var self = templatedesignself;
                switch (self.designType) {
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品信息管理:
                        self.btnCommodity();
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品促销模块:
                        self.btnSaveCommodityPromotion();
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品详情展示模块:
                        self.btnCommodityShow();
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块:
                        self.btnCommodityDetail();
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.购物辅助模块:
                        self.btnCommodityAuxiliary();
                        break;
                }
            };
            /**
             * 保存商品信息管理
             */
            templatedesign.prototype.btnCommodity = function () {
                var self = templatedesignself;
                if (!$("#Commodity").validate()) {
                    return;
                }
                self.saveModuleEntity.DescriptionInfo = JSON.stringify({
                    GoodsTitle: self.goodsTitle
                });
                self.designTitle = self.goodsTitle;
                self.isDesignCommdity = true;
                if (self.isSave) {
                    self.isSave = false;
                    self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
                }
            };
            /**
             * 清除优惠券
             */
            templatedesign.prototype.clearCoupon = function () {
                var self = templatedesignself;
                self.couponTime = [];
                //优惠券样式
                self.couponStyle = 0;
                //优惠券金额
                self.couponAmount = "";
                //使用条件
                self.coponUseType = "";
                //满减金额
                self.fullAmount = "";
                self.couponInfo.CouponBeginTime = "";
                self.couponInfo.CouponEndTime = "";
            };
            /**
             * 清除限时折扣
             */
            templatedesign.prototype.clearDiscount = function () {
                var self = templatedesignself;
                self.disCountTime = [];
                //折扣金额条件：1.打 2.满
                self.discountCondition = 1;
                //折扣/元
                self.discount = "";
                //使用条件
                self.disCountUseType = "";
                //单人限购件数
                self.limitNum = "";
                //折扣金额单位
                self.discountUnit = "折";
            };
            /**
             * 清除限时折扣
             */
            templatedesign.prototype.clearFullReduce = function () {
                var self = templatedesignself;
                self.reduceFullTime = [];
                //使用条件
                self.fullCondition = "";
                //满
                self.reduceCouponAmount = "";
                //减
                self.reduceDiscountAmount = "";
                //满
                self.discountCouponAmount = "";
                //减
                self.discountDiscountAmount = "";
            };
            /**
             * 保存商品促销模块管理
             */
            templatedesign.prototype.btnSaveCommodityPromotion = function () {
                var self = templatedesignself;
                var isValidate = true;
                if (!$("#CommodityPromotion").validate()) {
                    isValidate = false;
                }
                if (!$("#divImage").validate()) {
                    isValidate = false;
                }
                if (isValidate) {
                    var descriptionInfo = {
                        PromotionType: self.promotionType
                    };
                    if (self.promotionType == ap.common.commonenum.PromotionType.优惠券) {
                        if (self.couponStyle <= 0) {
                            Dialog.Alert("请选择优惠券样式", 8);
                            return;
                        }
                        //优惠券样式
                        self.couponInfo.CouponStyle = self.couponStyle;
                        //优惠券金额
                        self.couponInfo.CouponAmount = parseInt(self.couponAmount);
                        //使用条件
                        self.couponInfo.CouponUseType = self.coponUseType;
                        //优惠券满金额
                        if (self.couponInfo.CouponUseType == 2) {
                            self.couponInfo.FullReduceAmout = parseInt(self.fullAmount);
                        }
                        else {
                            self.couponInfo.FullReduceAmout = 0;
                            self.fullAmount = "";
                        }
                        //促销活动类别
                        self.couponInfo.PromotionType = self.promotionType;
                        //有效期
                        if (self.couponTime.length <= 0) {
                            Dialog.Alert("请选择时间", 8);
                            return;
                        }
                        ;
                        self.couponInfo.FileName = self.promotionImage;
                        self.couponInfo.Width = self.promotionWidth;
                        self.couponInfo.CouponBeginTime = commonFunction.dateToReplyAll(self.couponTime[0]);
                        self.couponInfo.CouponEndTime = commonFunction.dateToReplyAll(self.couponTime[1]);
                        self.saveModuleEntity.DescriptionInfo = JSON.stringify(self.couponInfo);
                        self.clearDiscount();
                        self.clearFullReduce();
                    }
                    else if (self.promotionType == ap.common.commonenum.PromotionType.限时折扣) {
                        //折扣类型
                        self.disCountInfo.DiscountAmountType = self.discountCondition;
                        //折扣/金额
                        self.disCountInfo.DiscountAmount = self.discount;
                        //使用条件
                        self.disCountInfo.CouponUseType = self.disCountUseType;
                        //单人限购件数
                        if (self.disCountInfo.CouponUseType == 1) {
                            self.disCountInfo.PurchasAmount = 0;
                        }
                        else {
                            self.disCountInfo.PurchasAmount = self.limitNum;
                        }
                        //促销活动类别
                        self.disCountInfo.PromotionType = self.promotionType;
                        //有效期
                        if (self.disCountTime.length <= 0) {
                            Dialog.Alert("请选择时间", 8);
                            return;
                        }
                        ;
                        self.disCountInfo.FileName = self.promotionImage;
                        self.disCountInfo.Width = self.promotionWidth;
                        self.disCountInfo.CouponBeginTime = commonFunction.dateToReplyAll(self.disCountTime[0]);
                        self.disCountInfo.CouponEndTime = commonFunction.dateToReplyAll(self.disCountTime[1]);
                        self.saveModuleEntity.DescriptionInfo = JSON.stringify(self.disCountInfo);
                        self.clearCoupon();
                        self.clearFullReduce();
                    }
                    else if (self.promotionType == ap.common.commonenum.PromotionType.满减) {
                        if (parseInt(self.fullCondition) <= 0 || self.fullCondition == "") {
                            Dialog.Alert("请选择使用条件", 8);
                            return;
                        }
                        //折扣类型
                        self.reduceCouponInfo.CouponUseType = parseInt(self.fullCondition);
                        //促销活动类别
                        self.reduceCouponInfo.PromotionType = self.promotionType;
                        if (parseInt(self.fullCondition) == ap.common.commonenum.DiscountCondition.打) {
                            //满额
                            self.reduceCouponInfo.FullAmount = parseInt(self.discountCouponAmount);
                            //减额/折扣
                            self.reduceCouponInfo.ReduceDiscount = parseInt(self.discountDiscountAmount);
                        }
                        else {
                            //满额
                            self.reduceCouponInfo.FullAmount = parseInt(self.reduceCouponAmount);
                            //减额/折扣
                            self.reduceCouponInfo.ReduceDiscount = parseInt(self.reduceDiscountAmount);
                        }
                        //有效期
                        if (self.reduceFullTime.length <= 0) {
                            Dialog.Alert("请选择时间", 8);
                            return;
                        }
                        ;
                        self.reduceCouponInfo.FileName = self.promotionImage;
                        self.reduceCouponInfo.Width = self.promotionWidth;
                        self.reduceCouponInfo.CouponBeginTime = commonFunction.dateToReplyAll(self.reduceFullTime[0]);
                        self.reduceCouponInfo.CouponEndTime = commonFunction.dateToReplyAll(self.reduceFullTime[1]);
                        self.saveModuleEntity.DescriptionInfo = JSON.stringify(self.reduceCouponInfo);
                        self.clearDiscount();
                        self.clearCoupon();
                    }
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
                    }
                }
            };
            /**
             * 保存详情展示模块管理
             */
            templatedesign.prototype.btnCommodityShow = function () {
                var self = templatedesignself;
                var isValidate = true;
                if (!$("#CommodityShow").validate()) {
                    isValidate = false;
                }
                if (!$("#divImage").validate()) {
                    isValidate = false;
                }
                if (isValidate) {
                    self.saveModuleEntity.DescriptionInfo = JSON.stringify({
                        //  SizeType: self.sizeType,
                        BrandName: self.brandName,
                        GoodsName: self.goodsName,
                        DetailImageInfo: self.detailImageInfo
                    });
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
                    }
                }
            };
            /**
             * 保存细节展示模块管理
             */
            templatedesign.prototype.btnCommodityDetail = function () {
                var self = templatedesignself;
                var isValidate = true;
                if (self.digitalShowInfoList[self.digitalIndex].StyleType <= 0) {
                    Dialog.Alert("请选择展示样式", 8);
                    return;
                }
                if (!$("#CommodityDetail").validate()) {
                    isValidate = false;
                }
                if (!$("#divImage").validate()) {
                    isValidate = false;
                }
                if (isValidate) {
                    self.saveModuleEntity.DescriptionInfo = JSON.stringify(self.digitalShowInfoList);
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
                    }
                }
            };
            /**
             * 保存购物辅助模块管理
             */
            templatedesign.prototype.btnCommodityAuxiliary = function () {
                var self = templatedesignself;
                var isValidate = true;
                if (!$("#CommodityAuxiliary").validate()) {
                    isValidate = false;
                }
                if (!$("#divImage").validate()) {
                    isValidate = false;
                }
                if (isValidate) {
                    self.saveModuleEntity.DescriptionInfo = JSON.stringify({
                        AuxiliaryContent: self.auxiliaryContent,
                        AuxiliaryImageInfo: self.auxiliaryImageInfo
                    });
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
                    }
                }
            };
            /**
             * 保存回调
             * @param data 返回结果
             */
            templatedesign.prototype.on_updateDescriptionTemplateInfo = function (data) {
                var self = templatedesignself;
                self.isSave = true;
                if (self.isMessageTips) {
                    if (data.flag > 0) {
                        Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                        setTimeout(function () {
                            if (self.btnSaveName == "确定并下一模块") {
                                if (self.designType == ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块) {
                                    if ((self.subDesignType + 1) == self.digitalShowInfoList.length) {
                                        self.btnDesign(self.designType + 1, 0);
                                    }
                                    else {
                                        self.btnDesign(self.designType, self.subDesignType + 1);
                                    }
                                }
                                else {
                                    self.btnDesign(self.designType + 1, 0);
                                }
                                ;
                            }
                        }, 1000);
                    }
                    else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                        Dialog.Alert(data.ErrorMessage, 5);
                    }
                    else {
                        Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                    }
                }
                else {
                    self.isMessageTips = true;
                }
            };
            /**
             * 辅助内容选择
             * @param value 选中的内容项
             */
            templatedesign.prototype.btnAuxiliaryContent = function (value) {
                var self = templatedesignself;
                self.auxiliaryContent = commonFunction.getMultipleChoiceResult(self.auxiliaryContent, value);
                Vue.nextTick(function () {
                    $("#hidAuxiliaryContent").validate();
                });
            };
            /**
             * 初始化上传图片
             */
            templatedesign.prototype.bindUpload = function (id, type) {
                var self = this;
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
                    if (self.IsOnline) {
                        self.uploadFile.url = self.imgReadUrl + response.NewFileName;
                        self.uploadFile.height = height;
                        self.uploadFile.width = width;
                        self.uploadFile.moduleType = type;
                        self.action("/uploadFileToOss/uploadFile");
                    }
                    else {
                        var tempArr = {
                            Height: height,
                            Width: width,
                            FileName: response.NewFileName
                        };
                        switch (type) {
                            case ap.common.commonenum.CommodityDescribeFunctionName.商品促销模块:
                                self.promotionWidth = width;
                                self.promotionImage = response.NewFileName;
                                break;
                            case ap.common.commonenum.CommodityDescribeFunctionName.商品详情展示模块:
                                self.detailImageInfo = JSON.stringify(tempArr);
                                self.detailImage = response.NewFileName;
                                break;
                            case type = ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块:
                                self.digitalShowInfoList[self.digitalIndex].DigitalShowImageInfo = JSON.stringify(tempArr);
                                self.digitalShowInfoList[self.digitalIndex].DigitalShowImage = response.NewFileName;
                                break;
                            case type = ap.common.commonenum.CommodityDescribeFunctionName.购物辅助模块:
                                self.auxiliaryImageInfo = JSON.stringify(tempArr);
                                self.auxiliaryImage = response.NewFileName;
                                break;
                        }
                        self.imageUploadFile = response.NewFileName;
                        Vue.nextTick(function () {
                            $("#divImage").validate();
                            // hidCommodityAuxiliary
                        });
                    }
                    document.getElementById(id).className = 'm-adpic u-small has_up';
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 促销活动类别选择
             * @param key 选择的key值
             */
            templatedesign.prototype.btnPromotionType = function (key) {
                var self = templatedesignself;
                self.promotionType = key;
                commonFunction.removeAllDomTips();
            };
            /**
             * 优惠券样式选择
             * @param key 选择的key值
             */
            templatedesign.prototype.btnCouponStyle = function (key) {
                var self = templatedesignself;
                self.couponStyle = key;
            };
            /**
             * 使用条件选择
             * @param key 选择的key值
             */
            templatedesign.prototype.btnDiscountCondition = function (key) {
                var self = templatedesignself;
                if (self.promotionType == ap.common.commonenum.PromotionType.优惠券) {
                    self.coponUseType = key;
                    if (key == 1) {
                        self.fullAmount = "";
                        commonFunction.removeDomTipsByID("txtCoponFull");
                    }
                    Vue.nextTick(function () {
                        $("#hidCategory").validate();
                    });
                }
                else if (self.promotionType == ap.common.commonenum.PromotionType.限时折扣) {
                    self.disCountUseType = key;
                    if (key == 1) {
                        self.limitNum = "";
                        commonFunction.removeDomTipsByID("txtLimitNum");
                    }
                    Vue.nextTick(function () {
                        $("#hidCondtion").validate();
                    });
                }
                else if (self.promotionType == ap.common.commonenum.PromotionType.满减) {
                    self.fullCondition = key;
                    self.discountCouponAmount = "";
                    self.discountDiscountAmount = "";
                    self.reduceCouponAmount = "";
                    self.reduceDiscountAmount = "";
                    Vue.nextTick(function () {
                        commonFunction.removeAllDomTipsByID("divReduceFull", 1);
                    });
                }
            };
            /**
             * 限时折扣-折扣金额选择
             * @param $event 点击对象
             */
            templatedesign.prototype.btnDiscount = function ($event) {
                var self = templatedesignself;
                self.discountCondition = $event.currentTarget.value;
                if (self.discountCondition == ap.common.commonenum.DiscountCondition.打) {
                    self.discountUnit = "折";
                }
                else {
                    self.discountUnit = "元";
                }
            };
            /**
             * 下拉框点击
             * @param index 下拉框选中的值
             */
            templatedesign.prototype.btnResultComment = function (index) {
            };
            /**
             * 详情展示模块管理-详情尺寸
             * @param index 选择的key值
             */
            templatedesign.prototype.btnSizeType = function (index) {
                var self = templatedesignself;
                // self.sizeType = index;
                Vue.nextTick(function () {
                    $("#hidSzieType").validate();
                });
            };
            /**
             * 细节展示模块管理-展示样式
             * @param index 选择的key值
             */
            templatedesign.prototype.btnStyleType = function (index) {
                var self = templatedesignself;
                self.digitalShowInfoList[self.digitalIndex].StyleType = index;
            };
            /**
             * 细节展示模块管理-展示策略下拉框选择
             */
            templatedesign.prototype.btnShowStrategy = function ($event) {
                var self = templatedesignself;
                for (var i = 0; i < $event.currentTarget.options.length; i++) {
                    if ($event.currentTarget.options[i].selected) {
                        if ($event.currentTarget.options[i].value == "0") {
                            self.digitalShowInfoList[self.digitalIndex].DisplayStrategy = 0;
                            self.displayStrategy = "";
                        }
                        else {
                            self.digitalShowInfoList[self.digitalIndex].DisplayStrategy = $event.currentTarget.options[i].value;
                            self.displayStrategy = $event.currentTarget.options[i].value;
                        }
                        Vue.nextTick(function () {
                            $("#hidShowStrategy").validate();
                        });
                        break;
                    }
                }
            };
            /**
             * 添加新的细节展示图请点击
             */
            templatedesign.prototype.btnNewDigital = function () {
                var self = templatedesignself;
                if (self.digitalShowInfoList.length >= 6) {
                }
                else {
                    self.digitalShowInfoList.push({
                        StyleType: 0,
                        DisplayStrategy: 0,
                        ShowContent: "",
                        DigitalShowImageInfo: "",
                        DigitalShowImage: ""
                    });
                }
                self.saveModuleEntity.ModuleName = ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块;
                self.saveModuleEntity.DescriptionInfo = JSON.stringify(self.digitalShowInfoList);
                self.isMessageTips = false;
                self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
            };
            /**
             * 操作数组
             * @param index1 要移动数组的下标
             * @param index2 被替换数组的下标
             */
            templatedesign.prototype.swapItems = function (index1, index2) {
                var self = templatedesignself;
                self.digitalShowInfoList[index1] = self.digitalShowInfoList.splice(index2, 1, self.digitalShowInfoList[index1])[0];
                return self.digitalShowInfoList;
            };
            /**
             * 上移
             * @param index 数组索引
             */
            templatedesign.prototype.btnMoveUp = function (index) {
                var self = templatedesignself;
                var newArr = self.swapItems(index, index - 1);
                self.digitalShowInfoList = newArr;
                self.saveModuleEntity.ModuleName = ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块;
                self.saveModuleEntity.DescriptionInfo = JSON.stringify(self.digitalShowInfoList);
                self.isMessageTips = false;
                self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
            };
            /**
             * 下移
             * @param index 数组索引
             */
            templatedesign.prototype.btnMoveDown = function (index) {
                var self = templatedesignself;
                var newArr = self.swapItems(index, index + 1);
                self.digitalShowInfoList = newArr;
                self.saveModuleEntity.ModuleName = ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块;
                self.saveModuleEntity.DescriptionInfo = JSON.stringify(self.digitalShowInfoList);
                self.isMessageTips = false;
                self.action("/updateDescriptionTemplateInfo/saveModuleEntity");
            };
            /**
             * 删除
             * @param index 数组索引
             */
            templatedesign.prototype.btnDel = function (index) {
                var self = templatedesignself;
                Dialog.DeleteMsg('细节展示模块', function () {
                    self.digitalIndex = index - 1;
                    templatedesignself.digitalShowInfoList.splice(index, 1);
                    templatedesignself.saveModuleEntity.ModuleName = ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块;
                    templatedesignself.saveModuleEntity.DescriptionInfo = JSON.stringify(self.digitalShowInfoList);
                    templatedesignself.action("/delScriptionTemplateInfo/saveModuleEntity");
                });
            };
            /**
             * 删除回调
             * @param data
             */
            templatedesign.prototype.on_delScriptionTemplateInfo = function (data) {
                var self = templatedesignself;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.subDesignType = self.digitalIndex;
                    setTimeout(function () {
                        self.btnDesign(self.designType, self.subDesignType);
                    }, 1000);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 5);
                }
            };
            /**
             * 上传阿里云回调
             * @param data
             */
            templatedesign.prototype.on_uploadFileToOss = function (data) {
                var self = templatedesignself;
                var tempArr = {
                    Height: self.uploadFile.height,
                    Width: self.uploadFile.width,
                    FileName: data
                };
                switch (self.uploadFile.moduleType) {
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品促销模块:
                        self.promotionWidth = self.uploadFile.width;
                        self.promotionImage = data;
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品详情展示模块:
                        self.detailImageInfo = JSON.stringify(tempArr);
                        self.detailImage = data;
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.商品细节展示模块:
                        self.digitalShowInfoList[self.digitalIndex].DigitalShowImageInfo = JSON.stringify(tempArr);
                        self.digitalShowInfoList[self.digitalIndex].DigitalShowImage = data;
                        break;
                    case ap.common.commonenum.CommodityDescribeFunctionName.购物辅助模块:
                        self.auxiliaryImageInfo = JSON.stringify(tempArr);
                        self.auxiliaryImage = data;
                        break;
                }
                self.imageUploadFile = data;
                Vue.nextTick(function () {
                    $("#divImage").validate();
                });
            };
            templatedesign.prototype.bindgoodsTitle = function () {
                var self = templatedesignself;
                self.goodsTitle = self.cutByte(self.goodsTitle, 60);
            };
            //简单计算字节长度
            templatedesign.prototype.getBlength = function (str) {
                for (var i = str.length, n = 0; i--;) {
                    n += str.charCodeAt(i) > 255 ? 2 : 1;
                }
                return n;
            };
            //按指定字节截取字符串
            templatedesign.prototype.cutByte = function (str, len1) {
                var len = +len1;
                function n2(a) { var n = a / 2 | 0; return (n > 0 ? n : 1); } //用于二分法查找
                if (!(str + "").length || !len || len <= 0) {
                    return "";
                }
                if (this.getBlength(str) <= len) {
                    return str;
                } //整个函数中最耗时的一个判断,欢迎优化
                var lenS = len, _lenS = 0, _strl = 0;
                while (_strl <= lenS) {
                    var _lenS1 = n2(lenS - _strl);
                    _strl += this.getBlength(str.substr(_lenS, _lenS1));
                    _lenS += _lenS1;
                }
                return str.substr(0, _lenS - 1);
            };
            return templatedesign;
        }(ap.core.page));
        exam.templatedesign = templatedesign;
    })(exam = allpasshve.exam || (allpasshve.exam = {}));
})(allpasshve || (allpasshve = {}));
var templatedesignself = new allpasshve.exam.templatedesign("../workers/templatedesignbll.js");
