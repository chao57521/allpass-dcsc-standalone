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
** 创建日期: 2022年07月29日 16时52分
** 描 述: 管理员-编辑添加班级
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var admin;
    (function (admin) {
        var addclass = /** @class */ (function (_super) {
            __extends(addclass, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function addclass(businessName) {
                var _this = _super.call(this, businessName) || this;
                //实体查询条件
                _this.searchEntity = {
                    classID: new ap.scripts.common.acbbcommon().getQueryString("classID"),
                    className: { isVue: true, refid: "className", key: "value" },
                    teacherID: new ap.scripts.common.acbbcommon().getQueryString("teacherID")
                };
                _this.isSave = false;
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            addclass.prototype.initAtInteractive = function () {
                var self = updateclassself;
                self.className = new ap.ui.widget.input("className");
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            addclass.prototype.renderData = function () {
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            addclass.prototype.initAtComplete = function () {
                var self = this;
                if (self.searchEntity.classID != '00000000-0000-0000-0000-000000000000') {
                    self.action("/getClass/" + self.searchEntity.classID);
                }
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            addclass.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 根据班级ID查询信息
             * @param data  查询班级数据
             */
            addclass.prototype.on_getClass = function (data) {
                var self = this;
                if (data != null) {
                    var obj = data;
                    self.className.value = obj.ClassName;
                }
            };
            /**
             * 保存班级信息
             */
            addclass.prototype.btnSave = function () {
                var self = updateclassself;
                if (!$("#deitteacherform").validate()) {
                    return false;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateClass/searchEntity/");
                }
            };
            /**
             * 保存班级信息回调
             * @param data
             */
            addclass.prototype.on_updateClass = function (data) {
                var self = updateclassself;
                self.isSave = false;
                if (data.flag == -1) {
                    Dialog.Alert("班级名称已存在", 8);
                    return false;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent.classmanageself.action("/getClassList/searchClassEntity/");
                    setTimeout(function () {
                        window.parent.Dialog.Close();
                    }, 500);
                }
            };
            /**
             * 关闭窗体
             */
            addclass.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            return addclass;
        }(ap.core.page));
        admin.addclass = addclass;
    })(admin = allpassdcsc.admin || (allpassdcsc.admin = {}));
})(allpassdcsc || (allpassdcsc = {}));
var updateclassself = new allpassdcsc.admin.addclass("../workers/classmanagebll.js");
