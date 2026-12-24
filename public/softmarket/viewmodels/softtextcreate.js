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
var allpasshve;
(function (allpasshve) {
    var article;
    (function (article) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var softtextcreate = /** @class */ (function (_super) {
            __extends(softtextcreate, _super);
            function softtextcreate(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.selectedType = 1;
                _this.imgUrl = '';
                _this.imgReadUrl = acbbBasicConfig.GetPluginValueImg("imgread");
                _this.IsOnline = acbbBasicConfig.GetValue("isonline");
                _this.ImageUrl = commonFunction.getOss_base_file_url();
                _this.ids = [];
                _this.isSave = false;
                _this.tweetsId = "";
                _this.hidePlatform = "";
                _this.showPreview = 1;
                _this.isUploadSucc = false;
                //发布平台
                _this.PublishPlatform = new ap.common.commonjson().softmarketPublishPlatforms;
                _this.MarketDescribeRequest = {
                    ModuleName: 3,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                //保存实体
                _this.saveEntity = {
                    TitleContent: "",
                    ArticleImage: "",
                    ArticleImageSize: "",
                    ArticleImageKb: 0,
                    ArticleWorkImage: "",
                    ArticleWorkContent: "",
                    PublishDate: "",
                    PublishPlatform: ""
                };
                _this.ArticleImage = {
                    SoftMarketID: "00000000-0000-0000-0000-000000000000",
                    ModuleName: 2,
                    ImageUrl: '',
                    ImageSize: '',
                    ImageKb: 0
                };
                _this.uploadFile = {
                    url: "",
                    type: "1"
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            softtextcreate.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            softtextcreate.prototype.renderData = function () {
                var self = softtextcreateself;
                self.rightsidebar.taskSort = ap.common.commonenum.SoftmarketTaskName.软文营销;
                self.bindUpload();
                self.action("/getSoftWorkBasicData/" + loginEntity.taskDataID);
            };
            /**
             * 基础数据查询
             */
            softtextcreate.prototype.getRenderData = function () {
                var self = softtextcreateself;
                self.action("/getSoftMarketInfoByUser/" + loginEntity.experimentID);
            };
            /**
             * 获取软文正文
             */
            softtextcreate.prototype.getArticeContent = function () {
                var self = softtextcreateself;
                self.action("/getMarketContent/" + self.tweetsId);
            };
            softtextcreate.prototype.on_getSoftWorkBasicData = function (data) {
                var self = this;
                if (data[0] != undefined) {
                    var time = JSON.parse(data[0].PublishTime);
                    var timeList = [], timeDataList = [];
                    time.forEach(function (item) {
                        timeList.push(item.text);
                        timeDataList.push(item.value);
                    });
                    var type = JSON.parse(data[0].PublishType);
                    var typeDataList = [];
                    type.forEach(function (item) {
                        if (item.value != 0) {
                            typeDataList.push({ "value": item.value, "name": item.text });
                        }
                    });
                    self.action("/getSoftMarketInfoByUser/" + loginEntity.experimentID);
                }
                // 年龄分布
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    // title: {
                    //     text: '软文阅读时段统计分析',
                    //     left: 'center',
                    //     textStyle: {
                    //         color: '#3a58e3',
                    //         fontWeight: '400'
                    //     }
                    // },
                    grid: {
                        top: '15%',
                        bottom: '10%',
                        left: '6%',
                        right: "6%"
                    },
                    color: [' #2779ff', ' #999'],
                    tooltip: {
                        formatter: '{b}：{c}%',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        //data: ['0:00-6:00', '6:00-8:00', '8:00-10:00', '10:00-12:00', '12:00-14:00', '14:00-16:00', '16:00-18:00', '18:00-20:00', '20:00-22:00', '22:00-24:00'],
                        data: timeList,
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLabel: {
                            rotate: 20
                        }
                    },
                    yAxis: {
                        name: '占比%',
                        type: 'value',
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        }
                    },
                    series: [
                        {
                            name: '人数',
                            //data: [0.20, 2.30, 26.00, 6.40, 4.90, 4.30, 7.30, 11.20, 30.10, 7.30],
                            data: timeDataList,
                            smooth: true,
                            type: 'line',
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true
                            }
                        },
                    ]
                };
                myChartA.setOption(optionA);
                var myChartB = echarts.init(document.getElementById('echartB'));
                var optionB = {
                    grid: {
                        top: '5%',
                        bottom: '10%',
                        left: '10%',
                        right: "10%"
                    },
                    // title: {
                    //     text: '软文传播平台类型统计分析占比',
                    //     left: 'center',
                    //     textStyle: {
                    //         color: '#3a58e3',
                    //         fontWeight: '400'
                    //     }
                    // },
                    tooltip: {
                        trigger: 'item'
                    },
                    legend: {
                        bottom: '5%',
                        left: 'center',
                        selectedMode: false
                    },
                    series: [
                        {
                            type: 'pie',
                            radius: '50%',
                            label: {
                                formatter: '{d}%'
                            },
                            data: typeDataList,
                            // data: [
                            //     { value: 9.00, name: '问答平台' },
                            //     { value: 45.6, name: '社交媒体平台' },
                            //     { value: 29.60, name: '门户网站' },
                            //     { value: 15.80, name: '搜索引擎' }
                            // ],
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            }
                        }
                    ]
                };
                myChartB.setOption(optionB);
            };
            /*查询结束回调函数*/
            softtextcreate.prototype.on_getSoftMarketInfoByUser = function (data) {
                var self = softtextcreateself;
                if (data != null) {
                    self.tweetsId = data.SoftMarketID;
                    self.saveEntity.TitleContent = data.TitleContent;
                    self.saveEntity.ArticleImage = data.ArticleImage;
                    self.saveEntity.ArticleImageSize = data.ArticleImageSize;
                    self.saveEntity.ArticleImageKb = data.ArticleImageKb;
                    if (data.ArticleImage.length > 0) {
                        if (data.ArticleImage.indexOf('jpg') > -1 || data.ArticleImage.indexOf('png') > -1 || data.ArticleImage.indexOf('jpeg') > -1) {
                            document.getElementById('ImgUpload').className = 'm-adpic u-small has_up';
                            self.imgUrl = self.ImageUrl + data.ArticleImage;
                        }
                    }
                    self.saveEntity.ArticleWorkContent = data.ArticleWorkContent;
                    self.isUploadSucc = self.saveEntity.ArticleWorkContent != '' ? true : false;
                    self.saveEntity.ArticleWorkImage = data.ArticleWorkImage;
                    self.saveEntity.PublishDate = data.PublishDate != null ? data.PublishDate : "";
                    self.saveEntity.PublishPlatform = data.PublishPlatform + ",";
                    self.hidePlatform = data.PublishPlatform;
                    var id = data.PublishPlatform != null ? data.PublishPlatform.split(',') : [];
                    // if (id != '') {
                    //     id.forEach(ele => {
                    //         self.ids.push(+ele)
                    //     });
                    //     self.hidePlatform = data.PublishPlatform;
                    // }
                }
            };
            /**
             * 获取正文回调
             * @param data
             */
            softtextcreate.prototype.on_getMarketContent = function (data) {
                var self = softtextcreateself;
                self.isUploadSucc = data != '' ? true : false;
                self.saveEntity.ArticleWorkContent = data;
            };
            /*初始化上传图片*/
            softtextcreate.prototype.bindUpload = function () {
                var self = softtextcreateself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp("ImgUpload", "imageButton.html", function (file, response, images) {
                    var height;
                    var width;
                    images.forEach(function (value, index, arr) {
                        if (value.name == response.FileName && value.size == response.FileSize) {
                            height = value.height;
                            width = value.width;
                        }
                    });
                    self.imgUrl = self.imgReadUrl + response.NewFileName;
                    self.saveEntity.ArticleImage = response.NewFileName;
                    self.saveEntity.ArticleImageSize = width + 'px' + '*' + height + 'px';
                    self.saveEntity.ArticleImageKb = Math.round(response.FileSize / 1000);
                    document.getElementById('ImgUpload').className = 'm-adpic u-small has_up';
                    if (self.IsOnline) {
                        self.uploadFile.url = self.imgReadUrl + response.NewFileName;
                        self.action("/uploadFileToOss/uploadFile");
                    }
                    else {
                        self.imgUrl = self.ImageUrl + response.NewFileName;
                    }
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 上传阿里云回调
             * @param data
             */
            softtextcreate.prototype.on_uploadFileToOss = function (data) {
                var self = softtextcreateself;
                self.imgUrl = self.ImageUrl + data;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            softtextcreate.prototype.initAtComplete = function () {
                var self = softtextcreateself;
            };
            /*初始化动态数据*/
            softtextcreate.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 平台多选
             * @param id
             */
            // public selectMuilt(id) {
            //     var self = softtextcreateself;
            //     var index = self.ids.indexOf(id);
            //     if (index > -1)
            //         self.ids.splice(index, 1)
            //     else
            //         self.ids.push(id)
            //     self.saveEntity.PublishPlatform = self.ids.sort().toString();
            //     self.hidePlatform = self.saveEntity.PublishPlatform;
            //     Vue.nextTick(() => {
            //         $("#hidePlatform").validate();
            //     })
            // }
            /**
           * 平台多选
           * @param value 选中的内容项
           */
            softtextcreate.prototype.btnAuxiliaryContent = function (value) {
                var self = softtextcreateself;
                self.saveEntity.PublishPlatform = commonFunction.getMultipleChoiceResult(self.saveEntity.PublishPlatform, value);
                if (self.saveEntity.PublishPlatform != ",") {
                    self.hidePlatform = self.saveEntity.PublishPlatform;
                }
                else {
                    self.hidePlatform = "";
                }
                Vue.nextTick(function () {
                    $("#hidePlatform").validate();
                });
            };
            /**
             * 是否选中
             * @param id
             * @returns
             */
            softtextcreate.prototype.isSelected = function (id) {
                var self = this;
                return self.ids.indexOf(id) > -1 ? true : false;
            };
            /**
             * 保存
             * @returns
             */
            softtextcreate.prototype.save = function () {
                var self = softtextcreateself;
                if (!$(".m-stuconbox").validate()) {
                    return false;
                }
                if (self.saveEntity.ArticleImage == "") {
                    Dialog.Alert("图片未上传！", -1);
                    return;
                }
                if (self.saveEntity.ArticleWorkContent == "") {
                    Dialog.Alert("软文作品未上传！", -1);
                    return;
                }
                self.saveEntity.ArticleWorkContent = "1";
                self.MarketDescribeRequest.ExperimentID = loginEntity.experimentID;
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateSoftMarketInfo/MarketDescribeRequest");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            softtextcreate.prototype.on_updateSoftMarketInfo = function (data) {
                var self = softtextcreateself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
                setTimeout(function () {
                    //返回软文创作与发布页面
                    self.action("/getSoftMarketInfoByUser/" + loginEntity.experimentID);
                }, 1000);
            };
            /**
             * 软文编辑
             */
            softtextcreate.prototype.articleEdit = function () {
                var self = softtextcreateself;
                window.open('tweetsadd.html' + "?tweetsID=" + self.tweetsId, '_blank');
            };
            /**
             * 软文预览
             */
            softtextcreate.prototype.articleSearch = function (type) {
                var self = softtextcreateself;
                self.showPreview = type;
            };
            /**
             * 软文删除
             */
            softtextcreate.prototype.articleDel = function () {
                var self = softtextcreateself;
                Dialog.Confirm("提示", 299, 150, "确定删除软文作品么？", "取消", "确定", function () { }, function () {
                    self.action("/deleteSoftMarketContent/" + self.tweetsId);
                }, 8);
            };
            /**
             * 删除回调
             * @param data
             */
            softtextcreate.prototype.on_deleteSoftMarketContent = function (data) {
                var self = softtextcreateself;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                    self.isUploadSucc = false;
                    self.saveEntity.ArticleWorkContent = "";
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), -1);
                    self.isUploadSucc = true;
                }
            };
            return softtextcreate;
        }(ap.core.page));
        article.softtextcreate = softtextcreate;
    })(article = allpasshve.article || (allpasshve.article = {}));
})(allpasshve || (allpasshve = {}));
var softtextcreateself = new allpasshve.article.softtextcreate("../workers/articlemarketingbll.js");
