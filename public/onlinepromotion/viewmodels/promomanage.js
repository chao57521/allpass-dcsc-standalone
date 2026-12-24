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
** 描 述: 推广单元设置
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var promomanage = /** @class */ (function (_super) {
            __extends(promomanage, _super);
            function promomanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.promoUnitsID = new ap.scripts.common.acbbcommon().getQueryString("PromotionUnitsID");
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("Type");
                _this.tabType = 1;
                _this.allKeyWordsCheck = false;
                _this.allCrowdCheck = false;
                //关键词
                _this.keywords = [];
                _this.displaykeywords = false;
                //精选人群
                _this.SelectedCrowds = [];
                _this.displaySelectedCrowds = false;
                _this.CreativeType = 0;
                _this.sumprivince = 5;
                _this.newSpCrowd = [];
                //查询参数
                _this.PromoKeyWords = {
                    type: 1,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskMainID: loginEntity.taskMainID,
                    TaskDataID: loginEntity.taskDataID,
                    Index: 0,
                    PromotionUnitsID: "",
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 13
                };
                _this.CreativeRequest = {
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    PromotionUnitsID: "",
                    CreativeType: 0,
                    type: Number(_this.type)
                };
                _this.imgurl = commonFunction.getOss_base_file_url();
                //创意
                _this.originalityEntity = [];
                _this.displayoriginality = false;
                /* 删除关键词 */
                _this.batchDelete = {
                    Type: 0,
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    PromoUnitsID: _this.promoUnitsID,
                    PromokeywordsID: ""
                };
                _this.delCrowdsEntity = {
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    PromoUnitsID: _this.promoUnitsID,
                    SelectedCrowdsID: "",
                    Premium: 0,
                    Type: Number(_this.type)
                };
                //推广创意删除
                _this.delCreativeEntity = {
                    CreativeID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    PromoUnitsID: _this.promoUnitsID,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            promomanage.prototype.creativeImageUrl = function (path) {
                if (!path) return "";
                return /^(https?:)?\/\//i.test(path) ? path : this.imgurl + path;
            };
            promomanage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.pager = new ap.ui.widget.pager("pager");
                self.pager2 = new ap.ui.widget.pager("pager2");
                self.pager3 = new ap.ui.widget.pager("pager3");
            };
            /*初始化静态数据*/
            promomanage.prototype.renderData = function () {
                var self = promomanageself;
                self.rightsidebar.taskSort = ap.common.commonenum.OnlinepromotionTaskName.推广计划与推广单元设置;
                if (loginEntity.taskDataID != undefined) {
                    self.PromoKeyWords.Index = Number(self.type);
                    self.PromoKeyWords.PromotionUnitsID = self.promoUnitsID;
                    self.getKeyWordData();
                    self.pager.callback = function () {
                        self.action("/getPromotionKeyWords/PromoKeyWords");
                    };
                    self.pager2.callback = function () {
                        self.action("/getPromotionSelectedCrowds/PromoKeyWords");
                    };
                    self.pager3.callback = function () {
                        self.action("/getPromotionCreatives/PromoKeyWords");
                    };
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            promomanage.prototype.initAtComplete = function () {
                var self = promomanageself;
            };
            /*初始化动态数据*/
            promomanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * tab切换
             * @param index
             */
            promomanage.prototype.tabClick = function (index) {
                var self = promomanageself;
                self.tabType = index;
                if (self.tabType == 1) {
                    self.PromoKeyWords.pageIndex = { isVue: true, refid: "pager", key: "currentpage" };
                    self.getKeyWordData();
                }
                else if (self.tabType == 2) {
                    self.PromoKeyWords.pageIndex = { isVue: true, refid: "pager2", key: "currentpage" };
                    self.getSelectedCrowdsData();
                }
                else if (self.tabType == 3) {
                    self.PromoKeyWords.pageIndex = { isVue: true, refid: "pager3", key: "currentpage" };
                    self.getCreativesData();
                }
            };
            /**
             * 关键词查询
             */
            promomanage.prototype.getKeyWordData = function () {
                var self = promomanageself;
                self.action("/getPromotionKeyWords/PromoKeyWords");
            };
            /**
             * 推广人群查询
             */
            promomanage.prototype.getSelectedCrowdsData = function () {
                var self = promomanageself;
                self.action("/getPromotionSelectedCrowds/PromoKeyWords");
            };
            /**
             * 推广创意查询
             */
            promomanage.prototype.getCreativesData = function () {
                var self = promomanageself;
                self.action("/getPromotionCreatives/PromoKeyWords");
            };
            /**
             * 关键词查询回调
             * @param data
             */
            promomanage.prototype.on_getPromotionKeyWords = function (data) {
                var self = promomanageself;
                self.allKeyWordsCheck = false;
                if (data.dt1.Items.length > 0) {
                    self.pager.pageCount = data.dt1.TotalPageCount;
                    data.dt1.Items.forEach(function (item) {
                        item.isActive = false;
                        item.KeyMatch = item.KeyMatch == 1 ? "精准" : "广泛";
                        item.PcOffer = item.PcOffer != 0 ? item.PcOffer < 0.01 ? 0.01 : item.PcOffer < 99.99 ? item.PcOffer : 99.99 : item.PcOffer;
                        item.MbOffer = item.MbOffer != 0 ? item.MbOffer < 0.01 ? 0.01 : item.MbOffer < 99.99 ? item.MbOffer : 99.99 : item.MbOffer;
                        item.Impressions = item.Impressions == null ? "-" : item.Impressions;
                        item.InvertRate = item.InvertRate == null ? "-" : item.InvertRate;
                        item.ClickRate = item.ClickRate == null ? "-" : item.ClickRate;
                        item.Output = item.Output == null ? "-" : item.Output;
                    });
                }
                self.keywords = data.dt1.Items;
                if (self.keywords.length > 0) {
                    self.displaykeywords = false;
                }
                else {
                    self.displaykeywords = true;
                }
            };
            /**
             * 精选人群查询回调
             * @param data
             */
            promomanage.prototype.on_getPromotionSelectedCrowds = function (data) {
                var self = promomanageself;
                self.allCrowdCheck = false;
                if (data.Items.length > 0) {
                    self.pager2.pageCount = data.TotalPageCount;
                    data.Items.forEach(function (item) {
                        item.isActive = false;
                        item.Premium = item.Premium + "%";
                        item.CrowdType = item.CrowdType == 1 ? "基础属性人群" : "特定属性人群";
                        item.Impressions = item.Impressions == null ? "-" : item.Impressions;
                        item.ClickRate = item.ClickRate == null ? "-" : item.ClickRate;
                        item.InvertRate = item.InvertRate == null ? "-" : item.InvertRate;
                        item.Output = item.Output == null ? "-" : item.Output;
                    });
                }
                self.SelectedCrowds = data.Items;
                if (self.SelectedCrowds.length > 0) {
                    self.displaySelectedCrowds = false;
                }
                else {
                    self.displaySelectedCrowds = true;
                }
            };
            /**
             * 创意查询回调
             * @param data
             */
            promomanage.prototype.on_getPromotionCreatives = function (data) {
                var self = promomanageself;
                if (data.Items.length > 0) {
                    self.pager3.pageCount = data.TotalPageCount;
                    data.Items.forEach(function (item) {
                        item.Platform = item.Platform == "1" ? "PC端" : item.Platform == "2" ? "移动端" : "PC端,移动端";
                    });
                    self.originalityEntity = data.Items;
                    if (self.originalityEntity.length > 0) {
                        self.displayoriginality = false;
                    }
                    else {
                        self.displayoriginality = true;
                    }
                }
                else {
                    self.originalityEntity = data.Items;
                    self.displayoriginality = true;
                }
                if (self.originalityEntity.length > 0) {
                    self.action("/getPromotionCreativesType/" + self.promoUnitsID);
                }
                else {
                    self.CreativeType = 0;
                }
            };
            /**
             * 获取创意方式
             * @param data
             */
            promomanage.prototype.on_getPromotionCreativesType = function (data) {
                var self = promomanageself;
                self.CreativeType = Number(data);
            };
            /**
             * 添加访客人群
             */
            promomanage.prototype.addcrowd = function () {
                var self = promomanageself;
                Dialog.Iframe("添加精选人群", 1200, 600, "addcrowd.html?PromotionUnitsID=" + self.promoUnitsID);
            };
            /**
             * 编辑访客人群
             * @param selectedCrowdsID
             */
            promomanage.prototype.btnEditCrowds = function (selectedCrowdsID) {
                var self = promomanageself;
                Dialog.Iframe("编辑精选人群", 1200, 600, "editcrowd.html?PromotionUnitsID=" + self.promoUnitsID + "&SelectedCrowdsID=" + selectedCrowdsID);
            };
            /**
             * 修改溢价
             */
            promomanage.prototype.editpremium = function () {
                var self = promomanageself;
                var filter = self.SelectedCrowds.filter(function (ele) { return ele.isActive; });
                if (filter.length == 0) {
                    Dialog.Alert("请选择需要修改溢价的精选人群！", 8);
                }
                else {
                    var ids = filter.map((function (item) { return item.SelectedCrowdsID; })).join(',');
                    Dialog.Iframe("修改溢价", 300, 200, 'editpremium.html?PromoSelectedCrowdsID=' + ids + "&Type=" + self.type);
                }
            };
            /**
             * 添加关键词
             */
            promomanage.prototype.addkeywords = function () {
                var self = promomanageself;
                Dialog.Iframe("添加关键词", 1400, 800, "addkeywords.html?Type=" + self.type + "&PromotionUnitsID=" + self.promoUnitsID + "&KeyWordsCount=" + self.keywords.length);
            };
            /**
             * 批量修改出价
             */
            promomanage.prototype.editoffer = function () {
                var self = promomanageself;
                var filter = self.keywords.filter(function (ele) { return ele.isActive; });
                if (filter.length == 0) {
                    Dialog.Alert("请选择需要修改出价的关键词！", 8);
                }
                else {
                    var ids = filter.map((function (item) { return item.PromokeywordsID; })).join(',');
                    Dialog.Iframe("修改出价", 600, 350, 'editoffer.html?PromokeywordsID=' + ids + "&Type=" + self.type);
                }
            };
            /**
             * 批量修改匹配方式
             */
            promomanage.prototype.editmatch = function () {
                var self = promomanageself;
                var filter = self.keywords.filter(function (ele) { return ele.isActive; });
                if (filter.length == 0) {
                    Dialog.Alert("请选择需要修改匹配方式的关键词！", 8);
                }
                else {
                    var ids = filter.map((function (item) { return item.PromokeywordsID; })).join(',');
                    Dialog.Iframe("修改匹配方式", 300, 200, 'editmatch.html?PromokeywordsID=' + ids + "&Type=" + self.type);
                }
            };
            /**
             * 修改单个关键词出价 1pc,2手机
             * @param item
             * @param type
             */
            promomanage.prototype.editEquipmentoffer = function (item, kind) {
                var self = promomanageself;
                var equipmentName = "PC端出价设置";
                if (kind == 2) {
                    equipmentName = "移动端出价设置";
                }
                Dialog.Iframe(equipmentName, 800, 620, 'editopcffer.html?kind=' + kind + "&PromokeywordsID=" + item.PromokeywordsID + "&Type=" + item.DataType);
            };
            /**
             * 添加创意
             */
            promomanage.prototype.addIdeas = function () {
                var self = promomanageself;
                Dialog.Iframe('添加创意', 1200, 600, "addideas.html?PromotionUnitsID=" + self.promoUnitsID);
            };
            /**
             * 删除关键词
             */
            promomanage.prototype.delKeyWords = function () {
                var self = promomanageself;
                var filter = self.keywords.filter(function (ele) { return ele.isActive; });
                if (filter.length == 0) {
                    Dialog.Alert("请选择需要删除的关键词！", 8);
                }
                else {
                    Dialog.Confirm("提示", 299, 150, "确定删除选中关键词？", "取消", "确定", function () {
                        setTimeout(function () {
                            self.getKeyWordData();
                        }, 10);
                    }, function () {
                        var ids = filter.map((function (item) { return item.PromokeywordsID; })).join(',');
                        self.batchDelete.PromokeywordsID = ids;
                        self.batchDelete.Type = Number(self.type);
                        self.action("/deletePromotionKeyWords/batchDelete");
                    }, 8);
                }
            };
            /**
             * 删除关键词回调
             * @param data
             */
            promomanage.prototype.on_deletePromotionKeyWords = function (data) {
                var self = promomanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.getKeyWordData();
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), -1);
                }
            };
            /**
             * 恢复删除关键词
             */
            promomanage.prototype.resetdelKeyWords = function () {
                var self = promomanageself;
                // var filter = self.keywords.filter(ele => ele.isActive);
                // if (filter.length == 0) {
                //     Dialog.Alert("请选择需要恢复已删除的关键词！", 8);
                // } else {
                Dialog.Confirm("提示", 299, 150, "确定要恢复已删除关键词？", "取消", "确定", function () {
                    setTimeout(function () {
                        self.getKeyWordData();
                    }, 10);
                }, function () {
                    // var ids = filter.map((item => { return item.PromokeywordsID })).join(',');
                    //self.batchDelete.PromokeywordsID = ids;
                    self.batchDelete.Type = Number(self.type);
                    self.action("/resetDeletePromotionKeyWords/batchDelete");
                }, 8);
                //}
            };
            /**
             * 删除关键词回调
             * @param data
             */
            promomanage.prototype.on_resetDeletePromotionKeyWords = function (data) {
                var self = promomanageself;
                if (data.flag == 1) {
                    Dialog.Alert("恢复成功", 1);
                    self.getKeyWordData();
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), -1);
                }
            };
            /**
             * 选择关键词
             * @param index
             */
            promomanage.prototype.selKeyWords = function (index) {
                var self = promomanageself;
                self.keywords[index].isActive = !self.keywords[index].isActive;
                var filter = self.keywords.filter(function (ele) { return ele.isActive; });
                if (filter.length == self.keywords.length) {
                    self.allKeyWordsCheck = true;
                }
                else {
                    self.allKeyWordsCheck = false;
                }
            };
            /**
             * 关键词全选
             */
            promomanage.prototype.selAllKeyWords = function () {
                var self = promomanageself;
                self.allKeyWordsCheck = !self.allKeyWordsCheck;
                if (self.allKeyWordsCheck) {
                    self.keywords.forEach(function (ele) { return ele.isActive = true; });
                }
                else {
                    self.keywords.forEach(function (ele) { return ele.isActive = false; });
                }
            };
            /**
             * 推广人群批量删除
             */
            promomanage.prototype.delCrowd = function () {
                var self = promomanageself;
                var filter = self.SelectedCrowds.filter(function (ele) { return ele.isActive; });
                if (filter.length == 0) {
                    Dialog.Alert("请选择需要删除的精选人群！", 8);
                }
                else {
                    Dialog.Confirm("提示", 299, 150, "确定删除选中的精选人群？", "取消", "确定", function () {
                        setTimeout(function () {
                            self.getSelectedCrowdsData();
                        }, 10);
                    }, function () {
                        var ids = filter.map((function (item) { return item.SelectedCrowdsID; })).join(',');
                        self.delCrowdsEntity.SelectedCrowdsID = ids;
                        self.action("/deletePromotionSelectedCrowds/delCrowdsEntity");
                    }, 8);
                }
            };
            /**
             * 删除人群回调
             * @param data
             */
            promomanage.prototype.on_deletePromotionSelectedCrowds = function (data) {
                var self = promomanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.getSelectedCrowdsData();
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), -1);
                }
            };
            /**
             * 推广人群批量删除
             */
            promomanage.prototype.resetdelCrowd = function () {
                var self = promomanageself;
                // var filter = self.SelectedCrowds.filter(ele => ele.isActive);
                // if (filter.length == 0) {
                //     Dialog.Alert("请选择需要删除的精选人群！", 8);
                // } else {
                Dialog.Confirm("提示", 299, 150, "确定要恢复已删除的精选人群？", "取消", "确定", function () {
                    setTimeout(function () {
                        self.getSelectedCrowdsData();
                    }, 10);
                }, function () {
                    // var ids = filter.map((item => { return item.SelectedCrowdsID })).join(',');
                    // self.delCrowdsEntity.SelectedCrowdsID = ids;
                    self.action("/resetDeletePromotionSelectedCrowds/delCrowdsEntity");
                }, 8);
                //}
            };
            /**
             * 删除人群回调
             * @param data
             */
            promomanage.prototype.on_resetDeletePromotionSelectedCrowds = function (data) {
                var self = promomanageself;
                if (data.flag == 1) {
                    Dialog.Alert("恢复成功", 1);
                    self.getSelectedCrowdsData();
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), -1);
                }
            };
            /**
             * 人群单选
             */
            promomanage.prototype.selCrowd = function (index) {
                var self = promomanageself;
                self.SelectedCrowds[index].isActive = !self.SelectedCrowds[index].isActive;
                var filter = self.SelectedCrowds.filter(function (ele) { return ele.isActive; });
                if (filter.length == self.SelectedCrowds.length) {
                    self.allCrowdCheck = true;
                }
                else {
                    self.allCrowdCheck = false;
                }
            };
            /**
             * 人群全选
             */
            promomanage.prototype.selAllCrowd = function () {
                var self = this;
                self.allCrowdCheck = !self.allCrowdCheck;
                if (self.allCrowdCheck) {
                    self.SelectedCrowds.forEach(function (ele) { return ele.isActive = true; });
                }
                else {
                    self.SelectedCrowds.forEach(function (ele) { return ele.isActive = false; });
                }
            };
            /**
             * 创意删除
             * @param item
             */
            promomanage.prototype.DelCreatice = function (item) {
                var self = promomanageself;
                if (item.DataType == 1) {
                    Dialog.Alert("内置数据无法删除！", -1);
                }
                else {
                    Dialog.Confirm("提示", 299, 150, "确定删除此条创意？", "取消", "确定", function () { }, function () {
                        self.delCreativeEntity.CreativeID = item.CreativeID;
                        self.delCreativeEntity.PromoUnitsID = self.promoUnitsID;
                        self.action("/deletePromotionCreatives/delCreativeEntity");
                    }, 8);
                }
            };
            /**
             * 删除创意回调
             * @param data
             */
            promomanage.prototype.on_deletePromotionCreatives = function (data) {
                var self = promomanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    setTimeout(function () {
                        self.getCreativesData();
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), -1);
                }
            };
            /**
             * 更新创意形式
             * @param index
             */
            promomanage.prototype.selCy = function (index) {
                var self = promomanageself;
                if (self.originalityEntity.length == 0) {
                    return Dialog.Alert("请先添加创意！", -1);
                }
                self.CreativeType = index;
                self.CreativeRequest.type = Number(this.type);
                self.CreativeRequest.CreativeType = self.CreativeType;
                self.CreativeRequest.PromotionUnitsID = self.promoUnitsID;
                self.action("/updatePromotionCreativeType/CreativeRequest");
            };
            /**
             * 更新创意回调
             * @param data
             */
            promomanage.prototype.on_updatePromotionCreativeType = function (data) {
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 1);
                }
            };
            return promomanage;
        }(ap.core.page));
        onlinestore.promomanage = promomanage;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var promomanageself = new AllpassHVE.onlinestore.promomanage("../workers/onlinepromotionbll.js");
