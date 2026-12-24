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
var allpasshve;
(function (allpasshve) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var product = /** @class */ (function (_super) {
            __extends(product, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function product(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.list = [];
                _this.isRender = false;
                _this.isSave = false;
                _this.maxorderNum = 0;
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID
                };
                _this.saveEntity = {
                    ShopID: acbbTips.GetValue("EmptyGUID"),
                    ShopType: "",
                    ShopName: "",
                    Introduction: "",
                    MainCategory: "",
                    BusinessLicense: "",
                    ProductionLicense: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID
                };
                /**
                 * 删除子分类实体
                 */
                _this.deleteSubClassfiyEntity = {
                    ProductSubClassfyID: '',
                    ExperimentID: loginEntity.experimentID
                };
                /**
                 * 删除分类实体
                 */
                _this.deleteClassfiyEntity = {
                    ProductClassfyID: '',
                    ExperimentID: loginEntity.experimentID
                };
                /**
                 * 删除分类实体
                 */
                _this.moveClassfiyEntity = {
                    ProductClassfyID: '',
                    moveType: 1
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            product.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            product.prototype.renderData = function () {
                var self = productself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.商品分类;
                self.action("/getProductClassfiyList/searchEntity");
            };
            /**
             * 查询-回调
             * @param data
             */
            product.prototype.on_getProductClassfiyList = function (data) {
                var self = productself;
                self.list = data;
                self.list.forEach(function (item) {
                    if (item.OrderNum > self.maxorderNum) {
                        self.maxorderNum = item.OrderNum;
                    }
                });
                self.isRender = true;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            product.prototype.initAtComplete = function () {
                var self = productself;
            };
            /*初始化动态数据*/
            product.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 保存回调
             * @param data
             */
            product.prototype.on_updateShopInfo = function (data) {
                var self = productself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.ShopID = data.result;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 添加分类
             */
            product.prototype.addClassfy = function () {
                var self = productself;
                Dialog.Iframe("添加分类", 500, 200, 'productclassfyedit.html?OrderNum=' + (parseInt(self.maxorderNum) + 1));
            };
            /**
            * 添加分类
            */
            product.prototype.addsubClassfy = function (productClassfyID) {
                var self = productself;
                Dialog.Iframe("添加子分类", 500, 200, 'productclassfyedit.html?productClassfyID=' + productClassfyID);
            };
            product.prototype.removeSubClassfy = function (productSubClassfyID) {
                var self = productself;
                self.deleteSubClassfiyEntity.ProductSubClassfyID = productSubClassfyID;
                if (self.isSave) {
                    return;
                }
                Dialog.DeleteMsg('子分类', function () {
                    self.isSave = true;
                    self.action("/deleteSubClassfiyInfo/deleteSubClassfiyEntity");
                });
            };
            product.prototype.on_deleteSubClassfiyInfo = function (data) {
                var self = productself;
                self.isSave = false;
                if (data.flag != 1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                Dialog.Alert("删除成功", 1);
                self.action("/getProductClassfiyList/searchEntity");
            };
            product.prototype.removeClassfy = function (productClassfyID) {
                var self = productself;
                self.deleteClassfiyEntity.ProductClassfyID = productClassfyID;
                if (self.isSave) {
                    return;
                }
                Dialog.DeleteMsg('分类', function () {
                    self.isSave = true;
                    self.action("/deleteClassfiy/deleteClassfiyEntity");
                });
            };
            product.prototype.on_deleteClassfiy = function (data) {
                var self = productself;
                self.isSave = false;
                if (data.flag != 1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                Dialog.Alert("删除成功", 1);
                self.action("/getProductClassfiyList/searchEntity");
            };
            /**
             *
             * @param productClassfyID
             * @param index
             * @param moveType
             */
            product.prototype.move = function (productClassfyID, index, moveType) {
                var self = productself;
                if (moveType == 1 && index == 0) {
                    return;
                }
                if (moveType == 2 && index == self.list.length - 1) {
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.moveClassfiyEntity.moveType = moveType;
                self.moveClassfiyEntity.ProductClassfyID = productClassfyID;
                self.action("/classfiyMove/moveClassfiyEntity");
            };
            product.prototype.on_classfiyMove = function (data) {
                var self = productself;
                self.isSave = false;
                if (data.flag != 1) {
                    Dialog.Alert(data.ErrorMessage, 8);
                    return;
                }
                Dialog.Alert("移动成功", 1);
                self.action("/getProductClassfiyList/searchEntity");
            };
            return product;
        }(ap.core.page));
        ruralcommerce.product = product;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var productself = new allpasshve.ruralcommerce.product("../workers/productbll.js");
