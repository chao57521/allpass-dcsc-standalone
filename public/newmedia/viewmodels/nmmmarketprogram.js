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
** 创建人:
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var newmedia;
    (function (newmedia) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var nmmmarketprogram = /** @class */ (function (_super) {
            __extends(nmmmarketprogram, _super);
            function nmmmarketprogram(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.template = {};
                _this.readHost = acbbBasicConfig.GetPluginValueNoRoute("officeread");
                _this.readPath = "";
                _this.readPathTemp = "";
                _this.setIntervalTemp = null;
                _this.isSave = false;
                _this.ispptUpload = false;
                _this.uploadMessage = "ppt正在上传，请稍等……";
                _this.saveEntity = {
                    ExperimentID: loginEntity.experimentID,
                    FileName: "",
                    NewFileName: "",
                    PdfPath: ""
                };
                _this.searchEntity = {
                    ExperimentID: loginEntity.experimentID
                };
                _this.template.templateID = "templateUpload";
                _this.template.downLoadFolder = acbbBasicConfig.GetValue("name");
                _this.template.templateUrl = acbbBasicConfig.GetPluginValue("download") + "/GetFile?filePath=" + _this.template.downLoadFolder + "/&fileName=";
                _this.template.isUpload = false;
                _this.template.noUpload = true;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            nmmmarketprogram.prototype.initAtInteractive = function () {
                var self = nmmmarketprogramself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            nmmmarketprogram.prototype.renderData = function () {
                var self = this;
                self.rightsidebar.taskSort = ap.common.commonenum.NewmediaTaskName.新媒体营销;
                self.bindUpload();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            nmmmarketprogram.prototype.initAtComplete = function () {
                var self = this;
                self.action("/getNewMediaOptionByUser/searchEntity/");
            };
            /*初始化动态数据*/
            nmmmarketprogram.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            nmmmarketprogram.prototype.bindUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.resourcesUpdate(this.template.templateID, this.template.downLoadFolder, "*.ppt;*.pptx", new ap.scripts.common.acbbcommon().GetPath("/ap_utility/upload/pptbutton.html"), function (file, response) {
                    self.saveEntity.FileName = response.FileName;
                    self.saveEntity.NewFileName = response.NewFileName;
                    self.saveEntity.PdfPath = response.PdfPath;
                    self.uploadMessage = "ppt正在上传，请稍等……";
                    self.ispptUpload = true;
                    nmmmarketprogramself.readPathTemp = self.readHost + response.PdfPath;
                    self.setIntervalTemp = setInterval(function checkFileExists() {
                        var xhr = new XMLHttpRequest();
                        xhr.onreadystatechange = function () {
                            if (xhr.readyState === 4) {
                                if (xhr.status === 200) {
                                    nmmmarketprogramself.checkFileExistsCallBack(true);
                                }
                                else {
                                    nmmmarketprogramself.checkFileExistsCallBack(false);
                                }
                            }
                        };
                        xhr.open('HEAD', nmmmarketprogramself.readPathTemp);
                        xhr.send();
                    }, 500);
                }, null);
            };
            /**
             * pdf生成成功回调
             * @param flag
             */
            nmmmarketprogram.prototype.checkFileExistsCallBack = function (flag) {
                var self = nmmmarketprogramself;
                if (flag) {
                    clearInterval(nmmmarketprogramself.setIntervalTemp);
                    nmmmarketprogramself.readPath = nmmmarketprogramself.readPathTemp;
                    if (!self.isSave) {
                        self.isSave = true;
                        if (self.saveEntity.FileName == "") {
                            Dialog.Alert("营销活动方案未上传", 8);
                            return false;
                        }
                        self.action("/updateMediaOption/saveEntity/");
                    }
                }
            };
            /**
             * 导出图片
             */
            nmmmarketprogram.prototype.btnImportImg = function () {
                var self = nmmmarketprogramself;
                Dialog.Iframe("图片导出", 900, 600, "exportimg.html");
            };
            /**
             * 查询回调
             * @param data
             */
            nmmmarketprogram.prototype.on_getNewMediaOptionByUser = function (data) {
                var self = this;
                if (data != null) {
                    self.saveEntity.FileName = data.FileName;
                    self.saveEntity.NewFileName = data.NewFileName;
                    self.saveEntity.PdfPath = data.PdfPath;
                    self.readPath = self.readHost + data.PdfPath;
                }
            };
            /**
             * 下载
             */
            nmmmarketprogram.prototype.btnDownLoad = function () {
                var self = nmmmarketprogramself;
                window.location.href = "../../template/xmtppt.pptx";
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/downLoadScore/" + loginEntity.experimentID);
                }
            };
            /**
             * 下载-回调
             */
            nmmmarketprogram.prototype.on_downLoadScore = function (data) {
                var self = nmmmarketprogramself;
                self.isSave = false;
            };
            nmmmarketprogram.prototype.btnSave = function () {
                var self = nmmmarketprogramself;
                // if (self.saveEntity.FileName == "") {
                //     Dialog.Alert("营销活动方案未上传", 8)
                //     return false
                // }
                // self.action("/updateMediaOption/saveEntity/")
                Dialog.Alert("保存成功", 1);
            };
            nmmmarketprogram.prototype.on_updateMediaOption = function (data) {
                var self = nmmmarketprogramself;
                self.isSave = false;
                self.uploadMessage = "ppt上传成功";
                setTimeout(function () {
                    self.ispptUpload = false;
                }, 500);
            };
            nmmmarketprogram.prototype.imageExport = function () {
                Dialog.Iframe("图片导出", 500, 800, 'nmmmarketprogramimage.html');
            };
            return nmmmarketprogram;
        }(ap.core.page));
        newmedia.nmmmarketprogram = nmmmarketprogram;
    })(newmedia = allpasshve.newmedia || (allpasshve.newmedia = {}));
})(allpasshve || (allpasshve = {}));
var nmmmarketprogramself = new allpasshve.newmedia.nmmmarketprogram("../workers/newmediabll.js");
