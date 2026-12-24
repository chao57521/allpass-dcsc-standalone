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
        var examproduct = /** @class */ (function (_super) {
            __extends(examproduct, _super);
            function examproduct(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.stockID = new ap.scripts.common.acbbcommon().getQueryString("stockID");
                _this.deviceList = [
                    { id: 1, url: "../../images/student/scan-gun.jpg", isSel: false },
                    { id: 2, url: "../../images/student/scan-rfid.jpg", isSel: false },
                    { id: 3, url: "../../images/student/scan-code.jpg", isSel: false }
                ];
                _this.isScanResShow = false;
                _this.isLoadingShow = false;
                _this.productList = [];
                _this.sumPrice = 0;
                _this.wareHouseType = -1;
                _this.scanInfo = "";
                _this.supplier = "";
                _this.stockTime = "";
                _this.isSave = false;
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    stockID: _this.stockID
                };
                _this.saveEntity = {
                    StockManageID: acbbTips.GetValue("EmptyGUID"),
                    StockID: _this.stockID,
                    ScanTool: 0,
                    IsStock: "",
                    NotStock: "",
                    DetailInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            examproduct.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.selReason = new ap.ui.widget.select("selReason");
            };
            /*初始化静态数据*/
            examproduct.prototype.renderData = function () {
                var self = examproductself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                //select
                this.selReason.options = [
                    { value: '0', text: "商品名称不相符" },
                    { value: '1', text: "编码不相符" },
                    { value: '2', text: "规格不相符" },
                    { value: '3', text: "单位不相符" },
                    { value: '4', text: "单价不相符" },
                    { value: '5', text: "数量不相符" },
                    { value: '6', text: "总价不相符" }
                ];
                this.selReason.text = "请选择";
                self.action("/getStockInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            examproduct.prototype.initAtComplete = function () {
                var self = examproductself;
            };
            /*初始化动态数据*/
            examproduct.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            examproduct.prototype.on_getStockInfo = function (data) {
                var self = examproductself;
                var basicObj = data.BasicStockEntity;
                self.productList = JSON.parse(basicObj.StockWarrant);
                self.sumPrice = basicObj.WarrantTotal;
                self.scanInfo = basicObj.ScanData;
                self.supplier = basicObj.Supplier;
                self.stockTime = basicObj.StockTime;
                if (data.StudentStockEntity != null && data.StudentStockEntity != "") {
                    var obj = data.StudentStockEntity;
                    self.saveEntity.StockManageID = obj.StockManageID;
                    self.saveEntity.IsStock = obj.IsStock;
                    self.saveEntity.NotStock = obj.NotStock;
                    self.saveEntity.ScanTool = obj.ScanTool;
                    self.saveEntity.DetailInfo = obj.DetailInfo;
                    if (self.saveEntity.IsStock == '否') {
                        self.selReason.text = self.saveEntity.NotStock;
                    }
                }
            };
            /**
             * 选择扫描工具
             * @param index
             */
            examproduct.prototype.btnScan = function (index) {
                var self = examproductself;
                self.saveEntity.ScanTool = index;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidScanTool"));
                });
            };
            /**
             * 开始扫描
             */
            examproduct.prototype.btnScanInfo = function () {
                var self = examproductself;
                if (self.saveEntity.ScanTool != 0) {
                    self.isScanResShow = true;
                    setTimeout(function () {
                        self.isLoadingShow = true;
                    }, 1500);
                }
            };
            /**
             * 是否可以入库 选择
             * @param value
             */
            examproduct.prototype.btnRadio = function (value) {
                var self = examproductself;
                self.saveEntity.IsStock = value;
                if (value == "是") {
                    self.saveEntity.NotStock = "";
                    self.selReason.text = "请选择";
                    commonFunction.removeDomTipsByID("selReason");
                }
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidIsStock"));
                });
            };
            /**
             * 下拉框选择
             */
            examproduct.prototype.btnReson = function () {
                var self = examproductself;
                self.saveEntity.NotStock = self.selReason.text;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidNotStock"));
                });
            };
            /**
            * 保存
            */
            examproduct.prototype.btnSave = function () {
                var self = examproductself;
                if (!$("#divform").validate()) {
                    return;
                }
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateStock/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            examproduct.prototype.on_updateStock = function (data) {
                var self = examproductself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "warehousingmanage.html";
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return examproduct;
        }(ap.core.page));
        crossstore.examproduct = examproduct;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var examproductself = new allpassdcsc.crossstore.examproduct("../workers/logisticwarehousebll.js");
