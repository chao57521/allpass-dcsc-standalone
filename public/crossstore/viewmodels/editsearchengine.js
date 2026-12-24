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
    var crossstore;
    (function (crossstore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editsearchengine = /** @class */ (function (_super) {
            __extends(editsearchengine, _super);
            function editsearchengine(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.labelList = [];
                _this.label = "";
                _this.areaList = [];
                _this.genderList = [];
                _this.agesList = [];
                _this.interestsList = [];
                _this.matchModeList = [];
                _this.saveEntity = {
                    SearchEngineID: acbbTips.GetValue("EmptyGUID"),
                    Budget: "",
                    SingleBid: "",
                    Area: "",
                    Gender: "",
                    Ages: "",
                    Interests: "",
                    KeyWords: "",
                    MatchMode: 0,
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editsearchengine.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
                self.hidLabel = new ap.ui.widget.input("hidLabel");
            };
            /*初始化静态数据*/
            editsearchengine.prototype.renderData = function () {
                var self = editsearchengineself;
                self.rightsidebar.taskSort = ap.common.commonenum.CrossStoreTaskName.店铺运营;
                //菜单
                self.menu.options = commonFunction.getCrossStoreMenu();
                self.menu.defaultOption = ap.common.commonenum.CrossStoreMenu.店铺营销;
                self.areaList = commonFunction.enumArrayValue(ap.common.commonenum.Area, "", 0);
                self.genderList = commonFunction.enumArrayValue(ap.common.commonenum.Gender, "", 0);
                self.agesList = commonFunction.enumArrayValue(ap.common.commonenum.Ages, "", 0);
                self.interestsList = commonFunction.enumArrayValue(ap.common.commonenum.Interests, "", 0);
                self.matchModeList = commonFunction.enumArrayValue(ap.common.commonenum.MatchMode, "", 0);
                self.action("/getMarketingSearchEngineInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editsearchengine.prototype.initAtComplete = function () {
                var self = editsearchengineself;
            };
            /*初始化动态数据*/
            editsearchengine.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            editsearchengine.prototype.on_getMarketingSearchEngineInfo = function (data) {
                var self = editsearchengineself;
                if (data != null && data != "") {
                    self.saveEntity.SearchEngineID = data.SearchEngineID;
                    self.saveEntity.Budget = data.Budget;
                    self.saveEntity.SingleBid = data.SingleBid;
                    self.saveEntity.Area = data.Area;
                    self.saveEntity.Gender = data.Gender;
                    self.saveEntity.Ages = data.Ages;
                    self.saveEntity.Interests = data.Interests;
                    self.saveEntity.MatchMode = data.MatchMode;
                    self.labelList = JSON.parse(data.KeyWords);
                }
            };
            /**
             * 复选框选中/取消
             * @param titleName 字段
             * @param index 值
             */
            editsearchengine.prototype.btnCheck = function (titleName, value) {
                var self = editsearchengineself;
                self.saveEntity[titleName] = commonFunction.getMultipleChoiceResult(self.saveEntity[titleName], value);
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 单选选中/取消
             * @param titleName 字段
             * @param index 值
             */
            editsearchengine.prototype.btnRadio = function (titleName, key) {
                var self = editsearchengineself;
                self.saveEntity[titleName] = key;
                Vue.nextTick(function () {
                    ap.ui.widget.Validate.validInput(document.querySelector("#hid" + titleName));
                });
            };
            /**
             * 添加标签
             */
            editsearchengine.prototype.btnAddLabel = function () {
                var self = editsearchengineself;
                if (self.labelList.length >= 10) {
                    Dialog.Alert("最多添加10个关键词", 8);
                    return;
                }
                if (self.label == "") {
                    Dialog.Alert("请填写关键词内容", 8);
                    return;
                }
                self.labelList.push(self.label);
                self.label = "";
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                commonFunction.removeDomTipsByID("MatchMode1");
            };
            /**
             * 删除标签
             * @param index
             */
            editsearchengine.prototype.btnDelLabel = function (index) {
                var self = editsearchengineself;
                self.labelList.splice(index, 1);
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
            };
            /**
             * 保存
             */
            editsearchengine.prototype.btnSave = function () {
                var self = editsearchengineself;
                if (!$("#tableform").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.Budget = parseInt(self.saveEntity.Budget);
                    self.saveEntity.SingleBid = parseFloat(self.saveEntity.SingleBid);
                    self.saveEntity.KeyWords = JSON.stringify(self.labelList);
                    self.action("/updateSearchEngineInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            editsearchengine.prototype.on_updateSearchEngineInfo = function (data) {
                var self = editsearchengineself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.SearchEngineID = data.result;
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                }
            };
            return editsearchengine;
        }(ap.core.page));
        crossstore.editsearchengine = editsearchengine;
    })(crossstore = allpasshve.crossstore || (allpasshve.crossstore = {}));
})(allpasshve || (allpasshve = {}));
var editsearchengineself = new allpasshve.crossstore.editsearchengine("../workers/activitybll.js");
