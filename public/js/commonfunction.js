/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 刘淑
** 创建日期: 2016年12月19日 09时18分
** 描 述: 公共方法类q
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var common;
    (function (common) {
        var comfunction;
        (function (comfunction) {
            var commonfunction = /** @class */ (function () {
                function commonfunction() {
                }
                /**
                 * 绑定左侧导航
                 * @param userType
                 */
                commonfunction.prototype.getMenu = function (userType) {
                    var options = [];
                    //管理员
                    if (userType == ap.common.commonenum.UserType.管理员) {
                        if (acbbBasicConfig.isallmodule) {
                            options = [
                                { href: '../../admin/views/usermanage.html', text: '用户管理', enumvalue: 1 },
                                { href: '../../admin/views/taskmanage.html', text: '任务管理', enumvalue: 2 },
                                { href: '../../admin/views/copyrightmanage.html', text: '系统设置', enumvalue: 3 },
                                { href: '../../admin/views/accountmanage.html', text: '账号管理', enumvalue: 4 },
                                { href: '../../admin/views/practicerecords.html', text: '学习记录', enumvalue: 7 },
                            ];
                        }
                        else {
                            options = [
                                { href: '../../admin/views/usermanage.html', text: '用户管理', enumvalue: 1 },
                                //{ href: '../../admin/views/taskmanage.html', text: '任务查看', enumvalue: 2 },
                                { href: '../../admin/views/copyrightmanage.html', text: '系统设置', enumvalue: 3 },
                                { href: '../../admin/views/accountmanage.html', text: '账号管理', enumvalue: 4 },
                                { href: '../../admin/views/practicerecords.html', text: '学习记录', enumvalue: 7 }
                            ];
                        }
                    }
                    //教师 
                    if (userType == ap.common.commonenum.UserType.教师) {
                        if (acbbBasicConfig.isallmodule) {
                            options = [
                                { href: '../../teacher/views/classmanage.html', text: '班级管理', enumvalue: 1 },
                                { href: '../../teacher/views/testplan.html', text: '实验管理', enumvalue: 2 },
                                { href: '../../teacher/views/scoremanage.html', text: '成绩管理', enumvalue: 3 },
                                //  { href: '../../teacher/views/skillreportlist.html', text: '技能报告', enumvalue: 4 },
                                { href: '../../teacher/views/taskmanage.html', text: '任务查看', enumvalue: 5 },
                                { href: '../../teacher/views/accountmanage.html', text: '账号管理', enumvalue: 6 },
                                { href: '../../admin/views/practicerecords.html', text: '学习记录', enumvalue: 7 }
                            ];
                        }
                        else
                            options = [
                                { href: '../../teacher/views/classmanage.html', text: '班级管理', enumvalue: 1 },
                                { href: '../../teacher/views/testplan.html', text: '实验管理', enumvalue: 2 },
                                { href: '../../teacher/views/scoremanage.html', text: '成绩管理', enumvalue: 3 },
                                // { href: '../../teacher/views/skillreportlist.html', text: '技能报告', enumvalue: 4 },
                                //{ href: '../../teacher/views/taskmanage.html', text: '任务查看', enumvalue: 5 },
                                { href: '../../teacher/views/accountmanage.html', text: '账号管理', enumvalue: 6 },
                                { href: '../../admin/views/practicerecords.html', text: '学习记录', enumvalue: 7 }
                            ];
                        // options = [
                        //     { href: '../../teacher/views/testmanage.html', text: '考试管理'},
                        //     { href: '../../teacher/views/studentmanage.html', text: '考生管理'},
                        //     { href: '../../teacher/views/taskview.html', text: '任务查看'}
                        // ];
                    }
                    return options;
                };
                commonfunction.prototype.getRuralMenu = function () {
                    var options = [
                        { href: '../../ruralcommerce/views/shopset.html', text: '店铺设置', classname: "icon-dianpu" },
                        {
                            href: '', text: '商品管理', classname: "icon-shangpin",
                            childoptions: [
                                { href: '../../ruralcommerce/views/productclassfy.html', text: '商品分类' },
                                { href: '../../ruralcommerce/views/productlist.html', text: '商品列表' }
                            ]
                        },
                        { href: '../../ruralcommerce/views/shopdecoration.html', text: '店铺装修', classname: "icon-zhuangxiu" },
                        {
                            href: '', text: '营销管理', classname: "icon-huodongyingxiao",
                            childoptions: [
                                { href: '../../ruralcommerce/views/basicpromo.html', text: '基础促销' },
                                { href: '../../ruralcommerce/views/creativemarket.html', text: '创意营销' },
                                { href: '../../ruralcommerce/views/livelist.html', text: '直播推广' },
                            ]
                        },
                        {
                            href: '', text: '订单管理', classname: "icon-6",
                            childoptions: [
                                { href: '../../ruralcommerce/views/orderlist.html', text: '订单发货' },
                                { href: '../../ruralcommerce/views/orderaftersale.html', text: '售后订单' }
                            ]
                        },
                        { href: '../../ruralcommerce/views/datacenter.html', text: '数据中心', classname: "icon-shuju", }
                    ];
                    return options;
                };
                commonfunction.prototype.getCrossStoreMenu = function () {
                    var options = options = [
                        { href: '../../crossstore/views/shopset.html', text: '店铺设置', classname: "icon-dianpu" },
                        {
                            href: '', text: '商品管理', classname: "icon-shangpin",
                            childoptions: [
                                { href: '../../crossstore/views/productpublish.html?type=1', text: '商品发布' },
                                { href: '../../crossstore/views/productmainten.html', text: '商品维护' },
                            ]
                        },
                        {
                            href: '', text: '营销管理', classname: "icon-huodongyingxiao",
                            childoptions: [
                                { href: '../../crossstore/views/platactivity.html', text: '平台活动' },
                                { href: '../../crossstore/views/shopactivity.html', text: '店铺活动' },
                                { href: '../../crossstore/views/shopmarketing.html', text: '店铺营销' },
                            ]
                        },
                        { href: '../../crossstore/views/ordermanage.html', text: '订单管理', classname: "icon-shuju" },
                        {
                            href: '', text: '评价管理', classname: "icon-6",
                            childoptions: [
                                { href: '../../crossstore/views/feedback.html', text: 'Feedback' },
                                { href: '../../crossstore/views/reviews.html', text: 'Reviews' }
                            ]
                        },
                    ];
                    return options;
                };
                commonfunction.prototype.GetLogisticWarehouseMenu = function () {
                    var options = [
                        {
                            href: '', text: '仓库管理系统', classname: "icon-cangku",
                            childoptions: [
                                { href: '../../logistics/views/devicemanage.html', text: '设备管理', classname: "" },
                                { href: '../../logistics/views/warehousingmanage.html', text: '入库管理', classname: "" },
                                { href: '../../logistics/views/inventoryplanning.html', text: '仓储规划', classname: "" },
                                { href: '../../logistics/views/inventorywaring.html', text: '库存预警', classname: "" }
                            ]
                        }
                    ];
                    return options;
                };
                commonfunction.prototype.GetLogisticOrderMenu = function () {
                    var options = options = [
                        {
                            href: '', text: '订单管理系统', classname: "icon-dingdan",
                            childoptions: [
                                { href: '../../logistics/views/cooplogismanage.html', text: '合作物流管理', classname: "" },
                                { href: '../../logistics/views/deliverylogismanage.html', text: '发货物流管理', classname: "" },
                                { href: '../../logistics/views/reverselogismanage.html', text: '逆向物流管理', classname: "" }
                            ]
                        }
                    ];
                    return options;
                };
                commonfunction.prototype.GetLogisticExpressMenu = function () {
                    var options = [
                        {
                            href: '', text: '快递管理系统', classname: "icon-fahuo",
                            childoptions: [
                                { href: '../../logistics/views/expresspickup.html', text: '快递取件', classname: "" },
                                { href: '../../logistics/views/expressdistribute.html', text: '快递集散', classname: "" },
                                { href: '../../logistics/views/transplanning.html', text: '运输规划', classname: "" }
                            ]
                        }
                    ];
                    return options;
                };
                /**
                 * 绑定学生端任务导航
                 * @param module 模块
                 */
                commonfunction.prototype.getStudentTaskMenu = function () {
                    var options = [
                        { skillMoudule: 1, href: ["commoditydescribe/views/templatedesign.html"] },
                        { skillMoudule: 2, href: ["softmarket/views/articlemarketing.html"] },
                        { skillMoudule: 3, href: ["onlinepromotion/views/onlinestorepromo.html", "onlinepromotion/views/promoplanandunit.html"] },
                        //{ skillMoudule: 4, href: ["customer/views/autoreplay.html", "customer/views/consultreplay.html", "customer/views/dealorder.html"] },
                        { skillMoudule: 4, href: ["customer/views/customerclassfy.html", "customer/views/consultreplay.html", "customer/views/dealorder.html"] },
                        { skillMoudule: 5, href: ["newmedia/views/prodrelease.html"] },
                        { skillMoudule: 6, href: ["livebroadcast/views/liveplan.html"] },
                        { skillMoudule: 7, href: ["marketplan/views/marketanalysis.html"] },
                        { skillMoudule: 8, href: ["videoplan/views/contentplan.html"] },
                        { skillMoudule: 9, href: ["ruralcommerce/views/selection.html", "ruralcommerce/views/shopset.html", "ruralcommerce/views/newmedia.html"] },
                        { skillMoudule: 10, href: ["crossstore/views/selection.html", "crossstore/views/shopset.html"] },
                        { skillMoudule: 11, href: ["logistics/views/logisticsmain.html"] },
                        { skillMoudule: 12, href: ["live/views/liveplan.html"] }
                    ];
                    return options;
                };
                /*绑定学生端左侧导航菜单 type:实验模块（微信、微博、社群），当前选中项,默认从1开始*/
                commonfunction.prototype.getStudentBar = function (menu, module, subindex) {
                    var options = commonFunction.getStuMenu(module);
                    menu.options = options;
                    menu.model = module;
                    menu.defaultSubOption = subindex;
                };
                /**
                 * oss图片文件地址
                 */
                commonfunction.prototype.getOss_base_file_url = function () {
                    return acbbBasicConfig.filebase_Url + ap.common.commonenum.DownAndUpload.jpgurl + "/";
                };
                /**
                 * oss视频文件地址
                 */
                commonfunction.prototype.getOss_base_video_file_url = function () {
                    return acbbBasicConfig.filebase_Url + ap.common.commonenum.DownAndUpload.videourl + "/";
                };
                /**
                 * 获取视频完整封面地址
                 */
                commonfunction.prototype.getOss_base_videoCover_file_url = function (videoFileName) {
                    var isOnline = acbbBasicConfig.isonline;
                    if (isOnline) {
                        return this.getOss_base_video_file_url() + videoFileName + "?x-oss-process=video/snapshot,t_1000,m_fast";
                    }
                    else {
                        return this.getOss_base_video_file_url() + videoFileName.replace('.mp4', '.png');
                    }
                };
                //oss音频文件地址
                commonfunction.prototype.getOss_base_voice_file_url = function () {
                    return acbbBasicConfig.filebase_Url + ap.common.commonenum.DownAndUpload.voiceurl + "/";
                };
                //文件下载地址
                commonfunction.prototype.getOss_base_office_file_url = function () {
                    return acbbBasicConfig.filebase_Url + ap.common.commonenum.DownAndUpload.officeurl + "/";
                };
                /**
                 * 监控消息
                 * @param experimentID 实验编号
                 * @param studentID 学生编号
                 * @param callbackfunc 监控回调
                 */
                commonfunction.prototype.monitoringMessage = function (experimentID, userID, callbackfunc) {
                    if (typeof EventSource != "undefined") {
                        var source = new EventSource(location.protocol + "//" + acbbBasicConfig.webapi_IP + "/api/video/GetVideoState?userID=" + userID + "&experimentID=" + experimentID, { headers: { 'Cache-Control': 'no-store' } });
                        source.onopen = function (e) {
                        };
                        source.onmessage = function (e) {
                            var chatMessage = eval("(" + e.data + ")");
                            callbackfunc(chatMessage);
                        };
                        //e.data在onerror事件里是undefined
                        source.onerror = function (e) {
                            // document.getElementById("result").innerHTML += "onerror" + "<br/>";
                        };
                    }
                    else {
                        console.log("不支持您的浏览器");
                    }
                };
                /*在光标指定位置插入文本、表情等等:insertdom：需要插入的文本框对象，insertText：新插入的内容*/
                commonfunction.prototype.insertAtPostion = function (insertdom, insertText) {
                    var postionInfo = { content: "", startPos: 0 };
                    if (insertdom.selectionStart || insertdom.selectionStart == '0') {
                        var startPos = insertdom.selectionStart;
                        var endPos = insertdom.selectionEnd;
                        postionInfo.startPos = startPos;
                        // 保存滚动条
                        var restoreTop = insertdom.scrollTop;
                        // insertdom.value = insertdom.value.substring(0, startPos) + insertText + insertdom.value.substring(endPos, insertdom.value.length);
                        postionInfo.content = insertdom.value.substring(0, startPos) + insertText + insertdom.value.substring(endPos, insertdom.value.length);
                        if (restoreTop > 0) {
                            insertdom.scrollTop = restoreTop;
                        }
                        return postionInfo;
                    }
                    else {
                        postionInfo.content = insertdom.value += insertText;
                        insertdom.focus();
                        return postionInfo;
                    }
                };
                /*移动光标的位置放到新插入文本的后面 */
                commonfunction.prototype.setMousePostion = function (insertdom, postion) {
                    Vue.nextTick(function () {
                        insertdom.focus();
                        insertdom.selectionStart = postion;
                        insertdom.selectionEnd = postion;
                    });
                };
                /**
                * 删除所有layer标签
                */
                commonfunction.prototype.removeAllDomTips = function () {
                    var tips = document.querySelectorAll(".layui-layer-tips");
                    for (var i = 0; i < tips.length; i++) {
                        var domid = tips[i].id;
                        var dom = document.querySelector("*[layid='" + domid + "']");
                        dom.setAttribute("layid", "");
                        dom.setAttribute("layMsg", "");
                        tips[i].parentNode.removeChild(tips[i]);
                    }
                };
                /**
                 * 根据ID删除div内tips
                 * @param id div的id
                 */
                commonfunction.prototype.removeDomTips = function (id) {
                    var dom = document.getElementById(id);
                    dom.setAttribute("layid", "");
                    dom.setAttribute("layMsg", "");
                    dom.parentNode.removeChild(dom);
                };
                /**
                 * 删除文本框/下拉框对应的tips
                 * @param id 文本框/下拉框id
                 */
                commonfunction.prototype.removeDomTipsByID = function (id) {
                    var dom = document.getElementById(id);
                    if (dom.getAttribute("layid")) {
                        this.removeDomTips(dom.getAttribute("layid"));
                        dom.removeAttribute("layid");
                    }
                };
                /**
                 * 根据ID删除所有layer标签
                 * @param id
                 * @param type
                 */
                commonfunction.prototype.removeAllDomTipsByID = function (id, type) {
                    var dom;
                    if (type == 1) {
                        dom = document.getElementById(id).querySelectorAll("input");
                    }
                    else if (type == 2) {
                        dom = document.getElementById(id).querySelectorAll("textarea");
                    }
                    for (var i = 0; i < dom.length; i++) {
                        var layid = dom[i].getAttribute("layid");
                        if (layid != null && layid != "") {
                            dom[i].setAttribute("layid", "");
                            dom[i].setAttribute("layMsg", "");
                            $("#" + layid).remove();
                        }
                    }
                };
                /**
                 * 根据ID删除输入框tips
                 * @param id input文本框id
                 */
                commonfunction.prototype.removeInputTipsByID = function (id) {
                    var dom = document.getElementById(id);
                    if (dom != null) {
                        var layid = dom.getAttribute("layid");
                        if (layid != null && layid != "") {
                            dom.setAttribute("layid", "");
                            dom.setAttribute("layMsg", "");
                            $("#" + layid).remove();
                        }
                    }
                };
                /**
                * 枚举类型转换成数组
                * @param enumArray 枚举
                * @param isempty 自定义文本
                * @param num 自定义文本值
                */
                commonfunction.prototype.enumArrayValue = function (enumArray, isempty, num) {
                    var dataSource = [];
                    if (isempty != '') {
                        dataSource.push({ key: num, value: isempty });
                    }
                    for (var p in enumArray) {
                        if (typeof (enumArray[p]) == 'string') {
                            dataSource.push({ key: parseInt(p), value: enumArray[p] });
                        }
                        else {
                            break;
                        }
                    }
                    return dataSource;
                };
                /**
                 * 枚举类型转换为下拉框选项
                 * @param enumArray 枚举
                 * @param isempty 空选项文本
                 * @returns 下拉框选项
                 */
                commonfunction.prototype.enumToOptions = function (enumArray, isempty) {
                    var dataSource = [];
                    if (isempty != '') {
                        dataSource.push({ value: '0', text: isempty });
                    }
                    for (var p in enumArray) {
                        if (typeof (enumArray[p]) == 'string') {
                            dataSource.push({ value: p, text: enumArray[p] });
                        }
                        else {
                            break;
                        }
                    }
                    return dataSource;
                };
                /**
                 * 转换日期格式 ：精确到分2015-10-10 22:22:22
                 * @param str 时间
                 */
                commonfunction.prototype.dateReplyAll = function (str) {
                    var date = this.dateparse(str);
                    var result = date.getFullYear() + "-" + (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-" + (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " " + (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
                    return result;
                };
                /**
                 * 下载
                 * @param url 地址
                 * @param strFileName 文件名
                 */
                commonfunction.prototype.downloadfile = function (url, strFileName) {
                    var strMimeType = this.getFileType(url);
                    var xmlHttp = null;
                    if (window.ActiveXObject) {
                        // IE6, IE5 浏览器执行代码
                        xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
                    }
                    else if (window.XMLHttpRequest) {
                        // IE7+, Firefox, Chrome, Opera, Safari 浏览器执行代码
                        xmlHttp = new XMLHttpRequest();
                    }
                    //2.如果实例化成功，就调用open（）方法：
                    if (xmlHttp != null) {
                        xmlHttp.open("get", url, true);
                        xmlHttp.responseType = 'blob'; //关键
                        xmlHttp.send();
                        xmlHttp.onreadystatechange = doResult; //设置回调函数
                    }
                    function doResult() {
                        if (xmlHttp.readyState == 4) { //4表示执行完成
                            if (xmlHttp.status == 200) { //200表示执行成功
                                download(xmlHttp.response, strFileName, strMimeType);
                            }
                        }
                    }
                };
                /**
                 * 获取文件类型
                 * @param fileName
                 */
                commonfunction.prototype.getFileType = function (fileName) {
                    // 后缀获取
                    var suffix = '';
                    // 获取类型结果
                    var result = '';
                    try {
                        var flieArr = fileName.split('.');
                        suffix = flieArr[flieArr.length - 1];
                    }
                    catch (err) {
                        suffix = '';
                    }
                    // fileName无后缀返回 false
                    if (!suffix) {
                        return false;
                    }
                    suffix = suffix.toLocaleLowerCase();
                    // 图片格式
                    var imglist = ['png', 'jpg', 'jpeg', 'bmp', 'gif'];
                    // 进行图片匹配
                    result = imglist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'image';
                    }
                    // 匹配txt
                    var txtlist = ['txt'];
                    result = txtlist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'txt';
                    }
                    // 匹配 excel
                    var excelist = ['xls', 'xlsx'];
                    result = excelist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'excel';
                    }
                    // 匹配 word
                    var wordlist = ['doc', 'docx'];
                    result = wordlist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'word';
                    }
                    // 匹配 pdf
                    var pdflist = ['pdf'];
                    result = pdflist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'pdf';
                    }
                    //匹配rar
                    var rarlist = ['rar'];
                    result = rarlist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'rar';
                    }
                    //匹配zip
                    var ziplist = ['zip'];
                    result = ziplist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'zip';
                    }
                    // 匹配 ppt
                    var pptlist = ['ppt', 'pptx'];
                    result = pptlist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'ppt';
                    }
                    // 匹配 视频
                    var videolist = ['mp4', 'm2v', 'mkv', 'rmvb', 'wmv', 'avi', 'flv', 'mov', 'm4v'];
                    result = videolist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'video';
                    }
                    // 匹配 音频
                    var radiolist = ['mp3', 'wav', 'wmv'];
                    result = radiolist.find(function (item) { return item === suffix; });
                    if (result) {
                        return 'radio';
                    }
                    // 其他 文件类型
                    return 'other';
                };
                /**
                * 初始化富文本编辑器
                * @param dom 标签编号
                * @param callbackfunc 失去焦点回调方法
                * @param index 当前富文本框的索引
                */
                commonfunction.prototype.initkindeditor = function (dom, callbackfunc, index) {
                    var editor1;
                    editor1 = KindEditor.create(dom, {
                        resizeType: 0,
                        cssPath: '../../ap_scripts/basic/kindeditor/plugins/code/prettify.css',
                        uploadJson: location.protocol + "//" + acbbBasicConfig.webapi_IP + "/api/editor/up",
                        fileManagerJson: '../../ap_scripts/basic/kindeditor/asp.net/file_manager_json.ashx',
                        allowFileManager: true,
                        allowImageUpload: true,
                        allowImageRemote: false,
                        afterCreate: function () {
                            var self = this;
                            KindEditor.ctrl(document, 13, function () {
                                self.sync();
                                KindEditor('form[name=example]')[0].submit();
                            });
                            KindEditor.ctrl(self.edit.doc, 13, function () {
                                self.sync();
                                KindEditor('form[name=example]')[0].submit();
                            });
                        },
                        items: [
                            'formatblock', 'fontsize', 'bold', 'italic', 'underline', 'strikethrough', 'fontname', 'image', '|', 'forecolor', 'hilitecolor',
                            'removeformat', '|', 'justifyleft', 'justifycenter', 'justifyright', 'justifyfull', '|', "table", "insertunorderedlist"
                        ],
                        afterBlur: function () {
                            if (typeof callbackfunc === "function") {
                                callbackfunc(index);
                            }
                        }
                    });
                    prettyPrint();
                    return editor1;
                };
                ;
                /**
                * 初始化富文本编辑器
                * @param dom 标签编号
                * @param callbackfunc 失去焦点回调方法
                * @param index 当前富文本框的索引
                */
                commonfunction.prototype.initkindeditorNoImage = function (dom, callbackfunc, index) {
                    var editor1;
                    editor1 = KindEditor.create(dom, {
                        resizeType: 0,
                        cssPath: '../../ap_scripts/basic/kindeditor/plugins/code/prettify.css',
                        uploadJson: location.protocol + "//" + acbbBasicConfig.webapi_IP + "/api/editor/up",
                        fileManagerJson: '../../ap_scripts/basic/kindeditor/asp.net/file_manager_json.ashx',
                        allowFileManager: true,
                        allowImageUpload: true,
                        allowImageRemote: false,
                        afterCreate: function () {
                            var self = this;
                            KindEditor.ctrl(document, 13, function () {
                                self.sync();
                                KindEditor('form[name=example]')[0].submit();
                            });
                            KindEditor.ctrl(self.edit.doc, 13, function () {
                                self.sync();
                                KindEditor('form[name=example]')[0].submit();
                            });
                        },
                        items: [
                            'formatblock', 'fontsize', 'bold', 'italic', 'underline', 'strikethrough', 'fontname', '|', 'forecolor', 'hilitecolor',
                            'removeformat', '|', 'justifyleft', 'justifycenter', 'justifyright', 'justifyfull', '|', "table", "insertunorderedlist"
                        ],
                        afterBlur: function () {
                            if (typeof callbackfunc === "function") {
                                callbackfunc(index);
                            }
                        }
                    });
                    prettyPrint();
                    return editor1;
                };
                ;
                /**
                 * 获取多选结果
                 * @param selectedOptions 多选选项
                 * @param value 对应的值
                 */
                commonfunction.prototype.getMultipleChoiceResult = function (selectedOptions, value) {
                    if (selectedOptions.indexOf(value) < 0) {
                        selectedOptions += value + ',';
                    }
                    else {
                        selectedOptions = selectedOptions.replace(value + ',', '');
                    }
                    return selectedOptions;
                };
                /**
                 * 生成GUID
                 * @returns guid
                 */
                commonfunction.prototype.newGuid = function () {
                    var guid = "";
                    for (var i = 1; i <= 32; i++) {
                        var n = Math.floor(Math.random() * 16.0).toString(16);
                        guid += n;
                        if ((i == 8) || (i == 12) || (i == 16) || (i == 20))
                            guid += "-";
                    }
                    return guid;
                };
                /**
                 * 处理键盘事件 禁止后退键（Backspace）密码或单行、多行文本框除外
                 * @param e 事件
                 */
                commonfunction.prototype.forbidBackSpace = function (e) {
                    var ev = e || window.event; //获取event对象 
                    var obj = ev.target || ev.srcElement; //获取事件源 
                    var t = obj.type || obj.getAttribute('type'); //获取事件源类型 
                    //获取作为判断条件的事件类型 
                    var vReadOnly = obj.readOnly;
                    var vDisabled = obj.disabled;
                    //处理undefined值情况 
                    vReadOnly = (vReadOnly == undefined) ? false : vReadOnly;
                    vDisabled = (vDisabled == undefined) ? true : vDisabled;
                    //当敲Backspace键时，事件源类型为密码或单行、多行文本的， 
                    //并且readOnly属性为true或disabled属性为true的，则退格键失效 
                    var flag1 = ev.keyCode == 8 && (t == "password" || t == "text" || t == "textarea") && (vReadOnly == true || vDisabled == true);
                    //当敲Backspace键时，事件源类型非密码或单行、多行文本的说 
                    var flag2 = ev.keyCode == 8 && t != "password" && t != "text" && t != "textarea" && t != "drag_inner_text";
                    //判断 
                    if (flag2 || flag1)
                        return false;
                };
                /*计算分页*/
                commonfunction.prototype.costPagers = function (table, pager, data) {
                    var totalcount = parseInt(data.TotalNum);
                    table.TotalCount = totalcount;
                    table.tabledata = data.Items;
                    //  pager.pageTotalNum = data.TotalNum;
                    var pagesize = 10;
                    pager.pageCount = Math.ceil(totalcount / pagesize);
                };
                commonfunction.prototype.sendMsg = function (signalRHub, content) {
                    signalRHub.Connection.start().done(function () {
                        signalRHub.Broadcast("Send", acbbCommon.JsonStringify(content));
                    });
                };
                /*写入Cookie*/
                commonfunction.prototype.setCookie = function (name, value) {
                    var Days = 30;
                    var exp = new Date();
                    exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
                    document.cookie = name + "=" + escape(value) + ";expires=" + exp.toGMTString();
                };
                /*读Cookie*/
                commonfunction.prototype.getCookie = function (name) {
                    var arr, reg = new RegExp("(^| )" + name + "=([^;]*)(;|$)");
                    if (arr = document.cookie.match(reg)) {
                        return unescape(arr[2]);
                    }
                    else {
                        return null;
                    }
                };
                /*删除Cookie*/
                commonfunction.prototype.delCookie = function (name) {
                    //var exp = new Date();
                    //exp.setTime(exp.getTime() - 1);
                    //var cval = getCookie(name);
                    //if (cval != null) {
                    //    document.cookie = name + "=" + cval + ";expires=" + exp.toGMTString();
                    //}
                };
                /*日期格式转换string—data*/
                commonfunction.prototype.dateparse = function (str) {
                    var date = new Date(str);
                    if (str && date.toString() == "Invalid Date") {
                        date = this.getDateForStringDate(str);
                    }
                    return isNaN(date.getFullYear()) ? null : date;
                };
                commonfunction.prototype.getDateForStringDate = function (strDate) {
                    //解决 ie，火狐浏览器不兼容new Date(s)
                    var s = strDate.split(" ");
                    var s1 = s[0].split("-");
                    var s2 = s[1].split(":");
                    if (s2.length == 2) {
                        s2.push("00");
                    }
                    else if (s2.length == 1) {
                        s2.push("00");
                        s2.push("00");
                    }
                    return new Date(s1[0], s1[1] - 1, s1[2], s2[0], s2[1], s2[2]);
                };
                /*判断上传图片是否符合尺寸*/
                commonfunction.prototype.checkImageIsMax = function (images, filename, filesize) {
                    var height = 0;
                    var width = 0;
                    var result = false;
                    images.forEach(function (value, index, arr) {
                        if (value.name == filename && value.size == filesize) { //检验当前图片是否符合尺寸
                            height = value.height;
                            width = value.width;
                            if (height > 2000 || width > 2000) {
                                result = true;
                            }
                        }
                    });
                    return result;
                };
                /**
                 * 延迟执行1000毫米
                 * @param func 需要执行的方法
                 */
                commonfunction.prototype.Delay1000 = function (func) {
                    setTimeout(function () {
                        func();
                    }, 1000);
                };
                /**
                 * 延迟执行1500毫米
                 * @param func 需要执行的方法
                 */
                commonfunction.prototype.Delay1500 = function (func) {
                    setTimeout(function () {
                        func();
                    }, 1000);
                };
                /**
                 * 延迟执行2000毫米
                 * @param func 需要执行的方法
                 */
                commonfunction.prototype.Delay2000 = function (func) {
                    setTimeout(function () {
                        func();
                    }, 2000);
                };
                /**
                * 计算两个时间的相差分钟数
                * @param startTime 开始时间
                * @param endTime 结束时间
                */
                commonfunction.prototype.time_dis = function (startTime, endTime) {
                    if (endTime < startTime) {
                        return "0分";
                    }
                    else {
                        //计算相差天数
                        var time_dis = endTime.getTime() - startTime.getTime();
                        var minutes = Math.floor(time_dis / (60 * 1000));
                        var result = "";
                        return result + minutes + "分钟";
                    }
                };
                ;
                /**
                 * 计算两个时间的相差分钟数
                 * @param startTime 开始时间
                 * @param endTime 结束时间
                 */
                commonfunction.prototype.minuteDis = function (startTime, endTime) {
                    if (endTime < startTime) {
                        return "0";
                    }
                    else {
                        //计算相差天数
                        var time_dis = endTime.getTime() - startTime.getTime();
                        var minutes = Math.floor(time_dis / (60 * 1000));
                        var result = "";
                        return result + minutes;
                    }
                };
                ;
                /**
                 * 计算两个时间的相差天数
                 * @param startTime 开始时间
                 * @param endTime 结束时间
                 */
                commonfunction.prototype.dayDis = function (startTime, endTime) {
                    if (endTime < startTime) {
                        return 0;
                    }
                    else {
                        //计算相差天数
                        var time_dis = endTime.getTime() - startTime.getTime();
                        var day = Math.floor(time_dis / (1 * 24 * 60 * 60 * 1000));
                        return day;
                    }
                };
                /**
                 * 转换日期格式 ：精确到分2015-10-10 22:22:22
                 * @param date 时间
                 */
                commonfunction.prototype.dateToReplyAll = function (date) {
                    var result = date.getFullYear() + "-" + (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-" + (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " " + (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
                    return result;
                };
                /**
                 * 转换日期格式 ：精确到分2015-10-10 22:22:22
                 * @param date 时间
                 */
                commonfunction.prototype.stringDateToReplyAll = function (date) {
                    date = new Date(date);
                    var result = date.getFullYear() + "-" + (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-" + (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " " + (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
                    return result;
                };
                /**
                 * 转换日期格式 ：精确到分2015-10-10 22:22
                 * @param date 时间
                 */
                commonfunction.prototype.stringDateToReplyDateHs = function (date) {
                    date = new Date(date);
                    var result = date.getFullYear() + "-" + (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-" + (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " " + (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes());
                    return result;
                };
                /**
                 * 转换日期格式 ：精确到分2015-10-10
                 * @param date 时间
                 */
                commonfunction.prototype.stringDateToReplyDate = function (date) {
                    date = new Date(date);
                    var result = date.getFullYear() + "-" + (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-" + (date.getDate() < 10 ? "0" + date.getDate() : date.getDate());
                    return result;
                };
                commonfunction.prototype.stringDateToHHmm = function (date) {
                    date = new Date(date);
                    var result = (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes());
                    return result;
                };
                /**
                * 获取时间格式
                * @param time 时间
                * @param isms 格式类型
                */
                commonfunction.prototype.getTimeMinuteAndSecond = function (time, isms) {
                    var m = parseInt(time / 60);
                    m = m == 0 ? '00' : (m.toString().length == 1 ? ('0' + m) : m);
                    var s = parseInt(time % 60);
                    s = s == 0 ? '00' : (s.toString().length == 1 ? ('0' + s) : s);
                    if (!isms) {
                        return m + ":" + s;
                    }
                    else {
                        var ms = "00";
                        if (time.toString().indexOf('.') >= 0) { //时间包含毫秒
                            ms = time.toString().split('.')[1];
                        }
                        return m + ":" + s + "." + ms;
                    }
                };
                /**
                 * 设置滤镜效果
                 * @param value 值
                 */
                commonfunction.prototype.setVideoFiter = function (value) {
                    var obj = {
                        fillStyle: "",
                        filter: ""
                    };
                    //变暗  
                    if (value == 2) {
                        //obj.fillStyle = "RGBA(0,0,0,0.4)";
                        obj.filter = "brightness(80%)";
                    }
                    //黑白
                    if (value == 3) {
                        obj.filter = "grayscale(1)";
                    }
                    //高饱和
                    if (value == 4) {
                        obj.filter = "saturate(2.5)";
                    }
                    //高亮
                    if (value == 5) {
                        //obj.fillStyle = "#FFFFFF";
                        obj.filter = "saturate(180%) brightness(110%)";
                    }
                    //低对比
                    if (value == 6) {
                        obj.filter = "hue-rotate(175deg) invert(1)";
                    }
                    return obj;
                };
                /*跳转地址*/
                commonfunction.prototype.gotoUrl = function (url, oldminiprigram, newminiprigram) {
                    var localurl = window.location.href;
                    var keywordentity = ap.scripts.common.mobileurlentity.instance;
                    var obj = {};
                    obj.Url = localurl;
                    obj.miniprigram = oldminiprigram ? oldminiprigram : sessionStorage.getItem("miniprigram");
                    var data = keywordentity.getMobileUrlEntityEntity();
                    data.push(obj);
                    keywordentity.setMobileUrlEntity(data);
                    //获取studentid,判断如果没有studentid 就追加
                    var studentID = commonFunction.getUrlParam("studentID");
                    if (studentID && url.indexOf("studentID") <= -1) {
                        if (url.indexOf("studentID") <= -1) {
                            if (url.indexOf("?") > -1) {
                                url = url + '&studentID=' + studentID;
                            }
                            else {
                                url = url + '?studentID=' + studentID;
                            }
                        }
                    }
                    if (newminiprigram) {
                        sessionStorage.setItem("miniprigram", newminiprigram);
                    }
                    window.location.href = url;
                };
                /*根据name获取值*/
                commonfunction.prototype.getUrlParam = function (name) {
                    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)"); // 构造一个含有目标参数的正则表达式对象
                    var r = window.location.search.substr(1).match(reg); // 匹配目标参数
                    if (r != null) {
                        return decodeURI(r[2]);
                    }
                    return null; // 返回参数值
                };
                /*倒计时自动补0*/
                commonfunction.prototype.fillzero = function (str) {
                    //判断是否需要补位
                    if (str.length == 2) {
                        return str;
                    }
                    return "0" + str;
                };
                /**
                 * 随机产出图片
                 */
                commonfunction.prototype.randomImg = function () {
                    var url = "..\\..\\images\\common\\";
                    var img = Array("audio01.png", "audio02.png", "audio03.png", "audio04.png", "audio05.png", "audio06.png", "audio07.png");
                    var n = 1;
                    var m = img.length;
                    var ran = Math.floor(Math.random() * (m - n + 1) + n) - 1;
                    return url + img[ran];
                };
                /**
                 * 监控消息
                 * @param self 监控文件对象
                 * @param experimentID 实验编号
                 * @param studentID 学生编号
                 * @param tocken 授权tocken
                 * @param examinationID 考试编号
                 * @param callbackfunc 回调函数
                 */
                commonfunction.prototype.monitoringGetStudentExperimentStateMessage = function (self, experimentID, studentID, callbackfunc) {
                    if (typeof EventSource != "undefined") {
                        var source = new EventSource(location.protocol + "//" + acbbBasicConfig.webapi_IP + "/api/base/GetStudentExperimentState?studentID=" + studentID + "&experimentID=" + experimentID);
                        source.onopen = function (e) {
                        };
                        source.onmessage = function (e) {
                            var chatMessage = eval("(" + e.data + ")");
                            callbackfunc(self, chatMessage);
                        };
                        //e.data在onerror事件里是undefined
                        source.onerror = function (e) {
                            // document.getElementById("result").innerHTML += "onerror" + "<br/>";
                        };
                    }
                    else {
                        console.log("不支持您的浏览器");
                    }
                };
                /**
                 * 生成随机排序数组
                 * @param num
                 * @param from
                 * @param to
                 * @returns
                 */
                commonfunction.prototype.selectRandom = function (num, from, to) {
                    var arr = [];
                    var json = {};
                    var needNum;
                    if (from - to >= 0) {
                        return '起始值要小于末尾值';
                    }
                    if (to - from == to) {
                        needNum = parseInt(to) + 1;
                    }
                    else {
                        needNum = to - from;
                    }
                    if (num > needNum) {
                        return;
                    }
                    else {
                        while (arr.length < num) {
                            var ranNum = Math.ceil(Math.random() * needNum);
                            if (!json[ranNum]) {
                                json[ranNum] = 1;
                                arr.push(ranNum);
                            }
                        }
                        return arr;
                    }
                };
                return commonfunction;
            }());
            comfunction.commonfunction = commonfunction;
        })(comfunction = common.comfunction || (common.comfunction = {}));
    })(common = ap.common || (ap.common = {}));
})(ap || (ap = {}));
var commonFunction = new ap.common.comfunction.commonfunction();
//禁止后退键 作用于Firefox、Opera
// document.onkeypress = commonFunction.forbidBackSpace;
// //禁止后退键  作用于IE、Chrome
// document.onkeydown = commonFunction.forbidBackSpace;
