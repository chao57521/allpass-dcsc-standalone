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
** 创建人: 杜梦婕
** 创建日期: 2018年5月3日 09时00分
** 描 述: 班级管理dfdfw
**-----------------------------------------------------------------
******************************************************************/
var allpasslecx;
(function (allpasslecx) {
    var base;
    (function (base) {
        var passwordmodify = /** @class */ (function (_super) {
            __extends(passwordmodify, _super);
            ////登录实体
            //private loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
            ////编辑实体
            //private searchData = {
            //    "userRole": this.loginentity.UserRole,
            //    "userID": this.loginentity.UserID,
            //    "passWord": this.loginentity.UserPassword
            //}
            function passwordmodify(businessName) {
                var _this = _super.call(this, businessName) || this;
                //是否显示 
                _this.modifyType = 1;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            passwordmodify.prototype.initAtInteractive = function () {
                var self = this;
                self.realName = new ap.ui.widget.input("realName");
                self.phoneNumber = new ap.ui.widget.input("phoneNumber");
                self.oldPsw = new ap.ui.widget.input("oldPsw");
                self.newPsw = new ap.ui.widget.input("newPsw");
                self.confirmPwd = new ap.ui.widget.input("txtConfirmPwd");
                self.btnSave = new ap.ui.widget.button("btnSave");
            };
            /*初始化静态数据*/
            passwordmodify.prototype.renderData = function () {
                var self = this;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            passwordmodify.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            passwordmodify.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*保存密码*/
            passwordmodify.prototype.saveClick = function () {
                if (!$("#tableForm").validate()) {
                    return;
                }
                //当前密码与新密码相同
                //if (this.oldPwd.value == this.newPwd.value) {
                //    Dialog.Tips(document.getElementById("txtNewPwd"), "新密码与当前密码相同", false);
                //    return;
                //}
                //当前密码错误
                //if (this.oldPwd.value != this.loginentity.UserPassword) {
                //    Dialog.Tips(document.getElementById("txtOldPwd"), "当前密码错误", false);
                //    return;
                //}
                //this.searchData.passWord = this.newPwd.value;
                //this.action("/save/searchData");
                Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
            };
            /*保存回调函数*/
            //public on_save(obj) {
            //    if (obj == 1) {
            //        Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
            //        this.loginentity.UserPassword = this.newPwd.value;
            //        var LoginEntity = ap.scripts.common.loginentity;
            //        LoginEntity.instance.setLoginEntity(this.loginentity);
            //        this.oldPwd.value = "";
            //        this.newPwd.value = "";
            //        this.confirmPwd.value = "";
            //    }
            //    else {
            //        Dialog.Alert(acbbTips.GetValue("SaveError"), 8);
            //    }  sd
            //}
            /*验证确认密码*/
            passwordmodify.prototype.confirmPwdCheck = function () {
                if (this.confirmPwd.value != "") {
                    $("#txtConfirmPwd").validate();
                }
            };
            /* tab*/
            passwordmodify.prototype.tabClick = function (index) {
                var self = pwdmodify;
                self.modifyType = index;
            };
            return passwordmodify;
        }(ap.core.page));
        base.passwordmodify = passwordmodify;
    })(base = allpasslecx.base || (allpasslecx.base = {}));
})(allpasslecx || (allpasslecx = {}));
var pwdmodify = new allpasslecx.base.passwordmodify("");
