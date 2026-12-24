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
** 创建人: 朱桂海
** 创建日期: 2020年3月18日 15时09分
** 描 述: 素材库管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var student;
    (function (student) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var materialselect = /** @class */ (function (_super) {
            __extends(materialselect, _super);
            function materialselect(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.userid = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //父页面传参
                _this.parentobj = new ap.scripts.common.acbbcommon().getQueryString("obj");
                //是否编辑修改
                _this.isEdit = new ap.scripts.common.acbbcommon().getQueryString("isEdit");
                _this.VideoID = new ap.scripts.common.acbbcommon().getQueryString("VideoID");
                _this.Originalfilename = new ap.scripts.common.acbbcommon().getQueryString("Filename") == undefined ? '' : new ap.scripts.common.acbbcommon().getQueryString("Filename");
                //'&Originalwidth=' + width+'&Originalheight=' + height +'&Originaltime=' + OriginalTime);
                _this.OriginalMaterialName = new ap.scripts.common.acbbcommon().getQueryString("OriginalMaterialName") == undefined ? '' : new ap.scripts.common.acbbcommon().getQueryString("OriginalMaterialName");
                _this.Originalwidth = new ap.scripts.common.acbbcommon().getQueryString("Originalwidth") == undefined ? 1 : parseInt(new ap.scripts.common.acbbcommon().getQueryString("Originalwidth"));
                _this.Originalheight = new ap.scripts.common.acbbcommon().getQueryString("Originalheight") == undefined ? 1 : parseInt(new ap.scripts.common.acbbcommon().getQueryString("Originalheight"));
                _this.Originaltime = new ap.scripts.common.acbbcommon().getQueryString("Originaltime") == undefined ? 1 : parseFloat(new ap.scripts.common.acbbcommon().getQueryString("Originaltime"));
                _this.Originaltype = new ap.scripts.common.acbbcommon().getQueryString("Originaltype") == undefined ? 1 : parseInt(new ap.scripts.common.acbbcommon().getQueryString("Originaltype"));
                _this.istweet = new ap.scripts.common.acbbcommon().getQueryString("istweet");
                //音频地址
                //private voiceReadUrl: any = acbbBasicConfig.GetPluginValueVideo("voiceread");
                _this.voiceReadUrl = commonFunction.getOss_base_voice_file_url();
                _this.isUpLoad = false;
                _this.pagesize = 7;
                //查询条件实体
                _this.searchEntity = {
                    UserID: _this.userid,
                    ExperimentID: _this.experimentID,
                    MaterialType: new ap.scripts.common.acbbcommon().getQueryString("MaterialType"),
                    MaterialName: "",
                    MaterialCategoryID: { isVue: true, refid: "selclassify", key: "value" },
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    PageSize: 7,
                    TaskMaterialID: loginEntity.taskMainID
                };
                //图片地址
                //public imgUrl: any = acbbBasicConfig.GetPluginValueVideo("imgread");
                _this.imgUrl = commonFunction.getOss_base_file_url();
                //视频封面地址
                //public videoUrl: any = acbbBasicConfig.GetPluginValueVideo("videoread");
                _this.videoUrl = commonFunction.getOss_base_video_file_url();
                //转换视频第一针图片地址
                //private videoImg: any = acbbBasicConfig.GetPluginValueVideoImg("videoreadimg");
                _this.videoImg = commonFunction.getOss_base_video_file_url();
                //oss文件地址
                _this.base_img_file_url = acbbBasicConfig.GetPluginValueVideo("imgread");
                //acbbBasicConfig.GetPluginValueVideo("imgread")
                //素材列表实体
                _this.materiaListEntity = [];
                //选择的对象
                _this.chooseMaterialUrl = "";
                //选择对象的名称
                _this.chooseMaterialName = "";
                _this.height = 0;
                _this.width = 0;
                _this.time = 0;
                _this.isVideoUploadSuccess = false;
                _this.isRender = false;
                _this.videodetailid = new ap.scripts.common.acbbcommon().getQueryString("id");
                _this.videowidth = new ap.scripts.common.acbbcommon().getQueryString("videoWidth");
                _this.videoheight = new ap.scripts.common.acbbcommon().getQueryString("videoHeight");
                _this.searchAllClassifyEntity = {
                    UserID: _this.userid,
                    ExperimentID: _this.experimentID,
                    MaterialType: new ap.scripts.common.acbbcommon().getQueryString("MaterialType"),
                };
                _this.materialInfo = {
                    id: acbbTips.GetValue("EmptyGUID"),
                    UserID: _this.userid,
                    ExperimentID: _this.experimentID,
                    MaterialType: new ap.scripts.common.acbbcommon().getQueryString("MaterialType"),
                    MaterialName: "",
                    PlatFormFileUrl: "",
                    MaterialUrl: "",
                    MaterialCategoryID: acbbTips.GetValue("EmptyGUID")
                };
                _this.articleMaterial = {
                    GoodsTitle: "",
                    GoodsPriceType: 0,
                    GoodsPrice: "",
                    GoodsImageUrl: "",
                    StoreName: "",
                    Purchase: 0,
                    isChecked: 0
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            materialselect.prototype.initAtInteractive = function () {
                var self = this;
                self.pager = new ap.ui.widget.pager("pager");
                self.selclassify = new ap.ui.widget.select("selclassify");
            };
            /*初始化静态数据*/
            materialselect.prototype.renderData = function () {
                var self = this;
                //获取分类
                self.selclassify.options = new ap.common.commonjson().projectOption;
                self.selclassify.value = new ap.common.commonjson().projectOption[0].value;
                self.selclassify.text = new ap.common.commonjson().projectOption[0].text;
                if (acbbBasicConfig.system_Type != "1") {
                    self.isUpLoad = true;
                    self.pagesize = 7;
                }
                else {
                    self.isUpLoad = false;
                    self.pagesize = 8;
                }
                self.searchEntity.PageSize = self.pagesize;
                self.pager.callback = function () {
                    self.searchEntity.MaterialType = self.materialInfo.MaterialType;
                    self.chooseMaterialUrl = "";
                    self.chooseMaterialName = "";
                };
                self.action("/getSoftMarketInfoByUser/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            materialselect.prototype.initAtComplete = function () {
                var self = this;
                self.initUpload();
            };
            /*初始化动态数据*/
            materialselect.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            // public on_getAllMaterialClassifyList(data) {
            //     var self = tweetsmaterialselectself;
            //     self.selclassify.options = new ap.common.commonjson().projectOption;
            //     self.selclassify.value = new ap.common.commonjson().projectOption[0].value;
            //     self.selclassify.text = new ap.common.commonjson().projectOption[0].text;
            //     if (data) {
            //         data.forEach(function (val, index, arr) {
            //             var item = { value: val.MaterialCategoryID, text: val.CategoryName };
            //             self.selclassify.options.push(item);
            //         });
            //     }
            //     self.action("/materialSearchAPI/searchEntity/");
            // }
            materialselect.prototype.Materiallist = function () {
                var self = tweetsmaterialselectself;
                self.pager.currentPage = 1;
                self.action("/materialSearchAPI/searchEntity/");
            };
            /**
             * 数据加载回调
             */
            materialselect.prototype.on_getSoftMarketInfoByUser = function (data) {
                var self = this;
                self.isRender = true;
                if (data != null) {
                    self.articleMaterial.GoodsTitle = data.GoodsTitle;
                    self.articleMaterial.GoodsPriceType = data.GoodsPriceType;
                    self.articleMaterial.GoodsPrice = data.GoodsPrice;
                    self.articleMaterial.GoodsImageUrl = data.GoodsImageUrl;
                    self.articleMaterial.StoreName = data.StoreName;
                    self.articleMaterial.Purchase = data.Purchase;
                    self.articleMaterial.isChecked = 2;
                    data = [{ "MaterialName": "shop.jpg", "MaterialUrl": data.ArticleImage, "MaterialType": 3, "isChecked": 2 }];
                    self.materiaListEntity = JSON.parse(JSON.stringify(data));
                    self.pager.pageCount = 1;
                    //self.pager.pageCount = Math.ceil(data.TotalNum / data.TotalPageCount);
                }
            };
            /*初始化上传控件*/
            materialselect.prototype.initUpload = function () {
                var self = this;
                if (self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.图片.toString()) {
                    self.bindUpload();
                }
                else if (self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.音频.toString()) {
                    //音频下载地址
                    self.bindUploadAudio();
                }
                else if (self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.视频.toString()) {
                    self.bindUploadVideo();
                }
            };
            /*初始化图片上传*/
            materialselect.prototype.bindUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                var format = null;
                var divID = "ImgUpload";
                var template = "imglibrarymater.html";
                upload.uploadSpecImageCmp(divID, template, function (file, response, images) {
                    self.isMaxWidthOrHeight = commonFunction.checkImageIsMax(images, response.FileName, response.FileSize);
                    if (self.isMaxWidthOrHeight) {
                        Dialog.Alert(acbbTips.GetValue("ImgMax"), 8);
                        return false;
                    }
                    else {
                        var materialInfo = {
                            MaterialInfoID: acbbTips.GetValue("EmptyGUID"),
                            UserID: self.userid,
                            ExperimentID: self.experimentID,
                            MaterialCategoryID: acbbTips.GetValue("EmptyGUID"),
                            MaterialName: response.FileName,
                            MaterialUrl: response.NewFileName,
                            PlaybackTime: 0,
                            MaterialType: 1,
                            VideoWidth: 0,
                            VideoHeight: 0
                        };
                        self.materialSave(materialInfo);
                    }
                }, function () { }, null, function () {
                    this.showUploadBtn = false;
                    //开始上传事件
                    //document.getElementById("loadingbox").style.display = "block";
                }, function () {
                    //document.getElementById("loadingbox").style.display = "none";
                    this.showUploadBtn = true;
                    //上传完成回调
                    if (!self.isMaxWidthOrHeight) {
                        Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                    }
                }, format);
            };
            /*初始化音频*/
            materialselect.prototype.bindUploadAudio = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVoice("UploadAudio", "publicuploadaudio.html", function (file, response, images) {
                    if (response.FileName.toLowerCase().indexOf("mp3") > -1) {
                        var materialInfo = {
                            MaterialInfoID: acbbTips.GetValue("EmptyGUID"),
                            UserID: self.userid,
                            ExperimentID: self.experimentID,
                            MaterialCategoryID: acbbTips.GetValue("EmptyGUID"),
                            MaterialName: response.FileName,
                            MaterialUrl: response.NewFileName,
                            PlaybackTime: 0,
                            MaterialType: 3,
                            VideoWidth: 0,
                            VideoHeight: 0
                        };
                        //用于获取MP3时间长度
                        var myVid = new Audio(self.voiceReadUrl + response.NewFileName);
                        myVid.oncanplay = function () {
                            materialInfo.PlaybackTime = myVid.duration; //commonFunction.audioTime(myVid.duration);
                            self.materialSave(materialInfo);
                        };
                    }
                }, function () { }, null, function () {
                    //开始上传事件
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                    setTimeout(function () {
                        Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                    }, 1000);
                });
            };
            /*初始化上传视频*/
            materialselect.prototype.bindUploadVideo = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVideo("UploadVideo", "batchuploadvideo.html", function (file, response, images) {
                    if (response.FileName.toLowerCase().indexOf("mp4") > -1) {
                        var video = new AllPass.Widget.Video();
                        video.getVideoInfoUrl = self.videoImg + response.NewFileName;
                        video.OnSuccess = function (data) {
                            //封面图片地址
                            //videoInfo.VideoCover = response.NewFileName.replace('.mp4', '.png');
                            var materialInfo = {
                                MaterialInfoID: acbbTips.GetValue("EmptyGUID"),
                                UserID: self.userid,
                                ExperimentID: self.experimentID,
                                MaterialCategoryID: acbbTips.GetValue("EmptyGUID"),
                                MaterialName: response.FileName,
                                MaterialUrl: response.NewFileName,
                                PlaybackTime: parseFloat(data.Duration.TotalSeconds),
                                MaterialType: 2,
                                VideoWidth: data.Width,
                                VideoHeight: data.Height
                            };
                            self.isVideoUploadSuccess = true;
                            self.materialSave(materialInfo);
                        };
                        video.getVideoInfo();
                    }
                }, function () {
                }, null, function () {
                    this.showUploadBtn = false;
                    //开始上传事件
                    //document.getElementById("loadingbox").style.display = "block";
                }, function () {
                    //document.getElementById("loadingbox").style.display = "none";
                    this.showUploadBtn = true;
                    setTimeout(function () {
                        if (self.isVideoUploadSuccess) {
                            Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                        }
                    }, 2000);
                    setTimeout(function () {
                        //tweetsmaterialselectself.upSuccessGetMaterial();
                    }, 3000);
                });
            };
            /**
             * 素材保存至数据库
             */
            materialselect.prototype.materialSave = function (materialInfo) {
                var self = this;
                if (self.selclassify.value != "") {
                    materialInfo.MaterialCategoryID = self.selclassify.value;
                }
                //请求后台获取实验结束秒
                var msg = {};
                msg.args = materialInfo;
                msg.fn = "materialSaveAPI";
                msg.callback = "on_materialSaveAPI";
                self.postMessage(msg);
            };
            /**
             * 保存素材回调
             */
            materialselect.prototype.on_materialSaveAPI = function (data) {
                //if (data == -1) {
                //Dialog.Alert("视频时长超过3分钟", 8)
                //tweetsmaterialselectself.isVideoUploadSuccess = false;
                //return;
                //}
                tweetsmaterialselectself.upSuccessGetMaterial();
            };
            materialselect.prototype.timeParse = function (time) {
                // return commonFunction.getTimeMinuteAndSecond(time.toFixed(2), true);
            };
            /**
             * 素材内容切换
             */
            materialselect.prototype.materialTypeClick = function (type) {
                var self = this;
                if (self.materialInfo.MaterialType != type) {
                    self.isRender = false;
                    self.chooseMaterialUrl = "";
                    self.chooseMaterialName = "";
                    self.materialInfo.MaterialType = type;
                    self.searchAllClassifyEntity.MaterialType = type;
                    self.searchEntity.MaterialType = self.materialInfo.MaterialType;
                    self.pager.currentPage = 1;
                    //self.action("/materialSearchAPI/searchEntity/");
                    self.action("/getAllMaterialClassifyList/searchAllClassifyEntity");
                }
            };
            /**
             * 返回视频封面图片
             */
            materialselect.prototype.formatVideoImage = function (materialUrl) {
                var self = this;
                var urlList = materialUrl.split('.');
                urlList[1] = "png";
                return self.videoUrl + urlList.join(".");
            };
            /**
             * 保存素材
             */
            materialselect.prototype.upSuccessGetMaterial = function () {
                var self = this;
                self.searchEntity.MaterialType = self.materialInfo.MaterialType;
                self.pager.currentPage = 1;
                self.action("/materialSearchAPI/searchEntity/");
            };
            materialselect.prototype.changechooseindex = function (MaterialUrl, MaterialName, width, height, time) {
                var self = tweetsmaterialselectself;
                if (self.Originalfilename != MaterialUrl) {
                    self.Originalfilename = '';
                }
                self.chooseMaterialUrl = MaterialUrl;
                self.chooseMaterialName = MaterialName;
                self.height = height;
                self.width = width;
                self.time = time;
            };
            materialselect.prototype.videoplay = function (MaterialUrl, Width, Height) {
                var self = tweetsmaterialselectself;
                var videoName = MaterialUrl;
                var imgName = self.formatVideoImage(MaterialUrl);
                Dialog.Iframe("视频播放", 720, 420, "videoplay.html?videoName=" + videoName + "&imgName=" + imgName + "&height=" + Height + "&width=" + Width + "&v=" + Math.random());
                //window.location.href = "videoplay.html?videoName=" + videoName + "&imgName=" + imgName + "&height=" + Height + "&width=" + Width;
            };
            materialselect.prototype.checkitem = function () {
                var self = tweetsmaterialselectself;
                // let check = self.materiaListEntity[index].isChecked;
                // self.materiaListEntity.forEach(function (item) { item.isChecked = 2; });
                self.articleMaterial.isChecked = 2 ? 1 : 2;
            };
            /*音频播放*/
            materialselect.prototype.audioplayClick = function (index) {
                var self = this;
                document.getElementById('mp_source').src = self.voiceReadUrl + self.materiaListEntity[index].MaterialUrl;
                var play = document.getElementById('mp_play');
                play.load();
                play.play();
                if (self.materiaListEntity[index].playType == 1) {
                    //暂停
                    self.materiaListEntity[index].playType = 2;
                    play.pause();
                }
                else {
                    //播放
                    self.materiaListEntity[index].playType = 1;
                    play.play();
                    //播放结束回调
                    play.onended = function () {
                        self.materiaListEntity[index].playType = 2;
                    };
                }
                //保留自己播放状态其他全部停止
                for (var i = 0; i < self.materiaListEntity.length; i++) {
                    if (i == index) {
                        continue;
                    }
                    self.materiaListEntity[i].playType = 2;
                }
            };
            materialselect.prototype.saveVideo = function () {
                var self = tweetsmaterialselectself;
                if (self.chooseMaterialUrl == '' && self.Originalfilename == '') {
                    Dialog.Alert("请选择一个素材", 8);
                    return false;
                }
                if (self.Originalfilename == '') {
                    window.location.href = "materialedit.html?filename=" + self.chooseMaterialUrl + "&MaterialName=" + self.chooseMaterialName + "&width=" + self.width + "&height=" + self.height + "&id=" + self.videodetailid + "&videowidth=" + self.videowidth + "&videoheight=" + self.videoheight + "&time=" + self.time + "&type=" + self.materialInfo.MaterialType + "&isEdit=" + self.isEdit + "&VideoID=" + self.VideoID;
                }
                else {
                    window.location.href = "materialedit.html?filename=" + self.Originalfilename + "&MaterialName=" + self.OriginalMaterialName + "&width=" + self.Originalwidth + "&height=" + self.Originalheight + "&id=" + self.videodetailid + "&videowidth=" + self.videowidth + "&videoheight=" + self.videoheight + "&time=" + self.Originaltime + "&type=" + self.Originaltype + "&isEdit=" + self.isEdit + "&VideoID=" + self.VideoID;
                }
            };
            /*确定*/
            materialselect.prototype.saveBut = function () {
                var self = tweetsmaterialselectself;
                var flag = false;
                var url = "", name = "", time = "";
                if (self.articleMaterial.isChecked == 1) {
                    flag = true;
                    url = self.articleMaterial.GoodsImageUrl;
                }
                // self.materiaListEntity.forEach(function (item) {
                //     if (item.isChecked == 1) {
                //         url = item.MaterialUrl;
                //         name = item.MaterialName;
                //         flag = true;
                //         if (self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.音频.toString() || self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.视频.toString()) {
                //             time = item.PlaybackTime;
                //         }
                //     }
                // })
                if (!flag) {
                    Dialog.Alert("请选择一个素材", 8);
                    return false;
                }
                if (self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.图片.toString()) {
                    //素材库图片
                    self.saveClick(url);
                }
                else if (self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.音频.toString()) {
                    //音频素材
                    self.audioSelectBack(url, name, time);
                }
                else if (self.searchEntity.MaterialType == ap.common.commonenum.MaterialType.视频.toString()) {
                    //视频素材
                    self.videoSelectBack(url, time);
                }
            };
            /*确定选择*/
            materialselect.prototype.saveClick = function (url) {
                var self = tweetsmaterialselectself;
                parent[tweetsmaterialselectself.parentobj].on_imageselectback(url, 0, 0, 0, 0, self.istweet, 1);
                parent.Dialog.Close();
                return;
            };
            /*选择音频回调*/
            materialselect.prototype.audioSelectBack = function (url, name, time) {
                parent[tweetsmaterialselectself.parentobj].on_audioSelectBack(url, name, time);
                parent.Dialog.Close();
                return;
            };
            /*选择完视频点击确定回调*/
            materialselect.prototype.videoSelectBack = function (url, time) {
                parent[tweetsmaterialselectself.parentobj].on_videoSelectBack(url, time);
                parent.Dialog.Close();
                return;
            };
            return materialselect;
        }(ap.core.page));
        student.materialselect = materialselect;
    })(student = allpasshve.student || (allpasshve.student = {}));
})(allpasshve || (allpasshve = {}));
var tweetsmaterialselectself = new allpasshve.student.materialselect("../workers/articlemarketingbll.js");
