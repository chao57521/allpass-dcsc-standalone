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
** 创建日期: 2022年09月06日 13时49分
** 描 述:    客户服务与管理-客户咨询回复
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var customer;
    (function (customer) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var consultreplay = /** @class */ (function (_super) {
            __extends(consultreplay, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function consultreplay(businessName) {
                var _this = _super.call(this, businessName) || this;
                //当前选中客户
                _this.currentUserIndex = 0; //左侧用户高亮
                //已经完成的题
                _this.customerConsultIds = "";
                //图片路径
                _this.imgurl = commonFunction.getOss_base_file_url();
                //客户列表
                _this.customerList = [];
                //咨询问题列表
                _this.questionList = [];
                //学生回答列表
                _this.consultProcessList = [];
                //是否保存
                _this.isSave = true;
                //当前用户
                _this.curCustomerInfo = {
                    CustomerID: "",
                    CustomerName: "",
                    CustomerImg: "",
                    QuestionSetID: "",
                    QuestionContent: "",
                    QuestionResult: "",
                    TempResult: "",
                    ConsultProcessID: ""
                };
                //当前问题
                _this.curQuestionInfo = {
                    QuestionSetID: "",
                    QuestionContent: "",
                    Answer: ""
                };
                //商品信息
                _this.productnInfo = {
                    ProductName: "",
                    ProductImg: "",
                    ProductPrice: "",
                    BasicInfoList: [],
                    StockInfoList: [],
                    PromotionActivity: ""
                };
                //保存实体
                _this.saveEntity = {
                    ConsultProcessID: acbbTips.GetValue("EmptyGUID"),
                    CustomerID: "",
                    QuestionSetID: "",
                    QuestionResult: "",
                    ExperimentID: loginEntity.experimentID
                };
                //选项
                _this.questionOptionList = [];
                _this.currentUserEntity = {
                    userPicUrl: "",
                    userIndex: 0,
                    replyStatus: true
                };
                _this.searchEntity = {
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            consultreplay.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /**
             * 初始化静态数据
             */
            consultreplay.prototype.renderData = function () {
                var self = consultreplayself;
                self.rightsidebar.taskSort = ap.common.commonenum.CustomerTaskName.客户咨询回复;
                self.action("/getConsultList/searchEntity");
            };
            /**
            * 页面js,css加载完成，相当于window.onload()
            */
            consultreplay.prototype.initAtComplete = function () {
                var self = consultreplayself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            consultreplay.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            consultreplay.prototype.on_getConsultList = function (data) {
                var self = consultreplayself;
                self.currentUserIndex = 0;
                if (data != null && data != "") {
                    self.customerList = data.CustomerList;
                    self.questionList = data.QuestionList;
                    self.consultProcessList = data.ConsultProcessList;
                    self.consultProcessList.forEach(function (item) {
                        self.customerConsultIds += item.CustomerID + ",";
                    });
                    var goodsInfo = data.GoodsInfo[0];
                    if (goodsInfo != null && goodsInfo != "") {
                        self.productnInfo.ProductName = goodsInfo.ProductName;
                        self.productnInfo.ProductImg = goodsInfo.ProductImg;
                        self.productnInfo.ProductPrice = goodsInfo.ProductPrice;
                        self.productnInfo.PromotionActivity = goodsInfo.PromotionActivity.replaceAll("\r\n", "<br/>");
                        self.productnInfo.StockInfoList = JSON.parse(goodsInfo.StockInfo);
                        self.productnInfo.BasicInfoList = JSON.parse(goodsInfo.BasicInfo);
                    }
                    self.bindCurConsultInfo();
                }
            };
            /**
             * 绑定当前客户和客户的问题
             */
            consultreplay.prototype.bindCurConsultInfo = function () {
                var self = consultreplayself;
                self.curCustomerInfo.CustomerID = self.customerList[self.currentUserIndex].CustomerID;
                self.curCustomerInfo.CustomerName = self.customerList[self.currentUserIndex].CustomerName;
                self.curCustomerInfo.CustomerImg = self.customerList[self.currentUserIndex].CustomerImg;
                self.curCustomerInfo.QuestionResult = self.customerList[self.currentUserIndex].QuestionResult;
                self.curCustomerInfo.QuestionSetID = self.questionList[self.currentUserIndex].QuestionSetID;
                self.curCustomerInfo.QuestionContent = self.questionList[self.currentUserIndex].QuestionContent;
                var tempConsultProcessList = self.consultProcessList.filter(function (item) { return item.CustomerID == self.curCustomerInfo.CustomerID && item.QuestionSetID == self.curCustomerInfo.QuestionSetID; });
                if (tempConsultProcessList.length > 0) {
                    self.curCustomerInfo.QuestionResult = tempConsultProcessList[0].QuestionResult;
                    self.curCustomerInfo.ConsultProcessID = tempConsultProcessList[0].ConsultProcessID;
                    self.curCustomerInfo.TempResult = tempConsultProcessList[0].QuestionResult;
                }
                else {
                    self.curCustomerInfo.QuestionResult = "";
                    self.curCustomerInfo.ConsultProcessID = "00000000-0000-0000-0000-000000000000";
                    self.curCustomerInfo.TempResult = "";
                }
                var tempQuestion = [];
                tempQuestion.push(self.questionList[self.currentUserIndex].OptionA);
                tempQuestion.push(self.questionList[self.currentUserIndex].OptionB);
                tempQuestion.push(self.questionList[self.currentUserIndex].OptionC);
                if (self.questionList[self.currentUserIndex].OptionD != null && self.questionList[self.currentUserIndex].OptionD != "") {
                    tempQuestion.push(self.questionList[self.currentUserIndex].OptionD);
                }
                self.questionOptionList = tempQuestion.sort();
            };
            /**
             * 快速回复选择
             * @param value 选项值
             */
            consultreplay.prototype.btnQuickReply = function (value) {
                var self = consultreplayself;
                if (self.curCustomerInfo.ConsultProcessID == "00000000-0000-0000-0000-000000000000") {
                    self.curCustomerInfo.TempResult = value;
                }
            };
            /**
             * 单选框加置灰样式
             * @param name
             */
            consultreplay.prototype.bindradioClass = function (name) {
                var styleName = "";
                var self = consultreplayself;
                if (self.curCustomerInfo.ConsultProcessID != "00000000-0000-0000-0000-000000000000") {
                    if (self.curCustomerInfo.TempResult == name) {
                        return "dis";
                    }
                    else {
                        return "unseldis";
                    }
                }
                ;
                if (self.curCustomerInfo.TempResult == name) {
                    return "icon-radiosel";
                }
            };
            /**
             * 发送
             */
            consultreplay.prototype.btnSendClick = function () {
                var self = consultreplayself;
                if (self.curCustomerInfo.ConsultProcessID == acbbTips.GetValue("EmptyGUID")) {
                    self.saveEntity.ConsultProcessID = self.curCustomerInfo.ConsultProcessID = acbbTips.GetValue("EmptyGUID");
                    self.saveEntity.CustomerID = self.curCustomerInfo.CustomerID;
                    self.saveEntity.QuestionResult = self.curCustomerInfo.TempResult;
                    self.saveEntity.QuestionSetID = self.curCustomerInfo.QuestionSetID;
                    if (self.saveEntity.QuestionResult == '') {
                        Dialog.Alert("请选择回复内容", 8);
                        return;
                    }
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/updateConsultProcess/saveEntity");
                    }
                }
            };
            /**
             * 发送回调
             * @param data
             */
            consultreplay.prototype.on_updateConsultProcess = function (data) {
                var self = consultreplayself;
                self.isSave = true;
                if (data.flag > 0) {
                    self.curCustomerInfo.QuestionResult = self.curCustomerInfo.TempResult;
                    self.customerConsultIds += self.curCustomerInfo.CustomerID + ",";
                    self.curCustomerInfo.ConsultProcessID = data.result;
                    self.consultProcessList.push({
                        ConsultProcessID: self.curCustomerInfo.ConsultProcessID,
                        CustomerID: self.curCustomerInfo.CustomerID,
                        QuestionResult: self.curCustomerInfo.QuestionResult,
                        QuestionSetID: self.curCustomerInfo.QuestionSetID
                    });
                    //  self.customerList[self.currentUserIndex].QuestionResult = self.curCustomerInfo.QuestionResult;
                    //self.customerList[self.currentUserIndex].ConsultProcessID = self.curCustomerInfo.ConsultProcessID;
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    // Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    // Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                    Dialog.Alert(data.message, 8);
                }
            };
            /**
             * 切换左侧用户
             * @param index 用户索引
             */
            consultreplay.prototype.btnSwithCustomer = function (index) {
                var self = consultreplayself;
                self.currentUserIndex = index;
                self.bindCurConsultInfo();
            };
            return consultreplay;
        }(ap.core.page));
        customer.consultreplay = consultreplay;
    })(customer = allpasshve.customer || (allpasshve.customer = {}));
})(allpasshve || (allpasshve = {}));
var consultreplayself = new allpasshve.customer.consultreplay("../workers/customerbll.js");
