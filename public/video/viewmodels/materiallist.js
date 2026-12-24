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
var allpasssvp;
(function (allpasssvp) {
    var main;
    (function (main) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var materiallist = /** @class */ (function (_super) {
            __extends(materiallist, _super);
            function materiallist(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.userID = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //查询条件实体
                _this.searchEntity = {
                    userID: _this.userID,
                    experimentID: _this.experimentID,
                    materialType: 3,
                    materialName: "",
                    materialClassifyID: { isVue: true, refid: "selclassify", key: "value" },
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 9
                };
                _this.searchAllClassifyEntity = {
                    userID: _this.userID,
                    experimentID: _this.experimentID,
                    materialType: 3,
                };
                //图片地址
                _this.imgUrl = acbbBasicConfig.GetPluginValueVideo("imgread");
                //视频封面地址
                _this.videoUrl = acbbBasicConfig.GetPluginValueVideo("videoread");
                //音频地址
                _this.voiceReadUrl = acbbBasicConfig.GetPluginValueVideo("voiceread");
                //转换视频第一针图片地址
                _this.videoImg = acbbBasicConfig.GetPluginValueVideoImg("videoreadimg");
                //素材列表实体
                _this.materiaListEntity = [];
                //选择的对象
                _this.chooseMaterialUrl = "";
                _this.selclassifydata = [];
                _this.height = 0;
                _this.width = 0;
                _this.time = 0;
                _this.isVideoUploadSuccess = false;
                _this.isRender = false;
                //保存实体
                _this.materialInfo = {
                    id: acbbTips.GetValue("EmptyGUID"),
                    UserID: _this.userID,
                    ExperimentID: _this.experimentID,
                    MaterialType: 3,
                    MaterialName: "",
                    PlatFormFileUrl: "",
                    MaterialUrl: "",
                    CoverImage: "",
                    MaterialClassifyID: acbbTips.GetValue("EmptyGUID")
                };
                _this.tmpMaterialID = "";
                //选择的素材
                _this.chooseData = [];
                //上传素材尺寸是否符合
                _this.isMaxWidthOrHeight = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            materiallist.prototype.initAtInteractive = function () {
                var self = this;
                self.pager = new ap.ui.widget.pager("pager");
                self.selclassify = new ap.ui.widget.select("selclassify");
            };
            /*初始化静态数据*/
            materiallist.prototype.renderData = function () {
                var self = this;
                //获取分类
                self.selclassify.options = new ap.common.commonjson().projectDefalutOption;
                self.selclassify.value = new ap.common.commonjson().projectDefalutOption[0].value;
                self.selclassify.text = new ap.common.commonjson().projectDefalutOption[0].text;
                self.pager.callback = function () {
                    self.searchEntity.materialType = self.materialInfo.MaterialType;
                    self.chooseMaterialUrl = "";
                    self.action("/materialSearchAPI/searchEntity/");
                };
                self.action("/getAllMaterialClassifyList/searchAllClassifyEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            materiallist.prototype.initAtComplete = function () {
                var self = this;
                self.initUpload();
            };
            /*初始化动态数据*/
            materiallist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取分类回调
             * @param data 分类列表
             */
            materiallist.prototype.on_getAllMaterialClassifyList = function (data) {
                var self = materiallistself;
                self.selclassify.options = new ap.common.commonjson().projectDefalutOption;
                self.selclassify.value = new ap.common.commonjson().projectDefalutOption[0].value;
                self.selclassify.text = new ap.common.commonjson().projectDefalutOption[0].text;
                if (data) {
                    data.forEach(function (val, index, arr) {
                        var item = { value: val.MaterialClassifyID, text: val.ClassifyName };
                        self.selclassify.options.push(item);
                    });
                    self.selclassifydata = self.selclassify.options;
                }
                self.action("/materialSearchAPI/searchEntity/");
            };
            /**
             * 刷新素材列表
             */
            materiallist.prototype.materiallist = function () {
                var self = materiallistself;
                self.pager.currentpage = 1;
                self.action("/materialSearchAPI/searchEntity/");
            };
            /**
             * 数据加载回调
             */
            materiallist.prototype.on_materialSearchAPI = function (data) {
                var self = this;
                self.isRender = true;
                self.materiaListEntity = [];
                self.materiaListEntity = data.Items;
                self.materiaListEntity.forEach(function (value) {
                    var tina = self.chooseData.filter(function (p) {
                        return p.MaterialUrl == value.MaterialUrl;
                    });
                    //2. 其次得到这个对象在数组中对应的索引
                    var index = self.chooseData.indexOf(tina[0]);
                    if (index > -1) {
                        value.IsChecked = 1;
                    }
                });
                self.pager.pageCount = data.TotalPageCount;
            };
            /*初始化上传控件*/
            materiallist.prototype.initUpload = function () {
                var self = this;
                if (self.searchEntity.materialType == ap.common.commonenum.MaterialType.图片) {
                    self.bindUpload();
                }
                else if (self.searchEntity.materialType == ap.common.commonenum.MaterialType.音频) {
                    //音频下载地址
                    self.bindUploadAudio();
                }
                else if (self.searchEntity.materialType == ap.common.commonenum.MaterialType.视频) {
                    self.bindUploadVideo();
                }
                self.bindUpload();
                self.bindUploadAudio();
                self.bindUploadVideo();
            };
            /*初始化图片上传*/
            materiallist.prototype.bindUpload = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                var format = null;
                var divID = "ImgUpload";
                var template = "videoimglibrarymater.html";
                upload.uploadSpecImageCmp(divID, template, function (file, response, images) {
                    self.isMaxWidthOrHeight = commonFunction.checkImageIsMax(images, response.FileName, response.FileSize);
                    if (self.isMaxWidthOrHeight) {
                        Dialog.Alert(acbbTips.GetValue("ImgMax"), 8);
                        return false;
                    }
                    else {
                        var materialInfo = {
                            EntityID: acbbTips.GetValue("EmptyGUID"),
                            UserID: self.userID,
                            ExperimentID: self.experimentID,
                            MaterialType: 3,
                            MaterialName: response.FileName,
                            PlatFormFileUrl: self.imgUrl,
                            MaterialUrl: response.NewFileName,
                            CoverImage: "",
                            MaterialClassifyID: acbbTips.GetValue("EmptyGUID")
                        };
                        self.materialSave(materialInfo);
                    }
                }, function () { }, null, function () {
                    //开始上传事件
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                    if (!self.isMaxWidthOrHeight) {
                        setTimeout(function () {
                            //materiallistself.upSuccessGetMaterial();
                            Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                        }, 1000);
                        setTimeout(function () {
                            //materiallistself.upSuccessGetMaterial();
                            //Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                        }, 2000);
                    }
                }, format);
            };
            /*初始化上传视频*/
            materiallist.prototype.bindUploadVideo = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVideoSpecial("UploadVideo", "batchuploadvideo.html", function (file, response, images) {
                    if (response.FileName.toLowerCase().indexOf("mp4") > -1) {
                        var video = new AllPass.Widget.Video();
                        video.getVideoInfoUrl = self.videoImg + response.NewFileName;
                        video.OnSuccess = function (data) {
                            //封面图片地址
                            //videoInfo.VideoCover = response.NewFileName.replace('.mp4', '.png');
                            var materialInfo = {
                                EntityID: acbbTips.GetValue("EmptyGUID"),
                                UserID: self.userID,
                                ExperimentID: self.experimentID,
                                MaterialType: 1,
                                MaterialName: response.FileName,
                                PlatFormFileUrl: self.videoUrl,
                                MaterialUrl: response.NewFileName,
                                CoverImage: "",
                                MaterialClassifyID: acbbTips.GetValue("EmptyGUID")
                            };
                            self.isVideoUploadSuccess = true;
                            self.materialSave(materialInfo);
                        };
                        video.getVideoInfo();
                    }
                }, function () { }, null, function () {
                    //开始上传事件
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                    setTimeout(function () {
                        if (self.isVideoUploadSuccess) {
                            Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                        }
                    }, 2000);
                });
            };
            /*初始化音频*/
            materiallist.prototype.bindUploadAudio = function () {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadVoice("UploadAudio", "publicuploadaudio.html", function (file, response, images) {
                    if (response.FileName.toLowerCase().indexOf("mp3") > -1) {
                        var materialInfo = {
                            EntityID: acbbTips.GetValue("EmptyGUID"),
                            UserID: self.userID,
                            ExperimentID: self.experimentID,
                            MaterialType: 2,
                            MaterialName: response.FileName,
                            PlatFormFileUrl: self.voiceReadUrl,
                            MaterialUrl: response.NewFileName,
                            CoverImage: commonFunction.randomImg(),
                            MaterialClassifyID: acbbTips.GetValue("EmptyGUID")
                        };
                        self.materialSave(materialInfo);
                    }
                }, function () { }, null, function () {
                    //开始上传事件
                    this.showUploadBtn = false;
                }, function () {
                    this.showUploadBtn = true;
                    setTimeout(function () {
                        //materiallistself.upSuccessGetMaterial();
                        Dialog.Alert(acbbTips.GetValue("UploadSuccess"), 1);
                    }, 1000);
                });
            };
            /**
             * 素材保存至数据库
             */
            materiallist.prototype.materialSave = function (materialInfo) {
                var self = this;
                if (self.selclassify.value != "") {
                    materialInfo.MaterialClassifyID = self.selclassify.value;
                }
                var msg = {};
                msg.args = materialInfo;
                msg.fn = "materialSaveAPI";
                msg.callback = "on_materialSaveAPI";
                self.postMessage(msg);
                //self.action("/materialSaveAPI/materialInfo/");
            };
            /**
             * 保存素材回调
             */
            materiallist.prototype.on_materialSaveAPI = function (data) {
                materiallistself.upSuccessGetMaterial();
            };
            /**
             * 素材内容切换
             */
            materiallist.prototype.materialTypeClick = function (type) {
                var self = this;
                if (self.materialInfo.MaterialType != type) {
                    self.chooseData = [];
                    self.isRender = false;
                    self.chooseMaterialUrl = "";
                    self.materialInfo.MaterialType = type;
                    self.searchAllClassifyEntity.materialType = self.materialInfo.MaterialType;
                    self.searchEntity.materialType = self.materialInfo.MaterialType;
                    self.pager.currentpage = 1;
                    self.action("/getAllMaterialClassifyList/searchAllClassifyEntity");
                }
            };
            /**
             * 返回视频封面图片
             */
            materiallist.prototype.formatVideoImage = function (materialUrl) {
                var self = this;
                var urlList = materialUrl.split('.');
                urlList[1] = "png";
                return self.videoUrl + urlList.join(".");
            };
            /**
             * 刷新素材列表
             */
            materiallist.prototype.upSuccessGetMaterial = function () {
                var self = this;
                self.searchEntity.materialType = self.materialInfo.MaterialType;
                self.pager.currentpage = 1;
                self.action("/materialSearchAPI/searchEntity/");
            };
            /**
             * 视频播放
             * @param MaterialUrl 素材地址
             * @param Width 宽度
             * @param Height 高度
             */
            materiallist.prototype.videoPlay = function (MaterialUrl, Width, Height) {
                var self = materiallistself;
                var videoName = MaterialUrl;
                var imgName = self.formatVideoImage(MaterialUrl);
                Dialog.Iframe("视频播放", 720, 420, "videoplay.html?videoName=" + videoName + "&imgName=" + imgName + "&height=" + Height + "&width=" + Width + "&v=" + Math.random() + "&UserID=" + self.userID + "&ExperimentID=" + self.experimentID);
            };
            /**
             * 选择素材
             * @param index 选择序号
             */
            materiallist.prototype.checkItem = function (index) {
                var self = materiallistself;
                self.materiaListEntity[index].IsChecked = self.materiaListEntity[index].IsChecked == 2 ? 1 : 2;
                if (self.materiaListEntity[index].IsChecked == 1) {
                    self.chooseData.push({
                        MaterialUrl: self.materiaListEntity[index].MaterialUrl,
                        MaterialName: self.materiaListEntity[index].MaterialName //下载生成的文件名
                    });
                }
                else {
                    for (var i = 0; i < self.chooseData.length; i++) {
                        if (self.chooseData[i].MaterialUrl == self.materiaListEntity[index].MaterialUrl) { //item.id==122
                            self.chooseData.splice(i, 1);
                        }
                    }
                }
            };
            /**
             * 批量删除素材
             * @returns 删除验证结果
             */
            materiallist.prototype.deleteMaterialAll = function () {
                var self = materiallistself;
                var ids = '';
                self.materiaListEntity.forEach(function (value) {
                    if (value.IsChecked == 1 && value.IsSystem == 2) {
                        ids += value.MaterialID + ',';
                    }
                });
                if (ids == '') {
                    Dialog.Alert("请选择要删除的素材", 8);
                    return;
                }
                ids = ids.substring(0, ids.length - 1);
                self.tmpMaterialID = ids;
                Dialog.DelAllMsg('素材', self.MaterialDelete);
            };
            /**
             * 删除单个素材
             * @param id 删除素材编号
             */
            materiallist.prototype.deleteMaterialOne = function (id) {
                var self = materiallistself;
                self.tmpMaterialID = id;
                Dialog.DeleteMsg('素材', self.MaterialDelete);
            };
            /**
             * 删除素材
             */
            materiallist.prototype.MaterialDelete = function () {
                var self = materiallistself;
                self.action("/deleteMaterialList/" + self.tmpMaterialID);
            };
            /**
             * 删除素材回调
             * @param data 回调结果
             */
            materiallist.prototype.on_deleteMaterialList = function (data) {
                var self = materiallistself;
                if (data == 1) {
                    Dialog.Alert("删除成功", 1);
                    self.chooseData = [];
                    self.action("/materialSearchAPI/searchEntity/");
                }
            };
            /**
             * 下载素材
             * @param materialUrl 素材地址
             * @param materialName 素材名称
             */
            materiallist.prototype.download = function (materialUrl, materialName) {
                var self = materiallistself;
                if (materialUrl == '' && self.chooseData.length <= 0) {
                    Dialog.Alert("请选择素材", 8);
                    return;
                }
                var fileName = "图片素材";
                //默认图片下载地址
                var downloadUrl = ap.common.commonenum.DownAndUpload.jpgurl;
                if (self.searchEntity.materialType == ap.common.commonenum.MaterialType.音频) {
                    //音频下载地址
                    fileName = "音频文件";
                    downloadUrl = ap.common.commonenum.DownAndUpload.voiceurl;
                }
                else if (self.searchEntity.materialType == ap.common.commonenum.MaterialType.视频) {
                    //视频下载地址
                    fileName = "视频文件";
                    downloadUrl = ap.common.commonenum.DownAndUpload.videourl;
                }
                //这里是下载服务地址
                var down = new ap.utility.download.DownLoadPackage();
                var data = [];
                if (materialUrl == '') {
                    self.chooseData.forEach(function (item) {
                        data.push({
                            fileOldName: item.MaterialUrl,
                            fileNewName: item.MaterialName,
                            fileOldPath: downloadUrl,
                            folderName: fileName //压缩包名称
                        });
                    });
                }
                else {
                    data.push({
                        fileOldName: materialUrl,
                        fileNewName: materialName,
                        fileOldPath: downloadUrl,
                        folderName: fileName //压缩包名称
                    });
                }
                down.downloadlist(data, "", null, function (data) {
                }, function (data) {
                    console.log(data);
                });
            };
            /**
             * 添加分类回调
             * @param text 分类名称
             * @param value 分类值
             */
            materiallist.prototype.changeSelclassify = function (text, value) {
                var self = materiallistself;
                var flag = 1;
                self.selclassifydata.forEach(function (val, index, arr) {
                    if (val.value == value) {
                        self.selclassifydata[index].text = text;
                        flag = -1;
                    }
                });
                if (flag == 1) {
                    var item = { value: value, text: text };
                    self.selclassifydata.push(item);
                }
                self.selclassify.options = [];
                self.selclassify.options = self.selclassifydata;
            };
            /**
             * 管理分类
             */
            materiallist.prototype.manageClassify = function () {
                var self = materiallistself;
                Dialog.Iframe('管理分类', 550, 450, 'materialclassifymanage.html?MaterialType=' + self.materialInfo.MaterialType + '&UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
            };
            /**
             * 添加分类
             */
            materiallist.prototype.addClassify = function () {
                var self = materiallistself;
                Dialog.Iframe('添加分类', 400, 200, 'materialclassifyadd.html?MaterialType=' + self.materialInfo.MaterialType + '&UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
            };
            /**
             * 选择分类
             * @param item 素材
             */
            materiallist.prototype.selectClassify = function (item) {
                var self = materiallistself;
                Dialog.Iframe('选择分类', 550, 450, 'materialclassifyselect.html?MaterialID=' + item.MaterialID + '&ClassifyID=' + item.MaterialClassifyID + '&MaterialType=' + self.materialInfo.MaterialType + '&UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
            };
            /**
             * 删除分类回调
             * @param value 分类值
             */
            materiallist.prototype.removeSelclassify = function (value) {
                var self = materiallistself;
                //1. 首先我们要得到这个对象
                var tina = self.selclassifydata.filter(function (p) {
                    return p.value == value;
                });
                //2. 其次得到这个对象在数组中对应的索引
                var index = self.selclassifydata.indexOf(tina[0]);
                //3. 如果存在则将其删除，index > -1 代表存在
                if (index > -1) {
                    self.selclassifydata.splice(index, 1);
                    self.selclassify.options = [];
                    self.selclassify.options = self.selclassifydata;
                    //如果当前选中的是该分类，则默认选中第一个
                    if (self.selclassify.value == value) {
                        self.selclassify.value = new ap.common.commonjson().projectDefalutOption[0].value;
                        self.selclassify.text = new ap.common.commonjson().projectDefalutOption[0].text;
                        self.action("/materialSearchAPI/searchEntity/");
                    }
                }
            };
            /**
             * 音频播放
             * @param index 素材序号
             */
            materiallist.prototype.audioPlayClick = function (index) {
                var self = this;
                document.getElementById('mp_source').src = self.voiceReadUrl + self.materiaListEntity[index].MaterialUrl;
                var play = document.getElementById('mp_play');
                play.load();
                play.play();
                if (self.materiaListEntity[index].PlayType == 1) {
                    //暂停
                    self.materiaListEntity[index].PlayType = 2;
                    play.pause();
                }
                else {
                    //播放
                    self.materiaListEntity[index].PlayType = 1;
                    play.play();
                    //播放结束回调
                    play.onended = function () {
                        self.materiaListEntity[index].PlayType = 2;
                    };
                }
                //保留自己播放状态其他全部停止
                for (var i = 0; i < self.materiaListEntity.length; i++) {
                    if (i == index) {
                        continue;
                    }
                    self.materiaListEntity[i].PlayType = 2;
                }
            };
            return materiallist;
        }(ap.core.page));
        main.materiallist = materiallist;
    })(main = allpasssvp.main || (allpasssvp.main = {}));
})(allpasssvp || (allpasssvp = {}));
var materiallistself = new allpasssvp.main.materiallist("../../video/workers/materialbll.js");
