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
** 创建人:   liushu
** 创建日期: 2020年14月14日
** 描 述: 内容策划
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var videoplan;
    (function (videoplan) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var contentplan = /** @class */ (function (_super) {
            __extends(contentplan, _super);
            function contentplan(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                _this.totalDurtime = 0;
                _this.labellist = [];
                _this.label = "";
                _this.saveEntity = {
                    ContentPlanID: acbbTips.GetValue("EmptyGUID"),
                    VideoType: 0,
                    VideoOther: "",
                    Direction: '',
                    DirectionOhter: "",
                    BackGroud: 0,
                    ShootSubject: "",
                    ObjectCharact: "",
                    Prop: "",
                    CharacterType: 0,
                    CharacterContent: "",
                    ScenInfo: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                };
                _this.videoTypeList = [];
                _this.directionList = [];
                _this.backGroudList = [];
                _this.characterContentList = [];
                _this.scenList = [
                    { ContentTopic: "", DetailContent: "", duration: "" }
                ];
                _this.characterSingle = "";
                _this.characterMulti = "";
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            contentplan.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.hidLabel = new ap.ui.widget.input("hidLabel");
            };
            /*初始化静态数据*/
            contentplan.prototype.renderData = function () {
                var self = contentplanself;
                self.rightsidebar.taskSort = ap.common.commonenum.VideoPlanTaskName.短视频营销;
                self.videoTypeList = commonFunction.enumArrayValue(ap.common.commonenum.VideoType, "", 0);
                //self.directionList = commonFunction.enumArrayValue(ap.common.commonenum.Direction, "", 0);
                self.backGroudList = commonFunction.enumArrayValue(ap.common.commonenum.BackGroud, "", 0);
                self.characterContentList = commonFunction.enumArrayValue(ap.common.commonenum.CharacterType, "", 0);
                self.action("/getDiretionInfo/" + loginEntity.taskDataID);
            };
            /**
             * 方向
             * @param data
             */
            contentplan.prototype.on_getDiretionInfo = function (data) {
                var self = contentplanself;
                var directArr = data.split(',');
                for (var i = 0; i < directArr.length; i++) {
                    self.directionList.push({ key: i + 1, value: directArr[i] });
                }
                self.action("/getVideoContent/" + loginEntity.experimentID);
            };
            /**
             * 实体回调
             * @param data
             */
            contentplan.prototype.on_getVideoContent = function (data) {
                if (data != null && data != "") {
                    var self = contentplanself;
                    self.saveEntity = data;
                    self.scenList = JSON.parse(data.ScenInfo);
                    self.bindDuration();
                    // if (self.saveEntity.CharacterType == ap.common.commonenum.CharacterType.单人出境) {
                    //     self.characterSingle = data.CharacterContent;
                    // } else {
                    //     self.characterMulti = data.CharacterContent;
                    // }
                    self.labellist = JSON.parse(data.ObjectCharact);
                    self.hidLabel.value = self.labellist.length == 0 ? "" : self.labellist.length;
                }
            };
            /**
             * 视频类型
             * @param key 视频类型key值
             */
            contentplan.prototype.btnVideoType = function (key) {
                var self = contentplanself;
                self.saveEntity.VideoType = key;
                Vue.nextTick(function () {
                    $("#hidshopType").validate();
                });
                if (key != 5) {
                    self.saveEntity.VideoOther = "";
                    commonFunction.removeDomTipsByID("txtVideoType");
                }
            };
            /**
             * 选题方向
             * @param value 选题方向value值
             */
            contentplan.prototype.btnDirection = function (value) {
                var self = contentplanself;
                self.saveEntity.Direction = value;
                Vue.nextTick(function () {
                    $("#hidDirection").validate();
                });
                if (value != "其他") {
                    self.saveEntity.DirectionOhter = "";
                    commonFunction.removeDomTipsByID("txtDirection");
                }
            };
            /**
             * 视频背景
             * @param key 视频背景key值
             */
            contentplan.prototype.btnBackGroud = function (key) {
                var self = contentplanself;
                self.saveEntity.BackGroud = key;
                Vue.nextTick(function () {
                    $("#hidBackGroud").validate();
                });
            };
            /**
             * 视频人物类型
             * @param key 视频背景key值
             */
            contentplan.prototype.btnCharacterType = function (key) {
                var self = contentplanself;
                self.saveEntity.CharacterType = key;
                self.saveEntity.CharacterContent = "";
                Vue.nextTick(function () {
                    $("#hidCharacterContent").validate();
                    // $("#tbScirpt").validate();
                    commonFunction.removeAllDomTipsByID("tbScirpt", 1);
                });
                // commonFunction.removeInputTipsByID("txtSignal");
                // commonFunction.removeInputTipsByID("txtMulti");
            };
            /**
             * 保存数据查询
             */
            contentplan.prototype.getrenderData = function () {
                var self = contentplanself;
                self.action("/getStorePlanInfoByUser/searchEntity");
            };
            /**
             * 获取产品信息
             */
            contentplan.prototype.getProductsInfo = function () {
                var self = contentplanself;
                self.action("/getStorePlanProductsInfo/searchEntity");
            };
            /*查询结束回调函数*/
            contentplan.prototype.on_getStorePlanInfoByUser = function (data) {
                var self = contentplanself;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            contentplan.prototype.initAtComplete = function () {
                var self = contentplanself;
            };
            /*初始化动态数据*/
            contentplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 添加标签
             */
            contentplan.prototype.btnAddLabel = function () {
                var self = contentplanself;
                if (self.labellist.length >= 5) {
                    Dialog.Alert("最多添加5个标签", 8);
                    return;
                }
                self.label = self.label.trim();
                if (self.label == "") {
                    Dialog.Alert("请填写标签内容", 8);
                    return;
                }
                self.labellist.push(self.label);
                self.label = "";
                self.hidLabel.value = self.labellist.length == 0 ? "" : self.labellist.length;
                commonFunction.removeAllDomTips();
            };
            /**
             * 删除标签
             * @param index
             */
            contentplan.prototype.btnDelLabel = function (index) {
                var self = contentplanself;
                self.labellist.splice(index, 1);
                self.hidLabel.value = self.labellist.length == 0 ? "" : self.labellist.length;
                if (self.labellist.length == 0) {
                    commonFunction.removeAllDomTips();
                }
            };
            /**
             * 保存
             */
            contentplan.prototype.btnSave = function () {
                var self = contentplanself;
                if (!$("#tableform").validate()) {
                    return;
                }
                //验证
                self.saveEntity.ScenInfo = JSON.stringify(self.scenList);
                self.saveEntity.ObjectCharact = JSON.stringify(self.labellist);
                // if (self.saveEntity.CharacterType == ap.common.commonenum.CharacterType.单人出境) {
                //     self.saveEntity.CharacterContent = self.characterSingle;
                // } else {
                //     self.saveEntity.CharacterContent = self.characterMulti;
                // }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateContentPlan/saveEntity");
                }
                //   window.location.href = "videoproduction.html";
            };
            /**
             * 在指定位置插入一条数据
             * @param index
             */
            contentplan.prototype.btnAdd = function (index) {
                var self = contentplanself;
                if (self.scenList.length >= 30) {
                    Dialog.Alert("最多添加30个镜头", 8);
                    return;
                }
                else {
                    self.scenList.splice(index + 1, 0, { ContentTopic: "", DetailContent: "", duration: "" });
                }
            };
            /**
             * 删除镜头
             * @param index
             */
            contentplan.prototype.btnDel = function (index) {
                var self = contentplanself;
                self.scenList.splice(index, 1);
                commonFunction.removeAllDomTipsByID("tbScirpt", 1);
                commonFunction.removeAllDomTipsByID("tbScirpt", 2);
                self.bindDuration();
            };
            /**
             * 计算总时长： v-on:keyup="context.bindDuration()"
             */
            contentplan.prototype.bindDuration = function () {
                var self = contentplanself;
                self.totalDurtime = 0;
                self.scenList.forEach(function (item) {
                    if (item.duration != "" && typeof (item.duration) == 'number') {
                        self.totalDurtime += parseFloat(item.duration);
                    }
                });
            };
            /**
             * 保存回调
             * @param data
             */
            contentplan.prototype.on_updateContentPlan = function (data) {
                var self = contentplanself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        self.isSave = false;
                        window.location.href = "videoproduction.html";
                    }, 1000);
                }
                else {
                    self.isSave = false;
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return contentplan;
        }(ap.core.page));
        videoplan.contentplan = contentplan;
    })(videoplan = allpassdcsc.videoplan || (allpassdcsc.videoplan = {}));
})(allpassdcsc || (allpassdcsc = {}));
var contentplanself = new allpassdcsc.videoplan.contentplan("../workers/videoplanbll.js");
