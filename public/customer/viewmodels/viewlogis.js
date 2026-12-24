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
** 创建日期: 2022年09月08日 14时15分
** 描 述:    客户服务与管理-订单处理-物流查询
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var customer;
    (function (customer) {
        var viewlogis = /** @class */ (function (_super) {
            __extends(viewlogis, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function viewlogis(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.orderID = new ap.scripts.common.acbbcommon().getQueryString("orderID");
                _this.orderNumber = "";
                //物流问题列表
                _this.logisticQuestionList = [];
                _this.logisticQuestion = "";
                _this.searchEntity = {
                    orderID: _this.orderID,
                    orderNumber: ""
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            viewlogis.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            viewlogis.prototype.renderData = function () {
                var self = this;
                self.logisticQuestionList = commonFunction.enumArrayValue(ap.common.commonenum.LogisticQuestion, "", 0);
            };
            /**
             * 查询回调
             * @param data
             */
            viewlogis.prototype.on_getCommonOrderLogistic = function (data) {
                var self = viewlogisself;
                parent.dealorderself.logisticNumber = self.orderNumber;
                if (data.flag > 0) {
                    parent.dealorderself.logisticMessage = data.result;
                    parent.dealorderself.bindLogisticCallBack(data.result);
                }
                else {
                    parent.dealorderself.logisticMessage = "无法查询到该邮件信息";
                }
                setTimeout(function () {
                    self.btnCancel();
                }, 200);
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            viewlogis.prototype.initAtComplete = function () {
                var self = viewlogisself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            viewlogis.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 物流问题选择
             * @param value 物流问题value值
             */
            viewlogis.prototype.btnLogisticQuestion = function (value) {
                var self = viewlogisself;
                self.logisticQuestion = value;
                parent.dealorderself.logisticProblem = value;
                Vue.nextTick(function () {
                    $("#hidLogisticQuestion").validate();
                });
            };
            /**
             * 取消
             */
            viewlogis.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            viewlogis.prototype.btnConfirm = function () {
                var self = viewlogisself;
                self.searchEntity.orderNumber = self.orderNumber;
                if (!$("#tbform").validate()) {
                    return false;
                }
                self.action("/getCommonOrderLogistic/searchEntity");
            };
            return viewlogis;
        }(ap.core.page));
        customer.viewlogis = viewlogis;
    })(customer = allpasshve.customer || (allpasshve.customer = {}));
})(allpasshve || (allpasshve = {}));
var viewlogisself = new allpasshve.customer.viewlogis("../workers/customerbll.js");
