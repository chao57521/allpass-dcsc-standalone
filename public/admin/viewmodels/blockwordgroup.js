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
 ** 创建人:   ls
 ** 创建日期: 2022年09月23日 13:54
 ** 描 述:    屏蔽词添加
 **-----------------------------------------------------------------
 ******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var blockwordgroup = /** @class */ (function (_super) {
            __extends(blockwordgroup, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function blockwordgroup(businessName) {
                var _this = _super.call(this, businessName) || this;
                //保存实体
                _this.saveEntity = {
                    Classify: 1,
                    BlockWords: ""
                };
                _this.classify = new ap.scripts.common.acbbcommon().getQueryString("classify");
                _this.classifyName = "";
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            blockwordgroup.prototype.initAtInteractive = function () {
                var self = blockwordgroupself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            blockwordgroup.prototype.renderData = function () {
                var self = blockwordgroupself;
                self.classifyName = ap.common.commonenum.ClassifyAll[self.classify];
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            blockwordgroup.prototype.initAtComplete = function () {
                var self = blockwordgroupself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            blockwordgroup.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 关闭窗体
             */
            blockwordgroup.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 保存
             */
            blockwordgroup.prototype.btnSave = function () {
                var self = blockwordgroupself;
                if (!$("#editform").validate()) {
                    return;
                }
                self.saveEntity.Classify = parseInt(self.classify);
                self.action("/updateBlockWordInfo/saveEntity");
            };
            /**
             * 保存回调
             * @param data 保存结果
             */
            blockwordgroup.prototype.on_updateBlockWordInfo = function (data) {
                var self = blockwordgroupself;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent.livemarketmanageself.reload();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else if (data.flag == -1) {
                    Dialog.Alert("同分组中屏蔽词已存在", 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return blockwordgroup;
        }(ap.core.page));
        admin.blockwordgroup = blockwordgroup;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var blockwordgroupself = new allpasshve.admin.blockwordgroup("../workers/blockwordbll.js");
