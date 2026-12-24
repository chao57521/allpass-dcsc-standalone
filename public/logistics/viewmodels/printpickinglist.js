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
var allpassdcsc;
(function (allpassdcsc) {
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var printpickinglist = /** @class */ (function (_super) {
            __extends(printpickinglist, _super);
            function printpickinglist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.deliveOrderID = new ap.scripts.common.acbbcommon().getQueryString("deliveOrderID");
                _this.deliverID = new ap.scripts.common.acbbcommon().getQueryString("deliverID");
                _this.shelvesList = [];
                _this.pickingList = [];
                _this.colsNum = 0;
                _this.sumAmount = 0;
                _this.isSave = false;
                _this.orderInfo = {
                    Buyer: "",
                    OrderNum: "",
                    OrderTime: "",
                    PayTime: "",
                    PickJobNum: "",
                    PickJobTime: "",
                    WareHouseNum: "",
                    Picker: "",
                };
                _this.searchEntity = {
                    deliveOrderID: _this.deliveOrderID,
                    deliverID: _this.deliverID
                };
                _this.saveEntity = {
                    DeliverID: _this.deliverID,
                    DeliveOrderID: _this.deliveOrderID,
                    PickList: "",
                    Package: "",
                    FreightInfo: "",
                    DeliverInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    OperationName: 1 //操作类型:1.打印拣货单/重新打印拣货单 2.包装/重新包装 3.运费估算 4.发货/重新发货
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            printpickinglist.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
            };
            /*初始化静态数据*/
            printpickinglist.prototype.renderData = function () {
                var self = crossprintpickinglistself;
                self.action("/getDicDeliver/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            printpickinglist.prototype.initAtComplete = function () {
                var self = crossprintpickinglistself;
            };
            /*初始化动态数据*/
            printpickinglist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            printpickinglist.prototype.on_getDicDeliver = function (data) {
                var self = crossprintpickinglistself;
                var basicDeliverOrderEntity = data.BasicDeliverOrderEntity;
                self.shelvesList = JSON.parse(basicDeliverOrderEntity.LocationMapData);
                self.orderInfo.Buyer = basicDeliverOrderEntity.Buyer;
                self.orderInfo.OrderNum = basicDeliverOrderEntity.OrderNum;
                self.orderInfo.OrderTime = basicDeliverOrderEntity.OrderTime;
                self.orderInfo.PayTime = basicDeliverOrderEntity.PayTime;
                self.orderInfo.PickJobNum = JSON.parse(basicDeliverOrderEntity.PickList).PickJobNum;
                self.orderInfo.PickJobTime = JSON.parse(basicDeliverOrderEntity.PickList).PickJobTime;
                self.orderInfo.WareHouseNum = JSON.parse(basicDeliverOrderEntity.PickList).WareHouseNum;
                self.orderInfo.Picker = JSON.parse(basicDeliverOrderEntity.PickList).Picker;
                if (data.LogisticsDeliverEntity != null && data.LogisticsDeliverEntity != "") {
                    self.pickingList = JSON.parse(data.LogisticsDeliverEntity.PickList);
                    self.pickingList.forEach(function (item) {
                        var arr = Object.keys(item);
                        self.colsNum = arr.length;
                        self.sumAmount += parseFloat(item.TotalNum) * 100;
                    });
                }
                else {
                    self.pickingList = JSON.parse(basicDeliverOrderEntity.PickList).PickList;
                    self.pickingList.forEach(function (item) {
                        var arr = Object.keys(item);
                        self.colsNum = arr.length;
                        item.Allocation = "";
                        self.sumAmount += parseFloat(item.TotalNum) * 100;
                    });
                }
                self.sumAmount = self.sumAmount / 100;
            };
            /**
              * 保存
              */
            printpickinglist.prototype.btnSave = function () {
                var self = crossprintpickinglistself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.PickList = JSON.stringify(self.pickingList);
                    self.action("/updateDeliverInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            printpickinglist.prototype.on_updateDeliverInfo = function (data) {
                var self = crossprintpickinglistself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "deliverylogismanage.html";
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return printpickinglist;
        }(ap.core.page));
        crossstore.printpickinglist = printpickinglist;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var crossprintpickinglistself = new allpassdcsc.crossstore.printpickinglist("../workers/logisticorderbll.js");
