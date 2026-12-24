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
** 创建日期:
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var customer;
    (function (customer) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var customerclassfy = /** @class */ (function (_super) {
            __extends(customerclassfy, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function customerclassfy(businessName) {
                var _this = _super.call(this, businessName) || this;
                //查询条件
                _this.searchEntity = {
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                _this.list = [];
                _this.classifyNameList = new ap.common.commonjson().classifyNameList;
                _this.marketNameList = new ap.common.commonjson().marketNameList;
                _this.isSave = false;
                _this.saveEntity = {
                    CustomerClassifyID: "",
                    CustomerClassifyType: 1,
                    CustomerClassifyContent: "",
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            customerclassfy.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /**
             * 初始化静态数据
             */
            customerclassfy.prototype.renderData = function () {
                var self = customerclassfyself;
                self.rightsidebar.taskSort = ap.common.commonenum.CustomerTaskName.客户分类与沟通策略制定;
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            customerclassfy.prototype.initAtComplete = function () {
                var self = customerclassfyself;
                self.action("/getCustomerClassifyAnswerList/searchEntity");
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            customerclassfy.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            customerclassfy.prototype.on_getCustomerClassifyAnswerList = function (data) {
                this.list = data.list;
                var data = data.data;
                if (data.length > 0) {
                    if (data[0].MarketNameList != '' && data[0].MarketNameList != null) {
                        var temp = JSON.parse(data[0].MarketNameList);
                        var arr = [];
                        arr.push({ text: "请选择", value: "" });
                        temp.forEach(function (item) {
                            arr.push({ text: item, value: item });
                        });
                        this.marketNameList = arr;
                    }
                    else {
                        this.marketNameList = new ap.common.commonjson().marketNameList;
                    }
                }
                else {
                    this.marketNameList = new ap.common.commonjson().marketNameList;
                }
            };
            /**
             *
             * @param $event 点击对象
             * @param index 数组索引
             */
            customerclassfy.prototype.btnAutoReplayclassifyName = function ($event, index) {
                var self = customerclassfyself;
                for (var i = 0; i < $event.currentTarget.options.length; i++) {
                    if ($event.currentTarget.options[i].selected) {
                        if ($event.currentTarget.options[i].value == "请选择") {
                            self.saveEntity.CustomerClassifyContent = "";
                        }
                        else {
                            self.saveEntity.CustomerClassifyContent = $event.currentTarget.options[i].value;
                        }
                        if (!self.isSave) {
                            self.isSave = true;
                            self.saveEntity.CustomerClassifyID = self.list[index].CustomerClassifyID;
                            self.saveEntity.CustomerClassifyType = 1;
                            self.action("/updateCustomerClassifyInfo/saveEntity");
                        }
                        return;
                    }
                }
            };
            /**
             *
             * @param $event 点击对象
             * @param index 数组索引
             */
            customerclassfy.prototype.btnAutoReplaymarketName = function ($event, index) {
                var self = customerclassfyself;
                for (var i = 0; i < $event.currentTarget.options.length; i++) {
                    if ($event.currentTarget.options[i].selected) {
                        if ($event.currentTarget.options[i].value == "请选择") {
                            self.saveEntity.CustomerClassifyContent = "";
                        }
                        else {
                            self.saveEntity.CustomerClassifyContent = $event.currentTarget.options[i].value;
                        }
                        if (!self.isSave) {
                            self.isSave = true;
                            self.saveEntity.CustomerClassifyID = self.list[index].CustomerClassifyID;
                            self.saveEntity.CustomerClassifyType = 2;
                            self.action("/updateCustomerClassifyInfo/saveEntity");
                        }
                        return;
                    }
                }
            };
            customerclassfy.prototype.on_updateCustomerClassifyInfo = function (data) {
                var self = customerclassfyself;
                self.isSave = false;
                if (data.flag > 0) {
                    // Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 确定按钮
             */
            customerclassfy.prototype.btnSave = function () {
                Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
            };
            return customerclassfy;
        }(ap.core.page));
        customer.customerclassfy = customerclassfy;
    })(customer = allpasshve.customer || (allpasshve.customer = {}));
})(allpasshve || (allpasshve = {}));
var customerclassfyself = new allpasshve.customer.customerclassfy("../workers/customerclassfybll.js");
