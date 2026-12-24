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
** 创建人: 崔学全
** 创建日期: 20220902
** 描 述: 网店推广
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var onlinestorepromo = /** @class */ (function (_super) {
            __extends(onlinestorepromo, _super);
            function onlinestorepromo(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.selKeyBox = [
                    { id: 1, title: "品牌词", isActive: false },
                    { id: 2, title: "核心词", isActive: false },
                    { id: 3, title: "属性词", isActive: false },
                    { id: 4, title: "营销词", isActive: false },
                    { id: 5, title: "其他词", isActive: false }
                ];
                _this.isDown = false;
                _this.basicInfo = {
                    imageTitle: "",
                    GoodsInfo: [],
                    keywords: [],
                };
                _this.SpecText = [];
                _this.SpecTextValue = [];
                _this.isSave = false;
                _this.newKeywords = [];
                _this.brandList = [];
                _this.keyList = [];
                _this.attrList = [];
                _this.promoList = [];
                _this.otherList = [];
                _this.OrgWord = "";
                _this.isOrgTitleShow = false;
                _this.isLoadingShow = false; //loading
                _this.geneBtnText = "生成商品标题";
                _this.isFold = false;
                //图片优化
                _this.picList = [{ imgurl: "" }, { imgurl: "" }, { imgurl: "" }, { imgurl: "" }, { imgurl: "" }];
                //http://192.168.0.169:21180/allpasshve//image/onlinepromotion/shiping2/
                //图片路径
                //private imgurl: any = acbbBasicConfig.GetPluginValueVideo("imgread");
                _this.imgurl = commonFunction.getOss_base_file_url();
                //保存实体
                _this.saveEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    BrandWord: "",
                    CoreWord: "",
                    AttributeWord: "",
                    MarketingWord: "",
                    OtherWord: "",
                    BrandWordDesc: "",
                    CoreWordDesc: "",
                    AttributeWordDesc: "",
                    MarketingWordDesc: "",
                    OtherWordDesc: "",
                    picList: ""
                };
                /* 查询条件 */
                _this.seachEntity = {
                    TaskDataID: loginEntity.taskDataID,
                    ExperimentID: loginEntity.experimentID,
                };
                /* 图片列表 */
                _this.MaterialList = "";
                _this.type = new ap.scripts.common.acbbcommon().getQueryString("type");
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            onlinestorepromo.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            onlinestorepromo.prototype.renderData = function () {
                var self = onlinestorepromoself;
                self.rightsidebar.taskSort = ap.common.commonenum.OnlinepromotionTaskName.商品标题与图片优化;
                self.action("/getBasicOnlinePromotionInfo/seachEntity");
            };
            /**
             * 获取基础数据回调
             * @param data
             */
            onlinestorepromo.prototype.on_getBasicOnlinePromotionInfo = function (data) {
                var self = onlinestorepromoself;
                if (data.Table.length > 0) {
                    var data1 = data.Table[0];
                    self.basicInfo.keywords = JSON.parse(data1.KeyWordsClassify);
                    self.basicInfo.GoodsInfo = JSON.parse(data1.GoodsInfo);
                    // self.SpecText = self.basicInfo.GoodsInfo[10].value.split("；")
                    // self.SpecTextValue = [];
                    // self.SpecText.forEach((item, index) => {
                    //     if (index != self.SpecText.length - 1) {
                    //         item += '；';
                    //     }
                    //     self.SpecTextValue.push(item)
                    // })
                    self.basicInfo.imageTitle = data1.ImageTitle;
                    self.MaterialList = data1.MaterialList || "";
                }
                var res = [];
                if (data.Table1.length > 0) {
                    var data2 = data.Table1[0];
                    self.saveEntity.BrandWordDesc = data2.BrandWordDesc == null ? "" : data2.BrandWordDesc;
                    self.saveEntity.CoreWordDesc = data2.CoreWordDesc == null ? "" : data2.CoreWordDesc;
                    self.saveEntity.AttributeWordDesc = data2.AttributeWordDesc == null ? "" : data2.AttributeWordDesc;
                    self.saveEntity.MarketingWordDesc = data2.MarketingWordDesc == null ? "" : data2.MarketingWordDesc;
                    self.saveEntity.OtherWordDesc = data2.OtherWordDesc == null ? "" : data2.OtherWordDesc;
                    self.OrgWord = self.cutByte((self.saveEntity.BrandWordDesc + self.saveEntity.CoreWordDesc + self.saveEntity.AttributeWordDesc
                        + self.saveEntity.MarketingWordDesc + self.saveEntity.OtherWordDesc), 60);
                    //self.isOrgTitleShow = self.OrgWord != '' ? true : false;
                    if (self.OrgWord != "") {
                        self.geneBtnText = "重新生成";
                    }
                    self.brandList = (data2.BrandWord != '' && data2.BrandWord != null) ? JSON.parse(data2.BrandWord) : [];
                    self.keyList = (data2.CoreWord != '' && data2.CoreWord != null) ? JSON.parse(data2.CoreWord) : [];
                    self.attrList = (data2.AttributeWord != '' && data2.AttributeWord != null) ? JSON.parse(data2.AttributeWord) : [];
                    self.promoList = (data2.MarketingWord != '' && data2.MarketingWord != null) ? JSON.parse(data2.MarketingWord) : [];
                    self.otherList = (data2.OtherWord != '' && data2.OtherWord != null) ? JSON.parse(data2.OtherWord) : [];
                    if (data2.picList != null && data2.picList != '') {
                        self.picList.forEach(function (item, index) {
                            item.imgurl = data2.picList.split(',')[index];
                        });
                    }
                    self.brandList.forEach(function (ele) {
                        res.push(ele.id);
                    });
                    self.keyList.forEach(function (ele) {
                        res.push(ele.id);
                    });
                    self.attrList.forEach(function (ele) {
                        res.push(ele.id);
                    });
                    self.promoList.forEach(function (ele) {
                        res.push(ele.id);
                    });
                    self.otherList.forEach(function (ele) {
                        res.push(ele.id);
                    });
                }
                self.newKeywords = self.basicInfo.keywords;
                if (res.length > 0) {
                    if (self.basicInfo.keywords.length > 0) {
                        res.forEach(function (p) { var __hit = self.newKeywords.filter(function (item) { return item.id == p; })[0]; if (__hit) { __hit.isActive = true; } });
                        self.newKeywords = self.newKeywords.filter(function (p) { return p.isActive == false; });
                    }
                }
                //随机排序
                if (self.newKeywords.length > 0) {
                    var arr_1 = commonFunction.selectRandom(self.newKeywords.length, 0, self.newKeywords.length);
                    self.newKeywords.forEach(function (ele, index) {
                        ele.sortID = arr_1[index];
                    });
                    self.newKeywords = self.newKeywords.sort(function (a, b) {
                        return a.sortID - b.sortID;
                    });
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            onlinestorepromo.prototype.initAtComplete = function () {
                var self = onlinestorepromoself;
            };
            /*初始化动态数据*/
            onlinestorepromo.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 绑定商品信息属性
             * @param value
             * @param index
             */
            onlinestorepromo.prototype.bindProductInfo = function (value, index) {
                var self = this;
                if ((index + 1) == self.basicInfo.GoodsInfo.length) {
                    return value.replace(new RegExp("；", "gm"), "；<br/>");
                }
                else {
                    return value;
                }
            };
            /**
             * 选择关键词
             * @param index
             */
            onlinestorepromo.prototype.selKeywords = function (index) {
                var self = this;
                self.newKeywords[index].isActive = !self.newKeywords[index].isActive;
                var filter = self.newKeywords.filter(function (p) { return p.isActive == true; });
                if (filter != null && filter.length > 0) {
                    self.isDown = true;
                }
                else {
                    self.isDown = false;
                }
            };
            /**
             * 保存关键词
             * @param index
             * @param data
             */
            onlinestorepromo.prototype.saveAttr = function (index, data) {
                var self = this;
                if (index == 0) {
                    data.forEach(function (item) {
                        self.brandList.push(item);
                    });
                }
                else if (index == 1) {
                    data.forEach(function (item) {
                        self.keyList.push(item);
                    });
                }
                else if (index == 2) {
                    data.forEach(function (item) {
                        self.attrList.push(item);
                    });
                }
                else if (index == 3) {
                    data.forEach(function (item) {
                        self.promoList.push(item);
                    });
                }
                else if (index == 4) {
                    data.forEach(function (item) {
                        self.otherList.push(item);
                    });
                }
            };
            /**
            * 选择品牌词语
            * @param index
            */
            onlinestorepromo.prototype.selBrand = function (index) {
                var self = this;
                self.brandList[index].isActive = !self.brandList[index].isActive;
                var filter = self.brandList.filter(function (p) { return p.isActive == false; });
                if (filter.length > 0) {
                    self.selKeyBox[0].isActive = true;
                }
                else {
                    self.selKeyBox[0].isActive = false;
                }
            };
            /**
            * 选择核心词
            * @param index
            */
            onlinestorepromo.prototype.selKey = function (index) {
                var self = this;
                self.keyList[index].isActive = !self.keyList[index].isActive;
                var filter = self.keyList.filter(function (p) { return p.isActive == false; });
                if (filter.length > 0) {
                    self.selKeyBox[1].isActive = true;
                }
                else {
                    self.selKeyBox[1].isActive = false;
                }
            };
            /**
            * 选择属性词
            * @param index
            */
            onlinestorepromo.prototype.selAttr = function (index) {
                var self = this;
                self.attrList[index].isActive = !self.attrList[index].isActive;
                var filter = self.attrList.filter(function (p) { return p.isActive == false; });
                if (filter.length > 0) {
                    self.selKeyBox[2].isActive = true;
                }
                else {
                    self.selKeyBox[2].isActive = false;
                }
            };
            /**
            * 选择营销词
            * @param index
            */
            onlinestorepromo.prototype.selPromo = function (index) {
                var self = this;
                self.promoList[index].isActive = !self.promoList[index].isActive;
                var filter = self.promoList.filter(function (p) { return p.isActive == false; });
                if (filter.length > 0) {
                    self.selKeyBox[3].isActive = true;
                }
                else {
                    self.selKeyBox[3].isActive = false;
                }
            };
            /**
            * 选择其他词
            * @param index
            */
            onlinestorepromo.prototype.selOther = function (index) {
                var self = this;
                self.otherList[index].isActive = !self.otherList[index].isActive;
                var filter = self.otherList.filter(function (p) { return p.isActive == false; });
                if (filter.length > 0) {
                    self.selKeyBox[4].isActive = true;
                }
                else {
                    self.selKeyBox[4].isActive = false;
                }
            };
            /**
            * 上移
            * @param index
            */
            onlinestorepromo.prototype.upClick = function (index) {
                var self = this;
                self.selKeyBox.forEach(function (ele) {
                    self.MoveUp(ele);
                });
                self.saveKeyWords();
            };
            /**
             * 上移
             * @param ele 关键词种类
             */
            onlinestorepromo.prototype.MoveUp = function (ele) {
                var self = this;
                var data = "";
                if (ele.id == 1) {
                    data = 'brandList';
                }
                else if (ele.id == 2) {
                    data = 'keyList';
                }
                else if (ele.id == 3) {
                    data = 'attrList';
                }
                else if (ele.id == 4) {
                    data = 'promoList';
                }
                else if (ele.id == 5) {
                    data = 'otherList';
                }
                var filter = eval('self.' + data);
                if (filter.length > 0) {
                    for (var i = 0; i < filter.length; i++) {
                        if (!filter[i].isActive) {
                            self.newKeywords.push(filter[i]);
                            eval('self.' + data).splice(i--, 1);
                        }
                    }
                    ele.isActive = false;
                }
            };
            /**
             * 下移
             * @param index
             */
            onlinestorepromo.prototype.downlick = function (index) {
                var self = this;
                var filter = self.newKeywords.filter(function (p) { return p.isActive == true; });
                self.newKeywords = self.newKeywords.filter(function (p) { return p.isActive == false; });
                if (filter != null && filter.length > 0) {
                    self.saveAttr(index, filter);
                }
                self.isDown = false;
                self.saveKeyWords();
            };
            //简单计算字节长度
            onlinestorepromo.prototype.getBlength = function (str) {
                for (var i = str.length, n = 0; i--;) {
                    n += str.charCodeAt(i) > 255 ? 2 : 1;
                }
                return n;
            };
            //按指定字节截取字符串
            onlinestorepromo.prototype.cutByte = function (str, len1) {
                var len = +len1;
                function n2(a) { var n = a / 2 | 0; return (n > 0 ? n : 1); } //用于二分法查找
                if (!(str + "").length || !len || len <= 0) {
                    return "";
                }
                if (this.getBlength(str) <= len) {
                    return str;
                } //整个函数中最耗时的一个判断,欢迎优化
                var lenS = len, _lenS = 0, _strl = 0;
                while (_strl <= lenS) {
                    var _lenS1 = n2(lenS - _strl);
                    _strl += this.getBlength(str.substr(_lenS, _lenS1));
                    _lenS += _lenS1;
                }
                return str.substr(0, _lenS - 1);
            };
            /**
             * 生成标题
             */
            onlinestorepromo.prototype.geneTitle = function () {
                var self = this;
                self.OrgWord = self.cutByte((self.saveEntity.BrandWordDesc == null ? "" : self.saveEntity.BrandWordDesc) + (self.saveEntity.CoreWordDesc == null ? "" : self.saveEntity.CoreWordDesc) + (self.saveEntity.AttributeWordDesc == null ? "" : self.saveEntity.AttributeWordDesc) + (self.saveEntity.MarketingWordDesc == null ? "" : self.saveEntity.MarketingWordDesc) + (self.saveEntity.OtherWordDesc == null ? "" : self.saveEntity.OtherWordDesc), 60);
                if (self.OrgWord.length != 0) {
                    self.geneBtnText = "重新生成";
                }
                else {
                    Dialog.Alert("请输入关键词！", 8);
                }
                self.action("/updateOnlinePromotionTitleCombo/saveEntity");
            };
            /**
             * 选择封面图
             * @param index
             */
            onlinestorepromo.prototype.selCover = function (index) {
                Dialog.Iframe("主图素材", 1200, 600, 'material.html?type=' + index);
            };
            /**
             * 图片列表赋值
             * @param index
             * @param data
             */
            onlinestorepromo.prototype.saveCover = function (index, data) {
                var self = this;
                self.picList[index].imgurl = data.trim();
            };
            /**
             * 删除封面
             * @param index
             */
            onlinestorepromo.prototype.delCover = function (index) {
                var self = this;
                self.picList[index].imgurl = '';
            };
            /**
             * 商品信息展开
             */
            onlinestorepromo.prototype.toggleClick = function () {
                var self = onlinestorepromoself;
                self.isFold = !self.isFold;
            };
            onlinestorepromo.prototype.saveKeyWords = function () {
                var self = onlinestorepromoself;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.brandList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.keyList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.attrList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.promoList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.otherList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.saveEntity.BrandWord = JSON.stringify(self.brandList);
                self.saveEntity.CoreWord = JSON.stringify(self.keyList);
                self.saveEntity.AttributeWord = JSON.stringify(self.attrList);
                self.saveEntity.MarketingWord = JSON.stringify(self.promoList);
                self.saveEntity.OtherWord = JSON.stringify(self.otherList);
                self.saveEntity.picList = "";
                self.action("/updateOnlinePromotionKeyWords/saveEntity");
            };
            /**
             * 关键词保存回调
             * @param data
             */
            onlinestorepromo.prototype.on_updateOnlinePromotionKeyWords = function (data) {
                var self = onlinestorepromoself;
                self.saveMessage(data);
                self.selKeyBox.forEach(function (item) {
                    item.isActive = false;
                });
            };
            /**
             * 标题保存回调
             * @param data
             */
            onlinestorepromo.prototype.on_updateOnlinePromotionTitleCombo = function (data) {
                var self = onlinestorepromoself;
                self.saveMessage(data);
            };
            /**
             * 保存信息提示
             * @param data
             */
            onlinestorepromo.prototype.saveMessage = function (data) {
                var self = this;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 保存事件
             * @returns
             */
            onlinestorepromo.prototype.save = function () {
                var self = onlinestorepromoself;
                if (self.isSave) {
                    return;
                }
                // if (self.brandList.length == 0 && self.brandList.length == 0 && self.brandList.length == 0
                //     && self.brandList.length == 0 && self.brandList.length == 0) {
                //     return Dialog.Alert("请将关键词进行分类！", -1);
                // }
                // if (self.OrgWord == "") {
                //     return Dialog.Alert("请生成商品标题！", -1);
                // }
                var picLists = '';
                for (var i in self.picList) {
                    picLists += self.picList[i].imgurl + ',';
                }
                picLists = picLists.slice(0, -1);
                if (picLists == ",,,,") {
                    //return Dialog.Alert("请上传主图！", -1);
                }
                self.isSave = true;
                self.brandList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.keyList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.attrList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.promoList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.otherList.forEach(function (ele) {
                    ele.isActive = true;
                });
                self.saveEntity.BrandWord = JSON.stringify(self.brandList);
                self.saveEntity.CoreWord = JSON.stringify(self.keyList);
                self.saveEntity.AttributeWord = JSON.stringify(self.attrList);
                self.saveEntity.MarketingWord = JSON.stringify(self.promoList);
                self.saveEntity.OtherWord = JSON.stringify(self.otherList);
                self.saveEntity.picList = picLists;
                self.action("/updatetOnlinePromotionInfo/saveEntity");
            };
            /**
             * 更新回调
             * @param data
             */
            onlinestorepromo.prototype.on_updatetOnlinePromotionInfo = function (data) {
                var self = this;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
                setTimeout(function () {
                    self.action("/getBasicOnlinePromotionInfo/seachEntity");
                }, 1000);
            };
            return onlinestorepromo;
        }(ap.core.page));
        onlinestore.onlinestorepromo = onlinestorepromo;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var onlinestorepromoself = new AllpassHVE.onlinestore.onlinestorepromo("../workers/onlinepromotionbll.js");
