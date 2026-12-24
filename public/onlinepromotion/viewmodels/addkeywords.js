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
** 创建日期: 2022年09月15日 15时09分
** 描 述: 添加推广关键词
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var addkeywords = /** @class */ (function (_super) {
            __extends(addkeywords, _super);
            function addkeywords(businessName) {
                var _this = _super.call(this, businessName) || this;
                //全选
                _this.selectall1 = false;
                _this.selectall2 = false;
                //推广单元编号
                _this.promoUnitsID = new ap.scripts.common.acbbcommon().getQueryString("PromotionUnitsID");
                _this.protype = new ap.scripts.common.acbbcommon().getQueryString("Type");
                _this.KeyWordsCount = new ap.scripts.common.acbbcommon().getQueryString("KeyWordsCount");
                _this.arrkeywords = new ap.common.commonjson().downKeyWords;
                //关键词可选列表
                _this.keyWordEntity = [];
                //关键词已选列表
                _this.keywordHaveEntity = [];
                _this.isCheckAll = [];
                //暂无数据
                _this.isnodata = false;
                _this.rightCount = 13 - parseInt(_this.KeyWordsCount);
                _this.isSave = false;
                _this.CheckedLeftList = [];
                _this.sumprivince = 5;
                //查询参数
                _this.PromoKeyWords = {
                    type: 2,
                    ExperimentID: loginEntity.experimentID,
                    UserID: loginEntity.userID,
                    TaskMainID: loginEntity.taskMainID,
                    TaskDataID: loginEntity.taskDataID,
                    PromotionUnitsID: "",
                    search: "",
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 50
                };
                _this.SaveEntity = {
                    Index: 0,
                    promoUnitsID: "",
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    KeyWords: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            addkeywords.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.saveBtn = new ap.ui.widget.button("saveBtn");
                self.pager = new ap.ui.widget.pager("pager");
                self.srckeyword = new ap.ui.widget.input("srckeyword");
            };
            /*初始化静态数据*/
            addkeywords.prototype.renderData = function () {
                var self = addkeywordsself;
                self.PromoKeyWords.PromotionUnitsID = self.promoUnitsID;
                self.searchResult();
                self.pager.callback = function () {
                    if (self.isCheckAll.filter(function (i) { return i.currentPage == self.pager.currentPage; }).length > 0) {
                        self.selectall1 = self.isCheckAll.filter(function (i) { return i.currentPage == self.pager.currentPage; })[0].checked;
                    }
                    else {
                        self.selectall1 = false;
                    }
                    self.action("/getPromotionKeyWords/PromoKeyWords");
                };
            };
            /**
             * 初始查询
             */
            addkeywords.prototype.searchResult = function () {
                var self = addkeywordsself;
                self.selectall1 = false;
                self.isCheckAll = [];
                self.PromoKeyWords.search = self.PromoKeyWords.search.trim();
                self.PromoKeyWords.PromotionUnitsID = self.promoUnitsID;
                self.action("/getPromotionKeyWords/PromoKeyWords");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            addkeywords.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            addkeywords.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            addkeywords.prototype.on_getPromotionKeyWords = function (data) {
                var self = addkeywordsself;
                self.keyWordEntity = [];
                if (data.dt1.Items != null && data.dt1.Items.length > 0) {
                    var ischeckedate = self.isCheckAll.filter(function (i) { return i.currentPage == self.pager.currentPage; });
                    if (ischeckedate.length > 0) {
                        if (self.keywordHaveEntity.length > 0) {
                            self.selectall1 = false;
                            data.dt1.Items.forEach(function (ele) {
                                if (self.keywordHaveEntity.filter(function (p) { return p.KeyWordsID == ele.KeyWordsID; }).length > 0) {
                                    ele.IsChecked = true;
                                }
                                else {
                                    ele.IsChecked = false;
                                }
                            });
                        }
                        else {
                            if (ischeckedate[0].checked == true) {
                                data.dt1.Items.forEach(function (item) {
                                    item.IsChecked = true;
                                });
                            }
                            else {
                                data.dt1.Items.forEach(function (item) {
                                    item.IsChecked = false;
                                });
                            }
                        }
                    }
                    else {
                        data.dt1.Items.forEach(function (item) {
                            item.IsChecked = false;
                            item.isEdit = true;
                        });
                        if (self.keywordHaveEntity.length > 0) {
                            data.dt1.Items.forEach(function (ele) {
                                if (self.keywordHaveEntity.filter(function (p) { return p.KeyWordsID == ele.KeyWordsID; }).length > 0) {
                                    ele.IsChecked = true;
                                }
                                else {
                                    ele.IsChecked = false;
                                }
                            });
                        }
                    }
                    if (data.dt2.length > 0) {
                        data.dt1.Items.forEach(function (ele) {
                            if (data.dt2.filter(function (p) { return p.KeyWordsID == ele.KeyWordsID; }).length > 0) {
                                ele.isEdit = false;
                            }
                            else {
                                ele.isEdit = true;
                            }
                        });
                    }
                    // if (self.keywordHaveEntity.length > 0) {
                    //     data.dt1.Items.forEach(ele => {
                    //         if (self.keywordHaveEntity.filter(p => p.KeyWordsID == ele.KeyWordsID).length > 0) {
                    //             ele.IsChecked = true;
                    //         } else {
                    //             ele.IsChecked = false;
                    //         }
                    //     });
                    // }
                    self.keyWordEntity = data.dt1.Items;
                    self.pager.pageCount = data.dt1.TotalPageCount;
                }
                else {
                    self.pager.pageCount = 0;
                }
            };
            /**
             * 关键词下载
             */
            addkeywords.prototype.downkeywords = function () {
                var self = addkeywordsself;
                // var arr = self.arrkeywords.filter(i => i.TaskMainID == loginEntity.taskMainID.toUpperCase());
                // if (arr.length > 0) {
                //     debugger;
                //cj修改成从数据库读
                var url = "http://" + acbbBasicConfig.webapi_IP + "/api/onlinepromotion/ExportKeyWord?v=" + Math.random() + '&taskDataID=' + loginEntity.taskDataID + '&taskMainID=' + loginEntity.taskMainID + '&fileName=' + encodeURIComponent('推广单元');
                window.open(url);
                // window.open("../../upload/keywords/?fileName" + arr[0].ExeclName+"taskDataID="+loginEntity.taskDataID);
                // } else {
                //     Dialog.Alert("下载失败!", -1);
                // }
            };
            /**
             * 全选
             */
            addkeywords.prototype.checkAll = function () {
                var self = addkeywordsself;
                if (!self.selectall1) {
                    self.keyWordEntity.forEach(function (ele) {
                        ele.IsChecked = true;
                        self.CheckedLeftList.push(ele.KeyWordsID);
                    });
                }
                else {
                    self.keyWordEntity.forEach(function (ele) {
                        ele.IsChecked = false;
                    });
                }
                self.selectall1 = !self.selectall1;
                var checks = {
                    currentPage: self.pager.currentPage,
                    checked: self.selectall1
                };
                if (self.isCheckAll.filter(function (i) { return i.currentPage == self.pager.currentPage; }).length > 0) {
                    self.isCheckAll.filter(function (i) { return i.currentPage == self.pager.currentPage; })[0].checked = self.selectall1;
                }
                else {
                    self.isCheckAll.push(checks);
                }
            };
            /**
             * 左边单选
             * @param id 当前id
             */
            addkeywords.prototype.checkLeftOne = function (index) {
                var self = addkeywordsself;
                self.keyWordEntity[index].IsChecked = !self.keyWordEntity[index].IsChecked;
                //判断选择个数是否等于总数
                var allno = self.keyWordEntity.filter(function (p) { return p.IsChecked == true && p.isEdit; }).length;
                self.selectall1 = allno == self.keyWordEntity.filter(function (p) { return p.isEdit; }).length ? true : false;
            };
            /**
             * 设置不可选中样式
             * @param item
             * @returns
             */
            addkeywords.prototype.selStyle = function (item) {
                var style = "";
                if (item.IsChecked) {
                    style = "icon-checkboxsel ";
                }
                if (item.isEdit != undefined) {
                    if (!item.isEdit) {
                        style += " dis ";
                    }
                }
                else {
                    item.isEdit = true;
                }
                return style;
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            addkeywords.prototype.isCheckOne = function (item) {
                var falg = true;
                if (item.IsChecked) {
                    return true;
                }
                return false;
            };
            /**
             * 是否只会
             * @param id 当前编号
             */
            addkeywords.prototype.isDisOne = function (item) {
                if (item.isEdit != undefined) {
                    if (!item.isEdit) {
                        return true;
                    }
                }
                else {
                    item.isEdit = true;
                    return false;
                }
            };
            /**
             * 是否全选
             */
            addkeywords.prototype.isCheckAllChoose = function () {
                var self = addkeywordsself;
                if (self.keyWordEntity.length == 0) {
                    return false;
                }
                var flag = true;
                var allDisOne = true;
                self.keyWordEntity.forEach(function (value) {
                    if (!self.isDisOne(value)) {
                        allDisOne = false;
                    }
                    if (!self.isCheckOne(value) && !self.isDisOne(value)) {
                        flag = false;
                    }
                });
                if (allDisOne && flag) {
                    return false;
                }
                return flag;
            };
            /**
            * 右边单选
            * @param id 当前id
            */
            addkeywords.prototype.checkRightOne = function (index) {
                var self = addkeywordsself;
                self.keywordHaveEntity[index].IsChecked = !self.keywordHaveEntity[index].IsChecked;
                //判断选择个数是否等于总数
                //var allno = self.keyWordEntity.filter(p => p.IsChecked == true).length;
                //self.selectall1 = allno == self.keywordHaveEntity.length ? true : false;
            };
            /**
            * 右边单个删除
            * @param id 当前id
            */
            addkeywords.prototype.delRightOne = function (index) {
                var self = addkeywordsself;
                var keywordsID = self.keywordHaveEntity[index].KeyWordsID;
                self.keywordHaveEntity.splice(index, 1);
                self.keyWordEntity.filter(function (p) { return p.KeyWordsID == keywordsID; })[0].IsChecked = false;
                self.rightHaveCount();
            };
            /**
            * 右边全部删除
            * @param id 当前id
            */
            addkeywords.prototype.delAllRight = function () {
                var self = addkeywordsself;
                var delids = [];
                for (var i = 0; i < self.keywordHaveEntity.length; i++) {
                    if (self.keywordHaveEntity[i].IsChecked == true) {
                        delids.push(self.keywordHaveEntity[i].KeyWordsID);
                    }
                }
                if (delids.length == 0) {
                    Dialog.Alert("请先选择关键词！", -1);
                    return;
                }
                if (delids.length > 0) {
                    for (var i = 0; i < self.keywordHaveEntity.length; i++) {
                        for (var j = 0; j < delids.length; j++) {
                            if (self.keywordHaveEntity[i].KeyWordsID == delids[j]) {
                                self.keyWordEntity.filter(function (p) { return p.KeyWordsID == delids[j]; })[0].IsChecked = false;
                                self.keywordHaveEntity.splice(i, 1);
                            }
                        }
                    }
                }
                self.rightHaveCount();
            };
            /**
             * 右边可选个数
             */
            addkeywords.prototype.rightHaveCount = function () {
                var self = addkeywordsself;
                self.rightCount = 13 - self.keywordHaveEntity.length - parseInt(self.KeyWordsCount);
            };
            /**
             * 右移
             * @returns
             */
            addkeywords.prototype.changeToRight = function () {
                var self = addkeywordsself;
                var rightChecked = self.keyWordEntity.filter(function (p) { return p.IsChecked && p.isEdit; });
                if (rightChecked.length == 0)
                    return;
                var newKeywords = rightChecked.filter(function (item) { return !self.keywordHaveEntity.some(function (selected) { return selected.KeyWordsID == item.KeyWordsID; }); });
                if (newKeywords.length > self.rightCount) {
                    if (self.rightCount <= 0) {
                        Dialog.Alert("最多添加13条关键词", 8);
                    }
                    else {
                        Dialog.Alert("还可以选" + self.rightCount + "个", 8);
                    }
                    return;
                }
                if (self.keywordHaveEntity.length > 0) {
                    for (var i = 0; i < rightChecked.length; i++) {
                        var CheckData = self.keywordHaveEntity.filter(function (p) { return p.KeyWordsID == rightChecked[i].KeyWordsID; });
                        if (CheckData.length == 0) {
                            self.keywordHaveEntity.push(rightChecked[i]);
                        }
                    }
                }
                else {
                    for (var i = 0; i < rightChecked.length; i++) {
                        self.keywordHaveEntity.push(rightChecked[i]);
                    }
                }
                if (self.keywordHaveEntity.length + parseInt(self.KeyWordsCount) > 13) {
                    Dialog.Alert("最多添加13条关键词", -1);
                    return;
                }
                self.keywordHaveEntity = JSON.parse(JSON.stringify(self.keywordHaveEntity));
                self.keywordHaveEntity.forEach(function (item) {
                    item.IsChecked = false;
                });
                self.isnodata = self.keyWordEntity.length > 0 ? false : true;
                self.rightHaveCount();
            };
            /**
             * 按钮取消
             */
            addkeywords.prototype.cancelClick = function () {
                parent.Dialog.Close();
            };
            /**
             * 保存事件
             * @returns
             */
            addkeywords.prototype.saveBut = function () {
                var self = addkeywordsself;
                self.SaveEntity.KeyWords = self.keywordHaveEntity.map((function (item) { return item.KeyWordsID; })).join(',');
                if (self.SaveEntity.KeyWords == "") {
                    Dialog.Alert("请先选中关键词！", -1);
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.SaveEntity.Index = Number(self.protype);
                self.SaveEntity.promoUnitsID = self.promoUnitsID;
                self.action("/insertPromotionKeyWords/SaveEntity");
            };
            /**
             * 新增关键词回调
             * @param data
             */
            addkeywords.prototype.on_insertPromotionKeyWords = function (data) {
                var self = addkeywordsself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.promomanageself.getKeyWordData();
                        window.parent.Dialog.Close();
                    }, 1500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            return addkeywords;
        }(ap.core.page));
        onlinestore.addkeywords = addkeywords;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var addkeywordsself = new AllpassHVE.onlinestore.addkeywords("../workers/onlinepromotionbll.js");
