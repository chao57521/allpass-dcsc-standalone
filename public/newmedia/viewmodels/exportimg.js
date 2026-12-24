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
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var newmedia;
    (function (newmedia) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var exportimg = /** @class */ (function (_super) {
            __extends(exportimg, _super);
            function exportimg(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSel = false;
                _this.scrollHeight = "";
                _this.moduleList = [
                    { id: "divVideoPublish", title: "短视频发布", isSel: false },
                    { id: "divThemes", title: "营销主题策划", isSel: false },
                    { id: "divUserAnalysis", title: "用户分析", isSel: false },
                    { id: "divPromtioion", title: "营销推广策划", isSel: false }
                ];
                _this.showLen = 0;
                _this.tagList = [];
                _this.userPortraitList = [];
                _this.paymentChannelList = [];
                _this.publishPlatList = [];
                _this.isSave = false;
                //生成图片列表
                _this.imagePathList = [];
                //生成64位图片
                _this.imgeExportList = [];
                _this.viewEntity = {
                    PlatformSelected: "",
                    ReleaseTitle: "",
                    VideoIntroduction: "",
                    MarketObjectives: "",
                    MarketThemes: "",
                    FreeChannel: "",
                    PaymentChannel: "",
                    VideoTag: "",
                    PublishDate: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            exportimg.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            exportimg.prototype.renderData = function () {
                var self = this;
                self.action("/getNewMediaInfoByUser/" + loginEntity.experimentID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            exportimg.prototype.initAtComplete = function () {
                var self = exportimgself;
            };
            /*初始化动态数据*/
            exportimg.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 新媒体保存数据回调
             * @param data
             */
            exportimg.prototype.on_getNewMediaInfoByUser = function (data) {
                var self = exportimgself;
                self.viewEntity = data;
                if (data.VideoTag != null && data.VideoTag != "") {
                    self.tagList = data.VideoTag.split(',');
                }
                //发布平台
                if (data.PlatformSelected != null && data.PlatformSelected != "") {
                    var tempPlatList = data.PlatformSelected.split(',');
                    tempPlatList.forEach(function (item) {
                        switch (item) {
                            case "抖音":
                                self.publishPlatList.push("douyin.png");
                                break;
                            case "微博":
                                self.publishPlatList.push("weibo.png");
                                break;
                            case "快手":
                                self.publishPlatList.push("kuaishou.png");
                                break;
                            case "微信":
                                self.publishPlatList.push("weixin.png");
                                break;
                            case "朋友圈":
                                self.publishPlatList.push("pengyouquan.png");
                                break;
                            case "头条号":
                                self.publishPlatList.push("toutiaohao.png");
                                break;
                        }
                    });
                }
                //用户画像：性别，年龄，消费能力，典型群体
                if (data.Sex != null && data.Sex != "") {
                    self.userPortraitList.push(data.Sex.replaceAll(',', '、'));
                }
                if (data.Age != null && data.Age != "") {
                    self.userPortraitList.push(data.Age.replaceAll(',', '、'));
                }
                if (data.SpendingPower != null && data.SpendingPower != "") {
                    self.userPortraitList.push(data.SpendingPower.replaceAll(',', '、'));
                }
                if (data.Colony != null && data.Colony != "") {
                    self.userPortraitList.push(data.Colony.replaceAll(',', '、'));
                }
                self.viewEntity.FreeChannel = self.viewEntity.FreeChannel.replaceAll(',', '；');
                self.viewEntity.MarketObjectives = self.viewEntity.MarketObjectives.replaceAll(",", "；");
                //付费推广渠道
                if (data.PaymentChannel != null && data.PaymentChannel != "") {
                    var tempPaymentChannelList = data.PaymentChannel.split(',');
                    var newPaymentChannelList_1 = [];
                    tempPaymentChannelList.forEach(function (item) {
                        switch (item) {
                            case "微信付费广告":
                                newPaymentChannelList_1.push({ img: "weixin.png", platName: item });
                                break;
                            case "微博付费广告":
                                newPaymentChannelList_1.push({ img: "weibo.png", platName: item });
                                break;
                            case "小红书付费广告":
                                newPaymentChannelList_1.push({ img: "xiaohongshu.png", platName: item });
                                break;
                            case "头条付费广告":
                                newPaymentChannelList_1.push({ img: "toutiao.png", platName: item });
                                break;
                        }
                    });
                    self.paymentChannelList = newPaymentChannelList_1;
                }
            };
            exportimg.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            exportimg.prototype.okBut = function (val) {
                window.parent.Dialog.Close();
            };
            /**
             * 复选框选择
             * @param index
             */
            exportimg.prototype.btnSel = function (index) {
                var self = exportimgself;
                self.moduleList[index].isSel = !self.moduleList[index].isSel;
                self.moduleList[index].isSel ? self.showLen++ : self.showLen--;
            };
            /**
            * 指定内容生成图片
            * @param containID
            */
            exportimg.prototype.bindDowImg = function (obj) {
                var self = exportimgself;
                // if (self.imagePathList.length == 0) {
                //     self.scrollHeight = document.getElementById("divReview").style.height;
                // }
                document.getElementById("divReview").style.height = "";
                html2canvas($("#" + obj.id), {
                    onrendered: function (canvas) {
                        canvas.toBlob(function (blob) {
                            //saveAs(blob, "1.jpg");
                            self.imgeExportList.push({ Img: blob, ImgName: obj.title });
                            // document.getElementById(obj.id).style.display = "none";
                            if (self.imagePathList.length > 1) {
                                self.imagePathList.shift();
                                self.bindDowImg(self.imagePathList[0]);
                            }
                            else {
                                document.getElementById("divReview").style.height = "433px";
                                // document.getElementById("divReview").style.height = self.scrollHeight;
                                // 初始化一个zip打包对象
                                var zip = new JSZip();
                                // 创建一个名为images的新的文件目录
                                var img = zip.folder("images");
                                self.imgeExportList.forEach(function (x, index) {
                                    img.file(x.ImgName + ".jpg", x.Img, { base64: true });
                                });
                                zip.generateAsync({ type: "blob" }).then(function (content) {
                                    saveAs(content, '新媒体营销.zip');
                                    Dialog.Alert("导出成功", 1);
                                    setTimeout(function () {
                                        exportimgself.btnCancel();
                                    }, 2000);
                                });
                            }
                        });
                    }
                });
            };
            /**
             * 确定
             */
            exportimg.prototype.btnExport = function () {
                var self = exportimgself;
                self.imagePathList = [];
                self.imgeExportList = [];
                self.imagePathList = self.moduleList.filter(function (x) { return x.isSel == true; });
                if (self.imagePathList.length <= 0) {
                    Dialog.Alert("至少选择1个模块导出", 8);
                    return;
                }
                self.bindDowImg(self.imagePathList[0]);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/exportImgScore/" + loginEntity.experimentID);
                }
            };
            ;
            /**
            * 下载-回调
            */
            exportimg.prototype.on_exportImgScore = function (data) {
                var self = exportimgself;
                self.isSave = false;
            };
            return exportimg;
        }(ap.core.page));
        newmedia.exportimg = exportimg;
    })(newmedia = allpasshve.newmedia || (allpasshve.newmedia = {}));
})(allpasshve || (allpasshve = {}));
var exportimgself = new allpasshve.newmedia.exportimg("../workers/newmediabll.js");
