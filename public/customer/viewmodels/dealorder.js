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
** 描 述:    客户服务与管理-订单处理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var customer;
    (function (customer) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var dealorder = /** @class */ (function (_super) {
            __extends(dealorder, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function dealorder(businessName) {
                var _this = _super.call(this, businessName) || this;
                //当前选中的用户
                _this.currentUserIndex = 0; //左侧用户高亮
                //当前选中的操作订单
                _this.currentHandlerIndex = 0;
                //是否保存
                _this.isSave = true;
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                //图片路径
                _this.imgurl = commonFunction.getOss_base_file_url();
                //客户列表
                _this.customerList = [];
                //订单列表
                _this.questionList = [];
                //操作列表
                _this.handlerList = [];
                //商品列表
                _this.productList = [];
                //右侧4个状态列表
                _this.statusList = [];
                _this.tobeProcessedStatus = ap.common.commonenum.TobeProcessedStatus.待付款;
                _this.shouldHandleStatus = ap.common.commonenum.ShouldHandleStatus.催付款;
                _this.orderTobeProcessedStatus = 0;
                _this.orderShouldHandleStatus = 0;
                _this.customerIds = "";
                //核对订单信息
                _this.confirmOrderMessage = [];
                //=======================待付款=================
                //催付话术
                _this.paymentWords = "";
                //======================核对订单================
                _this.orderHandle = "";
                //======================添加备注================
                _this.reMarkTypeList = [];
                _this.reMarkType = "";
                _this.reMarkKeywords = "";
                //====================取消订单审核===============
                _this.supplyType = "";
                _this.supplyResultList = [];
                _this.supplyResult = "";
                _this.cancelOrderMessage = "";
                _this.cancelOrderReasonMessage = "";
                //====================发货===================
                _this.deliveryNameType = "";
                _this.deliveryName = "";
                //======================修改地址================
                _this.address = "";
                _this.reciveUseName = "";
                _this.recivePhoneNumber = "";
                //======================开具发票================
                _this.email = "";
                _this.invoiceType = "";
                _this.invoiceTitle = "";
                _this.taxNumber = "";
                //==================待收货-修改地址==============
                _this.dealWay = "";
                _this.newAddress = "";
                _this.newReciveUseName = "";
                _this.newRecivePhoneNumber = "";
                //======================审核申请=================
                _this.supplyModeList = [];
                _this.auditProcessResultList = [];
                _this.supplyMode = "";
                _this.auditProcess = "";
                _this.auditProcessResult = "";
                _this.auditMessage = "";
                _this.auditReasonMessage = "";
                _this.auditStutasMessage = "";
                //======================查询物流=================
                _this.deliverCompanyList = [];
                _this.deliverCompany = "";
                _this.logisticNumber = "";
                _this.logisticProblem = "";
                _this.logisticMessage = "";
                _this.saveLogisticMessage = "";
                //是否已经发送物流信息
                _this.isSendLogisticMessage = false;
                _this.verifyContent = "";
                _this.verifyOther = "";
                //===================评价异常处理================
                _this.evaluatContent = "";
                _this.abnormalCopingList = [];
                _this.exceptionType = "";
                _this.abnormalCoping = "";
                _this.exceptionMessage = "";
                //当前用户
                _this.curCustomerInfo = {
                    CustomerID: "",
                    CustomerName: "",
                    CustomerImg: "",
                    QuestionSetID: "",
                    OrderProcessID: "",
                    ProcessResult: [],
                    CustomerMessage: "",
                    OrderID: "",
                    OrderNumber: "",
                    OrderTime: "",
                    PayTime: ""
                };
                //保存实体
                _this.saveEntity = {
                    OrderProcessID: acbbTips.GetValue("EmptyGUID"),
                    CustomerID: "",
                    OrderID: "",
                    ExperimentID: loginEntity.experimentID,
                    TobeProcessedStatus: _this.tobeProcessedStatus,
                    ShouldHandleStatus: _this.shouldHandleStatus,
                    HandlerInfo: ""
                };
                //商品信息
                _this.productInfo = {
                    ProductName: "",
                    ProductImg: "",
                    ProductPrice: "",
                    ProductNumber: ""
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            dealorder.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.selRefuseReason = new ap.ui.widget.select("selRefuseReason");
                self.selAuditProcessResult = new ap.ui.widget.select("selAuditProcessResult");
                //发货快递-发货
                self.selDelvierLogis = new ap.ui.widget.select("selDelvierLogis");
                //查询物流-快递公司
                self.selDeliverCompany = new ap.ui.widget.select("selDeliverCompany");
                //内部核实-核实内容
                self.selVerifyContent = new ap.ui.widget.select("selVerifyContent");
                //评价异常处理-异常类型
                self.selExceptionType = new ap.ui.widget.select("selExceptionType");
            };
            /**
             * 初始化静态数据
             */
            dealorder.prototype.renderData = function () {
                var self = dealorderself;
                self.rightsidebar.taskSort = ap.common.commonenum.CustomerTaskName.订单处理;
                //右侧4个状态列表
                self.statusList = commonFunction.enumArrayValue(ap.common.commonenum.TobeProcessedStatus, "", 0);
                //
                self.action("/getOrderList/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            dealorder.prototype.initAtComplete = function () {
                var self = dealorderself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            dealorder.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询结束回调函数
             * @param data
             */
            dealorder.prototype.on_getOrderList = function (data) {
                var self = dealorderself;
                self.customerList = data.CustomerList;
                self.questionList = data.QuestionList;
                self.handlerList = data.HanlerList;
                self.handlerList.forEach(function (item) {
                    // if (item.TobeProcessedStatus == ap.common.commonenum.TobeProcessedStatus.待收货 && item.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.查询物流) {
                    //     let processResult = JSON.parse(item.HandlerInfo);
                    //     let isSaveLogisticMessage = processResult.SaveLogisticMessage;
                    //     if (isSaveLogisticMessage != "" && isSaveLogisticMessage != null) {
                    //         self.customerIds += item.CustomerID + ",";
                    //     }
                    // } else {
                    //     self.customerIds += item.CustomerID + ",";
                    // }
                    self.customerIds += item.CustomerID + ",";
                });
                if (data.GoodsInfo.length > 0) {
                    var goodEntity = data.GoodsInfo[0];
                    self.productList = JSON.parse(goodEntity.BasicInfo);
                    self.productInfo.ProductImg = goodEntity.ProductImg;
                    self.productInfo.ProductName = goodEntity.ProductName;
                }
                self.bindCurConsultInfo();
            };
            /**
             * 切换左侧用户
             * @param index 用户索引
             */
            dealorder.prototype.btnSwithCustomer = function (index) {
                var self = dealorderself;
                self.currentUserIndex = index;
                commonFunction.removeAllDomTips();
                self.bindCurConsultInfo();
            };
            /**
             * 绑定当前客户和客户的问题
             */
            dealorder.prototype.bindCurConsultInfo = function () {
                var self = dealorderself;
                var temProcessResult = "";
                var flag = false;
                var customerEntity = self.customerList[self.currentUserIndex];
                self.curCustomerInfo.CustomerID = customerEntity.CustomerID;
                self.curCustomerInfo.CustomerName = customerEntity.CustomerName;
                self.curCustomerInfo.CustomerImg = customerEntity.CustomerImg;
                self.curCustomerInfo.OrderProcessID = customerEntity.OrderProcessID;
                self.curCustomerInfo.OrderNumber = customerEntity.OrderNumber;
                self.curCustomerInfo.OrderTime = customerEntity.OrderTime.replace(/T/g, " ");
                self.curCustomerInfo.PayTime = customerEntity.PayTime.replace(/T/g, " ");
                self.curCustomerInfo.ProcessResult = [];
                var orderEntity = self.questionList[self.currentUserIndex];
                self.curCustomerInfo.OrderID = orderEntity.OrderID;
                self.curCustomerInfo.CustomerMessage = orderEntity.CustomerMessage;
                self.productInfo.ProductPrice = self.productList[self.currentUserIndex].Price;
                self.productInfo.ProductNumber = self.productList[self.currentUserIndex].Number;
                //订单状态（右侧操作区虚线框内）
                self.resetTips(orderEntity);
                for (var i = 0; i < self.handlerList.length; i++) {
                    if (self.handlerList[i].OrderID == self.curCustomerInfo.OrderID && self.handlerList[i].CustomerID == self.curCustomerInfo.CustomerID) {
                        self.orderTobeProcessedStatus = self.handlerList[i].TobeProcessedStatus;
                        self.orderShouldHandleStatus = self.handlerList[i].ShouldHandleStatus;
                        self.tobeProcessedStatus = self.orderTobeProcessedStatus;
                        self.shouldHandleStatus = self.orderShouldHandleStatus;
                        temProcessResult = self.handlerList[i].HandlerInfo;
                        flag = true;
                        self.currentHandlerIndex = i;
                        break;
                    }
                }
                if (flag) {
                    //已回复过
                    self.isSave = true;
                    var processResult = JSON.parse(temProcessResult);
                    switch (self.orderShouldHandleStatus) {
                        case ap.common.commonenum.ShouldHandleStatus.催付款:
                            self.bindPushPayMent(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.核对订单:
                            self.bindConfirmOrder(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.添加备注:
                            self.bindReMark(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.取消订单审核:
                            self.bindOrderAudit(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.发货:
                            self.bindSendGoods(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.修改地址:
                            if (self.orderTobeProcessedStatus == ap.common.commonenum.TobeProcessedStatus.待发货) {
                                self.bindSendAddress(processResult);
                            }
                            else if (self.orderTobeProcessedStatus == ap.common.commonenum.TobeProcessedStatus.待收货) {
                                self.bindReciveAddress(processResult);
                            }
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.开具发票:
                            self.bindInvoice(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.审核申请:
                            self.bindAuditApply(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.查询物流:
                            self.bindILogistic(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.内部核实:
                            self.bindInternalVerify(processResult);
                            break;
                        case ap.common.commonenum.ShouldHandleStatus.评价异常处理:
                            self.bindEvaluatExcept(processResult);
                            break;
                    }
                }
                else {
                    //未回复
                    self.isSave = false;
                    self.resetContent();
                }
            };
            /**
             * 订单状态（右侧操作区虚线框内）
             * @param shouldHandleStatus 状态
             * @param orderEntity 订单信息
             */
            dealorder.prototype.resetTips = function (orderEntity) {
                var self = dealorderself;
                if (orderEntity.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.评价异常处理) {
                    self.exceptionMessage = orderEntity.OrderStatus;
                    self.cancelOrderMessage = "";
                    self.cancelOrderReasonMessage = "";
                    self.auditMessage = "";
                    self.auditReasonMessage = "";
                    self.auditStutasMessage = "";
                }
                else if (orderEntity.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.取消订单审核) {
                    self.cancelOrderMessage = orderEntity.OrderStatus.split("<br/>")[0];
                    self.cancelOrderReasonMessage = orderEntity.OrderStatus.split("<br/>")[1];
                    self.exceptionMessage = "--";
                    self.auditMessage = "";
                    self.auditReasonMessage = "";
                    self.auditStutasMessage = "";
                }
                else if (orderEntity.ShouldHandleStatus == ap.common.commonenum.ShouldHandleStatus.审核申请) {
                    self.auditMessage = orderEntity.OrderStatus.split("<br/>")[0];
                    self.auditReasonMessage = orderEntity.OrderStatus.split("<br/>")[1];
                    self.auditStutasMessage = orderEntity.OrderStatus.split("<br/>")[2];
                    self.exceptionMessage = "--";
                    self.cancelOrderMessage = "";
                    self.cancelOrderReasonMessage = "";
                }
                else {
                    self.exceptionMessage = '--';
                    self.cancelOrderMessage = "";
                    self.cancelOrderReasonMessage = "";
                    self.auditMessage = "";
                    self.auditReasonMessage = "";
                    self.auditStutasMessage = "";
                }
            };
            /**
             * 初始化文本
             */
            dealorder.prototype.resetContent = function () {
                var self = dealorderself;
                self.curCustomerInfo.ProcessResult = [];
                self.confirmOrderMessage = [];
                self.tobeProcessedStatus = ap.common.commonenum.TobeProcessedStatus.待付款;
                self.shouldHandleStatus = ap.common.commonenum.ShouldHandleStatus.催付款;
                self.orderTobeProcessedStatus = 0;
                self.orderShouldHandleStatus = 0;
                //=======================待付款=================
                //催付话术
                self.paymentWords = "";
                //======================核对订单================
                self.orderHandle = "";
                //======================添加备注================
                self.reMarkType = "";
                self.reMarkKeywords = "";
                //====================取消订单审核===============
                self.supplyType = "";
                self.supplyResult = "";
                //====================发货===================
                self.deliveryNameType = "";
                self.deliveryName = "";
                //======================修改地址================
                self.address = "";
                self.reciveUseName = "";
                self.recivePhoneNumber = "";
                //======================开具发票================
                self.email = "";
                self.invoiceType = "";
                self.invoiceTitle = "";
                self.taxNumber = "";
                //==================待收货-修改地址==============
                self.dealWay = "";
                self.newAddress = "";
                self.newReciveUseName = "";
                self.newRecivePhoneNumber = "";
                //======================审核申请=================
                self.supplyModeList = [];
                self.auditProcessResultList = [];
                self.supplyMode = "";
                self.auditProcess = "";
                self.auditProcessResult = "";
                //======================查询物流=================
                self.deliverCompanyList = [];
                self.deliverCompany = "";
                self.logisticNumber = "";
                self.logisticProblem = "";
                self.logisticMessage = "";
                self.saveLogisticMessage = "";
                //是否已经发送物流信息
                self.isSendLogisticMessage = false;
                self.selDeliverCompany.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                //======================内部核实=================
                self.verifyContent = "";
                self.verifyOther = "";
                self.selVerifyContent.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                //===================评价异常处理================
                self.evaluatContent = "";
                self.abnormalCopingList = [];
                self.selExceptionType.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                self.exceptionType = "";
                self.abnormalCoping = "";
            };
            /**
             * 初始化绑定催付款
             * @param processResult
             */
            dealorder.prototype.bindPushPayMent = function (processResult) {
                var self = dealorderself;
                self.curCustomerInfo.ProcessResult.push(processResult.PaymentWords);
                self.paymentWords = processResult.PaymentWords;
            };
            /**
             * 初始化绑定核对订单
             * @param processResult
             */
            dealorder.prototype.bindConfirmOrder = function (processResult) {
                var self = dealorderself;
                self.curCustomerInfo.ProcessResult.push(processResult.OrderHandle);
                self.orderHandle = processResult.OrderHandle;
                self.confirmOrderMessage = new ap.common.commonjson().OrderMessageConfirmOrder;
            };
            /**
             * 初始化绑定添加备注
             * @param processResult
             */
            dealorder.prototype.bindReMark = function (processResult) {
                var self = dealorderself;
                if (self.reMarkTypeList.length <= 0) {
                    self.reMarkTypeList = commonFunction.enumArrayValue(ap.common.commonenum.ReMarkType, '', 0);
                }
                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[0]);
                self.reMarkKeywords = processResult.ReMarkKeywords;
                self.reMarkType = processResult.ReMarkType;
            };
            /**
             * 初始化绑定取消订单审核
             * @param processResult
             */
            dealorder.prototype.bindOrderAudit = function (processResult) {
                var self = dealorderself;
                self.supplyType = processResult.SupplyType;
                self.supplyResult = processResult.SupplyResult;
                if (self.supplyType == "同意") {
                    self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[1]);
                }
                else {
                    self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[2]);
                }
                if (self.supplyResultList.length <= 0) {
                    self.selRefuseReason.options = commonFunction.enumToOptions(ap.common.commonenum.SupplyResult, "");
                }
                if (self.supplyResult != "") {
                    self.selRefuseReason.text = self.supplyResult;
                    self.selRefuseReason.value = ap.common.commonenum.RefuseReason[self.supplyResult];
                }
                else {
                    self.selRefuseReason.text = "请选择";
                    self.selRefuseReason.value = 0;
                }
            };
            /**
            * 初始化绑定发货
            * @param processResult
            */
            dealorder.prototype.bindSendGoods = function (processResult) {
                var self = dealorderself;
                self.deliveryName = processResult.DeliveryName;
                self.deliveryNameType = processResult.DeliveryNameType;
                if (self.supplyResultList.length <= 0) {
                    self.selDelvierLogis.options = commonFunction.enumToOptions(ap.common.commonenum.DeliveryName, "");
                }
                self.selDelvierLogis.text = self.deliveryNameType;
                self.selDelvierLogis.value = ap.common.commonenum.DeliveryName[self.deliveryNameType];
                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[3]);
            };
            /**
            * 初始化绑定待发货-修改地址
            * @param processResult
            */
            dealorder.prototype.bindSendAddress = function (processResult) {
                var self = dealorderself;
                self.address = processResult.AddressKeywords;
                self.recivePhoneNumber = processResult.RecivePhoneNumber;
                self.reciveUseName = processResult.ReciveUseName;
                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[4]);
            };
            /**
             * 初始化绑定开发票
             * @param processResult
             */
            dealorder.prototype.bindInvoice = function (processResult) {
                var self = dealorderself;
                self.email = processResult.Email;
                self.invoiceType = processResult.InvoiceType;
                self.taxNumber = processResult.Ein;
                self.invoiceTitle = processResult.InvoiceTitle;
                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[5]);
            };
            /**
             * 初始化绑定待收货-修改地址
             */
            dealorder.prototype.bindReciveAddress = function (processResult) {
                var self = dealorderself;
                self.newAddress = processResult.AddressKeywords;
                self.dealWay = processResult.ProcessMode;
                self.newRecivePhoneNumber = processResult.RecivePhoneNumber;
                self.newReciveUseName = processResult.ReciveUseName;
                if (self.dealWay == ap.common.commonenum.DealWay[ap.common.commonenum.DealWay["联系买家拒收，重新下单"]]) {
                    self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[6]);
                }
                else {
                    self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[7]);
                }
            };
            /**
             * 初始化绑定审核申请
             */
            dealorder.prototype.bindAuditApply = function (processResult) {
                var self = dealorderself;
                self.supplyMode = processResult.SupplyMode;
                self.auditProcess = processResult.AuditProcess;
                self.auditProcessResult = processResult.AuditProcessResult;
                if (self.auditProcess == "同意") {
                    self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[8]);
                }
                else {
                    self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[9]);
                }
                if (self.supplyModeList.length <= 0) {
                    self.supplyModeList = commonFunction.enumArrayValue(ap.common.commonenum.SupplyMode, '', 0);
                }
                if (self.auditProcessResultList.length < 0) {
                    self.auditProcessResultList = commonFunction.enumArrayValue(ap.common.commonenum.AuditProcessResult, '', 0);
                }
                self.selAuditProcessResult.options = commonFunction.enumToOptions(ap.common.commonenum.AuditProcessResult, "");
                self.selAuditProcessResult.text = self.auditProcessResult;
                self.selAuditProcessResult.value = ap.common.commonenum.AuditProcessResult[self.auditProcessResult];
            };
            /**
            * 初始化绑定查询物流
            */
            dealorder.prototype.bindILogistic = function (processResult) {
                var self = dealorderself;
                self.deliverCompany = processResult.DeliverCompany;
                self.logisticNumber = processResult.LogisticNumber;
                self.logisticProblem = processResult.LogisticProblem;
                self.logisticMessage = processResult.LogisticMessage;
                self.saveLogisticMessage = processResult.SaveLogisticMessage;
                if (self.logisticMessage != "") {
                    self.curCustomerInfo.ProcessResult.push(self.logisticMessage);
                }
                if (self.saveLogisticMessage != "") {
                    self.curCustomerInfo.ProcessResult.push(self.saveLogisticMessage);
                }
                else {
                    self.isSave = false;
                    // self.customerIds = self.customerIds.replace(self.curCustomerInfo.CustomerID + ',', "");
                }
                self.isSendLogisticMessage = true;
                if (self.selDeliverCompany.options.length <= 0) {
                    self.selDeliverCompany.options = commonFunction.enumToOptions(ap.common.commonenum.DeliveryNameEx, "");
                }
                self.selDeliverCompany.text = self.deliverCompany;
                self.selDeliverCompany.value = ap.common.commonenum.DeliveryNameEx[self.deliverCompany];
            };
            /**
             * 初始化绑定内部核实
             */
            dealorder.prototype.bindInternalVerify = function (processResult) {
                var self = dealorderself;
                self.verifyContent = processResult.VerifyContent;
                self.verifyOther = processResult.VerifyOther;
                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[10]);
                if (self.selVerifyContent.options.length <= 0) {
                    self.selVerifyContent.options = commonFunction.enumToOptions(ap.common.commonenum.VerifyContent, "");
                }
                self.selVerifyContent.text = processResult.VerifyContent;
                self.selVerifyContent.value = ap.common.commonenum.VerifyContent[processResult.VerifyContent];
            };
            /**
             * 初始化绑定评价异常处理
             */
            dealorder.prototype.bindEvaluatExcept = function (processResult) {
                var self = dealorderself;
                self.abnormalCoping = processResult.AbnormalCoping;
                self.exceptionType = processResult.ExceptionType;
                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[11]);
                if (self.selExceptionType.options.length <= 0) {
                    self.selExceptionType.options = commonFunction.enumToOptions(ap.common.commonenum.ExceptionType, "");
                }
                self.selExceptionType.text = processResult.ExceptionType;
                self.selExceptionType.value = ap.common.commonenum.ExceptionType[processResult.ExceptionType];
                if (self.abnormalCopingList.length <= 0) {
                    self.abnormalCopingList = commonFunction.enumArrayValue(ap.common.commonenum.AbnormalCoping, "", 0);
                }
            };
            /**
             * 订单状态选择
             * @param key 订单状态选中值
             */
            dealorder.prototype.btnProcessedStatus = function (key) {
                var self = dealorderself;
                if (self.isSave) {
                    return;
                }
                self.tobeProcessedStatus = key;
                switch (key) {
                    case ap.common.commonenum.TobeProcessedStatus.待付款:
                        self.shouldHandleStatus = ap.common.commonenum.ShouldHandleStatus.催付款;
                        break;
                    case ap.common.commonenum.TobeProcessedStatus.待发货:
                        self.shouldHandleStatus = ap.common.commonenum.ShouldHandleStatus.核对订单;
                        break;
                    case ap.common.commonenum.TobeProcessedStatus.待收货:
                        self.shouldHandleStatus = ap.common.commonenum.ShouldHandleStatus.修改地址;
                        break;
                    case ap.common.commonenum.TobeProcessedStatus.已评价:
                        self.shouldHandleStatus = ap.common.commonenum.ShouldHandleStatus.评价异常处理;
                        if (self.selExceptionType.options.length <= 0) {
                            self.selExceptionType.options = commonFunction.enumToOptions(ap.common.commonenum.ExceptionType, "");
                            self.selExceptionType.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                        }
                        if (self.abnormalCopingList.length <= 0) {
                            self.abnormalCopingList = commonFunction.enumArrayValue(ap.common.commonenum.AbnormalCoping, "", 0);
                        }
                        break;
                }
                self.resetTips(self.questionList[self.currentUserIndex]);
                commonFunction.removeAllDomTips();
            };
            /**
             * 保存时保存实体赋值
             */
            dealorder.prototype.bindSaveBasicInfo = function () {
                var self = dealorderself;
                self.saveEntity.CustomerID = self.curCustomerInfo.CustomerID;
                self.saveEntity.OrderID = self.curCustomerInfo.OrderID;
                self.saveEntity.TobeProcessedStatus = self.tobeProcessedStatus;
                self.saveEntity.ShouldHandleStatus = self.shouldHandleStatus;
                self.orderShouldHandleStatus = self.saveEntity.ShouldHandleStatus;
                self.orderTobeProcessedStatus = self.saveEntity.TobeProcessedStatus;
            };
            /**
             * 保存
             */
            dealorder.prototype.btnSave = function () {
                var self = dealorderself;
                if (self.isSave) {
                    return;
                }
                self.bindSaveBasicInfo();
                switch (self.shouldHandleStatus) {
                    case ap.common.commonenum.ShouldHandleStatus.催付款:
                        self.handlerPushPayMent();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.核对订单:
                        self.btnConfirmOrder();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.添加备注:
                        self.btnReMark();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.取消订单审核:
                        self.btnCancelOrderAudit();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.发货:
                        self.btnSendGoods();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.修改地址:
                        if (self.tobeProcessedStatus == ap.common.commonenum.TobeProcessedStatus.待发货) {
                            self.btnSendAddress();
                        }
                        else if (self.tobeProcessedStatus == ap.common.commonenum.TobeProcessedStatus.待收货) {
                            self.btnReciveAddress();
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.开具发票:
                        self.btnInvoice();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.审核申请:
                        self.btnAuditSupply();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.查询物流:
                        self.btnSearchLogistic();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.内部核实:
                        self.btnInternalVerify();
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.评价异常处理:
                        self.btnEvaluatExcept();
                        break;
                }
            };
            /**
             * 保存-待付款
             */
            dealorder.prototype.handlerPushPayMent = function () {
                if (!$("#divPushPayMent").validate()) {
                    return;
                }
                var self = dealorderself;
                self.saveEntity.HandlerInfo = JSON.stringify({
                    PaymentWords: self.paymentWords
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-待发货-核对订单
             */
            dealorder.prototype.btnConfirmOrder = function () {
                if (!$("#divConfirmOrder").validate()) {
                    return;
                }
                var self = dealorderself;
                self.saveEntity.HandlerInfo = JSON.stringify({
                    OrderHandle: self.orderHandle
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-待发货-添加备注
             */
            dealorder.prototype.btnReMark = function () {
                if (!$("#divRemark").validate()) {
                    return;
                }
                var self = dealorderself;
                self.saveEntity.HandlerInfo = JSON.stringify({
                    ReMarkType: self.reMarkType,
                    ReMarkKeywords: self.reMarkKeywords
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-待发货-取消订单审核
             */
            dealorder.prototype.btnCancelOrderAudit = function () {
                if (!$("#divCancelOrderAudit").validate()) {
                    return;
                }
                var self = dealorderself;
                self.saveEntity.HandlerInfo = JSON.stringify({
                    SupplyType: self.supplyType,
                    SupplyResult: self.supplyResult
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
            * 保存-待发货-发货
            */
            dealorder.prototype.btnSendGoods = function () {
                var self = dealorderself;
                if (!$("#divDeliver").validate()) {
                    return;
                }
                if (self.deliveryNameType == '其他') {
                    if (!$("#divDeliverName").validate()) {
                        return;
                    }
                }
                self.saveEntity.HandlerInfo = JSON.stringify({
                    DeliveryName: self.deliveryName,
                    DeliveryNameType: self.deliveryNameType
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-待发货-修改地址
             */
            dealorder.prototype.btnSendAddress = function () {
                if (!$("#divAddress").validate()) {
                    return;
                }
                var self = dealorderself;
                self.saveEntity.HandlerInfo = JSON.stringify({
                    AddressKeywords: self.address,
                    ReciveUseName: self.reciveUseName,
                    RecivePhoneNumber: self.recivePhoneNumber
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-待发货-开发票
             */
            dealorder.prototype.btnInvoice = function () {
                var self = dealorderself;
                var flag = true;
                if (!$("#dlEmail").validate()) {
                    flag = false;
                }
                if (!$("#dlInvoiceType").validate()) {
                    flag = false;
                }
                if (!$("#dlInvoiceTitle").validate()) {
                    flag = false;
                }
                if (self.invoiceType != "" && self.invoiceType == ap.common.commonenum.InvoiceType[ap.common.commonenum.InvoiceType.企业发票]) {
                    if (!$("#dlTaxNumber").validate()) {
                        flag = false;
                    }
                }
                if (!flag) {
                    return;
                }
                self.saveEntity.HandlerInfo = JSON.stringify({
                    Email: self.email,
                    InvoiceType: self.invoiceType,
                    InvoiceTitle: self.invoiceTitle,
                    Ein: self.taxNumber
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-待收货-修改地址
             */
            dealorder.prototype.btnReciveAddress = function () {
                var self = dealorderself;
                var flag = true;
                if (!$("#dlDealWay").validate()) {
                    flag = false;
                }
                if (self.dealWay != "" && self.dealWay == ap.common.commonenum.DealWay[ap.common.commonenum.DealWay.联系物流公司修改地址]) {
                    if (!$("#divNewAddress").validate()) {
                        flag = false;
                    }
                }
                if (!flag) {
                    return;
                }
                self.saveEntity.HandlerInfo = JSON.stringify({
                    ProcessMode: self.dealWay,
                    AddressKeywords: self.newAddress,
                    ReciveUseName: self.newReciveUseName,
                    RecivePhoneNumber: self.newRecivePhoneNumber
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-审核申请
             */
            dealorder.prototype.btnAuditSupply = function () {
                var self = dealorderself;
                var flag = true;
                if (!$("#divSupplyMode").validate()) {
                    flag = false;
                }
                if (!$("#divAuditProcess").validate()) {
                    flag = false;
                }
                if (self.auditProcess != "" && parseInt(self.auditProcess) == 2) {
                }
                if (!flag) {
                    return;
                }
                self.saveEntity.HandlerInfo = JSON.stringify({
                    SupplyMode: self.supplyMode,
                    AuditProcess: self.auditProcess,
                    AuditProcessResult: self.auditProcessResult,
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-查询物流
             */
            dealorder.prototype.btnSearchLogistic = function () {
                var self = dealorderself;
                var flag = true;
                if (!$("#dlDeliverCompany").validate()) {
                    flag = false;
                }
                if (!flag) {
                    return;
                }
                self.saveLogisticMessage = new ap.common.commonjson().OrderCommonMessage[12];
                self.saveEntity.HandlerInfo = JSON.stringify({
                    DeliverCompany: self.deliverCompany,
                    LogisticNumber: self.logisticNumber,
                    LogisticProblem: self.logisticProblem,
                    LogisticMessage: self.logisticMessage,
                    SaveLogisticMessage: self.saveLogisticMessage
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-内部核实
             */
            dealorder.prototype.btnInternalVerify = function () {
                var self = dealorderself;
                if (!$("#ddVerify").validate()) {
                    return;
                }
                self.saveEntity.HandlerInfo = JSON.stringify({
                    VerifyContent: self.verifyContent,
                    VerifyOther: self.verifyOther
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存-评价异常处理
             */
            dealorder.prototype.btnEvaluatExcept = function () {
                var self = dealorderself;
                if (!$("#divEvaluatExcept").validate()) {
                    return;
                }
                self.saveEntity.HandlerInfo = JSON.stringify({
                    EvaluatContent: self.evaluatContent,
                    ExceptionType: self.exceptionType,
                    AbnormalCoping: self.abnormalCoping
                });
                self.action("/updateOrderProcessInfo/saveEntity");
            };
            /**
             * 保存绑定公共实体
             */
            dealorder.prototype.bindSaveCommonEntity = function () {
                var self = dealorderself;
                self.saveEntity.CustomerID = self.curCustomerInfo.CustomerID;
                self.saveEntity.OrderID = self.curCustomerInfo.OrderProcessID;
                self.saveEntity.ShouldHandleStatus = self.shouldHandleStatus;
                self.saveEntity.TobeProcessedStatus = self.tobeProcessedStatus;
            };
            /**
             * 订单信息确认
             */
            dealorder.prototype.btnOrderHandle = function () {
                var self = dealorderself;
                self.orderHandle = ap.common.commonenum.OrderHandle.是.toString();
            };
            /**
             * 待发货-订单状态切换
             * @param key 订单状态
             */
            dealorder.prototype.btnSwithGoodsSend = function (key) {
                var self = dealorderself;
                if (self.isSave) {
                    return;
                }
                self.shouldHandleStatus = key;
                switch (self.shouldHandleStatus) {
                    case ap.common.commonenum.ShouldHandleStatus.添加备注:
                        if (self.reMarkTypeList.length <= 0) {
                            self.reMarkTypeList = commonFunction.enumArrayValue(ap.common.commonenum.ReMarkType, '', 0);
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.取消订单审核:
                        if (self.supplyResultList.length <= 0) {
                            // self.supplyResultList = commonFunction.enumToOptions(ap.common.commonenum.SupplyResult, '请选择拒绝理由');
                            self.selRefuseReason.options = commonFunction.enumToOptions(ap.common.commonenum.SupplyResult, "");
                            self.selRefuseReason.text = "请选择拒绝理由";
                            self.selRefuseReason.value = 0;
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.发货:
                        if (self.supplyResultList.length <= 0) {
                            self.selDelvierLogis.options = commonFunction.enumToOptions(ap.common.commonenum.DeliveryName, "");
                            self.selDelvierLogis.text = "请选择";
                            self.selDelvierLogis.value = 0;
                            self.deliveryName = "";
                            self.deliveryNameType = "";
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.审核申请:
                        if (self.supplyModeList.length <= 0) {
                            self.supplyModeList = commonFunction.enumArrayValue(ap.common.commonenum.SupplyMode, '', 0);
                        }
                        if (self.auditProcessResultList.length < 0) {
                            self.auditProcessResultList = commonFunction.enumArrayValue(ap.common.commonenum.AuditProcessResult, '', 0);
                        }
                        self.selAuditProcessResult.options = commonFunction.enumToOptions(ap.common.commonenum.AuditProcessResult, "");
                        self.selAuditProcessResult.text = "请选择拒绝理由";
                        self.selAuditProcessResult.value = 0;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.查询物流:
                        if (self.selDeliverCompany.options.length <= 0) {
                            self.selDeliverCompany.options = commonFunction.enumToOptions(ap.common.commonenum.DeliveryNameEx, "");
                            self.selDeliverCompany.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.内部核实:
                        if (self.selVerifyContent.options.length <= 0) {
                            self.selVerifyContent.options = commonFunction.enumToOptions(ap.common.commonenum.VerifyContent, "");
                            self.selVerifyContent.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.评价异常处理:
                        if (self.selExceptionType.options.length <= 0) {
                            self.selExceptionType.options = commonFunction.enumToOptions(ap.common.commonenum.ExceptionType, "");
                            self.selExceptionType.text = ap.common.commonenum.DropdownText[ap.common.commonenum.DropdownText.请选择];
                        }
                        if (self.abnormalCopingList.length <= 0) {
                            self.abnormalCopingList = commonFunction.enumArrayValue(ap.common.commonenum.AbnormalCoping, "", 0);
                        }
                        break;
                }
                commonFunction.removeAllDomTips();
            };
            /**
             * 快递公司选择
             */
            dealorder.prototype.btnDeliverCompany = function () {
                var self = dealorderself;
                self.deliverCompany = self.selDeliverCompany.text;
                Vue.nextTick(function () {
                    if (!$("#hidDeliverCompany").validate()) {
                        return;
                    }
                });
            };
            /**
             * 添加备注
             * @param value 备注类型key值
             */
            dealorder.prototype.btnMarkType = function (value) {
                var self = dealorderself;
                self.reMarkType = value;
                Vue.nextTick(function () {
                    if (!$("#hidRemark").validate()) {
                        return;
                    }
                });
            };
            /**
             * 申请处理
             * @param value 申请处理value值
             */
            dealorder.prototype.btnSupplyType = function (value) {
                var self = dealorderself;
                self.supplyType = value;
                commonFunction.removeAllDomTips();
            };
            /**
             * 取消申请处理-理由
             */
            dealorder.prototype.btnSupplyResult = function () {
                var self = dealorderself;
                self.supplyResult = self.selRefuseReason.text;
                Vue.nextTick(function () {
                    if (!$("#divSupplyResult").validate()) {
                        return;
                    }
                });
            };
            /**
             * 发货-快递选择
             */
            dealorder.prototype.btnDelivery = function () {
                var self = dealorderself;
                self.deliveryNameType = self.selDelvierLogis.text;
                commonFunction.removeInputTipsByID("inputDeliverName");
                self.deliveryName = self.deliveryNameType == ap.common.commonenum.DeliveryName[ap.common.commonenum.DeliveryName.其他] ? self.deliveryName : "";
                Vue.nextTick(function () {
                    if (!$("#divDeliver").validate()) {
                        return;
                    }
                });
            };
            /**
             * 发票类型选择
             * @param value 发票类型value值
             */
            dealorder.prototype.btnInvoiceType = function (value) {
                var self = dealorderself;
                commonFunction.removeInputTipsByID("inputTax");
                self.invoiceType = value;
                Vue.nextTick(function () {
                    $("#dlInvoiceType").validate();
                });
            };
            /**
             * 处理方式选择
             * @param value 处理方式value值
             */
            dealorder.prototype.btnDealWay = function (value) {
                var self = dealorderself;
                self.dealWay = value;
                if (self.dealWay == "联系买家拒收，重新下单") {
                    commonFunction.removeAllDomTipsByID("divNewAddress", 1);
                    commonFunction.removeAllDomTipsByID("divNewAddress", 2);
                }
                Vue.nextTick(function () {
                    $("#dlDealWay").validate();
                });
            };
            /**
             * 申请类型选择
             * @param value 申请类型value值
             */
            dealorder.prototype.btnSupplyMode = function (value) {
                var self = dealorderself;
                self.supplyMode = value;
                Vue.nextTick(function () {
                    $("#divSupplyMode").validate();
                });
            };
            /**
             * 申请处理选择
             * @param value 申请处理value值
             */
            dealorder.prototype.btnAuditProcess = function (value) {
                var self = dealorderself;
                self.auditProcess = value;
                if (value == "同意") {
                    commonFunction.removeDomTipsByID("selAuditProcessResult");
                }
                Vue.nextTick(function () {
                    $("#hidAuditProcess").validate();
                });
            };
            /**
             * 申请处理-理由选择
             */
            dealorder.prototype.btnAuditProcessResult = function () {
                var self = dealorderself;
                self.auditProcessResult = self.selAuditProcessResult.text;
                Vue.nextTick(function () {
                    $("#divAuditProcessResult").validate();
                });
            };
            /**
             * 异常类型选择
             */
            dealorder.prototype.btnExceptionType = function () {
                var self = dealorderself;
                self.exceptionType = self.selExceptionType.text;
                Vue.nextTick(function () {
                    $("#dlExceptionType").validate();
                });
            };
            /**
             * 对应处理选择
             * @param value 对应处理value值
             */
            dealorder.prototype.btnAbnormalCoping = function (value) {
                var self = dealorderself;
                self.abnormalCoping = value;
                Vue.nextTick(function () {
                    $("#dlAbnormalCoping").validate();
                });
            };
            /**
             * 核实内容选择
             */
            dealorder.prototype.btnVertify = function () {
                var self = dealorderself;
                self.verifyContent = self.selVerifyContent.text;
                Vue.nextTick(function () {
                    if (!$("#hidVerifyContent").validate()) {
                        return;
                    }
                });
                if (self.verifyContent != '其他') {
                    commonFunction.removeInputTipsByID("txtVertify");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            dealorder.prototype.on_updateOrderProcessInfo = function (data) {
                var self = dealorderself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.customerList[self.currentUserIndex].OrderProcessID = data.result;
                    self.handlerList.push({
                        OrderProcessID: data.result,
                        CustomerID: self.customerList[self.currentUserIndex].CustomerID,
                        OrderID: self.saveEntity.OrderID,
                        HandlerInfo: self.saveEntity.HandlerInfo,
                        TobeProcessedStatus: self.saveEntity.TobeProcessedStatus,
                        ShouldHandleStatus: self.saveEntity.ShouldHandleStatus
                    });
                    self.customerIds += self.customerList[self.currentUserIndex].CustomerID;
                    self.saveMessage();
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.已存在) {
                    Dialog.Alert("订单已处理", 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 聊天窗信息
             */
            dealorder.prototype.saveMessage = function () {
                var self = dealorderself;
                self.curCustomerInfo.ProcessResult = [];
                switch (self.shouldHandleStatus) {
                    case ap.common.commonenum.ShouldHandleStatus.催付款:
                        self.curCustomerInfo.ProcessResult.push(self.paymentWords);
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.核对订单:
                        self.curCustomerInfo.ProcessResult.push("特殊处理");
                        self.confirmOrderMessage = new ap.common.commonjson().OrderMessageConfirmOrder;
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.添加备注:
                        self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[0]);
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.取消订单审核:
                        if (self.supplyType == "同意") {
                            self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[1]);
                        }
                        else {
                            self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[2]);
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.发货:
                        self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[3]);
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.修改地址:
                        if (self.tobeProcessedStatus == ap.common.commonenum.TobeProcessedStatus.待发货) {
                            self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[4]);
                        }
                        else if (self.tobeProcessedStatus == ap.common.commonenum.TobeProcessedStatus.待收货) {
                            if (self.dealWay == ap.common.commonenum.DealWay[ap.common.commonenum.DealWay["联系买家拒收，重新下单"]]) {
                                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[6]);
                            }
                            else {
                                self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[7]);
                            }
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.开具发票:
                        self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[5]);
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.审核申请:
                        if (self.auditProcess == "同意") {
                            self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[8]);
                        }
                        else {
                            self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[9]);
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.查询物流:
                        self.isSendLogisticMessage = true;
                        self.curCustomerInfo.ProcessResult.push(self.logisticMessage);
                        if (self.saveLogisticMessage != "") {
                            self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[12]);
                        }
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.内部核实:
                        self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[10]);
                        break;
                    case ap.common.commonenum.ShouldHandleStatus.评价异常处理:
                        self.curCustomerInfo.ProcessResult.push(new ap.common.commonjson().OrderCommonMessage[11]);
                        break;
                }
            };
            /**
             * 点击联系物流公司
             */
            dealorder.prototype.btnViewLogis = function () {
                var self = dealorderself;
                if (self.deliverCompany != "") {
                    Dialog.Iframe("问题件查询", 500, 400, 'viewlogis.html?orderID=' + self.curCustomerInfo.OrderID);
                }
            };
            /**
             * 点击发送物流信息
             */
            dealorder.prototype.btnSendLogistic = function () {
                var self = dealorderself;
                self.saveLogisticMessage = "";
                self.bindSaveBasicInfo();
                self.saveEntity.HandlerInfo = JSON.stringify({
                    DeliverCompany: self.deliverCompany,
                    LogisticNumber: self.logisticNumber,
                    LogisticProblem: self.logisticProblem,
                    LogisticMessage: self.logisticMessage,
                    SaveLogisticMessage: self.saveLogisticMessage
                });
                self.action("/sendLogisticInfo/saveEntity");
            };
            /**
             * 发送物流信息回调
             * @param data
             */
            dealorder.prototype.on_sendLogisticInfo = function (data) {
                var self = dealorderself;
                self.isSendLogisticMessage = true;
                self.curCustomerInfo.ProcessResult = [];
                self.curCustomerInfo.ProcessResult.push(self.logisticMessage);
            };
            /**
             * 查询物流回调
             */
            dealorder.prototype.bindLogisticCallBack = function () {
                var self = dealorderself;
                //  self.curCustomerInfo.ProcessResult = []
                // self.curCustomerInfo.ProcessResult.push(self.logisticMessage);
            };
            return dealorder;
        }(ap.core.page));
        customer.dealorder = dealorder;
    })(customer = allpasshve.customer || (allpasshve.customer = {}));
})(allpasshve || (allpasshve = {}));
var dealorderself = new allpasshve.customer.dealorder("../workers/customerbll.js");
