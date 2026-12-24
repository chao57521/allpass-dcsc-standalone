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
** 创建人: 陈坚
** 创建日期: 2019年09月19日 09时00分
** 描 述: 作品列表
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var video;
    (function (video) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var list = /** @class */ (function (_super) {
            __extends(list, _super);
            /*构造函数*/
            function list(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.userID = loginEntity.userID;
                _this.experimentID = loginEntity.experimentID;
                //视频名称搜索
                _this.videoName = "";
                //视频列表
                _this.videoList = "";
                _this.selclassifydata = [];
                _this.tmpVideoID = "";
                _this.newWindow = "";
                //视频封面地址
                _this.coverImageUrl = "http://" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.coverImageUrl;
                //编辑视频序号
                _this.videoindex = 0;
                //查询实体
                _this.searchAllClassifyEntity = {
                    userID: _this.userID,
                    experimentID: _this.experimentID,
                };
                //保存实体
                _this.searchEntity = {
                    userID: _this.userID,
                    experimentID: _this.experimentID,
                    classifyID: { isVue: true, refid: "selclassify", key: "value" },
                    videoName: '',
                    videoState: { isVue: true, refid: "selvideostate", key: "value" },
                    pageIndex: { isVue: true, refid: "pager", key: "currentpage" },
                    pageSize: 7
                };
                //编辑视频名称实体
                _this.saveVideoNameEntity = {
                    EntityID: '',
                    VideoName: ''
                };
                //视频状态实体
                _this.saveVideoListVideoStateEntity = {
                    EntityID: "",
                    VideoState: 1
                };
                //视频宽高
                _this.canvasHeight = 400;
                _this.canvasWidth = 750;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            list.prototype.initAtInteractive = function () {
                var self = this;
                self.selclassify = new ap.ui.widget.select("selclassify");
                self.selvideostate = new ap.ui.widget.select("selvideostate");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /*初始化静态数据*/
            list.prototype.renderData = function () {
                var self = listself;
                self.selvideostate.options = new ap.common.commonjson().VideoStateArray;
                self.selvideostate.text = new ap.common.commonjson().VideoStateArray[0].text;
                self.selvideostate.value = new ap.common.commonjson().VideoStateArray[0].value;
                self.pager.callback = function () {
                    self.action("/getPageVideoList/searchEntity");
                };
                //获取分类
                self.selclassify.options = new ap.common.commonjson().projectDefalutOption;
                self.selclassify.value = new ap.common.commonjson().projectDefalutOption[0].value;
                self.selclassify.text = new ap.common.commonjson().projectDefalutOption[0].text;
                self.action("/getAllVideoClassifyList/searchAllClassifyEntity");
                commonFunction.monitoringMessage(self.searchEntity.experimentID, self.searchEntity.userID, self.updateVideoStateTime);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            list.prototype.initAtComplete = function () {
                //创建节点选择器
                var self = this;
                setTimeout(function () {
                    var template = new ap.utility.template.handletemplate();
                    template.SaveTemplate(function () {
                    });
                }, 500);
            };
            /*初始化动态数据*/
            list.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 更新视频状态
             * @param data 视频状态
             */
            list.prototype.updateVideoStateTime = function (data) {
                var self = listself;
                if (self.videoList instanceof Array) {
                    self.videoList.forEach(function (value) {
                        data.forEach(function (value1) {
                            if (value.VideoID == value1.VideoID) {
                                value.VideoState = value1.VideoState;
                                value.VideoUrl = value1.VideoUrl;
                            }
                        });
                    });
                }
            };
            /**
             * 获取分类列表回调
             * @param data 分类列表
             */
            list.prototype.on_getAllVideoClassifyList = function (data) {
                var self = listself;
                if (data) {
                    data.forEach(function (val, index, arr) {
                        var item = { value: val.ClassifyID, text: val.ClassifyName };
                        self.selclassify.options.push(item);
                    });
                    self.selclassifydata = self.selclassify.options;
                }
                self.action("/getPageVideoList/searchEntity");
            };
            /**
             * 获取视频列表
             */
            list.prototype.GetVideoList = function () {
                var self = listself;
                self.pager.currentpage = 1;
                self.searchEntity.videoName = self.videoName;
                self.action('/getPageVideoList/searchEntity');
            };
            /**
             * 获取视频列表回调
             * @param data 视频列表
             */
            list.prototype.on_getPageVideoList = function (data) {
                var self = listself;
                if (data) {
                    var totalcount = data.TotalNum; ////CurrentPage
                    self.pager.pageCount = data.TotalPageCount;
                    self.videoList = data.Items;
                }
            };
            /**
             * 添加编辑分类回调
             * @param text 分类名称
             * @param value 分类值
             */
            list.prototype.changeSelclassify = function (text, value) {
                var self = listself;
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
             * 删除分类
             * @param value 分类值
             */
            list.prototype.removeSelclassify = function (value) {
                var self = listself;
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
                        self.GetVideoList();
                    }
                }
            };
            /**
             * 放弃编辑视频名称
             * @param originalVideoName 视频原始值
             * @param index 视频序号
             */
            list.prototype.cancelVideoName = function (originalVideoName, index) {
                var self = listself;
                self.videoList[index].VideoName = originalVideoName;
                self.videoList[index].IsEditVideoName = 2;
            };
            /**
             * 保存视频名称
             * @param videoName 视频名称
             * @param videoID 视频编号
             * @param index 视频序号
             * @returns 保存验证结果
             */
            list.prototype.saveVideoName = function (videoName, videoID, index) {
                var self = listself;
                if (videoName.trim() == '') {
                    layer.tips("不能为空", document.getElementById("videoID" + videoID), { tips: 1, guide: 1, time: 2000, tipsMore: true, baseTop: 0 });
                    return;
                }
                self.saveVideoNameEntity.EntityID = videoID;
                self.saveVideoNameEntity.VideoName = videoName;
                self.videoindex = index;
                self.action("/updateVideoListName/saveVideoNameEntity");
            };
            /**
             * 保存视频名称回调
             * @param data 保存结果
             * @returns 保存结果
             */
            list.prototype.on_updateVideoListName = function (data) {
                var self = listself;
                if (data == 1) {
                    self.videoList[self.videoindex].OriginalVideoName = self.saveVideoNameEntity.VideoName;
                    self.videoList[self.videoindex].IsEditVideoName = 2;
                }
                else if (data == -1) {
                    Dialog.Alert("作品名称已存在", 8);
                    return false;
                }
            };
            /**
             * 日期显示转换
             * @param value 日期值
             * @returns 日期显示字符串
             */
            list.prototype.getDateTime = function (value) {
                return commonFunction.dateReplyAll(value);
            };
            /**
             * 添加分类
             */
            list.prototype.addclassify = function () {
                var self = this;
                Dialog.Iframe('添加分类', 1000, 600, 'classifyadd.html?UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
            };
            /**
             * 管理分类
             */
            list.prototype.manageclassify = function () {
                var self = this;
                Dialog.Iframe('管理分类', 1000, 600, 'classifymanage.html?UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
            };
            /**
             * 编辑视频
             * @param VideoID 视频主键
             */
            list.prototype.updateVideoState = function (VideoID) {
                listself.saveVideoListVideoStateEntity.EntityID = VideoID;
                listself.newWindow = window.open('', 'videoedit');
                listself.action("/updateVideoListVideoState/saveVideoListVideoStateEntity");
            };
            /**
             * 视频更新编辑状态回调
             * @param data 更新结果
             */
            list.prototype.on_updateVideoListVideoState = function (data) {
                var self = listself;
                if (data == 1) {
                    self.action('/getPageVideoList/searchEntity');
                    listself.newWindow.location.href = 'videoedit.html?id=' + listself.saveVideoListVideoStateEntity.EntityID + '&UserID=' + self.userID + '&ExperimentID=' + self.experimentID;
                }
            };
            /**
             * 删除视频
             * @param id 视频编号
             */
            list.prototype.deleteVideo = function (id) {
                var self = listself;
                self.tmpVideoID = id;
                Dialog.DeleteMsg('作品', self.videoDelete);
            };
            /**
             * 执行删除
             */
            list.prototype.videoDelete = function () {
                var self = listself;
                self.action("/deleteVideoList/" + self.tmpVideoID);
            };
            /**
             * 删除视频回调
             * @param data 删除结果
             */
            list.prototype.on_deleteVideoList = function (data) {
                var self = listself;
                if (data == 1) {
                    Dialog.Alert("删除成功", 1);
                    self.action('/getPageVideoList/searchEntity');
                }
            };
            /**
             * 下载视频
             * @param videoUrl 视频地址
             * @param videoName 视频名称
             */
            list.prototype.download = function (videoUrl, videoName) {
                var url = "http://" + acbbBasicConfig.webapi_IP + "/api/video/DownLoadVideo?videoUrl=" + videoUrl + "&videoName=" + encodeURI(videoName);
                var userAgent = navigator.userAgent.toLowerCase();
                if (userAgent.match(/rv:([\d.]+)\) like gecko/) || userAgent.match(/msie ([\d.]+)/) || userAgent.match(/edge\/([\d.]+)/)) {
                    window.open(url);
                }
                else {
                    window.location.href = url;
                }
            };
            /**
             * 添加视频
             */
            list.prototype.addvideo = function () {
                var self = listself;
                Dialog.Iframe('添加作品', 960, 600, 'videosizeselect.html?classifyid=' + self.selclassify.value + '&UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
            };
            /**
             * 查看视频
             * @param id 视频编号
             * @param videoWidth 视频宽度
             * @param videoHeight 视频高度
             */
            list.prototype.videoView = function (id, videoWidth, videoHeight) {
                var self = this;
                //根据场景需要的尺寸，计算出canvas需要的实际宽高
                var videoProportion = parseFloat(videoWidth) / parseFloat(videoHeight);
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
                Dialog.Iframe('视频预览', 800, 600, 'videoview.html?id=' + id + "&canvasWidth=" + self.canvasWidth + "&canvasHeight=" + self.canvasHeight + "&UserID=" + self.userID + "&ExperimentID=" + self.experimentID);
            };
            /**
             * 分类页面跳转
             * @param type 跳转类型： 1-管理分类 2-添加分类
             */
            list.prototype.classifyPage = function (type) {
                var self = this;
                if (type == 1) {
                    Dialog.Iframe('管理分类', 550, 450, 'classifymanage.html?UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
                }
                else {
                    Dialog.Iframe('添加分类', 400, 200, 'classifyadd.html?UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
                }
            };
            /**
             * 移动分类
             * @param videoID 视频编号
             * @param classifyID 分类编号
             */
            list.prototype.moveClassify = function (videoID, classifyID) {
                var self = this;
                Dialog.Iframe('选择分类', 550, 450, 'classifyselect.html?VideoID=' + videoID + '&ClassifyID=' + classifyID + '&UserID=' + self.userID + '&ExperimentID=' + self.experimentID);
            };
            return list;
        }(ap.core.page));
        video.list = list;
    })(video = allpassdcsc.video || (allpassdcsc.video = {}));
})(allpassdcsc || (allpassdcsc = {}));
var listself = new allpassdcsc.video.list("../workers/listbll.js");
