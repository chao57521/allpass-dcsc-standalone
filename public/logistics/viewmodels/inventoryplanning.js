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
    var logistic;
    (function (logistic) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var inventoryplanning = /** @class */ (function (_super) {
            __extends(inventoryplanning, _super);
            function inventoryplanning(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.labelList = [];
                _this.label = "";
                _this.labelList1 = [];
                _this.label1 = "";
                _this.labelList2 = [];
                _this.label2 = "";
                _this.isSave = false;
                _this.orderBy = "";
                _this.saveEntity = {
                    TypeID: acbbTips.GetValue("EmptyGUID"),
                    TypeALabel: "",
                    TypeBLabel: "",
                    TypeCLabel: "",
                    InventoryInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.productList = [];
                _this.productAllocationList = [];
                _this.allocationList = ["AA1", "AA2", "AA3", "BB1", "BB2", "BB3", "CC1", "CC2", "CC3", "DD1", "DD2", "DD3", "EE1", "EE2", "EE3", "FF1", "FF2", "FF3", "GG1", "GG2", "GG3"];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID,
                    orderName: loginEntity.basicData.Warehouse
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            inventoryplanning.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.hidLabel = new ap.ui.widget.input("hidLabel");
                self.hidLabel1 = new ap.ui.widget.input("hidLabel1");
                self.hidLabel2 = new ap.ui.widget.input("hidLabel2");
            };
            /*初始化静态数据*/
            inventoryplanning.prototype.renderData = function () {
                var self = inventoryplanningself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                self.menu.options = commonFunction.GetLogisticWarehouseMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticWareHouseMenu.仓储规划;
                self.action("/getInventoryInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            inventoryplanning.prototype.initAtComplete = function () {
                var self = inventoryplanningself;
            };
            /*初始化动态数据*/
            inventoryplanning.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询列表-回调
             * @param data
             */
            inventoryplanning.prototype.on_getInventoryInfo = function (data) {
                var self = inventoryplanningself;
                self.productList = data.Table;
                self.productAllocationList = [];
                if (data.Table1 != null && data.Table1 != "" && data.Table1.length > 0) {
                    self.productList.forEach(function (item) {
                        self.productAllocationList.push({ ProductID: item.ProductID, ProductName: item.ProductName, StockLocation: item.StockLocation });
                    });
                    if (self.orderBy != "") {
                        if (self.orderBy == "up") {
                            self.productList.sort(self.compareAsc("YearSales"));
                        }
                        else if (self.orderBy == "down") {
                            self.productList.sort(self.compareDesc("YearSales"));
                        }
                    }
                    var obj = data.Table1[0];
                    self.labelList = JSON.parse(obj.TypeALabel);
                    self.labelList1 = JSON.parse(obj.TypeBLabel);
                    self.labelList2 = JSON.parse(obj.TypeCLabel);
                    self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                    self.hidLabel1.value = self.labelList1.length == 0 ? "" : self.labelList1.length;
                    self.hidLabel2.value = self.labelList2.length == 0 ? "" : self.labelList2.length;
                }
                else {
                    self.productList.forEach(function (item) {
                        item.YearSales = "";
                        item.YearSalesRate = "";
                        item.YearSalesTotal = "";
                        self.productAllocationList.push({ ProductID: item.ProductID, ProductName: item.ProductName, StockLocation: "" });
                    });
                }
            };
            /**
             * 添加A类商品
             */
            inventoryplanning.prototype.btnAddProductTypeA = function () {
                var self = inventoryplanningself;
                self.label = self.label.trim();
                if (self.labelList.length >= 6) {
                    Dialog.Alert("最多添加6个商品", 8);
                    return;
                }
                if (self.label == "") {
                    Dialog.Alert("请填写商品名", 8);
                    return;
                }
                self.labelList.push(self.label);
                self.label = "";
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                commonFunction.removeAllDomTips();
            };
            /**
             * 添加B类商品
             */
            inventoryplanning.prototype.btnAddProductTypeB = function () {
                var self = inventoryplanningself;
                self.label1 = self.label1.trim();
                if (self.labelList1.length >= 6) {
                    Dialog.Alert("最多添加6个商品", 8);
                    return;
                }
                if (self.label1 == "") {
                    Dialog.Alert("请填写商品名", 8);
                    return;
                }
                self.labelList1.push(self.label1);
                self.label1 = "";
                self.hidLabel1.value = self.labelList1.length == 0 ? "" : self.labelList1.length;
                commonFunction.removeAllDomTips();
            };
            /**
             * 添加C类商品
             */
            inventoryplanning.prototype.btnAddProductTypeC = function () {
                var self = inventoryplanningself;
                self.label2 = self.label2.trim();
                if (self.labelList2.length >= 6) {
                    Dialog.Alert("最多添加6个商品", 8);
                    return;
                }
                if (self.label2 == "") {
                    Dialog.Alert("请填写商品名", 8);
                    return;
                }
                self.labelList2.push(self.label2);
                self.label2 = "";
                self.hidLabel2.value = self.labelList2.length == 0 ? "" : self.labelList2.length;
                commonFunction.removeAllDomTips();
            };
            /**
             * 删除标签A
             * @param index
             */
            inventoryplanning.prototype.btnDelProductA = function (index) {
                var self = inventoryplanningself;
                self.labelList.splice(index, 1);
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                if (self.labelList.length == 0) {
                    commonFunction.removeAllDomTips();
                }
            };
            /**
             * 删除标签B
             * @param index
             */
            inventoryplanning.prototype.btnDelProductB = function (index) {
                var self = inventoryplanningself;
                self.labelList1.splice(index, 1);
                self.hidLabel1.value = self.labelList1.length == 0 ? "" : self.labelList1.length;
                if (self.labelList1.length == 0) {
                    commonFunction.removeAllDomTips();
                }
            };
            /**
             * 删除标签C
             * @param index
             */
            inventoryplanning.prototype.btnDelProductC = function (index) {
                var self = inventoryplanningself;
                self.labelList2.splice(index, 1);
                self.hidLabel2.value = self.labelList2.length == 0 ? "" : self.labelList2.length;
                if (self.labelList2.length == 0) {
                    commonFunction.removeAllDomTips();
                }
            };
            /**
             * 下载
             */
            inventoryplanning.prototype.btnDownLoad = function () {
                var url = location.protocol + "//" + acbbBasicConfig.webapi_IP + "/api/logistics/ExportInventory?v=" + Math.random() + '&taskDataID=' + loginEntity.taskDataID;
                window.open(url);
            };
            /**
             * 点击排序
             * @param value
             */
            inventoryplanning.prototype.btnSort = function (value) {
                var self = inventoryplanningself;
                self.orderBy = value;
                if (value == "up") {
                    self.productList.sort(self.compareAsc("YearSales"));
                }
                else {
                    self.productList.sort(self.compareDesc("YearSales"));
                }
            };
            /**
             * 排序DESC
             * @param sortName
             */
            inventoryplanning.prototype.compareAsc = function (sortName) {
                return function (a, b) {
                    var value1;
                    var value2;
                    if (a != "" && b != "") {
                        value1 = parseFloat(a[sortName]);
                        value2 = parseFloat(b[sortName]);
                    }
                    else {
                        value1 = a[sortName];
                        value2 = b[sortName];
                    }
                    if (value1 > value2) {
                        return 1;
                    }
                    else if (value1 < value2) {
                        return -1;
                    }
                    else {
                        return 0;
                    }
                };
            };
            /**
             * 排序 ASC
             * @param sortName
             */
            inventoryplanning.prototype.compareDesc = function (sortName) {
                return function (a, b) {
                    var value1;
                    var value2;
                    if (a != "" && b != "") {
                        value1 = parseFloat(a[sortName]);
                        value2 = parseFloat(b[sortName]);
                    }
                    else {
                        value1 = a[sortName];
                        value2 = b[sortName];
                    }
                    if (value1 > value2) {
                        return -1;
                    }
                    else if (value1 < value2) {
                        return 1;
                    }
                    else {
                        return 0;
                    }
                };
            };
            /**
             * 保存
             */
            inventoryplanning.prototype.btnSave = function () {
                var self = inventoryplanningself;
                if (!$("#divform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.TypeALabel = JSON.stringify(self.labelList);
                    self.saveEntity.TypeBLabel = JSON.stringify(self.labelList1);
                    self.saveEntity.TypeCLabel = JSON.stringify(self.labelList2);
                    var inventoryList_1 = [];
                    self.productList.forEach(function (item) {
                        var obj = self.productAllocationList.filter(function (x) { return x.ProductID == item.ProductID; })[0];
                        inventoryList_1.push({
                            ProductID: item.ProductID,
                            YearSales: item.YearSales,
                            YearSalesRate: item.YearSalesRate,
                            YearSalesTotal: item.YearSalesTotal,
                            StockLocation: obj.StockLocation
                        });
                    });
                    self.saveEntity.InventoryInfo = JSON.stringify(inventoryList_1);
                    self.action("/updateInventory/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            inventoryplanning.prototype.on_updateInventory = function (data) {
                var self = inventoryplanningself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return inventoryplanning;
        }(ap.core.page));
        logistic.inventoryplanning = inventoryplanning;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var inventoryplanningself = new allpassdcsc.logistic.inventoryplanning("../workers/logisticwarehousebll.js");
