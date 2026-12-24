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
** 创建人:   刘淑
** 创建日期: 2022年09月01日 09时45分
** 描 述:    自动回复设置编辑
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var addreply = /** @class */ (function (_super) {
            __extends(addreply, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function addreply(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.autoReplaySetID = new ap.scripts.common.acbbcommon().getQueryString("autoReplaySetID");
                //查询实体
                _this.searchEntity = {
                    autoReplaySetID: _this.autoReplaySetID
                };
                //保存实体
                _this.saveEntity = {
                    AutoReplaySetID: _this.autoReplaySetID,
                    Question: "",
                    AutoReplay: "",
                    AutoType: ap.common.commonenum.AutoType.问题自动回复,
                    DistractionContent: "",
                    IsDistraction: ap.common.commonenum.IsDistraction.否
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            addreply.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            addreply.prototype.renderData = function () {
                var self = addreplyself;
                self.action("/getAutoReplayInfo/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            addreply.prototype.initAtComplete = function () {
                var self = this;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            addreply.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            addreply.prototype.on_getAutoReplayInfo = function (data) {
                var self = addreplyself;
                if (data != null && data != "") {
                    self.saveEntity.Question = data.Question;
                    self.saveEntity.AutoReplay = data.AutoReplay;
                    self.saveEntity.DistractionContent = data.DistractionContent;
                    self.saveEntity.IsDistraction = data.IsDistraction;
                }
            };
            /**
             * 选择是否有干扰项
             * @param key 干扰项key值
             */
            addreply.prototype.btnIsDistraction = function (key) {
                var self = addreplyself;
                self.saveEntity.IsDistraction = key;
                if (key == 2) {
                    commonFunction.removeDomTipsByID("txtIsDistraction");
                }
            };
            /**
             * 保存章节信息
             */
            addreply.prototype.btnSave = function () {
                var self = addreplyself;
                if (!$("#editform").validate()) {
                    return;
                }
                self.action("/updateAutoReplayInfo/saveEntity/");
            };
            /**
             * 保存章节回调
             * @param data
             */
            addreply.prototype.on_updateAutoReplayInfo = function (data) {
                var self = addreplyself;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                parent.customermanageself.reload();
                setTimeout(function () {
                    self.btnCancel();
                }, 500);
            };
            /**
             * 关闭窗体
             */
            addreply.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            return addreply;
        }(ap.core.page));
        admin.addreply = addreply;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var addreplyself = new allpasshve.admin.addreply("../workers/customerbll.js");
