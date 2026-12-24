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
** 创建日期: 2018年06月11日 10时59分
** 描 述: 微信模块--推文预览回复页面
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var tweets;
    (function (tweets) {
        //登录信息
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var wechattweetsreplypage = /** @class */ (function (_super) {
            __extends(wechattweetsreplypage, _super);
            function wechattweetsreplypage(businessName) {
                var _this = 
                //根据推文ID搜索
                _super.call(this, businessName) || this;
                _this.userid = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //图片路径
                //private imgUrl: any = acbbBasicConfig.GetPluginValueImg("imgread");
                _this.imgUrl = commonFunction.getOss_base_file_url();
                //公众号信息
                _this.officialAccountName = "";
                _this.wechatNumber = "";
                _this.logoUrl = "";
                //学生信息
                _this.studentInfo = {
                    experimentID: _this.experimentID,
                    studentID: _this.userid
                };
                //页面信息
                _this.tweetsInfo = {
                    TweetsID: "",
                    TweetsTitle: "",
                    TweetsCoverImg: '',
                    TweetsAbstract: '' //摘要
                };
                _this.initShow = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            wechattweetsreplypage.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            wechattweetsreplypage.prototype.renderData = function () {
                var self = this;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            wechattweetsreplypage.prototype.initAtComplete = function () {
                var self = wechattweetsreplypageself;
                var keywordentity = ap.scripts.common.mobileurlentity.instance;
                keywordentity.clearMobileUrlEntity();
                commonFunction.gotoUrl("wechattweetspreview.html?userid=" + self.userid + "&experimentID=" + self.experimentID);
            };
            /*初始化动态数据*/
            wechattweetsreplypage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            wechattweetsreplypage.prototype.on_getTweetsInfoByID = function (data) {
                var self = wechattweetsreplypageself;
                if (data == null) {
                    //无数据读缓存
                    data = JSON.parse(sessionStorage.getItem("previewTweets"));
                }
                //获取赋值ID
                self.inittweetsInfo(data);
                if (data.TweetsType == ap.common.commonenum.ArticleType.软文) {
                    //self.wechatmobileheader.wechatName = "社群";
                    self.officialAccountName = "社群";
                }
                else {
                    //获取公众号信息
                    //self.action("/getOfficialBaseAccount/studentInfo");
                }
            };
            /*获取公众信息回调*/
            wechattweetsreplypage.prototype.on_getOfficialBaseAccount = function (data) {
                var self = wechattweetsreplypageself;
                if (data != null) {
                    self.officialAccountName = data.OfficialAccountName;
                    //self.wechatmobileheader.wechatName = data.OfficialAccountName;
                    self.wechatNumber = data.WechatNumber;
                    self.logoUrl = data.LogoUrl;
                }
            };
            /*初始化推文信息*/
            wechattweetsreplypage.prototype.inittweetsInfo = function (data) {
                var self = wechattweetsreplypageself;
                self.initShow = false;
                // self.tweetsInfo.TweetsTitle = data.TweetsTitle;
                // self.tweetsInfo.TweetsCoverImg = data.TweetsCoverImg;
                // self.tweetsInfo.TweetsAbstract = data.TweetsAbstract;
                self.initShow = true;
            };
            /*推文预览详情页面*/
            wechattweetsreplypage.prototype.tweetsPreview = function () {
                var self = wechattweetsreplypageself;
                var miniProgram = {
                    isWeChatMobile: false,
                    isSmallProgram: false
                };
                if (self.tweetsInfo.TweetsID == "") {
                    commonFunction.gotoUrl("wechattweetspreview.html?userid=" + self.userid + "&experimentID=" + self.experimentID);
                }
            };
            return wechattweetsreplypage;
        }(ap.core.page));
        tweets.wechattweetsreplypage = wechattweetsreplypage;
    })(tweets = allpassdcsc.tweets || (allpassdcsc.tweets = {}));
})(allpassdcsc || (allpassdcsc = {}));
var wechattweetsreplypageself = new allpassdcsc.tweets.wechattweetsreplypage("../workers/listbll.js");
