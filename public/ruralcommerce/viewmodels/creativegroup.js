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
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var creativegroup = /** @class */ (function (_super) {
            __extends(creativegroup, _super);
            function creativegroup(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.groupID = new ap.scripts.common.acbbcommon().getQueryString("groupID");
                _this.productID = new ap.scripts.common.acbbcommon().getQueryString("productID");
                _this.isSave = false;
                _this.groupNumDay = "";
                _this.groupNumHour = "";
                _this.groupNum = "";
                _this.groupDuration = "";
                _this.openGroupNum = "";
                _this.joinGroupNum = "";
                _this.groupTypeList = [];
                _this.limitUserTypeList = [];
                _this.productList = [];
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    productID: _this.productID
                };
                _this.saveEntity = {
                    GroupID: _this.groupID,
                    ProductID: _this.productID,
                    ActivityName: "",
                    DayType: 0,
                    GroupDuration: 0,
                    GroupNum: 0,
                    GroupType: 0,
                    ActivityInfo: "",
                    LimitUserType: 0,
                    OpenGroupNum: 0,
                    JoinGroupNum: 0,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            creativegroup.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.selUnit = new ap.ui.widget.select("selUnit");
            };
            /*初始化静态数据*/
            creativegroup.prototype.renderData = function () {
                var self = creativegroupsetself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品店铺运营;
                self.groupTypeList = commonFunction.enumArrayValue(ap.common.commonenum.GroupType, "", 0);
                self.limitUserTypeList = commonFunction.enumArrayValue(ap.common.commonenum.LimitUserType, "", 0);
                //菜单
                self.menu.options = commonFunction.getRuralMenu();
                self.menu.defaultOption = ap.common.commonenum.RuralcommerceMenu.创意营销;
                self.selUnit.options = [
                    { value: "1", text: "天" },
                    { value: "2", text: "时" },
                ];
                self.action("/getCreativeGroupInfo/searchEntity/");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            creativegroup.prototype.initAtComplete = function () {
                var self = creativegroupsetself;
            };
            /*初始化动态数据*/
            creativegroup.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            creativegroup.prototype.addProductClick = function () {
                Dialog.Iframe("选择活动商品", 600, 400, 'productedit.html');
            };
            /**
             * 查询-回调
             * @param data
             */
            creativegroup.prototype.on_getCreativeGroupInfo = function (data) {
                var self = creativegroupsetself;
                if (data.ProductInfo != null && data.ProductInfo != "") {
                    var productEntity = data.ProductInfo;
                    self.productList.push({
                        ProductID: productEntity.ProductID,
                        ProductTitle: productEntity.ProductTitle,
                        ProductImg: productEntity.ProductImg,
                        PriceList: self.bindPriceList(productEntity.Specification)
                    });
                }
                if (data.GroupInfo != null && data.GroupInfo != "") {
                    var groupEntity = data.GroupInfo;
                    self.saveEntity.ActivityName = groupEntity.ActivityName;
                    self.saveEntity.GroupID = groupEntity.GroupID;
                    self.saveEntity.GroupType = groupEntity.GroupType;
                    self.saveEntity.LimitUserType = groupEntity.LimitUserType;
                    self.groupDuration = groupEntity.GroupDuration;
                    self.groupNum = groupEntity.GroupNum;
                    self.openGroupNum = groupEntity.OpenGroupNum;
                    self.joinGroupNum = groupEntity.JoinGroupNum;
                    self.selUnit.value = groupEntity.DayType;
                    self.productList = JSON.parse(groupEntity.ActivityInfo);
                    if (groupEntity.DayType == 1) {
                        self.selUnit.text = "天";
                    }
                    else {
                        self.selUnit.text = "时";
                    }
                }
                else {
                    self.selUnit.text = "天";
                    self.selUnit.value = 1;
                }
            };
            /**
             * 价格转成数组
             * @param Specification
             */
            creativegroup.prototype.bindPriceList = function (Specification) {
                try {
                    if (!Specification) {
                        return [];
                    }
                    var tempPriceList_1 = [];
                    JSON.parse(Specification).forEach(function (item) {
                        item.parameters.forEach(function (subitem) {
                            tempPriceList_1.push({ OrginPrice: subitem.price, AtivePrice: "", LimitNum: "" });
                        });
                    });
                    return tempPriceList_1;
                }
                catch (e) {
                    return '';
                }
            };
            /**
             * 开团时长选择
             * @param dayType
             */
            creativegroup.prototype.btnDayType = function (dayType) {
                var self = creativegroupsetself;
                self.saveEntity.DayType = dayType;
                if (dayType == 1) {
                    self.groupNumHour = "";
                }
                else {
                    self.groupNumDay = "";
                }
                commonFunction.removeInputTipsByID("txtDay");
                commonFunction.removeInputTipsByID("txtHour");
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hidDayType"));
                });
            };
            /**
             * 单选框选择
             * @param key 选中的key
             * @param tag 标记
             */
            creativegroup.prototype.btnRadio = function (key, tag) {
                var self = creativegroupsetself;
                self.saveEntity[tag] = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + tag));
                });
            };
            /**
           * 保存
           */
            creativegroup.prototype.btnSave = function () {
                var self = creativegroupsetself;
                if (!$("#tbCreativeGroup").validate()) {
                    return;
                }
                if (!self.isSave) {
                    //开团时长
                    self.saveEntity.GroupDuration = parseInt(self.groupDuration);
                    self.saveEntity.DayType = parseInt(self.selUnit.value);
                    //优惠信息
                    self.saveEntity.ActivityInfo = JSON.stringify(self.productList);
                    self.saveEntity.OpenGroupNum = parseInt(self.openGroupNum);
                    self.saveEntity.JoinGroupNum = parseInt(self.joinGroupNum);
                    self.saveEntity.GroupNum = parseInt(self.groupNum);
                    self.action("/updateCreativeGroupInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            creativegroup.prototype.on_updateCreativeGroupInfo = function (data) {
                var self = creativegroupsetself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        self.btnReturn();
                    }, 500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            /**
             * 返回
             */
            creativegroup.prototype.btnReturn = function () {
                var self = creativegroupsetself;
                window.location.href = "creativeproduct.html?innovationType=" + ap.common.commonenum.InnovationType.拼团;
            };
            return creativegroup;
        }(ap.core.page));
        ruralcommerce.creativegroup = creativegroup;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var creativegroupsetself = new allpassdcsc.ruralcommerce.creativegroup("../workers/creativebll.js");
