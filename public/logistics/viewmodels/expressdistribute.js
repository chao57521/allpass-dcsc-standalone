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
    var logistic;
    (function (logistic) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var expressdistribute = /** @class */ (function (_super) {
            __extends(expressdistribute, _super);
            function expressdistribute(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.collectionList = [];
                //拖拽模块
                _this.sortlist = "";
                _this.sortPlatformlist_1 = "";
                _this.sortPlatformlist_2 = "";
                _this.sortPlatformlist_3 = "";
                _this.sortPlatformlist_4 = "";
                _this.sortPlatformlist_5 = "";
                _this.sortPlatformlist_6 = "";
                _this.sortPlatformlist_7 = "";
                _this.sortPlatformlist_8 = "";
                _this.sortPlatformlist_9 = "";
                _this.sortPlatformlist_10 = "";
                //是否保存检查
                _this.isSave = false;
                _this.saveEntity = {
                    CollectDistributeID: acbbTips.GetValue("EmptyGUID"),
                    ExpressSort: "",
                    ExperimentID: loginEntity.experimentID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            expressdistribute.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.menu = new ap.ui.com.menu("menu");
            };
            /*初始化静态数据*/
            expressdistribute.prototype.renderData = function () {
                var self = expressdistributeself;
                //菜单
                self.rightsidebar.taskSort = ap.common.commonenum.LogisticsTaskName.电商物流;
                self.menu.options = commonFunction.GetLogisticExpressMenu();
                self.menu.defaultOption = ap.common.commonenum.LogisticExpressMenu.快递集散;
                var tempList = loginEntity.basicData.CollectionInfo.split(',');
                tempList.forEach(function (item, index) {
                    self.collectionList.push({ sortNum: index + 1, sortName: item });
                });
                self.action("/getCollectDistributeInfo/" + loginEntity.experimentID);
            };
            /**
             * 移动替换
             * @param originid
             * @param id
             * @param type
             */
            expressdistribute.prototype.replaceLogo = function (originid, id, type) {
                var list = document.getElementById(originid);
                var list2;
                if (type == 1) {
                    list2 = document.getElementById('grpPlatform_1');
                }
                else if (type == 2) {
                    list2 = document.getElementById('grpPlatform_2');
                }
                else if (type == 3) {
                    list2 = document.getElementById('grpPlatform_3');
                }
                else if (type == 4) {
                    list2 = document.getElementById('grpPlatform_4');
                }
                else if (type == 5) {
                    list2 = document.getElementById('grpPlatform_5');
                }
                else if (type == 6) {
                    list2 = document.getElementById('grpPlatform_6');
                }
                else if (type == 7) {
                    list2 = document.getElementById('grpPlatform_7');
                }
                else if (type == 8) {
                    list2 = document.getElementById('grpPlatform_8');
                }
                else if (type == 9) {
                    list2 = document.getElementById('grpPlatform_9');
                }
                else if (type == 10) {
                    list2 = document.getElementById('grpPlatform_10');
                }
                if (list2.children.length > 1) {
                    for (var i = 0; i < list2.children.length; i++) {
                        if (list2.children[i].children[0].id != id) {
                            var tmpid = list2.children[i].children[0].id;
                            if (originid != "materiellogoselect") {
                                list.appendChild(list2.children[i]);
                            }
                            else {
                                list2.children[i].remove();
                                list.children[tmpid - 1].className = "";
                            }
                        }
                    }
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            expressdistribute.prototype.initAtComplete = function () {
                var self = expressdistributeself;
            };
            /*初始化动态数据*/
            expressdistribute.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            expressdistribute.prototype.on_getCollectDistributeInfo = function (data) {
                var self = expressdistributeself;
                Vue.nextTick(function () {
                    /*平台logo*/
                    self.sortlist = Sortable.create(document.getElementById('materiellogoselect'), {
                        group: { name: "platform", pull: 'clone', put: false },
                        filter: ".sortable-chosen",
                        sort: false,
                        animation: 150
                    });
                    self.sortPlatformlist_1 = Sortable.create(document.getElementById('grpPlatform_1'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 1);
                        }
                    });
                    self.sortPlatformlist_2 = Sortable.create(document.getElementById('grpPlatform_2'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 2);
                        }
                    });
                    self.sortPlatformlist_3 = Sortable.create(document.getElementById('grpPlatform_3'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 3);
                        }
                    });
                    self.sortPlatformlist_4 = Sortable.create(document.getElementById('grpPlatform_4'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 4);
                        }
                    });
                    self.sortPlatformlist_5 = Sortable.create(document.getElementById('grpPlatform_5'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 5);
                        }
                    });
                    self.sortPlatformlist_6 = Sortable.create(document.getElementById('grpPlatform_6'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 6);
                        }
                    });
                    self.sortPlatformlist_7 = Sortable.create(document.getElementById('grpPlatform_7'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 7);
                        }
                    });
                    self.sortPlatformlist_8 = Sortable.create(document.getElementById('grpPlatform_8'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 8);
                        }
                    });
                    self.sortPlatformlist_9 = Sortable.create(document.getElementById('grpPlatform_9'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 9);
                        }
                    });
                    self.sortPlatformlist_10 = Sortable.create(document.getElementById('grpPlatform_10'), {
                        group: { name: "platform", pull: true, put: true },
                        animation: 150,
                        sort: false,
                        onAdd: function (evt) {
                            var item = evt.item;
                            self.replaceLogo(evt.from.id, item.children[0].id, 10);
                        }
                    });
                    if (data != null && data != "") {
                        self.saveEntity = data;
                        var list = document.getElementById('materiellogoselect');
                        for (var j = 0; j < list.children.length; j++) {
                            list.children[j].className = "sortable-chosen";
                        }
                        var splitted = self.saveEntity.ExpressSort.split(',');
                        var expressSortList_1 = JSON.parse(data.ExpressSort);
                        self.sortPlatformlist_1 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[0].sortName; });
                        self.sortPlatformlist_2 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[1].sortName; });
                        self.sortPlatformlist_3 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[2].sortName; });
                        self.sortPlatformlist_4 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[3].sortName; });
                        self.sortPlatformlist_5 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[4].sortName; });
                        self.sortPlatformlist_6 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[5].sortName; });
                        self.sortPlatformlist_7 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[6].sortName; });
                        self.sortPlatformlist_8 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[7].sortName; });
                        self.sortPlatformlist_9 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[8].sortName; });
                        self.sortPlatformlist_10 = self.collectionList.filter(function (item) { return item.sortName == expressSortList_1[9].sortName; });
                    }
                    else {
                        self.sortPlatformlist_1 = {};
                        self.sortPlatformlist_2 = {};
                        self.sortPlatformlist_3 = {};
                        self.sortPlatformlist_4 = {};
                        self.sortPlatformlist_5 = {};
                        self.sortPlatformlist_6 = {};
                        self.sortPlatformlist_7 = {};
                        self.sortPlatformlist_8 = {};
                        self.sortPlatformlist_9 = {};
                        self.sortPlatformlist_10 = {};
                    }
                });
            };
            /**
             * 保存
             */
            expressdistribute.prototype.btnSave = function () {
                var self = expressdistributeself;
                var tempSortList = [];
                var element = document.getElementsByName("platformlogoname");
                var flag = false;
                var result = "";
                for (var i = 0; i < 4; i++) {
                    if (element[i].children.length == 0) {
                        flag = true;
                    }
                    else {
                        var obj = element[i].children[0].children[0];
                        result += obj.getAttribute("id") + ",";
                        tempSortList.push({ sortNum: obj.getAttribute("id"), sortName: element[i].children[0].children[0].innerHTML });
                    }
                }
                for (var i = 7; i >= 4; i--) {
                    if (element[i].children.length == 0) {
                        flag = true;
                    }
                    else {
                        var obj = element[i].children[0].children[0];
                        result += obj.getAttribute("id") + ",";
                        tempSortList.push({ sortNum: obj.getAttribute("id"), sortName: element[i].children[0].children[0].innerHTML });
                    }
                }
                for (var i = 8; i < 10; i++) {
                    if (element[i].children.length == 0) {
                        flag = true;
                    }
                    else {
                        var obj = element[i].children[0].children[0];
                        result += obj.getAttribute("id") + ",";
                        tempSortList.push({ sortNum: obj.getAttribute("id"), sortName: element[i].children[0].children[0].innerHTML });
                    }
                }
                if (flag) {
                    Dialog.Alert("请全部拖拽完成", 8);
                    return false;
                }
                // if (result.length > 0) {
                //     result = result.substring(0, result.length - 1)
                // }
                self.saveEntity.ExpressSort = JSON.stringify(tempSortList);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateCollectDistributeInfo/saveEntity/");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            expressdistribute.prototype.on_updateCollectDistributeInfo = function (data) {
                var self = expressdistributeself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return expressdistribute;
        }(ap.core.page));
        logistic.expressdistribute = expressdistribute;
    })(logistic = allpassdcsc.logistic || (allpassdcsc.logistic = {}));
})(allpassdcsc || (allpassdcsc = {}));
var expressdistributeself = new allpassdcsc.logistic.expressdistribute("../workers/logisticexpressbll.js");
