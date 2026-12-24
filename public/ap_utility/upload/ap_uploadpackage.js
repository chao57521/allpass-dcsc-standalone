var ap;
(function (ap) {
    var utility;
    (function (utility) {
        var upload;
        (function (upload) {
            var UploadPackage = /** @class */ (function () {
                function UploadPackage() {
                }
                //资源上传封装
                //id=divId，
                //path = 平台目录（自定义）,
                //fileType = 上传文件类型，
                //templateUrl = 上传模板路径(自定义),
                //cbSuccess = 上传成功回调(返回路径)
                //选中文件后触发回调事件
                UploadPackage.prototype.resourcesUpdate = function (id, path, fileType, templateUrl, cbSuccess, onClick_) {
                    var uploader = new ap.utility.upload.Uploader();
                    //平台上传地址
                    uploader.url = acbbBasicConfig.GetPluginValue("upload") + "/UploadFile";
                    //文件后缀限制PNG\jpg\jpeg\bmp\gif
                    //"*.xls;*.xlsx;*.doc;*.docx;*.ppt;*.pptx;*.pdf;*.mp4;*.flv;*.rar;*.zip;*.jpg;*.jpeg;*.bmp;*.gif;*.png;" +
                    //"*.XLS;*.XLSX;*.DOC;*.DOCX;*.PPT;*.PPTX;*.PDF;*.MP4;*.FLV;*.RAR;*.ZIP;*.JPG;*.JPEG;*.BMP;*.GIF;*.PNG;";
                    uploader.allows = fileType || "*.xls;*.doc;*.ppt;";
                    //自动上传
                    uploader.auto = true;
                    //上传文件大小（150M）
                    uploader.maxSize = 150 * 1024 * 1024;
                    //上传目录路径
                    uploader.path = path;
                    //模板路径
                    //uploader.Template = new ap.scripts.common.acbbcommon().GetPath("/ap_widget_function/upload/uploadImage.html");
                    uploader.Template = templateUrl;
                    if (onClick_ && typeof (onClick_) == "function") {
                        //选中文件后触发
                        uploader.onClick = function (files) {
                            return onClick_(files);
                        };
                    }
                    else {
                        uploader.onClick = function (files) {
                            if (files[0].name.length > 200) {
                                //文件名称过长
                                Dialog.Alert(acbbTips.GetValue("FileNameLength"), 8);
                                return false;
                            }
                            return true;
                        };
                    }
                    //图片问题回调
                    uploader.onFilterFile = function (msg) {
                        //msg.id 为1格式限制，2文件是过大
                        if (msg.id == 1) {
                            Dialog.Alert(acbbTips.GetValue("FileForm"), 8);
                        }
                        else {
                            Dialog.Alert(acbbTips.GetValue("FileSize"), 8);
                        }
                    };
                    //上传成功回调
                    if (cbSuccess && typeof (cbSuccess) == "function") {
                        uploader.onSuccess = function (file, response) {
                            response = JSON.parse(response);
                            cbSuccess(file, response);
                        };
                    }
                    //发生错误回调
                    uploader.onFailure = function (file, resp) {
                        if (!resp) {
                            Dialog.Alert(acbbTips.GetValue("UploadError"), 8);
                        }
                        else {
                            Dialog.Alert(resp.message, 8);
                        }
                    };
                    uploader.Bind(id);
                };
                //图片上传资源封装 固定模板 通用
                //id=divId，
                //cbSuccess = 上传成功回调(返回路径)
                //cbError = 上传失败回调 
                UploadPackage.prototype.uploadImage = function (id, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.jpg;*.png;*.bmp;*.gif', ap.common.commonenum.DownAndUpload.jpgurl, ap.common.commonenum.DownAndUploadSize.jpg, '../../ap_utility/upload/uploadResources.html', cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //图片上传资源封装 可选模板 通用
                //id=divId，
                //cbSuccess = 上传成功回调(返回路径)
                //cbError = 上传失败回调 
                UploadPackage.prototype.uploadSpecImage = function (id, templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.jpg;*.jpeg;*.png', ap.common.commonenum.DownAndUpload.jpgurl, ap.common.commonenum.DownAndUploadSize.jpg, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                UploadPackage.prototype.uploadSpecImageCmp = function (id, templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete, format) {
                    format = format == null ? '*.jpg;*.jpeg;*.png' : format; //动态图片类型
                    this.uploadFile(id, format, ap.common.commonenum.DownAndUpload.jpgurl, ap.common.commonenum.DownAndUploadSize.jpg, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //上传指定最大图片方法
                UploadPackage.prototype.uploadSpecImageOther = function (id, templateName, cbSuccess, maxlength, maxontent, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.jpg;*.jpeg;*.png', ap.common.commonenum.DownAndUpload.jpgurl, maxlength, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete, 1, maxontent);
                };
                //公司注册上传图片
                UploadPackage.prototype.uploadImageCmp = function (id, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.jpg;*.jpeg;*.png', ap.common.commonenum.DownAndUpload.jpgurl, ap.common.commonenum.DownAndUploadSize.jpg, '../../ap_utility/upload/uploadLogo.html', cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //管理员版权logo上传
                UploadPackage.prototype.uploadCopyRight = function (id, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.jpg;*.png;*.gif;*.bmp', ap.common.commonenum.DownAndUpload.jpgurl, ap.common.commonenum.DownAndUploadSize.jpg, '../../ap_utility/upload/uploadcopyright.html', cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //文件上传
                UploadPackage.prototype.uploadTaskfile = function (id, fileName, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.pdf;*.ppt;*.pptx;*.doc;*.docx;*.rar;*.zip;*.xls;*.xlsx', fileName, ap.common.commonenum.DownAndUploadSize.jpg, '../../ap_utility/upload/uploadfile.html', cbSuccess, cbError, cbClick, cbStart, cbComplete, 1, "文档大小不能超过1M");
                    // this.uploadFile(id, '*.pdf;*.ppt;*.pptx;*.doc;*.docx;*.rar;*.zip;*.xls;*.xlsx',  1024, '../../ap_utility/upload/uploadfile.html', cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //上传音频
                UploadPackage.prototype.uploadVoice = function (id, templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.mp3;', ap.common.commonenum.DownAndUpload.voiceurl, ap.common.commonenum.DownAndUploadSize.voice, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //上传视频
                UploadPackage.prototype.uploadVideo = function (id, templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.mp4;', ap.common.commonenum.DownAndUpload.videourl, 20 * 1024, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //上传视频(短视频拍摄、短视频后期制作)
                UploadPackage.prototype.uploadVideoSpecial = function (id, templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.mp4;', ap.common.commonenum.DownAndUpload.videourl, 20 * 1024, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                //上传视频指定最大图片方法
                UploadPackage.prototype.uploadxinmeitiVideoSpecial = function (id, templateName, cbSuccess, maxlength, maxontent, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.mp4', ap.common.commonenum.DownAndUpload.videourl, maxlength, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete, 1, maxontent);
                };
                //上传ICON图标
                UploadPackage.prototype.uploadIconImage = function (id, templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete) {
                    this.uploadFile(id, '*.ico;', ap.common.commonenum.DownAndUpload.jpgurl, ap.common.commonenum.DownAndUploadSize.jpg, '../../ap_utility/upload/' + templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete);
                };
                ///id=上传控件ID，必填
                ///fileType=上传类型限制
                ///maxSize=上传大小，KB单位
                ///templateName=模版名称，位于ap_utility/upload下,默认为easyButton.html
                ///cbSuccess=控件上传函数
                ///cbError=上传失败函数，默认上传失败，layer.alert提示
                ///cbClick = 选择文件事件
                ///在上传之前进行业务逻辑的判断调用的函数
                UploadPackage.prototype.uploadFile = function (id, fileType, uploadFloder, maxSize, templateName, cbSuccess, cbError, cbClick, cbStart, cbComplete, isOther, maxontent) {
                    var uploader = new ap.utility.upload.Uploader();
                    uploader.url = acbbBasicConfig.GetPluginValue("upload") + "/UploadFile";
                    uploader.allows = fileType || "*.xls;*.doc;*.ppt;";
                    uploader.maxSize = maxSize * 1024 || 50 * 1024 * 1024; //以字节为单位
                    uploader.block = 5 * 1024 * 1024; //以字节为单位
                    uploader.auto = true; //自动上传
                    uploader.debug = true; //开启调试模式
                    uploader.Template = templateName || "easyButton.html";
                    //如果指定目录，会自动创建
                    uploader.path = uploadFloder;
                    if (cbClick && typeof (cbClick) == "function") {
                        //选中文件后触发
                        uploader.onClick = function (files) {
                            return cbClick(files);
                        };
                    }
                    else {
                        uploader.onClick = function (files) {
                            if (files[0].name.length > 50) {
                                //文件名称过长
                                Dialog.Alert(acbbTips.GetValue("FileNameLength"), 8);
                                return false;
                            }
                            return true;
                        };
                    }
                    //图片问题回调
                    uploader.onFilterFile = function (msg) {
                        //msg.id 为1格式限制，2文件是过大
                        if (msg.id == 1) {
                            Dialog.Alert(acbbTips.GetValue("FileForm"), 8);
                        }
                        else {
                            if (msg.type == "mp4" || msg.type == "MP4") {
                                debugger;
                                if (isOther == 1) {
                                    Dialog.Alert(maxontent, 8);
                                }
                                else {
                                    Dialog.Alert(acbbTips.GetValue("VideoFileMax"), 8);
                                }
                            }
                            else if (msg.type == "mp3" || msg.type == "MP3") {
                                Dialog.Alert(acbbTips.GetValue("MusicFileMax"), 8);
                            }
                            else if (msg.type == "ppt" || msg.type == "PPT" || msg.type == "doc" || msg.type == "DOC" || msg.type == "docx" || msg.type == "DOCX" || msg.type == "pptx" || msg.type == "PPTX") {
                                Dialog.Alert(acbbTips.GetValue("DocFileMax"), 8);
                            }
                            else {
                                if (isOther == 1) {
                                    Dialog.Alert(maxontent, 8);
                                }
                                else {
                                    Dialog.Alert(acbbTips.GetValue("ImgFileMax"), -1);
                                }
                            }
                            //Dialog.Alert(msg.message, 8);
                        }
                        if (cbError && typeof (cbError) == "function") {
                            cbError(msg);
                        }
                    };
                    //上传成功回调
                    if (cbSuccess && typeof (cbSuccess) == "function") {
                        uploader.onSuccess = function (file, response) {
                            response = JSON.parse(response);
                            //uploader.images = [];
                            cbSuccess(file, response, uploader.images, id);
                        };
                    }
                    //发生错误回调
                    uploader.onFailure = function (file, resp) {
                        if (!resp) {
                            Dialog.Alert(acbbTips.GetValue("UploadError"), 8);
                        }
                        else {
                            Dialog.Alert(resp.message, 8);
                        }
                        if (cbError && typeof (cbError) == "function") {
                            cbError(resp);
                        }
                    };
                    if (cbStart && typeof (cbStart) == "function") {
                        uploader.onStart = cbStart;
                    }
                    if (cbComplete && typeof (cbComplete) == "function") {
                        uploader.onComplete = cbComplete;
                    }
                    uploader.Bind(id);
                };
                //预览
                //newResourceName=数据库中存储生成的新文件名,
                //resourcePreviewPath=文件路径
                //templateUrl=模板地址
                //onSaveUrl=回调事件返回预览url
                //进度条DIV
                UploadPackage.prototype.downloadCore = function (newResourceName, resourcePreviewPath, templateUrl, onSaveUrl, domId, onError) {
                    var downloader = new ap.utility.download.DownloadCore();
                    //下载地址
                    downloader.url = acbbBasicConfig.GetPluginValue("upload") + "/UploadFile"; //ACBBFront.ACBBJs.Config.DownloadPreview;
                    //新文件名称
                    downloader.fileOldName = newResourceName;
                    //文件路径
                    downloader.fileOldPath = resourcePreviewPath;
                    //不强制下载
                    downloader.forceDownload = false;
                    //为空时不加载进度
                    if (domId != "" && domId != null) {
                        downloader.Template = templateUrl || "../../download/ap-widget-downloadPreview.html";
                        downloader.Bind(domId);
                    }
                    if (onSaveUrl && typeof (onSaveUrl) == "function") {
                        downloader.onSaveUrl = function (url) {
                            onSaveUrl(url);
                        };
                    }
                    //开始
                    downloader.start();
                    //错误返回
                    if (onError && typeof (onError) == "function") {
                        downloader.onError = function (resp) {
                            onError(resp);
                        };
                    }
                };
                return UploadPackage;
            }());
            upload.UploadPackage = UploadPackage;
        })(upload = utility.upload || (utility.upload = {}));
    })(utility = ap.utility || (ap.utility = {}));
})(ap || (ap = {}));
