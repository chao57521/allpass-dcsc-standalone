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
** 创建人: 庄曼
** 创建日期: 2022年06月17日 09时00分
** 描 述: 视频工具-选择作品
**-----------------------------------------------------------------
******************************************************************/
var allpasssvp;
(function (allpasssvp) {
    var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
    var videolist = /** @class */ (function (_super) {
        __extends(videolist, _super);
        /*构造函数*/
        function videolist(businessName) {
            var _this = _super.call(this, businessName) || this;
            //视频列表
            _this.videoList = "";
            //视频封面地址
            _this.coverImageUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.coverImageUrl;
            //加载状态
            _this.isRender = false;
            //查询参数
            _this.searchEntity = {
                userID: loginEntity.userID,
                experimentID: loginEntity.experimentID,
                classifyID: '',
                videoName: '',
                videoState: 3,
                pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                pageSize: 6
            };
            //canvas宽高
            _this.canvasHeight = 400;
            _this.canvasWidth = 750;
            //选择值
            _this.selectIndex = -1;
            _this.selectId = new ap.scripts.common.acbbcommon().getQueryString("id");
            return _this;
        }
        /*页面开始交互 用于注册初始化Vue组件*/
        videolist.prototype.initAtInteractive = function () {
            var self = this;
            self.pager = new ap.ui.widget.pager("pager");
        };
        /*初始化静态数据*/
        videolist.prototype.renderData = function () {
            var self = videolistself;
            self.pager.callback = function () {
                self.action("/getPageVideoList/searchEntity");
            };
            self.action("/getPageVideoList/searchEntity");
        };
        /*页面js,css加载完成，相当于window.onload()*/
        videolist.prototype.initAtComplete = function () {
            var self = this;
        };
        /*初始化动态数据*/
        videolist.prototype.renderDataAsync = function (evt) {
            this[evt.data.callback](evt.data.data);
        };
        /**
         * 选中视频
         * @param index 选择值
         */
        videolist.prototype.chooseVideo = function (index) {
            var self = this;
            self.selectIndex = index;
        };
        /**
         * 确定
         */
        videolist.prototype.confirm = function () {
            var self = this;
            if (self.selectIndex == -1) {
                Dialog.Alert("请选择作品", 8);
                return false;
            }
            var item = self.videoList[self.selectIndex];
            parent.videoproductionself.setVideo(item);
            parent.Dialog.Close();
        };
        /**
         * 取消
         */
        videolist.prototype.cancel = function () {
            parent.Dialog.Close();
        };
        /**
         * 获取视频列表
         * @param data 视频列表
         */
        videolist.prototype.on_getPageVideoList = function (data) {
            var self = videolistself;
            if (data) {
                var totalcount = data.TotalNum; ////CurrentPage
                self.pager.pageCount = data.TotalPageCount;
                self.videoList = data.Items;
            }
            self.isRender = true;
        };
        /**
         * 视频预览
         * @param id 视频主键
         * @param VideoWidth 视频宽度
         * @param VideoHeight 视频高度
         */
        videolist.prototype.videoview = function (id, VideoWidth, VideoHeight) {
            var self = this;
            //根据场景需要的尺寸，计算出canvas需要的实际宽高
            var videoProportion = parseFloat(VideoWidth) / parseFloat(VideoHeight);
            var divProportion = 750 / 400;
            if (videoProportion == divProportion) { //场景比例与实际比例相同
                //默认宽高，不操作
            }
            else if (videoProportion > divProportion) {
                self.canvasHeight = (1 / videoProportion) * 750;
            }
            else if (videoProportion < divProportion) {
                self.canvasWidth = videoProportion * 400;
            }
            Dialog.Iframe('视频预览', 800, 550, 'videoview.html?id=' + id + "&canvasWidth=" + self.canvasWidth + "&canvasHeight=" + self.canvasHeight);
        };
        return videolist;
    }(ap.core.page));
    allpasssvp.videolist = videolist;
})(allpasssvp || (allpasssvp = {}));
var videolistself = new allpasssvp.videolist("../workers/listbll.js");
