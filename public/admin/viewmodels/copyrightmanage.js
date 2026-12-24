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
** 创建日期: 2022年08月24日 15时07分
** 描 述:    管理员-系统设置
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        // var loginEntity = ap.scripts.common.loginEntity.instance.getLoginEntity();
        var copyrightmanage = /** @class */ (function (_super) {
            __extends(copyrightmanage, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function copyrightmanage(businessName) {
                var _this = _super.call(this, businessName) || this;
                //Logo
                _this.logoPath = "";
                //文件地址前缀
                _this.commonImagUrl = commonFunction.getOss_base_file_url();
                /*系统设置实体*/
                _this.copyrightInfo = {};
                //上传图片是否超出范围
                _this.isMaxWidthOrHeight = false;
                //提示语，上传图片类型
                _this.imageType = acbbTips.GetValue("ImageType");
                //保存实体
                _this.saveEntity = {
                    CopyInfo: "",
                    ModuleType: 0
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            copyrightmanage.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                //文本初始化
                self.copyRightName = new ap.ui.widget.input("copyRightName");
                // self.supportUnit = new ap.ui.widget.input("supportUnit");
                self.backTitle = new ap.ui.widget.input("backTitle");
                self.frontTitle = new ap.ui.widget.input("frontTitle");
                //按钮初始化
                self.btnDefaultCopyright = new ap.ui.widget.button("btnDefaultCopyright");
                self.btnSaveCopyright = new ap.ui.widget.button("btnSaveCopyright");
                self.btnDefaultTitle = new ap.ui.widget.button("butDefaultTitle");
                self.btnSaveTitle = new ap.ui.widget.button("btnSaveTitle");
                self.btnDefaultLogo = new ap.ui.widget.button("btnDefaultLogo");
                self.btnSaveLogo = new ap.ui.widget.button("btnSaveLogo");
            };
            /**
             * 初始化静态数据
             */
            copyrightmanage.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.管理员);
                self.menu.defaultOption = ap.common.commonenum.AdminMenu.系统设置;
                //绑定上传
                self.bindUpload();
                self.action("/getCopyRight/");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            copyrightmanage.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            copyrightmanage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询信息回调
             * @param data
             */
            copyrightmanage.prototype.on_getCopyRight = function (data) {
                var self = copyrightmanageself;
                var entity = data;
                self.copyrightInfo.CopyRightID = entity.CopyRightID;
                self.logoPath = entity.LogoPath;
                self.copyRightName.value = entity.CopyRightName;
                // self.supportUnit.value = entity.SupportUnit;
                self.frontTitle.value = entity.FrontTitle;
                self.backTitle.value = entity.BackTitle;
            };
            /**
             * 绑定上传组件
             */
            copyrightmanage.prototype.bindUpload = function () {
                var self = copyrightmanageself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadCopyRight("ImgUpload", function (file, response, images) {
                    self.isMaxWidthOrHeight = commonFunction.checkImageIsMax(images, response.FileName, response.FileSize);
                    if (self.isMaxWidthOrHeight) {
                        Dialog.Alert(acbbTips.GetValue("ImgMax"), 8);
                        return false;
                    }
                    else {
                        copyrightmanageself.logoPath = response.NewFileName;
                    }
                }, null, null);
            };
            /**
             * 保存信息
             * @param modueName
             * @param isdefault
             */
            copyrightmanage.prototype.saveInfo = function (modueName, isdefault) {
                if (modueName == ap.common.commonenum.CopyRight.版权信息) {
                    if (isdefault == ap.common.commonenum.IsDefault.非默认) {
                        if (!$("#submitNameform").validate()) {
                            return;
                        }
                    }
                }
                else if (modueName == ap.common.commonenum.CopyRight.页面标题设置) {
                    if (isdefault == ap.common.commonenum.IsDefault.非默认) {
                        if (!$("#submitTitleform").validate()) {
                            return;
                        }
                    }
                }
                var self = copyrightmanageself;
                self.copyrightInfo.IsDefault = isdefault;
                self.copyrightInfo.LogoPath = self.logoPath;
                self.copyrightInfo.CopyRightName = self.copyRightName.value;
                // self.copyrightInfo.SupportUnit = self.supportUnit.value;
                self.copyrightInfo.FrontTitle = self.frontTitle.value;
                self.copyrightInfo.BackTitle = self.backTitle.value;
                self.saveEntity.CopyInfo = JSON.stringify(self.copyrightInfo);
                self.saveEntity.ModuleType = modueName;
                self.action("/updateCopyrightInfo/saveEntity");
            };
            /**
             * 保存回调
             * @param data
             */
            copyrightmanage.prototype.on_updateCopyrightInfo = function (data) {
                var self = copyrightmanageself;
                var copyEntity = data;
                if (copyEntity) {
                    self.logoPath = copyEntity.LogoPath;
                    self.copyRightName.value = copyEntity.CopyRightName;
                    //self.supportUnit.value = copyEntity.SupportUnit;
                    self.frontTitle.value = copyEntity.FrontTitle;
                    self.backTitle.value = copyEntity.BackTitle;
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        self.action("/getCopyRight/");
                    }, 200);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return copyrightmanage;
        }(ap.core.page));
        admin.copyrightmanage = copyrightmanage;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var copyrightmanageself = new allpasshve.admin.copyrightmanage("../workers/copyrightmanagebll.js");
