var ap;
(function (ap) {
    var utility;
    (function (utility) {
        var download;
        (function (download) {
            var DownLoadPackage = /** @class */ (function () {
                function DownLoadPackage() {
                    var folderName = acbbBasicConfig.GetValue("name");
                    this.DownLoadUrl = acbbBasicConfig.GetPluginValue("download");
                }
                //预览播放封装（PDF，视频）
                //newResourceName=数据库中存储生成的新文件名,
                //resourcePreviewPath=文件路径
                //onSaveUrl=回调事件返回预览url
                //进度条DIV
                DownLoadPackage.prototype.DownloadCore = function (newResourceName, resourcePreviewPath, onSaveUrl, domId, onSuccess, onError) {
                    var downloader = new ap.utility.download.DownloadCore();
                    //下载地址
                    downloader.url = this.DownLoadUrl;
                    //新文件名称
                    downloader.fileOldName = newResourceName;
                    downloader.fileNewName = "xxx.rar";
                    //文件路径
                    downloader.fileOldPath = ap.common.commonenum.DownAndUpload.jpgurl + "/" + resourcePreviewPath;
                    //不强制下载
                    //downloader.forceDownload = false;
                    //为空时不加载进度
                    if (domId != "" && domId != null) {
                        downloader.Template = acbbCommon.GetPath("/ap_widget_function/download/ap_widget_downloadPreview.html");
                        downloader.Bind(domId);
                    }
                    if (onSaveUrl && typeof (onSaveUrl) == "function") {
                        downloader.onSaveUrl = function (url) {
                            onSaveUrl(url);
                        };
                    }
                    //开始
                    downloader.start();
                    //正确返回
                    if (onSuccess && typeof (onSuccess) == "function") {
                        downloader.onComplete = function (resp) {
                            onSuccess(resp);
                        };
                    }
                    //错误返回
                    if (onError && typeof (onError) == "function") {
                        downloader.onError = function (resp) {
                            onError(resp);
                        };
                    }
                };
                /*批量打包下载*/
                DownLoadPackage.prototype.downloadlist = function (fileList, onSaveUrl, domId, onSuccess, onError) {
                    var downloader = new ap.utility.download.DownloadCore();
                    //下载地址
                    downloader.url = this.DownLoadUrl;
                    downloader.data = fileList;
                    downloader.useMomery = true;
                    downloader.block = 1024 * 1024;
                    //为空时不加载进度
                    if (domId != "" && domId != null) {
                        downloader.Template = acbbCommon.GetPath("/ap_widget_function/download/ap_widget_downloadPreview.html");
                        downloader.Bind(domId);
                    }
                    if (onSaveUrl && typeof (onSaveUrl) == "function") {
                        downloader.onSaveUrl = function (url) {
                            onSaveUrl(url);
                        };
                    }
                    //开始
                    downloader.start();
                    //正确返回
                    if (onSuccess && typeof (onSuccess) == "function") {
                        downloader.onComplete = function (resp) {
                            onSuccess(resp);
                        };
                    }
                    //错误返回
                    if (onError && typeof (onError) == "function") {
                        downloader.onError = function (resp) {
                            onError(resp);
                        };
                    }
                };
                return DownLoadPackage;
            }());
            download.DownLoadPackage = DownLoadPackage;
        })(download = utility.download || (utility.download = {}));
    })(utility = ap.utility || (ap.utility = {}));
})(ap || (ap = {}));
