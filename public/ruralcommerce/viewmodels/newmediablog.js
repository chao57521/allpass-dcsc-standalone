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
    var ruralcommerce;
    (function (ruralcommerce) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var newmediablog = /** @class */ (function (_super) {
            __extends(newmediablog, _super);
            function newmediablog(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.isSave = false;
                //判断是够过长
                _this.isLong = false;
                //统计录入字数
                _this.entryCount = 0;
                //发博 表情
                _this.isShowFace = false;
                //发博 图片
                _this.isShowPic = false;
                //图片  列表
                _this.piclist = [];
                //是否显示话题
                _this.isShowTopic = false;
                //话题列表
                _this.topiclist = [
                    { TopicName: "乡间味道" },
                    { TopicName: "乡间新农人" },
                    { TopicName: "三农达人汇" },
                    { TopicName: "我的妙招宝典" },
                    { TopicName: "农作物" },
                    { TopicName: "三农头条报" },
                    { TopicName: "公益助农" },
                    { TopicName: "乡村振兴" },
                    { TopicName: "乡间好声音" },
                    { TopicName: "微博三农" }
                ];
                //选择的话题列表
                _this.temptopic = [];
                _this.saveEntity = {
                    NewMediaBlogID: acbbTips.GetValue("EmptyGUID"),
                    BlogContent: "",
                    BlogImg: "",
                    ExperimentID: loginEntity.experimentID
                };
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            newmediablog.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.entryinfo = new ap.ui.widget.textarea("entryinfo");
                self.emoticon = new ap.ui.widget.emoticon("emoticon");
            };
            /*初始化静态数据*/
            newmediablog.prototype.renderData = function () {
                var self = newmediablogself;
                self.rightsidebar.taskSort = ap.common.commonenum.RuralTaskName.农产品新媒体营销;
                //点击空白处收起下拉框
                document.onmouseup = function (e) {
                    var div = document.getElementById("emoticonbox");
                    var x = e.clientX;
                    var y = e.clientY;
                    var divx1 = div.getBoundingClientRect().left;
                    var divy1 = div.getBoundingClientRect().top;
                    var divx2 = divx1 + div.offsetWidth;
                    var divy2 = divy1 + div.offsetHeight;
                    if (!(x >= divx1 && x <= divx2 && y >= divy1 && y <= divy2)) {
                        self.hideAllFace();
                        self.isShowFace = false;
                    }
                    if (self.isShowPic) {
                        var div = document.getElementById("picbox");
                        var x = e.clientX;
                        var y = e.clientY;
                        var divx1 = div.getBoundingClientRect().left;
                        var divy1 = div.getBoundingClientRect().top;
                        var divx2 = divx1 + div.offsetWidth;
                        var divy2 = divy1 + div.offsetHeight;
                        if (!(x >= divx1 && x <= divx2 && y >= divy1 && y <= divy2)) {
                            self.isShowPic = false;
                        }
                    }
                    if (self.isShowTopic) {
                        var div = document.getElementById("topicbox");
                        var x = e.clientX;
                        var y = e.clientY;
                        var divx1 = div.getBoundingClientRect().left;
                        var divy1 = div.getBoundingClientRect().top;
                        var divx2 = divx1 + div.offsetWidth;
                        var divy2 = divy1 + div.offsetHeight;
                        if (!(x >= divx1 && x <= divx2 && y >= divy1 && y <= divy2)) {
                            self.isShowTopic = false;
                        }
                    }
                };
                self.action("/getBlogInfo/" + loginEntity.experimentID);
                self.bindUpload("divCover", 0);
            };
            /**
            * 获取微博信息-回调
            * @param data
            */
            newmediablog.prototype.on_getBlogInfo = function (data) {
                var self = newmediablogself;
                if (data != null && data != "") {
                    self.saveEntity.BlogContent = data.BlogContent;
                    if (data.BlogImg != "") {
                        self.piclist = JSON.parse(data.BlogImg);
                    }
                }
            };
            /**
             * 初始化上传图片
             */
            newmediablog.prototype.bindUpload = function (id, type) {
                var self = this;
                var upload = new ap.utility.upload.UploadPackage();
                upload.uploadSpecImageCmp(id, "uploadImagemultiple.html", function (file, response, images) {
                    if (self.piclist.length < 9) {
                        self.piclist.push({ "picUrl": response.NewFileName });
                    }
                }, function () { }, null, function () { }, function () { });
            };
            /**
             * 删除图片
             * @param picindex
             */
            newmediablog.prototype.btnDelPic = function (picindex) {
                var self = newmediablogself;
                self.piclist.splice(picindex, 1);
            };
            /**
             * 查询结束回调函数
             * @param data
             */
            newmediablog.prototype.on_getStorePlanInfoByUser = function (data) {
                var self = newmediablogself;
            };
            /*页面js,css加载完成，相当于window.onload()*/
            newmediablog.prototype.initAtComplete = function () {
                var self = newmediablogself;
            };
            /*初始化动态数据*/
            newmediablog.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 发博显示表情
             */
            newmediablog.prototype.showMainFace = function () {
                var self = newmediablogself;
                self.hideAllFace();
                self.isShowPic = false;
                self.isShowTopic = false;
                self.isShowFace = !self.isShowFace;
            };
            /**
             * 隐藏所有表情
             */
            newmediablog.prototype.hideAllFace = function () {
                var self = newmediablogself;
                // for (var i = 0; i < self.blogslist.length; i++) {
                //     self.blogslist[i].IsShowFace = false;
                //     if (self.blogslist[i].CommentList.CommentItem != undefined) {
                //         for (var j = 0; j < self.blogslist[i].CommentList.CommentItem.length; j++) {
                //             self.blogslist[i].CommentList.CommentItem[j].IsShowFace = false;
                //             for (var k = 0; k < self.blogslist[i].CommentList.CommentItem[j].SubCommentList.SubCommentItem.length; k++) {
                //                 self.blogslist[i].CommentList.CommentItem[j].SubCommentList.SubCommentItem[k].IsShowFace = false;
                //             }
                //         }
                //     }
                // }
            };
            /**
             * 发博 点表情
             * @param text
             * @param name
             */
            newmediablog.prototype.clickMainEmoticon = function (text, name) {
                var self = newmediablogself;
                if ((self.saveEntity.BlogContent + '[' + text + ']').length > 500) {
                    return;
                }
                // self.saveEntity.BlogContent = self.saveEntity.BlogContent + '[' + text + ']';
                // self.countLength();
                var insertdom = document.getElementById("entryinfo");
                var insertText = '[' + text + ']';
                var postionInfo = commonFunction.insertAtPostion(insertdom, insertText);
                self.saveEntity.BlogContent = postionInfo.content;
                commonFunction.setMousePostion(insertdom, postionInfo.startPos + insertText.length);
                Vue.nextTick(function () {
                    self.countLength();
                });
            };
            /**
             * 计算长度
             */
            newmediablog.prototype.countLength = function () {
                var self = newmediablogself;
                self.entryCount = self.saveEntity.BlogContent.length;
                if (self.saveEntity.BlogContent.length > 140) {
                    self.isLong = true;
                }
                else {
                    self.isLong = false;
                }
            };
            /**
             * 发博  显示图片
             */
            newmediablog.prototype.showMainPic = function () {
                var self = newmediablogself;
                self.hideAllFace();
                self.isShowPic = !self.isShowPic;
                self.isShowTopic = false;
                self.isShowFace = false;
            };
            /**
             * 添加话题
             */
            newmediablog.prototype.addTopic = function () {
                var self = newmediablogself;
                var str = str || "在这里输入你想要说的话题";
                str = "#" + str + "#";
                var reg = new RegExp(str), oTextarea = document.getElementById("entryinfo"), oValue = oTextarea.value, val_index = 0, val_match, val_pos;
                if (reg.test(oValue)) {
                    val_match = oValue.match(reg);
                    val_index = val_match.index;
                }
                else {
                    val_pos = self.getTextPos(oTextarea);
                    val_index = val_pos.start;
                    self.rangeText(oTextarea, str, 0);
                }
                //  self.entryinfo.value = document.getElementById("entryinfo").value;
                self.saveEntity.BlogContent = document.getElementById("entryinfo").value;
            };
            /**
             * 光标的当前位置
             * @param obj
             */
            newmediablog.prototype.getTextPos = function (obj) {
                if (!obj || obj.offsetWidth == 0) {
                    return false;
                }
                var t = obj, start = 0, end = 0, value = '', range, range_all;
                value = t.value;
                if (typeof (t.selectionStart) == "number") {
                    start = t.selectionStart;
                    end = t.selectionEnd;
                }
                else if (document.selection && t.offsetWidth > 0) {
                    t.focus();
                    range = document.selection.createRange();
                    if (range.parentElement() == t) {
                        range_all = document.body.createTextRange();
                        range_all.moveToElementText(t);
                        for (start = 0; range_all.compareEndPoints("StartToStart", range) < 0; start++) {
                            range_all.moveStart('character', 1);
                        }
                        for (var i = 0; i <= start; i++) {
                            if (t.value.charAt(i) == '\n') {
                                start++;
                            }
                        }
                        range_all.moveToElementText(t);
                        for (end = 0; range_all.compareEndPoints('StartToEnd', range) < 0; end++) {
                            range_all.moveStart('character', 1);
                        }
                        for (var i = 0; i <= end; i++) {
                            if (t.value.charAt(i) == '\n') {
                                end++;
                            }
                        }
                    }
                }
                else {
                    start = value.length;
                    end = value.length;
                }
                return {
                    start: start,
                    end: end
                };
            };
            /**
             * 光标处替换的文本
             * @param obj
             * @param val
             * @param num
             */
            newmediablog.prototype.rangeText = function (obj, val, num) {
                var self = newmediablogself;
                if (!obj || obj.offsetWidth == 0) {
                    return false;
                }
                var t = obj, start = 0, end = 0, value = '', val_start = '', val_end = '', pos;
                var userAgent = navigator.userAgent.toLowerCase(), ie = /msie/.test(userAgent) && !/opera/.test(userAgent);
                if (ie && t.nodeName.toLocaleLowerCase() != 'textarea') {
                    t.value = val;
                    t.focus;
                    return;
                }
                value = t.value;
                pos = self.getTextPos(t);
                start = pos.start;
                end = pos.end;
                if (typeof num == 'number') {
                    start = start - num;
                }
                val_start = value.substring(0, start);
                val_end = value.substring(end);
                t.value = val_start + val + val_end;
                if (typeof num == 'number') {
                    end = end - num;
                }
                self.selectText(t, end + val.length, end + val.length);
            };
            /**
             * 光标定位到指定文本
             * @param obj
             * @param start
             * @param stop
             */
            newmediablog.prototype.selectText = function (obj, start, stop) {
                if (!obj || obj.offsetWidth == 0) {
                    return false;
                }
                var range;
                if (obj.setSelectionRange) {
                    obj.setSelectionRange(start, stop);
                }
                else {
                    range = obj.createTextRange();
                    range.collapse(true);
                    range.moveStart("character", start);
                    range.moveEnd("character", stop - start);
                    range.select();
                }
                obj.focus();
            };
            /**
             * 显示话题
             */
            newmediablog.prototype.showMainTopic = function () {
                var self = newmediablogself;
                self.hideAllFace();
                self.isShowTopic = !self.isShowTopic;
                self.isShowPic = false;
                self.isShowFace = false;
            };
            /**
             * 选择话题
             * @param tindex
             */
            newmediablog.prototype.selTopic = function (tindex) {
                //var self = weblogsindexself;
                //self.entryinfo.value = self.entryinfo.value + "#" + self.topiclist[tindex].TopicName + "#";
                var self = newmediablogself;
                var str = self.topiclist[tindex].TopicName;
                str = "#" + str + "#";
                var reg = new RegExp(str), oTextarea = document.getElementById("entryinfo"), oValue = oTextarea.value, val_index = 0, val_match, val_pos;
                if (reg.test(oValue)) {
                    val_match = oValue.match(reg);
                    val_index = val_match.index;
                }
                else {
                    val_pos = self.getTextPos(oTextarea);
                    val_index = val_pos.start;
                    self.rangeText(oTextarea, str, 0);
                }
                // self.entryinfo.value = document.getElementById("entryinfo").value;
                self.saveEntity.BlogContent = document.getElementById("entryinfo").value;
                self.temptopic.push({ TopicName: self.topiclist[tindex].TopicName });
                self.countLength();
                //self.selectText(oTextarea, val_index + 1, val_index + str.length - 1);
            };
            /**
             * 保存
             */
            newmediablog.prototype.btnSave = function () {
                var self = newmediablogself;
                if (self.piclist.length > 0) {
                    self.saveEntity.BlogImg = JSON.stringify(self.piclist);
                }
                if (self.saveEntity.BlogContent.trim() == "" && self.piclist.length <= 0) {
                    Dialog.Alert("请输入微博内容", 8);
                    return;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateBlogInfo/saveEntity");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            newmediablog.prototype.on_updateBlogInfo = function (data) {
                var self = newmediablogself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            return newmediablog;
        }(ap.core.page));
        ruralcommerce.newmediablog = newmediablog;
    })(ruralcommerce = allpasshve.ruralcommerce || (allpasshve.ruralcommerce = {}));
})(allpasshve || (allpasshve = {}));
var newmediablogself = new allpasshve.ruralcommerce.newmediablog("../workers/newmediabll.js");
