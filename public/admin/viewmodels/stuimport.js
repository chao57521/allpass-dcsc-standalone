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
** 创建人:  刘淑
** 创建日期: 2022年05月31日  14时06分
** 描 述: 管理员端-学生导入
**-----------------------------------------------------------------
******************************************************************/
var allpasslecth;
(function (allpasslecth) {
    var admin;
    (function (admin) {
        var stuimport = /** @class */ (function (_super) {
            __extends(stuimport, _super);
            /*构造函数*/
            function stuimport(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.template = {};
                _this.filename = "";
                _this.companyImportForm = {};
                _this.msg = "";
                _this.template.templateID = "templateUpload";
                _this.template.downLoadFolder = acbbBasicConfig.GetValue("name");
                _this.template.templateUrl = acbbBasicConfig.GetPluginValue("download") + "/GetFile?filePath=" + _this.template.downLoadFolder + "/&fileName=";
                _this.template.isUpload = false;
                _this.template.noUpload = true;
                _this.loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            stuimport.prototype.initAtInteractive = function () {
                var self = importstudentself;
                self.cancelbtn = new ap.ui.widget.button("cancelbtn");
                self.savebtn = new ap.ui.widget.button("savebtn");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            stuimport.prototype.initAtComplete = function () {
            };
            /**
             * 初始化静态数据
             */
            stuimport.prototype.renderData = function () {
                this.bindUpload();
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            stuimport.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 初始化上传图片
             */
            stuimport.prototype.initImgLoad = function () {
                var self = importstudentself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadImageCmp("ImgUpload", self.imgSuccess, self.imgError, null);
                self.scroll.scrollinit = true;
            };
            /**
             * 绑定上传信息
             */
            stuimport.prototype.bindUpload = function () {
                var self = importstudentself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.resourcesUpdate(this.template.templateID, this.template.downLoadFolder, "*.xls;*.xlsx", new ap.scripts.common.acbbcommon().GetPath("/ap_utility/upload/easyButton.html"), function (file, response) {
                    self.template.templateName = response.NewFileName;
                    self.template.fileName = response.FileName;
                    self.filename = response.FileName;
                    self.template.isUpload = true;
                    self.template.noUpload = false;
                }, null);
            };
            /**
             * 导入参数准备
             */
            stuimport.prototype.importData = function () {
                var url = this.template.templateUrl + this.template.templateName;
                if (this.template.templateName == undefined || this.template.templateName == "") {
                    Dialog.Alert("没有选择相应的文件", 8);
                }
                else {
                    this.companyImportForm.protocol = url.split(':')[0];
                    this.companyImportForm.ipAddress = url.split(':')[1];
                    this.companyImportForm.xlsPath = url.split(':')[2];
                    this.companyImportForm.userID = this.loginentity.userID; //登录管理员ID
                    this.companyImportForm.userRole = this.loginentity.userRole;
                    this.companyImportForm.classID = new ap.scripts.common.acbbcommon().getQueryString("ClassID");
                    var dlCheckContent = document.getElementById('dlCheckContent');
                    var reg = new RegExp('(\\s|^)' + 'f-hide' + '(\\s|$)');
                    dlCheckContent.className = dlCheckContent.className.replace(reg, ' ');
                    this.msg = "<li>导入中...</li>";
                    //导入数据
                    this.action("/importStu/companyImportForm");
                }
            };
            /**
             * 导入回调
             * @param data
             */
            stuimport.prototype.on_importStu = function (data) {
                importstudentself.msg = "";
                if (data.result == "") {
                    Dialog.Alert(acbbTips.GetValue("ImportSuccess"), 1);
                    parent.classmanageself.action("/getClassList/searchClassEntity/");
                    setTimeout(function () {
                        parent.Dialog.Close();
                    }, 500);
                }
                else {
                    var reg = new RegExp('(\\s|^)' + 'f-hide' + '(\\s|$)');
                    importstudentself.msg = "<li>检验结果：</li>" + data.result;
                }
            };
            /**
             * 导入
             */
            stuimport.prototype.btnSave = function () {
                this.importData();
            };
            /**
             * 取消
             */
            stuimport.prototype.btnCancel = function () {
                parent.Dialog.Close();
            };
            return stuimport;
        }(ap.core.page));
        admin.stuimport = stuimport;
    })(admin = allpasslecth.admin || (allpasslecth.admin = {}));
})(allpasslecth || (allpasslecth = {}));
var importstudentself = new allpasslecth.admin.stuimport("../workers/classmanagebll.js");
