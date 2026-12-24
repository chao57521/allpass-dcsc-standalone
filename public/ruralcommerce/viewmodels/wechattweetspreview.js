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
var allpassdcsc;
(function (allpassdcsc) {
    var tweets;
    (function (tweets) {
        //登录信息
        //var loginEntity = ap.scripts.common.loginEntity.instance.getLoginEntity();
        var wechattweetspreview = /** @class */ (function (_super) {
            __extends(wechattweetspreview, _super);
            function wechattweetspreview(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.userid = new ap.scripts.common.acbbcommon().getQueryString("userid");
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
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
                    UserID: '',
                    ExperimentID: '',
                    WechatContent: '',
                };
                /*显示关闭视频播放器*/
                _this.showVideo = false;
                return _this;
                //super(businessName, '/getTweetsInfoByID/' + (new ap.scripts.common.acbbcommon().getQueryString("tweetsID") == null ? '00000000-0000-0000-0000-000000000000' : new ap.scripts.common.acbbcommon().getQueryString("tweetsID")));
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            wechattweetspreview.prototype.initAtInteractive = function () {
                var self = this;
                self.scroll = new ap.ui.widget.scroll("scroll");
            };
            /*初始化静态数据*/
            wechattweetspreview.prototype.renderData = function () {
                var self = this;
                self.action('/getWechatInfo/' + self.experimentID);
                //从互动进入
                if (new ap.scripts.common.acbbcommon().getQueryString("studentID")) {
                    self.studentInfo.studentID = new ap.scripts.common.acbbcommon().getQueryString("studentID");
                }
                //加载滚动条
                //self.scroll.scrollinit = true;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            wechattweetspreview.prototype.initAtComplete = function () {
                var self = this;
                //加载滚动条
                setTimeout(function () {
                    self.scroll.scrollinit = true;
                }, 1000);
            };
            /*初始化动态数据*/
            wechattweetspreview.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*初始化信息（判断是否弹出设置）*/
            wechattweetspreview.prototype.on_getWechatInfo = function (data) {
                var self = wechattweetspreviewself;
                if (data != null) {
                    self.tweetsInfo.WechatContent = data.WechatContent;
                }
            };
            /*控制视频播放*/
            wechattweetspreview.prototype.videoPlay = function (data) {
                var self = wechattweetspreviewself;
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
            wechattweetspreview.prototype.videoHied = function () {
                document.getElementById("tvpreview").style.display = "none";
                document.getElementById("videoid").style.display = "none";
                //self.showVideo = false;
                var player = videojs('my-video');
                player.pause();
            };
            wechattweetspreview.prototype.scrollIframe = function (direct) {
                var top = 0;
                if (direct > 0) {
                    top = tweetspreviewself.scroll.scrollTopValue + 8;
                    if (top > tweetspreviewself.scroll.getTopMax) {
                        top = tweetspreviewself.scroll.getTopMax;
                    }
                }
                else if (direct < 0) {
                    top = tweetspreviewself.scroll.scrollTopValue - 8;
                    if (top < 0) {
                        top = 0;
                    }
                }
                tweetspreviewself.scroll.scrollToTarget = top;
            };
            return wechattweetspreview;
        }(ap.core.page));
        tweets.wechattweetspreview = wechattweetspreview;
    })(tweets = allpassdcsc.tweets || (allpassdcsc.tweets = {}));
})(allpassdcsc || (allpassdcsc = {}));
var wechattweetspreviewself = new allpassdcsc.tweets.wechattweetspreview("../workers/newmediabll.js");
