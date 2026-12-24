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
** 创建人:  赵仁圆
** 创建日期: 2022年05月31日  14时06分
** 描 述: 管理员端-教师导入
**-----------------------------------------------------------------
******************************************************************/
var allpasslecth;
(function (allpasslecth) {
    var admin;
    (function (admin) {
        var userimport = /** @class */ (function (_super) {
            __extends(userimport, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function userimport(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.template = {};
                //private scroll: ap.ui.widget.scroll;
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
            userimport.prototype.initAtInteractive = function () {
                this.cancelbtn = new ap.ui.widget.button("cancelbtn");
                this.savebtn = new ap.ui.widget.button("savebtn");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            userimport.prototype.initAtComplete = function () {
            };
            /**
             * 初始化静态数据
             */
            userimport.prototype.renderData = function () {
                this.bindUpload();
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            userimport.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 绑定上传信息
             */
            userimport.prototype.bindUpload = function () {
                var self = this;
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
            userimport.prototype.importData = function () {
                var url = this.template.templateUrl + this.template.templateName;
                if (this.template.templateName == undefined || this.template.templateName == "") {
                    Dialog.Alert("没有选择相应的文件", 8);
                }
                else {
                    this.companyImportForm.protocol = url.split(':')[0];
                    this.companyImportForm.ipAddress = url.split(':')[1];
                    this.companyImportForm.xlsPath = url.split(':')[2];
                    this.companyImportForm.userID = this.loginentity.userID; //登录管理员ID
                    this.companyImportForm.userType = this.loginentity.userRole;
                    var dlCheckContent = document.getElementById('dlCheckContent');
                    var reg = new RegExp('(\\s|^)' + 'f-hide' + '(\\s|$)');
                    dlCheckContent.className = dlCheckContent.className.replace(reg, ' ');
                    this.msg = "<li>导入中...</li>";
                    //导入数据
                    this.action("/importTeacher/companyImportForm");
                }
            };
            /**
             * 导入回调
             * @param data
             */
            userimport.prototype.on_importTeacher = function (data) {
                userimportself.msg = "";
                if (data.result == "") {
                    Dialog.Alert(acbbTips.GetValue("ImportSuccess"), 1);
                    parent.usermanageself.btnSearch();
                    setTimeout(function () {
                        parent.Dialog.Close();
                    }, 500);
                }
                else {
                    var reg = new RegExp('(\\s|^)' + 'f-hide' + '(\\s|$)');
                    userimportself.msg = "<li>检验结果：</li>" + data.result;
                    //userimportself.scroll.scrollinit = true;
                }
            };
            /**
             * 导入
             */
            userimport.prototype.btnSave = function () {
                this.importData();
            };
            /*取消*/
            userimport.prototype.btnCancel = function () {
                parent.Dialog.Close();
            };
            return userimport;
        }(ap.core.page));
        admin.userimport = userimport;
    })(admin = allpasslecth.admin || (allpasslecth.admin = {}));
})(allpasslecth || (allpasslecth = {}));
var userimportself = new allpasslecth.admin.userimport("../workers/usermanagebll.js");
