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
** 创建人:
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var newmediared = /** @class */ (function (_super) {
            __extends(newmediared, _super);
            function newmediared(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.labelList = [];
                _this.label = "";
                //图片  列表
                _this.piclist = [];
                _this.picMessage = "";
                _this.saveEntity = {
                    RedID: acbbTips.GetValue("EmptyGUID"),
                    CoverImg: "",
                    RedTitle: "",
                    RedContent: "",
                    RedTopic: "",
                    ExperimentID: loginEntity.experimentID,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            newmediared.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.hidLabel = new ap.ui.widget.input("hidLabel");
            };
            /*初始化静态数据*/
            newmediared.prototype.renderData = function () {
                var self = newmediaredself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品新媒体营销;
                self.bindUpload();
                self.action("/getRedBookInfo/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            newmediared.prototype.initAtComplete = function () {
                var self = newmediaredself;
            };
            /*初始化动态数据*/
            newmediared.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            //视频预览
            newmediared.prototype.previewClick = function () {
                Dialog.Iframe("预览视频", 800, 600, "previewvideo.html");
            };
            /**
             * 获取抖音信息-回调
             * @param data
             */
            newmediared.prototype.on_getRedBookInfo = function (data) {
                var self = newmediaredself;
                if (data != null && data != "") {
                    self.saveEntity.CoverImg = data.CoverImg;
                    self.saveEntity.RedTitle = data.RedTitle;
                    self.saveEntity.RedContent = data.RedContent;
                    self.saveEntity.RedTopic = data.RedTopic;
                    self.labelList = JSON.parse(data.RedTopic);
                    self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
                    if (data.CoverImg != "") {
                        self.piclist = JSON.parse(data.CoverImg);
                    }
                    if (self.piclist.length > 0) {
                        self.picMessage = self.piclist.toString();
                    }
                }
            };
            /**
              * 初始化上传图片
              */
            newmediared.prototype.bindUpload = function () {
                var self = newmediaredself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp("divImgUpload", "imageButtonmultiple.html", function (file, response, images) {
                    if (self.piclist.length < 9) {
                        self.piclist.push({ "picUrl": response.NewFileName });
                        if (self.piclist.length > 0) {
                            self.picMessage = self.piclist.toString();
                        }
                        else {
                            self.picMessage = "";
                        }
                        if (self.piclist.length > 3) {
                            commonFunction.removeAllDomTips();
                        }
                        Vue.nextTick(function () {
                            ap.ui.widget.Validate.validInput(document.querySelector("#hidImg"));
                        });
                    }
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 添加标签
             */
            newmediared.prototype.btnAddLabel = function () {
                var self = newmediaredself;
                if (self.labelList.length >= 5) {
                    Dialog.Alert("最多添加5个标签", 8);
                    return;
                }
                if (self.label == "") {
                    Dialog.Alert("请填写标签内容", 8);
                    return;
                }
                self.labelList.push(self.label);
                self.label = "";
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
            };
            /**
             * 删除标签
             * @param index
             */
            newmediared.prototype.btnDelLabel = function (index) {
                var self = newmediaredself;
                self.labelList.splice(index, 1);
                self.hidLabel.value = self.labelList.length == 0 ? "" : self.labelList.length;
            };
            /**
             * 删除图片
             * @param picindex
             */
            newmediared.prototype.btnDelPic = function (picindex) {
                var self = newmediaredself;
                self.piclist.splice(picindex, 1);
                if (self.piclist.length > 0) {
                    self.picMessage = self.piclist.toString();
                }
                else {
                    self.picMessage = "";
                }
            };
            /**
             * 保存
             */
            newmediared.prototype.btnSave = function () {
                var self = newmediaredself;
                if (!$("#tbRed").validate()) {
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    var productIDs = "";
                    self.saveEntity.RedTopic = JSON.stringify(self.labelList);
                    if (self.piclist.length > 0) {
                        self.saveEntity.CoverImg = JSON.stringify(self.piclist);
                    }
                    self.action("/updateRedBookInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            newmediared.prototype.on_updateRedBookInfo = function (data) {
                var self = newmediaredself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.saveEntity.TokitID = data.result;
                }
                else if (data.flag == -1) {
                    Dialog.Alert(data.result, 8);
                    return;
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return newmediared;
        }(ap.core.page));
        ruralcommerce.newmediared = newmediared;
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
var newmediaredself = new allpassdcsc.ruralcommerce.newmediared("../workers/newmediabll.js");
