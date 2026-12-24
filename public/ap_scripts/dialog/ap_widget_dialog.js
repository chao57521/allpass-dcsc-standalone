var ap;
(function (ap) {
    var widget;
    (function (widget) {
        var acbbfunction;
        (function (acbbfunction) {
            var Dialog = /** @class */ (function () {
                function Dialog() {
                }
                //【询问框】：
                Dialog.prototype.Confirm = function (title, width, height, message, btnname, btnnames, fun, fun1, icon) {
                    var typeIcon = -1;
                    if (icon != null || fun != undefined) {
                        typeIcon = icon;
                    }
                    apdialog.confirm({
                        title: title,
                        width: width,
                        height: height,
                        content: message,
                        mask: true,
                        icon: typeIcon,
                        okValue: btnnames,
                        ok: fun1,
                        cancelValue: btnname,
                        cancel: fun
                    });
                };
                //【询问框】：
                Dialog.prototype.ConfirmClose = function (title, width, height, message, btnname, btnnames, fun, fun1, icon, closebtn, close) {
                    var typeIcon = -1;
                    if (icon != null || fun != undefined) {
                        typeIcon = icon;
                    }
                    apdialog.confirm({
                        title: title,
                        width: width,
                        height: height,
                        content: message,
                        mask: true,
                        icon: typeIcon,
                        okValue: btnnames,
                        ok: fun1,
                        cancelValue: btnname,
                        cancel: fun,
                        closeBtn: closebtn,
                        close: close,
                    });
                };
                //【询问框2】
                Dialog.prototype.Confirm2 = function (title, width, height, message, btnname, btnnames, fun, funParms) {
                    apdialog.confirm({
                        title: title,
                        content: message,
                        icon: 0,
                        mask: true,
                        okValue: btnnames,
                        ok: function () {
                            if (fun != null || fun != undefined) {
                                fun(funParms);
                            }
                        },
                        cancelValue: btnname,
                    });
                };
                //【询问框3】
                Dialog.prototype.Confirm3 = function (title, width, height, message, btnname, btnnames, fun, fun1, funParms) {
                    apdialog.confirm({
                        title: title,
                        content: message,
                        mask: true,
                        cancel: false
                    });
                };
                //【询问框4 无遮罩】：
                Dialog.prototype.Confirm4 = function (title, width, height, message, btnname, btnnames, fun, fun1, icon) {
                    var typeIcon = -1;
                    if (icon != null || fun != undefined) {
                        typeIcon = icon;
                    }
                    apdialog.confirm({
                        title: title,
                        content: message,
                        mask: true,
                        icon: typeIcon,
                        okValue: btnnames,
                        ok: fun1,
                        cancelValue: btnname,
                        cancel: fun,
                        shade: [0.1, '#fff']
                    });
                };
                //【iframe层一】
                //弹出新页面
                Dialog.prototype.Iframe = function (ititle, awidth, aheight, isrc) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        width: awidth,
                        height: aheight,
                        scrolling: true,
                        mask: true //遮罩层
                    });
                };
                //【iframe层二】
                //弹出客户反馈
                Dialog.prototype.Iframe2 = function (ititle, awidth, aheight, isrc) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        drag: false,
                        width: awidth,
                        height: aheight,
                        scrolling: true,
                        offset: [(apdialog.visualH(document) - 515) + 'px', (apdialog.visualW(document) - 650) + 'px'],
                        mask: true //遮罩层
                    });
                };
                //【iframe层三】
                //弹出客户反馈
                Dialog.prototype.Iframe3 = function (ititle, awidth, aheight, isrc, closebtn) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        drag: false,
                        closeBtn: closebtn,
                        width: awidth,
                        height: aheight,
                        scrolling: true,
                        mask: true,
                        shade: [0.4, '#000']
                    });
                };
                //【iframe层三】
                //弹出新页面
                Dialog.prototype.IframeTop = function (ititle, awidth, aheight, isrc) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        mask: true,
                        shade: [0.4, '#000']
                    });
                };
                //【iframe层四】
                //弹出新页面，取消定位
                Dialog.prototype.Iframe4 = function (ititle, awidth, aheight, isrc) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        offset: [(apdialog.visualH(document) - 545) + 'px', (apdialog.visualW(document) - 700) + 'px'],
                        mask: true,
                        shade: [0.4, '#000']
                    });
                };
                //【iframe层五】
                //弹出新页面，取消定位
                Dialog.prototype.Iframe5 = function (ititle, awidth, aheight, isrc, closebtn) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        drag: false,
                        closeBtn: closebtn,
                        width: awidth,
                        height: aheight,
                        scrolling: true,
                        mask: true,
                        shade: [0.4, '#000']
                    });
                };
                //【iframe层五】
                //弹出新页面，取消定位
                Dialog.prototype.Iframe6 = function (ititle, awidth, aheight, isrc, closebtn, close) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        drag: false,
                        closeBtn: closebtn,
                        close: close,
                        width: awidth,
                        height: aheight,
                        scrolling: true,
                        mask: true,
                        shade: [0.4, '#000']
                    });
                };
                //【iframe层七】
                //取消遮罩
                Dialog.prototype.Iframe7 = function (ititle, awidth, aheight, isrc, closebtn) {
                    apdialog.iframe({
                        title: ititle,
                        src: isrc,
                        fixed: true,
                        drag: false,
                        closeBtn: closebtn,
                        width: awidth,
                        height: aheight,
                        scrolling: true,
                        mask: true,
                        shade: [0, '#000']
                    });
                };
                //关闭全部弹出层
                Dialog.prototype.CloseAll = function () {
                    apdialog.closeAll();
                };
                //关闭弹出层
                Dialog.prototype.Close = function () {
                    apdialog.close();
                };
                //关闭tips
                Dialog.prototype.CloseTips = function () {
                    apdialog.closeTips();
                };
                //提示Msg
                Dialog.prototype.Msg = function (vtitle, vwidth, vheight, msg, btn1, btn2, fun, fun1, icon) {
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, fun, fun1, icon);
                };
                //提示Msg 无遮罩
                Dialog.prototype.Msg1 = function (vtitle, vwidth, vheight, msg, btn1, btn2, fun, fun1, icon) {
                    return this.Confirm4(vtitle, vwidth, vheight, msg, btn1, btn2, fun, fun1, icon);
                };
                //保存提示
                Dialog.prototype.SaveMsg = function (msg, fun) {
                    var vtitle = msg;
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "保存后不可修改，确定要保存吗？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //删除提示
                Dialog.prototype.DelMsg = function (msgtips, msg, fun) {
                    var vtitle = "删除" + msgtips;
                    var vwidth = "400";
                    var vheight = "200";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //删除提示
                Dialog.prototype.DeleteMsg = function (msg, fun) {
                    var vtitle = "删除" + msg;
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "确定要删除该" + msg + "吗？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                Dialog.prototype.SubmitMsgContent = function (msg, content, fun) {
                    var vtitle = msg;
                    var vwidth = "400";
                    var vheight = "200";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm4(vtitle, vwidth, vheight, content, btn1, btn2, null, fun, null);
                };
                //重置任务提示
                Dialog.prototype.StartScore = function (msg, fun) {
                    var vtitle = "开始评分";
                    var vwidth = "500";
                    var vheight = "200";
                    msg = "确认【开始评分】后，将无法重新分配阅卷人，阅卷人端开始评分！";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //修改阅卷模式
                Dialog.prototype.CommonConfirm = function (title, msg, fun) {
                    var vtitle = title;
                    var vwidth = "500";
                    var vheight = "200";
                    // msg = "切换模式，将要对阅卷人已有数据进行清空，是否确定？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //重置任务提示
                Dialog.prototype.ResetExpMsg = function (msg, fun) {
                    var vtitle = "信息";
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "确定要重置任务吗？该操作不可恢复！";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //重置任务提示
                Dialog.prototype.changeCateGoryMsg = function (msg, fun) {
                    var vtitle = "提示";
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "确定要修改商品类目么？（与类目相关的商品信息会被清除）";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                Dialog.prototype.changeLogisticMsg = function (msg, fun) {
                    var vtitle = "提示";
                    var vwidth = "400";
                    var vheight = "200";
                    msg = msg;
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //提示
                Dialog.prototype.Alert = function (msg, number) {
                    apdialog.msg({
                        content: msg,
                        time: 1000,
                        icon: number,
                        single: true,
                        mask: true,
                        fixed: true,
                        shade: [0, '#000']
                    });
                };
                //提示自定义时间
                Dialog.prototype.AlertTime = function (msg, number, time) {
                    apdialog.msg({
                        content: msg,
                        time: time,
                        icon: number,
                        single: true,
                        mask: true,
                        shade: [0, '#000']
                    });
                };
                //JS没有重载 
                Dialog.prototype.Tips = function (obj, msg, time) {
                    if (!time) {
                        apdialog.tip({
                            target: obj,
                            content: msg,
                            single: true,
                            time: 2000,
                            align: 'right' //指定提示方向 默认下方 top|right|left|bottom
                        });
                    }
                    else {
                        apdialog.tip({
                            target: obj,
                            content: msg,
                            single: true,
                            align: 'right' //指定提示方向 默认下方 top|right|left|bottom
                        });
                    }
                };
                //JS没有重载 
                Dialog.prototype.Tips1 = function (obj, msg) {
                    apdialog.tip({
                        target: obj,
                        content: msg,
                        single: false,
                        align: 'right' //指定提示方向 默认下方 top|right|left|bottom
                    });
                };
                //JS没有重载 
                Dialog.prototype.BottomTips = function (obj, msg, time) {
                    if (!time) {
                        apdialog.tip({
                            target: obj,
                            content: msg,
                            single: true,
                            time: 2000,
                            align: 'top' //指定提示方向 默认下方 top|right|left|bottom
                        });
                    }
                    else {
                        apdialog.tip({
                            target: obj,
                            content: msg,
                            single: true,
                            align: 'top' //指定提示方向 默认下方 top|right|left|bottom
                        });
                    }
                };
                Dialog.prototype.TipsNoMore = function (obj, msg, time) {
                    return this.Tips(obj, msg, time);
                };
                //结束(实验)
                Dialog.prototype.EndMsgExp = function (msg, fun) {
                    var vtitle = "结束" + msg;
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "确定要结束选中的" + msg + "吗？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm8(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //【询问框4 无遮罩】：
                Dialog.prototype.Confirm8 = function (title, width, height, message, btnname, btnnames, fun, fun1, close) {
                    apdialog.confirm({
                        title: title,
                        content: message,
                        mask: true,
                        icon: -1,
                        okValue: btnnames,
                        ok: fun1,
                        close: close,
                        cancelValue: btnname,
                        cancel: fun,
                        shade: [0.1, '#fff']
                    });
                };
                //删除提示
                Dialog.prototype.DelAllMsg = function (msg, fun) {
                    var vtitle = "删除" + msg;
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "确定要删除选中的" + msg + "吗？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //发布成绩
                Dialog.prototype.SubmitScore = function (msg, fun) {
                    var vtitle = msg;
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "提交评分后，将不得再进行修改，是否继续？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm2(vtitle, vwidth, vheight, msg, btn1, btn2, fun, null);
                };
                //短视频发布
                Dialog.prototype.PublishVideo = function (msg, fun, close) {
                    var vtitle = msg;
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "修改发布平台将会清空【效果分析-播放数据】已操作内容，是否继续修改？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm8(vtitle, vwidth, vheight, msg, btn1, btn2, close, fun, close);
                };
                //删除提示
                Dialog.prototype.ShelfAllMsg = function (msg, fun) {
                    var vtitle = msg + "商品";
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "确定要" + msg + "选中的商品吗？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                //删除提示
                Dialog.prototype.ShelfMsg = function (msg, fun) {
                    var vtitle = msg + "商品";
                    var vwidth = "400";
                    var vheight = "200";
                    msg = "确定要" + msg + "该商品吗？";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm(vtitle, vwidth, vheight, msg, btn1, btn2, null, fun, null);
                };
                /*清除推文文档（专用）*/
                Dialog.prototype.EmptyTweets = function (msgtips, msg, fun, funParms) {
                    var vtitle = msgtips;
                    var vwidth = "400";
                    var vheight = "200";
                    var btn1 = "取消";
                    var btn2 = "确定";
                    return this.Confirm2(vtitle, vwidth, vheight, msg, btn1, btn2, fun, funParms);
                };
                return Dialog;
            }());
            acbbfunction.Dialog = Dialog;
        })(acbbfunction = widget.acbbfunction || (widget.acbbfunction = {}));
    })(widget = ap.widget || (ap.widget = {}));
})(ap || (ap = {}));
var Dialog = new ap.widget.acbbfunction.Dialog();
