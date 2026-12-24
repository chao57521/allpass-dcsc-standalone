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
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var commoditydescribe;
    (function (commoditydescribe) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var previewdesign = /** @class */ (function (_super) {
            __extends(previewdesign, _super);
            function previewdesign(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                //商品促销模块
                _this.promotionImg = "";
                //详情展示模块管理
                _this.detailImg = "";
                //细节展示模块管理
                _this.digitalShowImgList = [];
                _this.digitalLength = 0;
                //购物辅助模块
                _this.auxiliaryImg = "";
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            previewdesign.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            previewdesign.prototype.renderData = function () {
                var self = this;
                self.action("/getDescriptionTemplateInfoByUser/searchEntity");
            };
            /**
            * 查询回调
            */
            previewdesign.prototype.on_getDescriptionTemplateInfoByUser = function (data) {
                var self = previewdesignself;
                if (data != null && data != "") {
                    //商品促销模块管理
                    if (data.PromotionType == ap.common.commonenum.PromotionType.优惠券) {
                        if (data.CouponInfo != null && data.CouponInfo != "") {
                            self.promotionImg = JSON.parse(data.CouponInfo).FileName;
                        }
                    }
                    else if (data.PromotionType == ap.common.commonenum.PromotionType.限时折扣) {
                        if (data.DiscountInfo != null && data.DiscountInfo != "") {
                            self.promotionImg = JSON.parse(data.DiscountInfo).FileName;
                        }
                    }
                    else if (data.PromotionType == ap.common.commonenum.PromotionType.满减) {
                        if (data.FullRedureInfo != null && data.FullRedureInfo != "") {
                            self.promotionImg = JSON.parse(data.FullRedureInfo).FileName;
                        }
                    }
                    //详情展示模块管理
                    if (data.DetailImageInfo != null && data.DetailImageInfo != "") {
                        self.detailImg = JSON.parse(data.DetailImageInfo).FileName;
                    }
                    //细节展示模块管理
                    if (data.DigitalShowInfo != null && data.DigitalShowInfo != "") {
                        self.digitalShowImgList = JSON.parse(data.DigitalShowInfo);
                        self.digitalShowImgList.forEach(function (x) {
                            if (x.DigitalShowImage != null && x.DigitalShowImage != '') {
                                self.digitalLength += 1;
                            }
                        });
                    }
                    //购物辅助模块管理
                    if (data.AuxiliaryImageInfo != "" && data.AuxiliaryImageInfo != null) {
                        self.auxiliaryImg = JSON.parse(data.AuxiliaryImageInfo).FileName;
                    }
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            previewdesign.prototype.initAtComplete = function () {
                var self = previewdesignself;
            };
            /*初始化动态数据*/
            previewdesign.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            return previewdesign;
        }(ap.core.page));
        commoditydescribe.previewdesign = previewdesign;
    })(commoditydescribe = allpasshve.commoditydescribe || (allpasshve.commoditydescribe = {}));
})(allpasshve || (allpasshve = {}));
var previewdesignself = new allpasshve.commoditydescribe.previewdesign("../workers/templatedesignbll.js");
