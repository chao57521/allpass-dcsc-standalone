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
** 创建人: 刘淑
** 创建日期: 2022年7月13日 10时40分
** 描 述: 账号管理
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var accountmanage = /** @class */ (function (_super) {
            __extends(accountmanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function accountmanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.oldPwd = "";
                _this.newPwd = "";
                _this.confirmPwd = "";
                //查询条件实体
                _this.searchEntity = {
                    passWord: "",
                    userID: loginEntity.userID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            accountmanage.prototype.initAtInteractive = function () {
                var self = this;
                self.toolbar = new ap.ui.com.toolbar("toolbar");
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
            };
            /**
             * 初始化静态数据
             */
            accountmanage.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.账号管理;
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            accountmanage.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            accountmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 保存
             */
            accountmanage.prototype.saveClick = function () {
                var self = accountmanageself;
                if (!$("#tableForm").validate()) {
                    return;
                }
                //当前密码与新密码相同
                if (self.oldPwd == self.newPwd) {
                    Dialog.Tips(document.getElementById("txtNewPwd"), "新密码与当前密码相同", false);
                    return;
                }
                self.searchEntity.passWord = self.oldPwd;
                self.action("/checkTeacherPwd/searchEntity");
            };
            /**
             * 检查原密码回调
             * @param data
             */
            accountmanage.prototype.on_checkTeacherPwd = function (data) {
                var self = accountmanageself;
                if (data.result == 0) {
                    self.searchEntity.passWord = self.newPwd;
                    self.action("/updateTeacherPwd/searchEntity");
                }
                else {
                    Dialog.Tips(document.getElementById("txtOldPwd"), "当前密码错误", false);
                    return;
                }
            };
            /**
             * 密码修改回调
             * @param data
             */
            accountmanage.prototype.on_updateTeacherPwd = function (data) {
                var self = accountmanageself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        location.reload();
                    }, 500);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 8);
                }
            };
            return accountmanage;
        }(ap.core.page));
        teacher.accountmanage = accountmanage;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var accountmanageself = new allpassdcsc.teacher.accountmanage("../../admin/workers/usermanagebll.js");
