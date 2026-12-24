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
** 创建日期: 2022年07月29日 17时19分
** 描 述: 管理员-学生添加/编辑
**-----------------------------------------------------------------
******************************************************************/
var allpasslecth;
(function (allpasslecth) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var updatetudent = /** @class */ (function (_super) {
            __extends(updatetudent, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function updatetudent(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                //1表示男，2表示女
                _this.saveEntity = {
                    ClassID: new ap.scripts.common.acbbcommon().getQueryString("ClassID"),
                    StudentID: new ap.scripts.common.acbbcommon().getQueryString("StudentID"),
                    StudentNumber: { isVue: true, refid: "studyID", key: "value" },
                    RealName: { isVue: true, refid: "realName", key: "value" },
                    SexType: 1,
                    LoginPassword: { isVue: true, refid: "password", key: "value" },
                    EMail: { isVue: true, refid: "email", key: "value" },
                    Phone: { isVue: true, refid: "phone", key: "value" },
                    AddUserID: loginEntity.userID,
                    AddUserRole: loginEntity.userRole
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            updatetudent.prototype.initAtInteractive = function () {
                var self = this;
                self.studyID = new ap.ui.widget.input("studyID");
                self.realName = new ap.ui.widget.input("realName");
                self.email = new ap.ui.widget.input("email");
                self.phone = new ap.ui.widget.input("phone");
                self.password = new ap.ui.widget.input("password");
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            updatetudent.prototype.renderData = function () {
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            updatetudent.prototype.initAtComplete = function () {
                var self = updatestudentself;
                if (self.saveEntity.StudentID != "00000000-0000-0000-0000-000000000000") {
                    self.action("/getStudent/" + self.saveEntity.StudentID);
                }
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            updatetudent.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取学生信息
             * @param data 学生实体
             */
            updatetudent.prototype.on_getStudent = function (data) {
                var self = updatestudentself;
                var obj = data;
                self.studyID.value = obj.StudentNumber;
                self.realName.value = obj.RealName;
                self.password.value = obj.LoginPassword;
                self.email.value = obj.EMail;
                self.phone.value = obj.Phone;
                self.saveEntity.SexType = obj.SexType;
            };
            /**
             * 选择男女
             * @param sexType 选中的key值
             */
            updatetudent.prototype.radioClick = function (sexType) {
                var self = updatestudentself;
                self.saveEntity.SexType = sexType;
            };
            /**
             * 关闭窗体
             */
            updatetudent.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 保存学生
             */
            updatetudent.prototype.btnSave = function () {
                var self = updatestudentself;
                if (!$("#deitstudentform").validate()) {
                    return false;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateStudent/saveEntity/");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            updatetudent.prototype.on_updateStudent = function (data) {
                var self = updatestudentself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent.classmanageself.action("/getClassList/searchClassEntity/");
                    setTimeout(function () {
                        window.parent.Dialog.Close();
                    }, 500);
                }
                else if (data.flag == -3) {
                    Dialog.Alert("超出系统限制，请联系客服", 8);
                }
                else {
                    Dialog.Alert("该账号被系统其它用户所占用", 8);
                }
            };
            return updatetudent;
        }(ap.core.page));
        admin.updatetudent = updatetudent;
    })(admin = allpasslecth.admin || (allpasslecth.admin = {}));
})(allpasslecth || (allpasslecth = {}));
var updatestudentself = new allpasslecth.admin.updatetudent("../workers/classmanagebll.js");
