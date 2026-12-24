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
        var addcrowd = /** @class */ (function (_super) {
            __extends(addcrowd, _super);
            function addcrowd(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.taskName = ap.common.commonenum.OnlinepromotionSelectMuiltName;
                _this.promoUnitsID = new ap.scripts.common.acbbcommon().getQueryString("PromotionUnitsID");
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
                _this.UnitPriceIds = [];
                _this.UnitPriceCheck = [
                    { "id": 1, "value": "0-20元" },
                    { "id": 2, "value": "20-50元" },
                    { "id": 3, "value": "50-100元" },
                    { "id": 4, "value": "100-300元" },
                    { "id": 5, "value": "300元以上" }
                ];
                _this.SexIds = [];
                _this.SexCheck = [
                    { "id": 1, "value": "女" },
                    { "id": 2, "value": "男" }
                ];
                _this.AgeIds = [];
                _this.AgeCheck = [
                    { "id": 1, "value": "18-24岁" },
                    { "id": 2, "value": "25-29岁" },
                    { "id": 3, "value": "30-34岁" },
                    { "id": 4, "value": "35-39岁" },
                    { "id": 5, "value": "40-49岁" },
                    { "id": 6, "value": "50岁以上" }
                ];
                _this.QuotaIds = [];
                _this.QuotaCheck = [
                    { "id": 1, "value": "300元以下" },
                    { "id": 2, "value": "300-399元" },
                    { "id": 3, "value": "400-549元" },
                    { "id": 4, "value": "550-749元" },
                    { "id": 5, "value": "750-1049元" },
                    { "id": 6, "value": "1050元及以上" }
                ];
                _this.CityLevelIds = [];
                _this.CityLevelCheck = [
                    { "id": 1, "value": "一级城市" },
                    { "id": 2, "value": "二级城市" },
                    { "id": 3, "value": "三级城市" },
                    { "id": 4, "value": "四级城市" },
                    { "id": 5, "value": "五级城市" },
                    { "id": 6, "value": "六级城市" }
                ];
                _this.OccupationIds = [];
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
                    PromotionUnitsID: "",
                    StudentID: "",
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
                    ExperimentID: loginEntity.experimentID,
                    PromotionUnitsID: _this.promoUnitsID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            addcrowd.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            addcrowd.prototype.renderData = function () {
                var self = this;
                self.searchEntity.PromotionUnitsID = self.promoUnitsID;
                self.action("/getBuiltSelectedCrowds/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            addcrowd.prototype.initAtComplete = function () {
                var self = addcrowdself;
            };
            /*初始化动态数据*/
            addcrowd.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消
             */
            addcrowd.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 获取精选人群
             * @param data
             */
            addcrowd.prototype.on_getBuiltSelectedCrowds = function (data) {
                var self = addcrowdself;
                if (data.Table.length > 0) {
                    data.Table.forEach(function (ele) {
                        ele.isSel = false,
                            ele.isEdit = true;
                    });
                    if (data.Table1.length > 0) {
                        data.Table.forEach(function (ele) {
                            var filter = data.Table1.filter(function (p) { return p.BasicSelectedCrowdsID == ele.SelectedCrowdsID; });
                            if (filter.length > 0) {
                                ele.isEdit = false;
                                ele.Premium = filter[0].Premium;
                            }
                        });
                    }
                    self.spCrowd = data.Table;
                    self.spOldCrowd = JSON.parse(JSON.stringify(self.spCrowd));
                }
            };
            /**
             * 多选
             * @param id 选项索引
             * @param type 选项类型
             */
            addcrowd.prototype.selectMuilt = function (id, type) {
                var self = addcrowdself;
                switch (type) {
                    case self.taskName.类目笔单价:
                        var index = self.UnitPriceIds.indexOf(id);
                        if (index > -1) {
                            self.UnitPriceIds.splice(index, 1);
                        }
                        else {
                            self.UnitPriceIds.push(id);
                        }
                        self.hidePrice = self.UnitPriceIds.toString();
                        Vue.nextTick(function () {
                            $("#hidePrice").validate();
                        });
                        break;
                    case self.taskName.性别:
                        var index = self.SexIds.indexOf(id);
                        if (index > -1) {
                            self.SexIds.splice(index, 1);
                        }
                        else {
                            self.SexIds.push(id);
                        }
                        self.hideSex = self.SexIds.toString();
                        Vue.nextTick(function () {
                            $("#hideSex").validate();
                        });
                        break;
                    case self.taskName.年龄:
                        var index = self.AgeIds.indexOf(id);
                        if (index > -1) {
                            self.AgeIds.splice(index, 1);
                        }
                        else {
                            self.AgeIds.push(id);
                        }
                        self.hideAge = self.AgeIds.toString();
                        Vue.nextTick(function () {
                            $("#hideAge").validate();
                        });
                        break;
                    case self.taskName.月均消费额度:
                        var index = self.QuotaIds.indexOf(id);
                        if (index > -1) {
                            self.QuotaIds.splice(index, 1);
                        }
                        else {
                            self.QuotaIds.push(id);
                        }
                        self.hideQuota = self.QuotaIds.toString();
                        Vue.nextTick(function () {
                            $("#hideQuota").validate();
                        });
                        break;
                    case self.taskName.用户常驻城市级别:
                        var index = self.CityLevelIds.indexOf(id);
                        if (index > -1) {
                            self.CityLevelIds.splice(index, 1);
                        }
                        else {
                            self.CityLevelIds.push(id);
                        }
                        self.hideCity = self.CityLevelIds.toString();
                        Vue.nextTick(function () {
                            $("#hideCity").validate();
                        });
                        break;
                    case self.taskName.职业:
                        var index = self.OccupationIds.indexOf(id);
                        if (index > -1) {
                            self.OccupationIds.splice(index, 1);
                        }
                        else {
                            self.OccupationIds.push(id);
                        }
                        self.hideOccupation = self.OccupationIds.toString();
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
            addcrowd.prototype.isSelected = function (id, type) {
                var self = addcrowdself;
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
            addcrowd.prototype.handle = function (item) {
                var self = addcrowdself;
                var filter = self.spOldCrowd.filter(function (p) { return p.SelectedCrowdsID == item.SelectedCrowdsID; });
                if (filter[0].Premium != Number(item.Premium)) {
                    var newfilter = self.spCrowd.filter(function (i) { return i.SelectedCrowdsID == item.SelectedCrowdsID; });
                    newfilter[0].isSel = true;
                }
            };
            /**
             * 保存事件
             * @param type 1 基础人群保存 2 特殊属性人群保存
             * @returns
             */
            addcrowd.prototype.saveBut = function (type) {
                var self = addcrowdself;
                if (type == 1) {
                    if (!$(".m-formbox1").validate()) {
                        return false;
                    }
                    if (self.isSave) {
                        return;
                    }
                    self.isSave = true;
                    self.saveEntity.PromotionUnitsID = self.promoUnitsID;
                    self.saveEntity.CrowdType = self.subType;
                    self.saveEntity.UnitPrice = self.UnitPriceIds.sort().toString();
                    self.saveEntity.Sex = self.SexIds.sort().toString();
                    self.saveEntity.Age = self.AgeIds.sort().toString();
                    self.saveEntity.MonthlyQuota = self.QuotaIds.sort().toString();
                    self.saveEntity.ResidentCityLevel = self.CityLevelIds.sort().toString();
                    self.saveEntity.Occupation = self.OccupationIds.sort().toString();
                    self.action("/insertPromotionSelectedCrowds/saveEntity");
                }
                else {
                    if (!$(".m-formbox2").validate()) {
                        return false;
                    }
                    var filter = self.spCrowd.filter(function (ele) { return ele.isSel && ele.isEdit; });
                    if (filter.length > 0) {
                        if (self.isSave) {
                            return;
                        }
                        self.isSave = true;
                        self.selectedCorwdsList = [];
                        filter.forEach(function (item) {
                            self.selectedCorwdsList.push({
                                SelectedCrowdsID: item.SelectedCrowdsID,
                                Premium: Number(item.Premium),
                                CrowdName: item.CrowdName
                            });
                        });
                        self.saveSpecialEntity.selectedCorwds = self.selectedCorwdsList;
                        self.saveSpecialEntity.PromotionUnitsID = self.promoUnitsID;
                        self.action("/insertPromotionSpecialSelectedCrowds/saveSpecialEntity");
                    }
                    else {
                        Dialog.Alert("请选择要添加的精选人群！", -1);
                    }
                }
            };
            /**
             * 添加基础属性人群回调
             * @param data
             */
            addcrowd.prototype.on_insertPromotionSelectedCrowds = function (data) {
                var self = addcrowdself;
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
            addcrowd.prototype.on_insertPromotionSpecialSelectedCrowds = function (data) {
                var self = addcrowdself;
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
             * tab 切换
             * @param index
             */
            addcrowd.prototype.selType = function (index) {
                var self = addcrowdself;
                self.subType = index;
                self.saveEntity.CrowdType = self.subType;
                if (index == 1) {
                    self.saveEntity.CrowdName = "基础属性人群";
                    self.saveEntity.Premium = "10";
                    self.saveEntity.UnitPrice = "";
                    self.UnitPriceIds = [];
                    self.hidePrice = "";
                    self.SexIds = [];
                    self.hideSex = "";
                    self.AgeIds = [];
                    self.hideAge = "";
                    self.QuotaIds = [];
                    self.hideQuota = "";
                    self.CityLevelIds = [];
                    self.hideCity = "";
                    self.OccupationIds = [];
                    self.hideOccupation = "";
                    self.action("/getBuiltSelectedCrowds/searchEntity");
                    self.isAllAdd = false;
                    //self.spCrowd.forEach(ele => ele.isSel = false);
                }
                commonFunction.removeAllDomTips();
            };
            /**
             * 全选
             */
            addcrowd.prototype.selAllCrowd = function () {
                var self = addcrowdself;
                self.isAllAdd = !self.isAllAdd;
                if (self.isAllAdd)
                    self.spCrowd.forEach(function (ele) { return ele.isSel = true; });
                else
                    self.spCrowd.forEach(function (ele) { return ele.isSel = false; });
            };
            /**
             * 特定属性人群单选
             * @param index
             */
            addcrowd.prototype.selCrowd = function (index) {
                var self = addcrowdself;
                if (!self.spCrowd[index].isEdit) {
                    return;
                }
                ;
                self.spCrowd[index].isSel = !self.spCrowd[index].isSel;
                var filter = self.spCrowd.filter(function (ele) { return ele.isSel; });
                if (filter.length == self.spCrowd.length) {
                    self.isAllAdd = true;
                }
                else {
                    self.isAllAdd = false;
                }
            };
            /**
             * 设置不可选中样式
             * @param item
             * @returns
             */
            addcrowd.prototype.selCrowdStyle = function (item) {
                var style = "";
                if (item.isSel) {
                    style = "icon-checkboxsel ";
                }
                if (!item.isEdit) {
                    style += " dis ";
                }
                return style;
            };
            /**
             * 查看人群画像
             */
            addcrowd.prototype.viewPortrait = function () {
                window.top.open("../../onlinepromotion/views/crowprotrait.html");
            };
            return addcrowd;
        }(ap.core.page));
        onlinestore.addcrowd = addcrowd;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var addcrowdself = new AllpassHVE.onlinestore.addcrowd("../workers/onlinepromotionbll.js");
