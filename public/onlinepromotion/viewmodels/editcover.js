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
** 创建日期: 2022年09月14日
** 描 述: 添加创意图片
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editcover = /** @class */ (function (_super) {
            __extends(editcover, _super);
            function editcover(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.materList = [];
                _this.curSel = -1;
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                _this.ids = new ap.scripts.common.acbbcommon().getQueryString("ids");
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editcover.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            editcover.prototype.renderData = function () {
                var self = this;
                self.action("/getOnlinePlanSetUpBasicInfo/" + loginEntity.taskDataID);
            };
            /**
             * 获取基础数据回调
             * @param data
             */
            editcover.prototype.on_getOnlinePlanSetUpBasicInfo = function (data) {
                var self = editcoverself;
                if (data.length > 0) {
                    self.materList = eval(data[0].CreativeList);
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editcover.prototype.initAtComplete = function () {
                var self = editcoverself;
            };
            /*初始化动态数据*/
            editcover.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 取消
             */
            editcover.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 图片选中
             * @param index
             */
            editcover.prototype.selMater = function (index) {
                var self = this;
                self.curSel = index;
            };
            /**
             * 保存事件
             */
            editcover.prototype.saveBut = function () {
                var self = this;
                var filter = self.materList[self.curSel];
                if (filter != null && filter.length > 0) {
                    parent.addideasself.saveCover(filter);
                    window.parent.Dialog.Close();
                }
                else {
                    Dialog.Alert("请选择图片！", -1);
                }
            };
            return editcover;
        }(ap.core.page));
        onlinestore.editcover = editcover;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var editcoverself = new AllpassHVE.onlinestore.editcover("../workers/onlinepromotionbll.js");
