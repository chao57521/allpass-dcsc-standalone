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
** 创建人: 吴亚空
** 创建日期: 2018年06月05日 10时34分
** 描 述: 微信模块--推文预览
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var tweets;
    (function (tweets) {
        //登录信息
        //var loginEntity = ap.scripts.common.loginEntity.instance.getLoginEntity();
        var tweetspreview = /** @class */ (function (_super) {
            __extends(tweetspreview, _super);
            function tweetspreview(businessName) {
                var _this = _super.call(this, businessName, '/getSoftMarketContent/' + new ap.scripts.common.acbbcommon().getQueryString("tweetsID")) || this;
                _this.userid = new ap.scripts.common.acbbcommon().getQueryString("userid");
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                //滚动条
                //public scroll: ap.ui.widget.scroll;
                //页面返回标记
                _this.pageReturnSign = new ap.scripts.common.acbbcommon().getQueryString("pageReturnSign");
                //推文ID
                _this.tweetsID = new ap.scripts.common.acbbcommon().getQueryString("tweetsID");
                //父页面参数
                _this.parentobj = new ap.scripts.common.acbbcommon().getQueryString("obj");
                //视频地址
                _this.videoUrl = commonFunction.getOss_base_video_file_url();
                //视频名称
                _this.videoName = "";
                //封面IP端口
                //private ipPort: any = acbbBasicConfig.GetPluginValueNoRoute("videoread");
                _this.ipPort = commonFunction.getOss_base_video_file_url();
                //视频封面名称
                _this.imgName = "";
                //图片路径
                //private imgUrl: any = acbbBasicConfig.GetPluginValueImg("imgread");
                _this.imgUrl = commonFunction.getOss_base_file_url();
                //公众号信息
                _this.officialAccountName = "";
                _this.wechatNumber = "";
                _this.logoUrl = "";
                //是否是手机模拟器过来
                _this.isWeChatMobile = false;
                //是否小程序
                _this.isSmallProgram = false;
                //是否存在推文
                _this.isNotExist = false;
                _this.isShow = false;
                _this.TweetsType = 0;
                //学生信息
                _this.studentInfo = {
                    experimentID: _this.experimentID,
                    studentID: _this.userid
                };
                _this.tweetsInfo = {
                    TweetsID: '',
                    UserID: '',
                    ExperimentID: '',
                    TweetsTitle: '',
                    TweetsAuthor: '',
                    TweetsKeyWord: '',
                    TweetsCoverImg: '',
                    TweetsCategoryID: '',
                    TweetsAbstract: '',
                    TweetsContent: '',
                    TweetsType: '',
                    UpdateDate: '' //修改日期
                };
                /*显示关闭视频播放器*/
                _this.showVideo = false;
                return _this;
                //super(businessName, '/getTweetsInfoByID/' + (new ap.scripts.common.acbbcommon().getQueryString("tweetsID") == null ? '00000000-0000-0000-0000-000000000000' : new ap.scripts.common.acbbcommon().getQueryString("tweetsID")));
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            tweetspreview.prototype.initAtInteractive = function () {
                var self = this;
                //self.scroll = new ap.ui.widget.scroll("scroll");
            };
            /*初始化静态数据*/
            tweetspreview.prototype.renderData = function () {
                var self = this;
                //从互动进入
                if (new ap.scripts.common.acbbcommon().getQueryString("studentID")) {
                    self.studentInfo.studentID = new ap.scripts.common.acbbcommon().getQueryString("studentID");
                }
                //加载滚动条
                //self.scroll.scrollinit = true;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            tweetspreview.prototype.initAtComplete = function () {
                var self = this;
                //加载滚动条
                // setTimeout(function () {
                //     self.scroll.scrollinit = true;
                // }, 1000)
            };
            /*初始化动态数据*/
            tweetspreview.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*控制标题还是内容*/
            tweetspreview.prototype.returnPage = function () {
                var self = tweetspreviewself;
                if (self.tweetsInfo.TweetsType == ap.common.commonenum.ArticleType.软文) {
                    commonFunction.backtoCommunityUrl();
                }
                else {
                    commonFunction.backtoUrl();
                }
            };
            /*关闭推文*/
            tweetspreview.prototype.closeTweets = function () {
                var self = tweetspreviewself;
                if (self.tweetsInfo.TweetsType == ap.common.commonenum.ArticleType.软文) {
                    commonFunction.closetoCommunityUrl();
                }
                else {
                    commonFunction.closetoUrl();
                }
            };
            /*获取推文信息回调*/
            tweetspreview.prototype.on_getSoftMarketContent = function (data) {
                var self = tweetspreviewself;
                if (sessionStorage.getItem("previewTweets") != "" && sessionStorage.getItem("previewTweets") != null) {
                    //读取缓存预览
                    var tweetsData = JSON.parse(sessionStorage.getItem("previewTweets"));
                    if (tweetsData.TweetsType == ap.common.commonenum.ArticleType.推文) {
                        self.tweetsInfo.TweetsContent = tweetsData.TweetsContent; //正文内容
                    }
                    else if (tweetsData.TweetsType == ap.common.commonenum.ArticleType.软文) {
                        // self.tweetsInfo.TweetsTitle = tweetsData.TweetsTitle;   //标题
                        // self.tweetsInfo.UpdateDate = self.getNowFormatDate();   //日期
                        self.tweetsInfo.TweetsContent = tweetsData.TweetsContent; //正文内容
                    }
                    self.tweetsInfo.TweetsType = tweetsData.TweetsType;
                    self.TweetsType = tweetsData.TweetsType;
                    setTimeout(function () {
                        self.isShow = true;
                    }, 300);
                }
                else {
                    if (data != null) {
                        //这里拿数据库数据
                        self.tweetsInfo.TweetsContent = data[0].ArticleWorkContent; //正文内容
                        setTimeout(function () {
                            self.isShow = true;
                        }, 300);
                    }
                    else {
                        self.isNotExist = true;
                    }
                }
                if (self.tweetsInfo.TweetsType == ap.common.commonenum.ArticleType.软文) {
                    self.officialAccountName = "社群活动";
                }
                else {
                    //获取公众号信息
                    //self.action("/getOfficialBaseAccount/studentInfo");
                }
            };
            /*获取公众信息回调*/
            tweetspreview.prototype.on_getOfficialBaseAccount = function (data) {
                var self = this;
                if (data != null) {
                    self.officialAccountName = data.OfficialAccountName;
                    self.wechatNumber = data.WechatNumber;
                    self.logoUrl = data.LogoUrl;
                }
            };
            /*控制视频播放*/
            tweetspreview.prototype.videoPlay = function (data) {
                var self = this;
                self.videoName = self.videoUrl + document.getElementById("tvpreviewClick").value;
                //self.showVideo = true;
                document.getElementById("tvpreview").style.display = "block";
                document.getElementById("videoid").style.display = "block";
                Vue.nextTick(function () {
                    var player = videojs('my-video');
                    //重置url
                    player.src(self.videoName);
                    //重新加载
                    player.load(self.videoName);
                    //自动播放
                    player.play();
                });
                //var player = videojs('video-js');
            };
            tweetspreview.prototype.videoHied = function () {
                document.getElementById("tvpreview").style.display = "none";
                document.getElementById("videoid").style.display = "none";
                //self.showVideo = false;
                var player = videojs('my-video');
                player.pause();
            };
            // /*跳转小程序*/
            // public jumpSmallProgram(id: any) {
            //     var self = tweetspreviewself;
            //     self.action("/getMWebSiteBaseInfo/" + id);
            // }
            // /*跳转小程序回调*/
            // public on_getMWebSiteBaseInfo(data) {
            //     var self = tweetspreviewself;
            //     var entity = JSON.parse(data)[0];
            //     var miniProgram = {
            //         isWeChatMobile: true,
            //         isSmallProgram: true
            //     };
            //     //sessionStorage.setItem("miniprigram", JSON.stringify(miniProgram));
            //     if (sessionStorage.getItem("miniprigram") != undefined && sessionStorage.getItem("miniprigram") != null) {
            //         commonFunction.gotoUrl('../../wechatmobile/views/miniprogram.html?type=' + entity.MWebSiteType + '&pageID=' + entity.MWebSitePage + '&studentID=' + self.studentInfo.studentID + '&smalltype=1', sessionStorage.getItem("miniprigram"), JSON.stringify(miniProgram));
            //     }
            //     else {
            //         commonFunction.gotoUrl('../../wechatmobile/views/miniprogram.html?type=' + entity.MWebSiteType + '&pageID=' + entity.MWebSitePage + '&studentID=' + self.studentInfo.studentID + '&smalltype=1', null, JSON.stringify(miniProgram));
            //     }
            //         //sessionStorage.setItem("miniprigram", JSON.stringify(miniProgram));
            // }
            /*获取当前日期*/
            tweetspreview.prototype.getNowFormatDate = function () {
                var date = new Date();
                var seperator1 = "-";
                var year = date.getFullYear();
                var month = date.getMonth() + 1;
                var strDate = date.getDate();
                if (month >= 1 && month <= 9) {
                    month = "0" + month;
                }
                if (strDate >= 0 && strDate <= 9) {
                    strDate = "0" + strDate;
                }
                var currentdate = year + seperator1 + month + seperator1 + strDate;
                return currentdate;
            };
            return tweetspreview;
        }(ap.core.page));
        tweets.tweetspreview = tweetspreview;
    })(tweets = allpasshve.tweets || (allpasshve.tweets = {}));
})(allpasshve || (allpasshve = {}));
//var tweetspreviewself = new allpassnmm.student.tweetsadd("../workers/articlemarketingbll.js");
var tweetspreviewself = new allpasshve.tweets.tweetspreview("../workers/articlemarketingbll.js");
