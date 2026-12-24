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
** 描 述: 添加分类
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var classifyadd = /** @class */ (function (_super) {
            __extends(classifyadd, _super);
            function classifyadd(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.userID = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //保存实体
                _this.classifyEntity = {
                    EntityID: "00000000-0000-0000-0000-000000000000",
                    UserID: _this.userID,
                    ExperimentID: _this.experimentID,
                    ClassifyName: ""
                };
                //是否保存
                _this.isSave = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            classifyadd.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            classifyadd.prototype.renderData = function () {
                var self = this;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            classifyadd.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            classifyadd.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 保存分类
             * @returns 保存验证结果
             */
            classifyadd.prototype.classifyAdd = function () {
                var self = this;
                if (!$("#name").validate()) {
                    return false;
                }
                //去除首位空格
                self.classifyEntity.ClassifyName = self.classifyEntity.ClassifyName.replace(/(^\s*)|(\s*$)/g, "");
                //添加分类
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/classifySaveAPI/classifyEntity/");
                }
            };
            /**
             * 保存分类回调
             * @param data 保存结果
             */
            classifyadd.prototype.on_classifySaveAPI = function (data) {
                var self = classifyaddself;
                if (data.flag == -1) {
                    Dialog.Alert("分类名称已存在", 8);
                }
                else if (data.flag == 1) {
                    Dialog.Alert("保存成功", 1);
                    parent.listself.changeSelclassify(self.classifyEntity.ClassifyName, data.result);
                    setTimeout(function () {
                        parent.Dialog.Close();
                    }, 2000);
                }
                self.isSave = false;
            };
            return classifyadd;
        }(ap.core.page));
        main.classifyadd = classifyadd;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var classifyaddself = new allpasssvp.main.classifyadd("../../video/workers/classifybll.js");
