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
** 创建人: 崔学全
** 创建日期: 2022年09月07日 15时09分
** 描 述: 新建推广单元
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinepromotion;
    (function (onlinepromotion) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var addpromogoods = /** @class */ (function (_super) {
            __extends(addpromogoods, _super);
            function addpromogoods(businessName) {
                var _this = _super.call(this, businessName) || this;
                //全选
                _this.selectall = false;
                //列表
                _this.promoUnitListTmp = [];
                //列表
                _this.promoUnitList = [];
                //暂无数据
                _this.isnodata = false;
                _this.buildSelected = [];
                _this.isSave = false;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.MarketDescribeRequest = {
                    ModuleName: 1,
                    ExperimentID: loginentity.experimentID,
                    UserID: loginentity.userID,
                    TaskDataID: loginentity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.getPromotionUnitsEntity = {
                    taskMainID: loginentity.taskMainID,
                    taskDataID: loginentity.taskDataID
                };
                _this.searchEntity = {
                    ExperimentID: loginentity.experimentID,
                    TaskDataID: loginentity.taskDataID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            addpromogoods.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.saveBtn = new ap.ui.widget.button("saveBtn");
            };
            /*初始化静态数据*/
            addpromogoods.prototype.renderData = function () {
                var self = addpromogoodsself;
                self.action("/getPromotionUnits/getPromotionUnitsEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            addpromogoods.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            addpromogoods.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*加载数据回调*/
            addpromogoods.prototype.on_getPromotionUnits = function (data) {
                var self = addpromogoodsself;
                if (data.length > 0) {
                    data.forEach(function (ele) {
                        ele.IsChecked = false;
                    });
                    self.promoUnitList = data;
                    //self.promoUnitListTmp = data
                }
                //self.action("/getOnlinePlanInfo/searchEntity")
            };
            addpromogoods.prototype.on_getOnlinePlanInfo = function (data) {
                var self = addpromogoodsself;
                if (data.Table1.length > 1) {
                    data.Table1.forEach(function (ele) {
                        if (self.buildSelected.filter(function (p) { return p == ele.ProductID; }).length == 0) {
                            self.buildSelected.push(ele.ProductID);
                        }
                    });
                    self.promoUnitListTmp.forEach(function (ele) {
                        if (self.buildSelected.filter(function (p) { return p == ele.PromotionUnitsID; }).length > 0) {
                            ele.isEdit = false;
                        }
                        else {
                            ele.isEdit = true;
                        }
                    });
                    self.promoUnitList = JSON.parse(JSON.stringify(self.promoUnitListTmp));
                }
                else {
                    self.promoUnitListTmp.forEach(function (ele) {
                        ele.isEdit = true;
                    });
                    self.promoUnitList = JSON.parse(JSON.stringify(self.promoUnitListTmp));
                }
            };
            /**
           * 设置不可选中样式
           * @param item
           * @returns
           */
            addpromogoods.prototype.selPromoStyle = function (item) {
                var style = "";
                if (item.IsChecked) {
                    style = "icon-checkboxsel ";
                }
                // if (item.isEdit == null) {
                //     return style;
                // }
                // if (!item.isEdit) {
                //     style += " dis ";
                // }
                return style;
            };
            /**
             * 全选
             */
            addpromogoods.prototype.checkAll = function () {
                var self = addpromogoodsself;
                // var count = 0;
                // self.promoUnitList.forEach(ele => {
                //     if (ele.isEdit) {
                //         count++;
                //     }
                // });
                // if (count == 0) {
                //     return;
                // }
                if (!self.selectall) {
                    self.promoUnitList.forEach(function (ele) {
                        ele.IsChecked = true;
                        // if (ele.isEdit) {
                        //     ele.IsChecked = true;
                        // }
                    });
                }
                else {
                    self.promoUnitList.forEach(function (ele) {
                        ele.IsChecked = false;
                    });
                }
                self.selectall = !self.selectall;
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            addpromogoods.prototype.checkOne = function (index) {
                var self = addpromogoodsself;
                // if (!self.promoUnitList[index].isEdit) { return };
                self.promoUnitList[index].IsChecked = !self.promoUnitList[index].IsChecked;
                // self.selectall = self.promoUnitList.filter(p => p.IsChecked == false && p.isEdit == true).length > 0 ? false : true;
                self.selectall = self.promoUnitList.filter(function (p) { return p.IsChecked == false; }).length > 0 ? false : true;
            };
            /**
             * 取消按钮事件
             */
            addpromogoods.prototype.cancelClick = function () {
                parent.Dialog.Close();
            };
            /**
             * 保存事件
             * @returns
             */
            addpromogoods.prototype.saveBut = function () {
                var self = addpromogoodsself;
                // if (self.promoUnitList.filter(p => p.IsChecked == true).length == 0 && self.promoUnitList.filter(p => p.isEdit == false).length > 0) {
                //     Dialog.Alert("不需要再添加推广单元！", -1);
                //     return;
                // }
                if (self.promoUnitList.filter(function (p) { return p.IsChecked == true; }).length == 0) {
                    Dialog.Alert("请先勾选推广单元！", -1);
                    return;
                }
                self.MarketDescribeRequest.DescriptionInfo = self.promoUnitList.filter(function (p) { return p.IsChecked == true; }).map((function (item) { return item.PromotionUnitsID; })).join(',');
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.action("/insertPromotionUnits/MarketDescribeRequest");
            };
            /**
             * 新增推广单元回调
             * @param data
             */
            addpromogoods.prototype.on_insertPromotionUnits = function (data) {
                var self = addpromogoodsself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        //返回推广单元设置页面
                        window.parent.promoplanandunitself.GetRenderData(); //推广计划与推广单元设置数据刷新
                        parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.AlertTime(data.ErrorMessage, -1, 2000);
                }
            };
            return addpromogoods;
        }(ap.core.page));
        onlinepromotion.addpromogoods = addpromogoods;
    })(onlinepromotion = AllpassHVE.onlinepromotion || (AllpassHVE.onlinepromotion = {}));
})(AllpassHVE || (AllpassHVE = {}));
var addpromogoodsself = new AllpassHVE.onlinepromotion.addpromogoods("../workers/onlinepromotionbll.js");
