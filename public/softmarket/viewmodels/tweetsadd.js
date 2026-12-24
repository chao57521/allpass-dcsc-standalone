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
** 创建日期: 2020年05月6日 15时22分
** 描 述: 推文添加
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var student;
    (function (student) {
        //登录信息
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var tweetsadd = /** @class */ (function (_super) {
            __extends(tweetsadd, _super);
            function tweetsadd(businessName) {
                var _this = _super.call(this, businessName, '/getSoftMarketContent/' + new ap.scripts.common.acbbcommon().getQueryString("tweetsID")) || this;
                _this.userid = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //推文导航，内容数据
                _this.tweetData = tweetTemplate;
                //是否从图文排版过来
                //private base: any = new ap.scripts.common.acbbcommon().getQueryString("base");
                //推文或软文标记1推文，2软文
                _this.tweetsOrSoftText = 0;
                //推文软文枚举
                _this.softTextType = ap.common.commonenum.ArticleType;
                _this.taskKind = new ap.scripts.common.acbbcommon().getQueryString("taskKind");
                //推文ID
                _this.tweetsID = new ap.scripts.common.acbbcommon().getQueryString("tweetsID");
                //推文分类ID
                //private tweetsCategoryID: any = new ap.scripts.common.acbbcommon().getQueryString("tweetsCategoryID");
                //预览显示手机1：隐藏、2：显示
                _this.showPreview = 1;
                //用于控制左导航(1:标题，2：正文，3：图文，4：引导)
                _this.showLeftTabClass = 1;
                //用于控制上导航
                _this.showTopTabClass = 1;
                //控制设置隐藏显示(1:隐藏，2显示)
                _this.showSetUp = 1;
                //平台组件上传图片路径
                _this.imgReadUrl = acbbBasicConfig.GetPluginValueImg("imgread");
                _this.imgUrl = commonFunction.getOss_base_file_url();
                //oss文件地址
                _this.base_img_file_url = commonFunction.getOss_base_file_url();
                _this.IsOnline = acbbBasicConfig.GetValue("isonline");
                _this.temImg = "";
                _this.TweetsTitle = "";
                _this.TweetsCoverImg = "";
                //添加编辑名称
                _this.addEditName = _this.editName(_this.tweetsOrSoftText);
                //图片完成地址
                _this.imgNameHtml = "";
                _this.chooseData = [];
                //整个推文信息
                _this.tweetsInfo = {
                    TweetsID: acbbTips.GetValue("EmptyGUID"),
                    UserID: _this.userid,
                    ExperimentID: _this.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    TweetsCoverImg: '',
                    TweetsContent: '',
                    MainContent: ''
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
                _this.isPublish = 2;
                _this.publishEntity = {
                    id: new ap.scripts.common.acbbcommon().getQueryString("tweetsID"),
                    isNotShow: 2,
                    type: 2,
                    userID: loginEntity.userID,
                    experimentID: loginEntity.experimentID,
                    taskID: loginEntity.taskDataID
                };
                _this.publishIsShow = false;
                _this.publishCount = 0;
                _this.saveType = 1;
                _this.isManual = false;
                _this.experimentStatus = 0;
                _this.uploadFile = {
                    url: "",
                    type: "1"
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            tweetsadd.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            tweetsadd.prototype.renderData = function () {
                //let obj = "tweetsaddself";
                var self = tweetsaddself;
                self.bindUpload();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            tweetsadd.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            tweetsadd.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*编辑，添加推文显示名称*/
            tweetsadd.prototype.editName = function (type) {
                if (type == 1) {
                    return "添加软文";
                }
                else {
                    return "编辑软文";
                }
            };
            /*初始化上传图片*/
            tweetsadd.prototype.bindUpload = function () {
                var self = tweetsaddself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp("ImgUpload", "imagebuttonarticle.html", function (file, response, images) {
                    if (self.IsOnline) {
                        self.uploadFile.url = self.imgReadUrl + response.NewFileName;
                        self.action("/uploadFileToOss/uploadFile");
                    }
                    else {
                        self.on_imageselectback(response.NewFileName, 0, 0, 0, 0, 2, 2);
                    }
                    //document.getElementById('ImgUpload').className = 'm-adpic u-small has_up';
                }, function () { }, null, function () { }, function () { });
            };
            tweetsadd.prototype.on_uploadFileToOss = function (data) {
                var self = tweetsaddself;
                self.on_imageselectback(data, 0, 0, 0, 0, 2, 2);
            };
            /*初始化信息（判断是否弹出设置）*/
            tweetsadd.prototype.on_getSoftMarketContent = function (data) {
                var self = tweetsaddself;
                if (data != null) {
                    self.tweetsInfo.TweetsID = data[0].SoftMarketID;
                    self.tweetsInfo.TweetsContent = data[0].ArticleWorkContent;
                    self.tweetsInfo.TweetsCoverImg = data[0].TweetsCoverImg;
                    self.tweetsOrSoftText = self.tweetsInfo.TweetsContent == null ? 1 : 2;
                    self.articleMaterial.GoodsTitle = data[0].GoodsTitle;
                    self.articleMaterial.GoodsPriceType = data[0].GoodsPriceType;
                    self.articleMaterial.GoodsPrice = data[0].GoodsPrice;
                    self.articleMaterial.GoodsImageUrl = data[0].GoodsImageUrl;
                    self.articleMaterial.StoreName = data[0].StoreName;
                    self.articleMaterial.Purchase = data[0].Purchase;
                    //self.isPublish = data.IsPublish;
                    //sessionStorage.setItem("tweetsSetUp", JSON.stringify(data));
                    //编辑器赋值
                    setTimeout(function () {
                        if (self.tweetsInfo.TweetsContent == "") {
                            $("section").css({ resize: "none" });
                        }
                        else {
                            //正常加载
                            UE.getEditor('editor').setContent(self.tweetsInfo.TweetsContent);
                            $("section").css({ resize: "none" });
                        }
                    }, 1000);
                }
            };
            /*切换左侧导航*/
            tweetsadd.prototype.leftMenu = function (index) {
                var self = tweetsaddself;
                //点击非当前导航初始上导航为1;
                if (self.showLeftTabClass != index) {
                    self.showTopTabClass = 1;
                }
                self.showLeftTabClass = index;
                //滚动条置顶
                document.getElementById('tweetsTmpcontscroll').scrollTop = 0;
            };
            /*切换上导航*/
            tweetsadd.prototype.topMenu = function (index) {
                var self = tweetsaddself;
                self.showTopTabClass = index;
                //滚动条置顶
                document.getElementById('tweetsTmpcontscroll').scrollTop = 0;
            };
            /*添加HTML*/
            tweetsadd.prototype.addHtml = function (index, number, i) {
                var self = tweetsaddself;
                var temp = self.tweetData[index].Template[number].Template[i].Template;
                // UE.getEditor('editor').execCommand("insertHtml", "<div></div><section class='unieditor'>" + temp + "</section><br />");
                var classType = self.tweetData[index].Template[number].Template[i].ClassType;
                if (classType == undefined) {
                    UE.getEditor('editor').execCommand("insertHtml", "<div></div><section class='unieditor'>" + temp + "</section><br />");
                }
                else {
                    UE.getEditor('editor').execCommand("insertHtml", "<div></div><section data-classtype='" + classType + "' class='unieditor'>" + temp + "</section><br />");
                }
            };
            /*上传*/
            tweetsadd.prototype.imgUpload = function (type) {
                var self = this;
                self.filetype = type;
                var maxcount = 1;
                var titleName = "";
                if (type == ap.common.commonenum.MaterialType.图片) {
                    maxcount = 6;
                    titleName = "添加商品链接";
                    Dialog.Iframe(titleName, 860, 500, "materialselect.html?obj=tweetsaddself&right=1&index=1&istweet=2&maxcount=" + maxcount + "&filetype=" + self.filetype + "&userid=" + self.userid + "&experimentID=" + self.experimentID + "&MaterialType=" + type);
                }
                else if (type == 0) {
                    //本地上传
                }
            };
            /*上传图片回调*/
            tweetsadd.prototype.on_imageselectback = function (data, index, h, w, name, type, source) {
                var self = tweetsaddself;
                var list = data.split(',');
                if (type == 2) {
                    list.forEach(function (value, index, arr) {
                        if (source == 1) {
                            self.imgNameHtml = "<div class='unieditor'><div target='imageContainer'><ul class='material-list material-list-product picshow'><li><div  style='height:120px' class='display-flex product-info'><div style='height:120px'><img style='height:120px'  src='" + self.base_img_file_url + value + "'/></div><div class='f-pd10 product-info-right f-mgl10'><h3>" + self.articleMaterial.GoodsTitle + "</h3> <small>" + self.articleMaterial.StoreName + "</small><div class='product-info-bottom f-clear'><strong class='u-price f-left' style='line-height: 32px;display:" + (self.articleMaterial.GoodsPriceType == 2 ? "block" : "none") + "' >￥" + self.articleMaterial.GoodsPrice + "</strong> <a class='u-button primary f-right f-mgr10' style='display:" + (self.articleMaterial.Purchase == 2 ? "block" : "none") + "'> 购买 </a></div></div></div></li></ul></div></div > ";
                        }
                        else {
                            self.imgNameHtml = "<div class='unieditor'><div target='imageContainer'><img style='max-width:100%' src='" + self.base_img_file_url + value + "'></div></div>";
                        }
                        setTimeout(self.editorAddHtml, 200, self.imgNameHtml);
                    });
                }
                else if (type == 1) {
                    if (list.length > 0) {
                        var ueContent = UE.getEditor('editor').getContent();
                        var oldURL = $(ueContent).find("[imagetarget='replace']").attr("src");
                        var oldContent = $(ueContent).find("[imagetarget='replace']")[0].outerHTML.replace(">", "").replace("/>", "");
                        var newContent = oldContent.replace(oldURL, self.base_img_file_url + list[0]).replace(oldURL, self.base_img_file_url + list[0]).replace(oldURL, self.base_img_file_url + list[0]).replace(oldURL, self.base_img_file_url + list[0]);
                        ueContent = ueContent.replace(oldContent, newContent);
                        //ueContent = ueContent.replace(oldURL, self.imgUrl + list[0]).replace(oldURL, self.imgUrl + list[0]);
                        UE.getEditor('editor').setContent(ueContent);
                    }
                }
                //去除替换图片弹窗
                if (document.getElementsByName("iamgereplacetag").length > 0) {
                    document.getElementsByName("iamgereplacetag")[0].parentElement.remove();
                }
            };
            //图片地址赋值
            tweetsadd.prototype.editorAddHtml = function (html) {
                UE.getEditor('editor').execCommand("insertHtml", html);
            };
            /*保存推文*/
            tweetsadd.prototype.saveTweets = function (type) {
                var self = tweetsaddself;
                self.saveType = type;
                if (!UE.getEditor('editor').hasContents()) {
                    Dialog.Alert("内容不能为空！", 8);
                    return;
                }
                self.tweetsInfo.TweetsID = self.tweetsID;
                self.tweetsInfo.TweetsContent = UE.getEditor('editor').getContent();
                self.tweetsInfo.MainContent = UE.getEditor('editor').getPlainTxt().replace(/<iframe[^>]+>/ig, '').replace(/<audio[^>]+>/ig, '');
                //保存推文
                self.action("/updateSoftMarketContent/tweetsInfo");
            };
            /*编辑保存回调*/
            tweetsadd.prototype.on_updateSoftMarketContent = function (data) {
                var self = tweetsaddself;
                //2是提交
                if (data.flag == 1) {
                    if (self.saveType == 2) {
                        Dialog.Alert("提交成功", 1);
                        setTimeout(function () {
                            //返回软文创作与发布页面
                            window.opener.softtextcreateself.getArticeContent(); //跳转回软文创作页面
                            window.close();
                        }, 1000);
                    }
                    else if (self.saveType == 1) {
                        Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    }
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            /*推文预览*/
            tweetsadd.prototype.previewTweets = function (state) {
                //存储预览内容
                var self = tweetsaddself;
                if (state == 1) {
                    self.showPreview = state;
                }
                else {
                    self.tweetsInfo.TweetsContent = UE.getEditor('editor').getContent();
                    if (self.tweetsInfo.TweetsContent == "") {
                        Dialog.Alert("正文内容不能为空！", 8);
                        return false;
                    }
                    //sessionStorage.setItem("previewTweets", JSON.stringify(self.tweetsInfo));
                    self.showPreview = state;
                }
            };
            /*用户预览*/
            tweetsadd.prototype.tvpreview = function () {
                return;
            };
            /*提交成功返回软文创作与发布页面*/
            tweetsadd.prototype.returnTweetsaManage = function () {
                var self = tweetsaddself;
                //保存成功清楚设置缓存
                //sessionStorage.setItem("tweetsSetUp", "");
                //清楚推文正文缓存
                //sessionStorage.setItem("previewTweets", "");
                // if (loginEntity.TaskType == 2 && self.publishCount == 0 && self.isPublish != 1) {
                //     self.publishIsShow = true;
                // } else {
                //     if (self.tweetsOrSoftText == ap.common.commonenum.ArticleType.推文) {
                //         // window.location.href = "list.html";
                //         if (self.taskKind == "1") {
                //             parent.window.opener.attentionreplyself.action('/getreply1/searchEntity');
                //         } else if (self.taskKind == "2") {
                //             parent.window.opener["imagetextsetself"].on_chooseTweets(self.tweetsInfo.TweetsID, self.base_img_file_url + self.tweetsInfo.TweetsCoverImg, self.tweetsInfo.TweetsTitle);
                //         } else if (self.taskKind == "3") {
                //             parent.window.opener["imagetextproofself"].on_uploadTweets1(self.tweetsInfo.TweetsID);
                //         }
                //         window.close();
                //     } else if (self.tweetsOrSoftText == ap.common.commonenum.ArticleType.软文) {
                //         //window.location.href = "list.html";
                //         if (self.taskKind == "1") {
                //             parent.window.opener.attentionreplyself.action('/getreply1/searchEntity');
                //         } else if (self.taskKind == "2") {
                //             parent.window.opener["imagetextsetself"].on_chooseTweets(self.tweetsInfo.TweetsID, self.base_img_file_url + self.tweetsInfo.TweetsCoverImg, self.tweetsInfo.TweetsTitle);
                //         } else if (self.taskKind == "3") {
                //             parent.window.opener["imagetextproofself"].on_uploadTweets1(self.tweetsInfo.TweetsID);
                //         }
                //         window.close();
                //     }
                // }
            };
            /*在设中点击创建社群*/
            // private upSetCreateCommunityInfo() {
            //     window.location.href = '../../community/views/communityadd.html'
            // }
            tweetsadd.prototype.testIco = function () {
                var self = this;
                Dialog.Iframe("图标", 500, 140, "materiallibrarylayer.html?obj=tweetsaddself&index=1&maxcount=1&filetype=2&userid=" + self.userid + "&experimentID=" + self.experimentID);
            };
            tweetsadd.prototype.publichClick = function () {
                var self = this;
                self.publishEntity.isNotShow = self.publishEntity.isNotShow == 1 ? 2 : 1;
                if (self.publishEntity.isNotShow == 1) {
                    document.getElementById("jzartboxcheck").className = "u-checkbox icon-checkboxsel";
                }
                else {
                    document.getElementById("jzartboxcheck").className = "u-checkbox";
                }
            };
            tweetsadd.prototype.close = function () {
                window.location.href = "list.html";
            };
            tweetsadd.prototype.publish = function () {
                var self = this;
                self.action("/SavePublish/publishEntity/");
            };
            tweetsadd.prototype.on_SavePublish = function () {
                window.location.href = "list.html";
            };
            return tweetsadd;
        }(ap.core.page));
        student.tweetsadd = tweetsadd;
    })(student = allpasshve.student || (allpasshve.student = {}));
})(allpasshve || (allpasshve = {}));
var tweetsaddself = new allpasshve.student.tweetsadd("../workers/articlemarketingbll.js");
//var tweetsaddself = new allpassnmm.student.tweetsadd("../workers/listbll.js");
//commonFunction.monitoringGetStuExpResoneMessage(tweetsaddself, ap.scripts.common.loginentity.instance.getLoginEntity().ExperimentID, ap.scripts.common.loginentity.instance.getLoginEntity().StudentID,ap.scripts.common.loginentity.instance.getLoginEntity().tocken,ap.scripts.common.loginentity.instance.getLoginEntity().examinationID, tweetsaddself.monitoringExp);
