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
var allpasshve;
(function (allpasshve) {
    var tweets;
    (function (tweets) {
        //登录信息
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var tweetsreplypage = /** @class */ (function (_super) {
            __extends(tweetsreplypage, _super);
            function tweetsreplypage(businessName) {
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
            tweetsreplypage.prototype.initAtInteractive = function () {
                var self = this;
                //self.wechatmobileheader = new ap.ui.com.wechatmobileheader("wechatmobileheader");
                //self.scroll = new ap.ui.widget.scroll("scroll");
            };
            /*初始化静态数据*/
            tweetsreplypage.prototype.renderData = function () {
                var self = this;
                //self.action("/getTweetsInfoByID/" + new ap.scripts.common.acbbcommon().getQueryString("tweetsID"))
            };
            /*页面js,css加载完成，相当于window.onload()*/
            tweetsreplypage.prototype.initAtComplete = function () {
                var self = this;
                var keywordentity = ap.scripts.common.mobileurlentity.instance;
                keywordentity.clearMobileUrlEntity();
                var miniProgram = {
                    isWeChatMobile: false,
                    isSmallProgram: false
                };
                //sessionStorage.setItem("miniprigram", JSON.stringify(miniProgram));
                self.tweetsInfo.TweetsID = new ap.scripts.common.acbbcommon().getQueryString("tweetsID");
                if (self.tweetsInfo.TweetsID == "") {
                    commonFunction.gotoUrl('tweetspreview.html?userid=" + self.userid + "&experimentID=" + self.experimentID');
                }
                else {
                    commonFunction.gotoUrl("tweetspreview.html?tweetsID=" + self.tweetsInfo.TweetsID, null, JSON.stringify(miniProgram) + "&userid=" + loginEntity.userID + "&experimentID=" + loginEntity.experimentID);
                }
            };
            /*初始化动态数据*/
            tweetsreplypage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            tweetsreplypage.prototype.on_getTweetsInfoByID = function (data) {
                var self = this;
                if (data == null) {
                    //无数据读缓存
                    data = JSON.parse(sessionStorage.getItem("previewTweets"));
                }
                //获取赋值ID
                self.tweetsInfo.TweetsID = data.TweetsID;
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
            tweetsreplypage.prototype.on_getOfficialBaseAccount = function (data) {
                var self = this;
                if (data != null) {
                    self.officialAccountName = data.OfficialAccountName;
                    //self.wechatmobileheader.wechatName = data.OfficialAccountName;
                    self.wechatNumber = data.WechatNumber;
                    self.logoUrl = data.LogoUrl;
                }
            };
            /*初始化推文信息*/
            tweetsreplypage.prototype.inittweetsInfo = function (data) {
                var self = this;
                self.initShow = false;
                self.tweetsInfo.TweetsTitle = data.TweetsTitle;
                self.tweetsInfo.TweetsCoverImg = data.TweetsCoverImg;
                self.tweetsInfo.TweetsAbstract = data.TweetsAbstract;
                self.initShow = true;
            };
            /*推文预览详情页面*/
            tweetsreplypage.prototype.tweetsPreview = function () {
                var self = this;
                var miniProgram = {
                    isWeChatMobile: false,
                    isSmallProgram: false
                };
                //sessionStorage.setItem("miniprigram", JSON.stringify(miniProgram));
                if (self.tweetsInfo.TweetsID == "") {
                    commonFunction.gotoUrl('tweetspreview.html?userid=" + self.userid + "&experimentID=" + self.experimentID');
                }
                else {
                    if (self.officialAccountName == "社群") {
                        // commonFunction.gotoCommunityUrl("tweetspreview.html?tweetsID=" + self.tweetsInfo.TweetsID + "&userid=" + self.userid + "&experimentID=" + self.experimentID);
                    }
                    else {
                        commonFunction.gotoUrl("tweetspreview.html?tweetsID=" + self.tweetsInfo.TweetsID, null, JSON.stringify(miniProgram) + "&userid=" + self.userid + "&experimentID=" + self.experimentID);
                    }
                }
            };
            return tweetsreplypage;
        }(ap.core.page));
        tweets.tweetsreplypage = tweetsreplypage;
    })(tweets = allpasshve.tweets || (allpasshve.tweets = {}));
})(allpasshve || (allpasshve = {}));
var tweetsreplypageself = new allpasshve.tweets.tweetsreplypage("../workers/listbll.js");
