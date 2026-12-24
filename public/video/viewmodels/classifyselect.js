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
** 描 述: 分类管理-选择分类
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var classifyselect = /** @class */ (function (_super) {
            __extends(classifyselect, _super);
            function classifyselect(businessName) {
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
                //保存实体
                _this.saveEntity = {
                    EntityID: new ap.scripts.common.acbbcommon().getQueryString("VideoID"),
                    ClassifyID: ""
                };
                //选择序号
                _this.selectIndex = 0;
                _this.tmpClassfyID = new ap.scripts.common.acbbcommon().getQueryString("ClassifyID");
                //分类列表实体
                _this.classifyListEntity = [];
                //是否加载完成
                _this.isRender = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            classifyselect.prototype.initAtInteractive = function () {
                var self = this;
                self.pager = new ap.ui.widget.pager("pager");
            };
            /*初始化静态数据*/
            classifyselect.prototype.renderData = function () {
                var self = this;
                self.pager.callback = function () {
                    self.action("/classifySearchAPI/searchEntity/");
                };
            };
            /*页面js,css加载完成，相当于window.onload()*/
            classifyselect.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            classifyselect.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取分类列表回调
             * @param data 分类列表
             */
            classifyselect.prototype.on_classifySearchAPI = function (data) {
                var self = this;
                self.classifyListEntity = data.Items;
                self.pager.pageCount = data.TotalPageCount;
                self.isRender = true;
            };
            /**
             * 选择分类
             * @param ClassifyID 分类编号
             */
            classifyselect.prototype.chooseItem = function (ClassifyID) {
                var self = this;
                self.tmpClassfyID = ClassifyID;
            };
            /**
             * 保存视频分类
             * @returns 保存验证结果
             */
            classifyselect.prototype.updateVideoListClassify = function () {
                var self = classifyselecteself;
                if (self.tmpClassfyID == '00000000-0000-0000-0000-000000000000') {
                    Dialog.Alert("请选择分类", 8);
                    return;
                }
                self.saveEntity.ClassifyID = self.tmpClassfyID;
                self.action("/updateVideoListClassifyID/saveEntity");
            };
            /**
             * 保存视频分类回调
             * @param data 保存结果
             */
            classifyselect.prototype.on_updateVideoListClassifyID = function (data) {
                parent.listself.action('/getPageVideoList/searchEntity');
                Dialog.Alert("保存成功", 1);
                setTimeout(function () {
                    parent.Dialog.Close();
                }, 2000);
            };
            return classifyselect;
        }(ap.core.page));
        main.classifyselect = classifyselect;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var classifyselecteself = new allpasssvp.main.classifyselect("../../video/workers/classifybll.js");
