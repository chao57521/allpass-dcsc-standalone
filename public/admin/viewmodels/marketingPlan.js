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
 ** 创建日期: 2022年04月26日
 ** 描 述: 网店营销策划方案数据编辑
 **-----------------------------------------------------------------
 ******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var marketingPlan = /** @class */ (function (_super) {
            __extends(marketingPlan, _super);
            function marketingPlan(businessName) {
                var _this = 
                //super(businessName, "/getPromotionGuaranteeList/searchBzEntity/");
                _super.call(this, businessName, "/getMarketingPlanList/searchTgEntity/") || this;
                _this.curIndex = 1;
                //编辑页获取数据
                _this.PlanOptions = [];
                _this.activeType = 1;
                //查询条件实体
                _this.searchTgEntity = {
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    PageSize: 10,
                    channelName: "",
                };
                //查询条件实体
                _this.searchBzEntity = {
                    pageIndex: { isVue: true, refid: "gpager", key: "currentpage" },
                    PageSize: 10,
                    proTpye: { isVue: true, refid: "selStatus", key: "value" },
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            marketingPlan.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.table = new ap.ui.widget.table("table");
                self.gtable = new ap.ui.widget.table("gtable");
                self.pager = new ap.ui.widget.pager("pager");
                self.gpager = new ap.ui.widget.pager("gpager");
                self.selStatus = new ap.ui.widget.select("selStatus");
            };
            /*初始化静态数据*/
            marketingPlan.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.任务查看;
                //推广渠道设置
                {
                    self.table.columns = [
                        {
                            field: "PromotionChannelsName",
                            text: "推广渠道名称",
                            width: "20%",
                            title: true,
                        },
                        {
                            field: "PromoteFeatures",
                            classname: "f-tal",
                            text: "推广特色",
                            title: true,
                        },
                        {
                            field: "operate",
                            text: "操作",
                            width: "10%",
                            operations: [
                                { type: "edit", text: "编辑" },
                                { type: "delete", text: "删除" },
                            ],
                        },
                    ];
                    //设置表格全选按钮状态
                    self.table.checkbox = {
                        visible: true,
                        width: "40px",
                    };
                    self.table.key = "PromotionChannelsID";
                    self.pager.callback = function () {
                        marketingPlanSelf.srcTgChannge();
                    };
                }
                //推广实施保障设置
                {
                    self.gtable.columns = [
                        {
                            field: "Content",
                            text: "内容",
                            classname: "f-tal",
                            width: "70%",
                            title: true,
                        },
                        {
                            field: "Type",
                            text: "分类",
                            fn: function (val) {
                                return new ap.common.commonjson().planChannels[val - 1].text;
                            }
                        },
                        {
                            field: "AnswerOptions",
                            text: "答案"
                        },
                        {
                            field: "operate",
                            text: "操作",
                            width: "12%",
                            operations: [
                                { type: "edit", text: "编辑" },
                                { type: "delete", text: "删除" },
                            ],
                        },
                    ];
                    //设置表格全选按钮状态
                    self.gtable.checkbox = {
                        visible: true,
                        width: "40px",
                    };
                    self.gtable.key = "PromotionGuaranteeID";
                    self.gpager.callback = function () {
                        marketingPlanSelf.srcBzChannge();
                    };
                    self.selStatus.options = new ap.common.commonjson().planChannelsSec;
                    this.selStatus.text = self.selStatus.options[0].text;
                    this.selStatus.value = self.selStatus.options[0].value;
                }
            };
            /**
             * 推广渠道查询
             */
            marketingPlan.prototype.srcTgChannge = function () {
                var self = marketingPlanSelf;
                self.action("/getMarketingPlanList/searchTgEntity/");
            };
            /**
             * 推广渠道查询回调
             * @param data
             */
            marketingPlan.prototype.on_getMarketingPlanList = function (data) {
                var self = marketingPlanSelf;
                commonFunction.costPagers(self.table, self.pager, data);
                this.table.operateClick = function (index, value, event) {
                    var channelId = self.table.tabledata[index].PromotionChannelsID;
                    if (value == "edit") {
                        self.editChannel(channelId);
                    }
                    else if (value == "delete") {
                        self.delChannel(data.Items[index]);
                    }
                };
                var disabled = [];
                data.Items.forEach(function (ele) {
                    return ele.IsBuilt == 1
                        ? disabled.push({ disabled: true })
                        : disabled.push({ disabled: false });
                });
                this.table.disabled = disabled;
            };
            /**
             * 推广实施保障查询
             */
            marketingPlan.prototype.srcBzChannge = function () {
                var self = marketingPlanSelf;
                self.action("/getPromotionGuaranteeList/searchBzEntity/");
            };
            /**
             * 推广实施保障查询回调
             * @param data
             */
            marketingPlan.prototype.on_getPromotionGuaranteeList = function (data) {
                var self = marketingPlanSelf;
                for (var i = 0; i < data.Items.length; i++) {
                    data.Items[i].AnswerOptions =
                        JSON.parse(data.Items[i].Options)[data.Items[i].Answer - 1].content;
                }
                self.PlanOptions = data.Items;
                commonFunction.costPagers(self.gtable, self.gpager, data);
                this.gtable.operateClick = function (index, value, event) {
                    var guaranteeID = self.gtable.tabledata[index].PromotionGuaranteeID;
                    if (value == "edit") {
                        self.editImplement(index);
                    }
                    else if (value == "delete") {
                        self.delPromotion(data.Items[index]);
                    }
                };
            };
            /*页面js,css加载完成，相当于window.onload()*/
            marketingPlan.prototype.initAtComplete = function () {
                var self = this;
            };
            /*初始化动态数据*/
            marketingPlan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 推广渠道编辑
             * @param channelId
             */
            marketingPlan.prototype.editChannel = function (channelId) {
                var name = "编辑推广渠道";
                if (channelId == "") {
                    name = "添加推广渠道";
                }
                Dialog.Iframe(name, 550, 300, "editmarketingplan.html?channelId=" + channelId);
            };
            /**
             * 编辑推广实施保障
             * @param index
             */
            marketingPlan.prototype.editImplement = function (index) {
                var name = "编辑推广实施保障";
                if (index === "") {
                    name = "添加推广实施保障";
                }
                Dialog.Iframe(name, 650, 450, "editimplement.html?index=" + index);
            };
            /**
             * 删除推广渠道
             * @param item
             */
            marketingPlan.prototype.delChannel = function (item) {
                var self = marketingPlanSelf;
                if (item.IsBuilt == 1) {
                    Dialog.Alert("内置数据无法删除！", -1);
                }
                else {
                    Dialog.Confirm("提示", 299, 150, "确定删除选中的推广渠道么？", "取消", "确定", function () { }, function () {
                        self.action("/deleteMarketingPlan/" + item.PromotionChannelsID);
                    }, 8);
                }
            };
            /**
             * 删除推广实施保障
             * @param item
             */
            marketingPlan.prototype.delPromotion = function (item) {
                var self = marketingPlanSelf;
                Dialog.Confirm("提示", 299, 150, "确定删除选中的推广内容么？", "取消", "确定", function () { }, function () {
                    self.action("/deletePromotionGuarantee/" + item.PromotionGuaranteeID);
                }, 8);
            };
            /**
             * 批量删除
             * @param type
             */
            marketingPlan.prototype.delBulk = function (type) {
                var self = marketingPlanSelf;
                if (type == 1) {
                    if (self.table.values.length == 0) {
                        Dialog.Alert("请勾选需要删除的推广渠道！", 8);
                    }
                    else {
                        Dialog.Confirm("提示", 299, 150, "确定删除选中的推广渠道么？", "取消", "确定", function () { }, function () {
                            var filterId = [];
                            for (var i = 0; i < self.table.values.length; i++) {
                                filterId.push(self.table.values[i]);
                            }
                            self.action("/deleteMarketingPlan/" + filterId.toString());
                        }, 8);
                    }
                }
                else {
                    if (self.gtable.values.length == 0) {
                        Dialog.Alert("请勾选需要删除的推广渠道！", 8);
                    }
                    else {
                        Dialog.Confirm("提示", 299, 150, "确定删除选中的推广内容么？", "取消", "确定", function () { }, function () {
                            var filterId = self.gtable.values;
                            self.action("/deletePromotionGuarantee/" + filterId.toString());
                        }, 8);
                    }
                }
            };
            /**
             * 删除推广渠道回调
             * @param data
             */
            marketingPlan.prototype.on_deleteMarketingPlan = function (data) {
                if (data.flag == 1) {
                    Dialog.Alert("删除成功！", 1);
                    this.srcTgChannge();
                }
                else {
                    Dialog.Alert("删除失败！", -1);
                }
            };
            /**
            * 删除推广实施回调
            * @param data
            */
            marketingPlan.prototype.on_deletePromotionGuarantee = function (data) {
                if (data.flag == 1) {
                    Dialog.Alert("删除成功！", 1);
                    this.srcBzChannge();
                }
                else {
                    Dialog.Alert("删除失败！", -1);
                }
            };
            /**
             * 标签切换
             * @param index
             */
            marketingPlan.prototype.selTab = function (index) {
                var self = marketingPlanSelf;
                self.curIndex = index;
                if (self.curIndex == 1) {
                    self.srcTgChannge();
                }
                else {
                    self.srcBzChannge();
                }
            };
            return marketingPlan;
        }(ap.core.page));
        admin.marketingPlan = marketingPlan;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var marketingPlanSelf = new allpasshve.admin.marketingPlan("../workers/marketingplanbll.js");
