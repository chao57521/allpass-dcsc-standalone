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
** 创建日期: 20220914
** 描 述: 添加访问人群
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editcrowd = /** @class */ (function (_super) {
            __extends(editcrowd, _super);
            function editcrowd(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.taskName = ap.common.commonenum.OnlinepromotionSelectMuiltName;
                _this.promoUnitsID = new ap.scripts.common.acbbcommon().getQueryString("PromotionUnitsID");
                _this.selectedCrowdsID = new ap.scripts.common.acbbcommon().getQueryString("SelectedCrowdsID");
                _this.isSave = false;
                _this.hidePrice = "";
                _this.hideSex = "";
                _this.hideAge = "";
                _this.hideQuota = "";
                _this.hideCity = "";
                _this.hideOccupation = "";
                _this.subType = 1;
                _this.spCrowd = [];
                _this.spOldCrowd = [];
                _this.isAllAdd = false;
                _this.unitPriceIds = "";
                _this.UnitPriceCheck = [
                    { "id": 1, "value": "0-20" },
                    { "id": 2, "value": "20-50" },
                    { "id": 3, "value": "50-100" },
                    { "id": 4, "value": "100-300" },
                    { "id": 5, "value": "300以上" }
                ];
                _this.sexIds = "";
                _this.SexCheck = [
                    { "id": 1, "value": "女" },
                    { "id": 2, "value": "男" }
                ];
                _this.ageIds = "";
                _this.AgeCheck = [
                    { "id": 1, "value": "18-24岁" },
                    { "id": 2, "value": "25-29岁" },
                    { "id": 3, "value": "30-34岁" },
                    { "id": 4, "value": "35-39岁" },
                    { "id": 5, "value": "40-49岁" },
                    { "id": 6, "value": "50岁以上" }
                ];
                _this.quotaIds = "";
                _this.QuotaCheck = [
                    { "id": 1, "value": "300元以下" },
                    { "id": 2, "value": "300-399元" },
                    { "id": 3, "value": "400-549元" },
                    { "id": 4, "value": "550-749元" },
                    { "id": 5, "value": "750-1049元" },
                    { "id": 6, "value": "1050元及以上" }
                ];
                _this.cityLevelIds = "";
                _this.CityLevelCheck = [
                    { "id": 1, "value": "一级城市" },
                    { "id": 2, "value": "二级城市" },
                    { "id": 3, "value": "三级城市" },
                    { "id": 4, "value": "四级城市" },
                    { "id": 5, "value": "五级城市" },
                    { "id": 6, "value": "六级城市" }
                ];
                _this.occupationIds = "";
                _this.OccupationCheck = [
                    { "id": 1, "value": "公务员" },
                    { "id": 2, "value": "医护人员" },
                    { "id": 3, "value": "白领" },
                    { "id": 4, "value": "教职工" },
                    { "id": 5, "value": "学生" },
                    { "id": 6, "value": "媒体从业者" },
                    { "id": 7, "value": "科研人员" },
                    { "id": 8, "value": "金融从业者" },
                    { "id": 9, "value": "其他" }
                ];
                /* 基础属性人群保存实体 */
                _this.saveEntity = {
                    SelectedCrowdsID: "",
                    PromotionUnitsID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    CrowdName: "基础属性人群",
                    CrowdType: 1,
                    Premium: "10",
                    UnitPrice: "",
                    Sex: "",
                    Age: "",
                    MonthlyQuota: "",
                    ResidentCityLevel: "",
                    Occupation: "",
                };
                _this.selectedCorwdsList = [];
                /* 基础属性人群保存实体 */
                _this.saveSpecialEntity = {
                    PromotionUnitsID: "",
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    selectedCorwds: []
                };
                _this.searchEntity = {
                    selectedCrowdsID: _this.selectedCrowdsID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editcrowd.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            editcrowd.prototype.renderData = function () {
                var self = this;
                self.action("/getSelectedCrowdsEntity/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editcrowd.prototype.initAtComplete = function () {
                var self = editcrowdself;
            };
            /*初始化动态数据*/
            editcrowd.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消
             */
            editcrowd.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 获取精选人群
             * @param data
             */
            editcrowd.prototype.on_getSelectedCrowdsEntity = function (data) {
                var self = editcrowdself;
                if (data != null && data != "") {
                    self.saveEntity.CrowdName = data.CrowdName;
                    self.saveEntity.Premium = data.Premium.toString();
                    self.saveEntity.SelectedCrowdsID = data.SelectedCrowdsID;
                    self.saveEntity.PromotionUnitsID = data.PromotionUnitsID;
                    self.unitPriceIds = data.UnitPrice == null ? "" : data.UnitPrice + ',';
                    self.sexIds = data.Sex == null ? "" : data.Sex + ',';
                    self.ageIds = data.Age == null ? "" : data.Age + ',';
                    self.quotaIds = data.MonthlyQuota == null ? "" : data.MonthlyQuota + ',';
                    self.cityLevelIds = data.ResidentCityLevel == null ? "" : data.ResidentCityLevel + ',';
                    self.occupationIds = data.Occupation == null ? "" : data.Occupation + ',';
                }
            };
            /**
             * 多选
             * @param id 选项索引
             * @param type 选项类型
             */
            editcrowd.prototype.selectMuilt = function (id, type) {
                var self = editcrowdself;
                switch (type) {
                    case self.taskName.类目笔单价:
                        self.unitPriceIds = commonFunction.getMultipleChoiceResult(self.unitPriceIds, id);
                        Vue.nextTick(function () {
                            $("#hidePrice").validate();
                        });
                        break;
                    case self.taskName.性别:
                        self.sexIds = commonFunction.getMultipleChoiceResult(self.sexIds, id);
                        Vue.nextTick(function () {
                            $("#hideSex").validate();
                        });
                        break;
                    case self.taskName.年龄:
                        self.ageIds = commonFunction.getMultipleChoiceResult(self.ageIds, id);
                        Vue.nextTick(function () {
                            $("#hideAge").validate();
                        });
                        break;
                    case self.taskName.月均消费额度:
                        self.quotaIds = commonFunction.getMultipleChoiceResult(self.quotaIds, id);
                        Vue.nextTick(function () {
                            $("#hideQuota").validate();
                        });
                        break;
                    case self.taskName.用户常驻城市级别:
                        self.cityLevelIds = commonFunction.getMultipleChoiceResult(self.cityLevelIds, id);
                        Vue.nextTick(function () {
                            $("#hideCity").validate();
                        });
                        break;
                    case self.taskName.职业:
                        self.occupationIds = commonFunction.getMultipleChoiceResult(self.occupationIds, id);
                        Vue.nextTick(function () {
                            $("#hideOccupation").validate();
                        });
                        break;
                }
            };
            /**
             * 判断是否选中
             * @param id 选项索引
             * @param type 选项类型
             * @returns
             */
            editcrowd.prototype.isSelected = function (id, type) {
                var self = editcrowdself;
                switch (type) {
                    case self.taskName.类目笔单价:
                        return self.UnitPriceIds.indexOf(id) > -1 ? true : false;
                    case self.taskName.性别:
                        return self.SexIds.indexOf(id) > -1 ? true : false;
                    case self.taskName.年龄:
                        return self.AgeIds.indexOf(id) > -1 ? true : false;
                    case self.taskName.月均消费额度:
                        return self.QuotaIds.indexOf(id) > -1 ? true : false;
                    case self.taskName.用户常驻城市级别:
                        return self.CityLevelIds.indexOf(id) > -1 ? true : false;
                    case self.taskName.职业:
                        return self.OccupationIds.indexOf(id) > -1 ? true : false;
                }
            };
            /**
             * 值变化选中
             * @param item
             */
            editcrowd.prototype.handle = function (item) {
                var self = editcrowdself;
                var filter = self.spOldCrowd.filter(function (p) { return p.SelectedCrowdsID == item.SelectedCrowdsID; });
                if (filter[0].Premium != Number(item.Premium)) {
                    var newfilter = self.spCrowd.filter(function (i) { return i.SelectedCrowdsID == item.SelectedCrowdsID; });
                    newfilter[0].isSel = true;
                }
            };
            /**
             * 保存事件
             * @returns
             */
            editcrowd.prototype.btnSave = function () {
                var self = editcrowdself;
                if (!$(".m-formbox1").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.PromotionUnitsID = self.promoUnitsID;
                self.saveEntity.CrowdType = self.subType;
                self.saveEntity.UnitPrice = self.unitPriceIds.substring(0, self.unitPriceIds.length - 1).split(',').sort().join(',') + ",";
                self.saveEntity.Sex = self.sexIds.substring(0, self.sexIds.length - 1).split(',').sort().join(',') + ",";
                self.saveEntity.Age = self.ageIds.substring(0, self.ageIds.length - 1).split(',').sort().join(',') + ",";
                self.saveEntity.MonthlyQuota = self.quotaIds.substring(0, self.quotaIds.length - 1).split(',').sort().join(',') + ",";
                self.saveEntity.ResidentCityLevel = self.cityLevelIds.substring(0, self.cityLevelIds.length - 1).split(',').sort().join(',') + ",";
                self.saveEntity.Occupation = self.occupationIds.substring(0, self.occupationIds.length - 1).split(',').sort().join(',') + ",";
                self.action("/updateSelectedCrowds/saveEntity");
            };
            /**
             * 修改基础访客人群-回调
             * @param data
             */
            editcrowd.prototype.on_updateSelectedCrowds = function (data) {
                var self = editcrowdself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.promomanageself.getSelectedCrowdsData();
                        window.parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            /**
             * 添加特殊属性人群回调
             * @param data
             */
            editcrowd.prototype.on_insertPromotionSpecialSelectedCrowds = function (data) {
                var self = editcrowdself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.promomanageself.getSelectedCrowdsData();
                        window.parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            /**
             * 查看人群画像
             */
            editcrowd.prototype.viewPortrait = function () {
                window.top.open("../../onlinepromotion/views/crowprotrait.html");
            };
            return editcrowd;
        }(ap.core.page));
        onlinestore.editcrowd = editcrowd;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var editcrowdself = new AllpassHVE.onlinestore.editcrowd("../workers/onlinepromotionbll.js");
