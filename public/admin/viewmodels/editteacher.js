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
** 创建日期: 2022年07月29日 15时09分
** 描 述: 管理员-教师添加/编辑
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editteacher = /** @class */ (function (_super) {
            __extends(editteacher, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function editteacher(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                //提交实体
                _this.saveTeacherEntity = {
                    TeacherID: new ap.scripts.common.acbbcommon().getQueryString("id"),
                    RealName: { isVue: true, refid: "realName", key: "value" },
                    LoginPassword: { isVue: true, refid: "password", key: "value" },
                    sexType: 1,
                    phone: { isVue: true, refid: "phone", key: "value" },
                    TeacherNumber: { isVue: true, refid: "email", key: "value" },
                    AddUserID: loginEntity.userID,
                    AddUserRole: loginEntity.userRole
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            editteacher.prototype.initAtInteractive = function () {
                var self = editteacherself;
                self.realName = new ap.ui.widget.input("realName");
                self.email = new ap.ui.widget.input("email");
                self.password = new ap.ui.widget.input("password");
                self.phone = new ap.ui.widget.input("phone");
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            editteacher.prototype.renderData = function () {
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            editteacher.prototype.initAtComplete = function () {
                var self = editteacherself;
                if (self.saveTeacherEntity.TeacherID != acbbTips.GetValue("EmptyGUID")) {
                    self.action("/getTeacher/" + self.saveTeacherEntity.TeacherID);
                }
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            editteacher.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询教师信息回调
             * @param data 教师实体信息
             */
            editteacher.prototype.on_getTeacher = function (data) {
                var self = editteacherself;
                var obj = data;
                self.realName.value = obj.RealName;
                self.saveTeacherEntity.sexType = obj.SexType;
                self.email.value = obj.TeacherNumber;
                self.password.value = obj.LoginPassword;
                self.phone.value = obj.Phone;
            };
            /**
             * 选择男女
             * @param sexType 选中的key值
             */
            editteacher.prototype.radioClick = function (sexType) {
                var self = editteacherself;
                self.saveTeacherEntity.sexType = sexType;
            };
            /**
             * 关闭窗体
             */
            editteacher.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 保存
             * @param data
             */
            editteacher.prototype.btnSave = function (data) {
                var self = editteacherself;
                if (!$("#deitstudentform").validate()) {
                    return false;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateTeacher/saveTeacherEntity/");
                }
            };
            /**
             * 保存回调
             * @param data 保存结果
             */
            editteacher.prototype.on_updateTeacher = function (data) {
                var self = this;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent.usermanageself.btnSearch();
                    setTimeout(function () {
                        window.parent.Dialog.Close();
                    }, 500);
                }
                else {
                    Dialog.Alert("该账号被系统其它用户所占用", 8);
                }
            };
            return editteacher;
        }(ap.core.page));
        admin.editteacher = editteacher;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var editteacherself = new allpassdcsc.admin.editteacher("../workers/usermanagebll.js");
