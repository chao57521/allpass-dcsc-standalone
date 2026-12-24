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
        var priceinventory = /** @class */ (function (_super) {
            __extends(priceinventory, _super);
            function priceinventory(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.isRender = false;
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.addMessage = "添加规格后价格及库存已填写内容会被清空，是否确认保存？";
                _this.delMessage = "删除规格后价格及库存已填写内容会被清空，是否确认删除？";
                _this.delIndex = -1;
                _this.addIndex = -1;
                _this.specificationList = [];
                _this.secificationBodyList = [];
                _this.headList = [];
                _this.bodyList = [];
                _this.saveEntity = {
                    ProductID: _this.productID,
                    ModuleName: ap.common.commonenum.ProductModuleName.价格与库存,
                    ProductDetail: "",
                    ExperimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID
                };
                _this.producInfoEntity = {
                    SpecificationName: "",
                    Specification: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            priceinventory.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            priceinventory.prototype.renderData = function () {
                var self = priceinventoryself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.商品发布;
                if (self.productID != null && self.productID != "") {
                    self.action("/getProductInfo/" + self.productID);
                }
                else {
                    self.isRender = true;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            priceinventory.prototype.initAtComplete = function () {
                var self = priceinventoryself;
            };
            /*初始化动态数据*/
            priceinventory.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            priceinventory.prototype.on_getProductInfo = function (data) {
                var self = priceinventoryself;
                if (data != null && data != '') {
                    if (data.Specification != null && data.Specification != "") {
                        self.secificationBodyList = JSON.parse(data.Specification);
                        self.specificationList = JSON.parse(data.SpecificationName);
                        self.bodyList = [];
                        self.specificationList.forEach(function (item, index) {
                            if (item.parameterList.length > 0) {
                                self.headList.push({ spicifyName: item.spicifyName });
                            }
                        });
                    }
                }
                self.isRender = true;
            };
            /**
             * 判断是否填写过
             */
            priceinventory.prototype.bindIsExistStockPrice = function () {
                var self = priceinventoryself;
                var existList = self.secificationBodyList.filter(function (x) { return x.inventory > 0; });
                if (existList.length > 0) {
                    return true;
                }
                else {
                    return false;
                }
            };
            /**
             * 加载头部
             */
            priceinventory.prototype.bindHead = function () {
                var self = priceinventoryself;
                self.headList = [];
                self.bodyList = [];
                self.specificationList.forEach(function (item, index) {
                    if (item.parameterList.length > 0) {
                        self.headList.push({ spicifyName: '规格' + (index + 1) });
                        self.bodyList.push(item);
                    }
                });
                self.bindBody();
            };
            /**
             * 添加规格
             */
            priceinventory.prototype.btnAddSpecificaty = function () {
                var self = priceinventoryself;
                if (self.specificationList.length >= 3) {
                    return;
                }
                self.specificationList.push({ spicifyName: "规格" + (self.specificationList.length + 1), paramValue: "", parameterList: [] });
                commonFunction.removeAllDomTips();
            };
            /**
             * 删除规格-询问
             * @param index
             */
            priceinventory.prototype.btnDelSpecificaty = function (index) {
                var self = priceinventoryself;
                self.delIndex = index;
                var delChildrenCount = self.specificationList[index].parameterList.length;
                if (delChildrenCount <= 0) {
                    self.btnDelSpecificatyData();
                }
                else {
                    if (self.bindIsExistStockPrice()) {
                        Dialog.changeLogisticMsg(self.delMessage, self.btnDelSpecificatyData);
                    }
                    else {
                        self.btnDelSpecificatyData();
                    }
                }
                // self.bindBody();
            };
            /**
             * 删除规格-具体方法
             * @param index
             */
            priceinventory.prototype.btnDelSpecificatyData = function () {
                var self = priceinventoryself;
                var index = self.delIndex;
                var delChildrenCount = self.specificationList[index].parameterList.length;
                self.specificationList.splice(index, 1);
                self.specificationList.forEach(function (item, index) {
                    item.spicifyName = '规格' + (index + 1);
                });
                if (delChildrenCount > 0) {
                    self.bindHead();
                }
                ;
                // self.bindBody();
                commonFunction.removeAllDomTips();
            };
            /**
             * 保存规格对应的内容
             * @param index
             */
            priceinventory.prototype.btnSaveParam = function (index) {
                var self = priceinventoryself;
                var currentParaValue = self.specificationList[index].paramValue;
                if (currentParaValue == "") {
                    Dialog.Alert("规格" + (index + 1) + "内容不能为空", 8);
                    return;
                }
                if (self.specificationList[index].parameterList.length >= 10) {
                    Dialog.Alert("最多添加10个规格名称", 8);
                    return;
                }
                self.addIndex = index;
                if (self.bindIsExistStockPrice()) {
                    Dialog.changeLogisticMsg(self.addMessage, function () {
                        self.specificationList[self.addIndex].paramValue = "";
                        self.specificationList[self.addIndex].parameterList.push(currentParaValue);
                        self.bindHead();
                    });
                }
                else {
                    self.specificationList[self.addIndex].paramValue = "";
                    self.specificationList[self.addIndex].parameterList.push(currentParaValue);
                    self.bindHead();
                }
            };
            /**
             * 删除规格对应的内容-询问
             * @param index 规格索引
             * @param subIndex 对应内容索引
             */
            priceinventory.prototype.btnDelParam = function (index, subIndex) {
                var self = priceinventoryself;
                if (self.bindIsExistStockPrice()) {
                    Dialog.changeLogisticMsg(self.delMessage, function () {
                        self.specificationList[index].parameterList.splice(subIndex, 1);
                        self.bindHead();
                        commonFunction.removeAllDomTips();
                    });
                }
                else {
                    self.specificationList[index].parameterList.splice(subIndex, 1);
                    self.bindHead();
                    commonFunction.removeAllDomTips();
                }
                // self.bindBody();
            };
            /**
             * 绑定表格
             */
            priceinventory.prototype.bindBody = function () {
                var self = priceinventoryself;
                self.secificationBodyList = [];
                var tempList = [];
                if (self.bodyList.length == 1) {
                    self.bodyList[0].parameterList.forEach(function (item, index) {
                        self.secificationBodyList.push({
                            tdList: [{ parameName: item, colLength: 1 }],
                            inventory: (item.inventory != null ? item.inventory : ""),
                            price: (item.price != null ? item.price : ""),
                            isSave: 1
                        });
                    });
                }
                else if (self.bodyList.length == 2) {
                    self.bodyList[0].parameterList.forEach(function (item, index) {
                        var nextTdLenth = self.bodyList[1].parameterList.length;
                        var tempTdList = [{ parameName: item, colLength: nextTdLenth }];
                        self.bodyList[1].parameterList.forEach(function (nextItem, nextIndex) {
                            if (nextIndex > 0) {
                                tempTdList = [];
                            }
                            tempTdList.push({ parameName: nextItem, colLength: 1 });
                            self.secificationBodyList.push({
                                tdList: tempTdList,
                                inventory: "",
                                price: "",
                                isSave: 1
                            });
                        });
                    });
                }
                else if (self.bodyList.length == 3) {
                    self.bodyList[0].parameterList.forEach(function (item, index) {
                        var parentLength = self.bodyList[1].parameterList.length * self.bodyList[2].parameterList.length;
                        var tempTdList = [{ parameName: item, colLength: parentLength }];
                        var fisrtLeng = 1;
                        var nextTdLenth = self.bodyList[1].parameterList.length;
                        self.bodyList[1].parameterList.forEach(function (nextItem, nextIndex) {
                            if (nextIndex > 0) {
                                tempTdList = [];
                            }
                            tempTdList.push({ parameName: nextItem, colLength: self.specificationList[2].parameterList.length });
                            var subNextTdLenth = self.bodyList[2].parameterList.length;
                            self.bodyList[2].parameterList.forEach(function (subNextItem, subNextIndex) {
                                if (subNextIndex > 0) {
                                    tempTdList = [];
                                }
                                tempTdList.push({ parameName: subNextItem, colLength: 1 });
                                self.secificationBodyList.push({
                                    tdList: tempTdList,
                                    inventory: "",
                                    price: "",
                                    isSave: 1
                                });
                            });
                        });
                    });
                }
            };
            /**
             * 上一步
             */
            priceinventory.prototype.btnBeforeStep = function () {
                var self = priceinventoryself;
                window.location.href = "productpublish.html?productID=" + self.productID + "&type=" + self.type;
            };
            /**
             * 确定并下一步
             */
            priceinventory.prototype.btnNextStep = function () {
                var self = priceinventoryself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (self.secificationBodyList.length <= 0) {
                    Dialog.Alert("至少添加1个商品规格", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.producInfoEntity.Specification = JSON.stringify(self.secificationBodyList);
                    self.producInfoEntity.SpecificationName = JSON.stringify(self.specificationList);
                    self.saveEntity.ProductDetail = JSON.stringify(self.producInfoEntity);
                    self.action("/updateProductInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            priceinventory.prototype.on_updateProductInfo = function (data) {
                var self = priceinventoryself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ProductID = data.result;
                    self.productID = data.result;
                    setTimeout(function () {
                        window.location.href = "productdetail.html?productID=" + self.productID + "&type=" + self.type;
                    }, 500);
                }
                else if (data.flag == -4) {
                    Dialog.Alert(data.ErrorMessage, 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return priceinventory;
        }(ap.core.page));
        crossstore.priceinventory = priceinventory;
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
var priceinventoryself = new allpassdcsc.crossstore.priceinventory("../workers/productbll.js");
