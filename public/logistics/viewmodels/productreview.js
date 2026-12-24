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
var allpassdcsc;
(function (allpassdcsc) {
    var logistics;
    (function (logistics) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var productreview = /** @class */ (function (_super) {
            __extends(productreview, _super);
            function productreview(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isResShow = false;
                _this.isLoading = false;
                _this.isSave = false;
                _this.checkResultList = [];
                _this.imageInfo = "";
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.reverseOrderID = new ap.scripts.common.acbbcommon().getQueryString("reverseOrderID");
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    reverseOrderID: _this.reverseOrderID
                };
                _this.saveEntity = {
                    ReverseID: acbbTips.GetValue("EmptyGUID"),
                    ReverseOrderID: _this.reverseOrderID,
                    IsCheckFirst: 1,
                    IsMatchReturn: "",
                    ApplyWay: "",
                    HandlerWay: "",
                    HanlderInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            productreview.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            productreview.prototype.renderData = function () {
                var self = this;
                self.action("/getReverseViewInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            productreview.prototype.initAtComplete = function () {
                var self = productreviewself;
            };
            /*初始化动态数据*/
            productreview.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            productreview.prototype.on_getReverseViewInfo = function (data) {
                var self = productreviewself;
                if (data.BasicOrder != null && data.BasicOrder != "") {
                    self.checkResultList = JSON.parse(data.BasicOrder.CheckInfo);
                    self.imageInfo = data.BasicOrder.ImageUrl;
                }
                if (data.ReverseEntity != null && data.ReverseEntity != "") {
                    var obj = data.ReverseEntity;
                    self.saveEntity.ReverseID = obj.ReverseID;
                    self.saveEntity.IsMatchReturn = obj.IsMatchReturn;
                    if (obj.ApplyWay != "") {
                        self.saveEntity.ApplyWay = obj.ApplyWay;
                        self.saveEntity.HandlerWay = obj.HandlerWay;
                        self.saveEntity.HanlderInfo = obj.HanlderInfo;
                    }
                }
            };
            /**
             * 检查
             */
            productreview.prototype.btnCheck = function () {
                var self = productreviewself;
                self.isLoading = true;
                self.isResShow = false;
                setTimeout(function () {
                    self.isResShow = true;
                    self.isLoading = false;
                }, 1500);
            };
            /**
             * 该商品是否符合退货要求 选择
             * @param value
             */
            productreview.prototype.btnRadio = function (value) {
                var self = productreviewself;
                self.saveEntity.IsMatchReturn = value;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidIsMatchReturn"));
                });
            };
            /**
               * 取消
               */
            productreview.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            productreview.prototype.btnConfirm = function () {
                var self = productreviewself;
                if (!$("#tableform").validate()) {
                    return;
                }
                self.action("/updateReverseInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            productreview.prototype.on_updateReverseInfo = function (data) {
                var self = productreviewself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["reverselogismanageself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return productreview;
        }(ap.core.page));
        logistics.productreview = productreview;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var productreviewself = new allpassdcsc.logistics.productreview("../workers/logisticorderbll.js");
