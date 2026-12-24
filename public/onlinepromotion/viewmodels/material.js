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
** 创建日期: 2022年08月28日
** 描 述: 商品优化图片
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var onlinematerial = /** @class */ (function (_super) {
            __extends(onlinematerial, _super);
            function onlinematerial(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.materList = [];
                _this.curSel = -1;
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                //图片路径
                _this.imgurl = commonFunction.getOss_base_file_url();
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            onlinematerial.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            onlinematerial.prototype.renderData = function () {
                var self = this;
                if (window.parent.onlinestorepromoself && window.parent.onlinestorepromoself.MaterialList && window.parent.onlinestorepromoself.MaterialList.length > 0) {
                    self.materList = window.parent.onlinestorepromoself.MaterialList.split(',');
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            onlinematerial.prototype.initAtComplete = function () {
                var self = onlinematerialself;
            };
            /*初始化动态数据*/
            onlinematerial.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 按钮取消
             */
            onlinematerial.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 图片勾选
             * @param index
             */
            onlinematerial.prototype.selMater = function (index) {
                var self = this;
                self.curSel = index;
            };
            /**
             * 保存事件
             */
            onlinematerial.prototype.okBut = function () {
                var self = this;
                var filter = self.materList[self.curSel];
                if (filter != null && filter.length > 0) {
                    window.parent.onlinestorepromoself.saveCover(this.type, filter);
                    window.parent.Dialog.Close();
                }
                else {
                    Dialog.Alert("请选择图片！", -1);
                }
            };
            return onlinematerial;
        }(ap.core.page));
        onlinestore.onlinematerial = onlinematerial;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var onlinematerialself = new AllpassHVE.onlinestore.onlinematerial("../workers/onlinepromotionbll.js");
