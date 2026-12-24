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
** 创建人: 朱桂海
** 创建日期: 2020年3月18日 15时09分
** 描 述: 分类管理
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var classifymanage = /** @class */ (function (_super) {
            __extends(classifymanage, _super);
            function classifymanage(businessName) {
                var _this = _super.call(this, businessName, "/classifySearchAPI/searchEntity/") || this;
                _this.userID = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //查询条件实体
                _this.searchEntity = {
                    userID: _this.userID,
                    experimentID: _this.experimentID,
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 6
                };
                //分类编辑实体
                _this.classifyEditEntity = {
                    EntityID: "00000000-0000-0000-0000-000000000000",
                    UserID: _this.userID,
                    ExperimentID: _this.experimentID,
                    ClassifyName: ""
                };
                //是否加载完成
                _this.isRender = false;
                _this.selectIndex = 0;
                _this.tmpClassfyID = "";
                //分类列表实体
                _this.classifyListEntity = [];
                _this.classifyListEntityTemp = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            classifymanage.prototype.initAtInteractive = function () {
                var self = this;
                self.pager = new ap.ui.widget.pager("pager");
            };
            /*初始化静态数据*/
            classifymanage.prototype.renderData = function () {
                var self = this;
                self.pager.callback = function () {
                    self.action("/classifySearchAPI/searchEntity/");
                };
            };
            /*页面js,css加载完成，相当于window.onload()*/
            classifymanage.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            classifymanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取分类列表回调
             * @param data 分类列表
             */
            classifymanage.prototype.on_classifySearchAPI = function (data) {
                var self = this;
                data.Items.forEach(function (item) {
                    item.isEdit = 2;
                });
                self.classifyListEntity = data.Items;
                self.classifyListEntityTemp = [];
                data.Items.forEach(function (value, index, array) {
                    var item = { ClassifyID: value.ClassifyID, ClassifyName: value.ClassifyName };
                    self.classifyListEntityTemp.push(item);
                });
                self.pager.pageCount = data.TotalPageCount;
                self.isRender = true;
            };
            /**
             * 删除单条数据
             * @param id 分类编号
             */
            classifymanage.prototype.delOne = function (id) {
                var self = this;
                self.tmpClassfyID = id;
                Dialog.DeleteMsg('分类', self.classifyDelete);
            };
            /**
             * 删除分类
             */
            classifymanage.prototype.classifyDelete = function () {
                var self = classifymanageself;
                self.action("/classifyDeleteAPI/" + self.tmpClassfyID);
            };
            /**
             * 删除分类回调
             * @param data 删除结果
             */
            classifymanage.prototype.on_classifyDeleteAPI = function (data) {
                var self = this;
                parent.listself.removeSelclassify(self.tmpClassfyID);
                self.action("/classifySearchAPI/searchEntity/");
            };
            /**
             * 取消编辑
             * @param index 分类序号
             */
            classifymanage.prototype.classifyEditCancel = function (index) {
                var self = this;
                self.selectIndex = index;
                self.classifyListEntity[index].isEdit = 2;
                self.classifyListEntity[index].ClassifyName = self.classifyListEntityTemp[index].ClassifyName;
                commonFunction.removeDomTips("input_" + index);
            };
            /**
             * 编辑分类
             * @param index 分类序号
             */
            classifymanage.prototype.classifyEdit = function (index) {
                var self = this;
                self.selectIndex = index;
                self.classifyListEntity[index].isEdit = 1;
            };
            /**
             * 保存分类
             * @param index 分类序号
             * @returns 保存验证结果
             */
            classifymanage.prototype.classifySave = function (index) {
                var self = this;
                if (!$("#name_" + index).validate()) {
                    return false;
                }
                self.classifyEditEntity.EntityID = self.classifyListEntity[index].ClassifyID;
                self.classifyListEntity[index].ClassifyName = self.classifyListEntity[index].ClassifyName.replace(/(^\s*)|(\s*$)/g, "");
                self.classifyEditEntity.ClassifyName = self.classifyListEntity[index].ClassifyName;
                self.selectIndex = index;
                self.action("/classifySaveAPI/classifyEditEntity/");
            };
            /**
             * 保存分类回调
             * @param data 保存结果
             * @returns 保存结果
             */
            classifymanage.prototype.on_classifySaveAPI = function (data) {
                var self = this;
                if (data.flag != -1) {
                    self.classifyListEntityTemp.forEach(function (value, index, array) {
                        if (value.ClassifyID == self.classifyEditEntity.EntityID) {
                            value.ClassifyName = self.classifyEditEntity.ClassifyName.trim();
                        }
                    });
                    self.classifyListEntity[self.selectIndex].isEdit = 2;
                    parent.listself.changeSelclassify(self.classifyEditEntity.ClassifyName, self.classifyEditEntity.EntityID);
                }
                else if (data.flag == -1) {
                    Dialog.Alert("分类名称已存在", 8);
                    return false;
                }
            };
            return classifymanage;
        }(ap.core.page));
        main.classifymanage = classifymanage;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var classifymanageself = new allpasssvp.main.classifymanage("../../video/workers/classifybll.js");
