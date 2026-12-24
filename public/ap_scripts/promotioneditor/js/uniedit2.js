/*! 2015-02-04 20:34:31 */
$(function () {

    var d = UE.getEditor("editor", {
        topOffset: 0,
        autoFloatEnabled: !1,
        autoHeightEnabled: !1,
        autotypeset: {
            removeEmptyline: !0
        },
        toolbars: [["source", "undo", "redo", "bold", "italic", "underline", "forecolor", "backcolor", "formatmatch", "removeformat", "paragraph", "fontfamily", "fontsize", ], ["indent", "justifyleft", "justifyright", "justifycenter", "justifyjustify", "rowspacingtop", "rowspacingbottom", "lineheight", "edittip ", "inserttable", 'drafts', "emotion", "spechars", "searchreplace", ]],
        autoHeightEnabled: false,
        allowDivTransToP: false,
        autoFloatEnabled: false,
        enableAutoSave: true,
        initialFrameHeight: document.getElementById('editHeight').offsetHeight - 86//自动适应高度
    });
    d.addListener("click",
        function (t, evt) {
            //监听编辑器
            evt = evt || window.event;
            var el = evt.target || evt.srcElement;
            if (el.tagName == "IMG") {
                UE.getEditor('editor').focus(true);
                return true;
            }

            //播放弹窗
            //if (el.className == "playbtnem" && el.localName == 'em') {
            //    var videoName = el.getAttribute('data-video');
            //    var imgName = el.getAttribute('data-videoimg');
            //    Dialog.Iframe("视频播放", 860, 540, "../../wechat/views/videoplay.html?videoName=" + videoName + "&imgName=" + imgName);
            //    //光标到尾部
            //    UE.getEditor('editor').focus(true);
            //}

            if ($(el).parents('.unieditor').size() > 0) {
                el = $(el).parents('.unieditor:first').get(0);
                if (current_active_v3item) {
                    current_active_v3item.removeAttr('style');
                }
                current_active_v3item = $(el);
                current_active_v3item.css({
                    'border': '1px dotted rgb(255, 68, 1)',
                    'padding': '2px'
                });
                clickPop.render();

               

                var spanLabel = "";
                for (var i = 0; i < color.length; i++) {
                    spanLabel += '<span style="background:' + color[i].Marking + '" onclick="$$.selectedColor(' + i+ ')">' + '</span>';
                }

                var html = clickPop.formatHtml('<nobr class="otf-poptools">' +
                    '<span onclick="$$.showPalette()" class="jscolor">修改主题颜色</span>' +
                    '<span onclick="$$.deleteStyle()" class="jscolor">清除样式</span>' +
                    '<span onclick="$$._remove()" stateful>' + '删除</span>' +
                    '<span onclick="$$._blank()" stateful>' + '后空行</span>' +
                    '<span onclick="$$._preblank()" stateful>' + '前空行</span>' + '</nobr>'+
                    '<div id="changecolor" style="display:none;">' +
                    '<h3>' + '配色方案</h3>' +
                    '<span class="colorvalue" id="selectdcolor">' + '#ac1d10</span>' +
                    '<div class="colorblock">' +spanLabel+'</div></div>');
             
                var content = clickPop.getDom('content');
                content.innerHTML = html;
                clickPop.anchorEl = el;
                clickPop.showAnchor(clickPop.anchorEl);
            } else {
                if (current_active_v3item) {
                    current_active_v3item.removeAttr('style');
                    current_active_v3item = null;
                }
            }
        });

    //所有色板的色值
    var color = [
                   { 'Marking': '#ac1d10', 'Value': '127, 29, 16' },
                   { 'Marking': '#d82821', 'Value': '216, 40, 33' },
                   { 'Marking': '#ef7060', 'Value': '239, 112, 96' },
                   { 'Marking': '#fde2d8', 'Value': '253, 226, 216' },
                   { 'Marking': '#d32a63', 'Value': '211, 42, 99' },
                   { 'Marking': '#eb6794', 'Value': '235, 103, 148' },
                   { 'Marking': '#f5bdd1', 'Value': '245, 189, 209' },
                   { 'Marking': '#ffebf0', 'Value': '255, 235, 240' },
                   { 'Marking': '#e2561b', 'Value': '226, 86, 27' },
                   { 'Marking': '#ff8124', 'Value': '255, 129, 36' },
                   { 'Marking': '#fcb42b', 'Value': '252, 180, 43' },
                   { 'Marking': '#feecaf', 'Value': '254, 236, 175' },
                   { 'Marking': '#0c8918', 'Value': '12, 137, 24' },
                   { 'Marking': '#80b135', 'Value': '128, 177, 53' },
                   { 'Marking': '#c2c92a', 'Value': '194, 201, 42' },
                   { 'Marking': '#e5f3d0', 'Value': '229, 243, 208' },
                   { 'Marking': '#374aae', 'Value': '55, 74, 174' },
                   { 'Marking': '#1e9be8', 'Value': '30, 155, 232' },
                   { 'Marking': '#59c3f9', 'Value': '89, 195, 249' },
                   { 'Marking': '#b6e4fd', 'Value': '182, 228, 253' },
                   { 'Marking': '#8d4bbb', 'Value': '141, 75, 187' },
                   { 'Marking': '#a65bcb', 'Value': '166, 91, 203' },
                   { 'Marking': '#cca4e3', 'Value': '204, 164, 227' },
                   { 'Marking': '#be7763', 'Value': '190, 119, 99' },
                   { 'Marking': '#212122', 'Value': '33, 33, 34' },
                   { 'Marking': '#757576', 'Value': '117, 117, 118' },
                   { 'Marking': '#c6c6c7', 'Value': '198, 198, 199' },
                   { 'Marking': '#f5f5f4', 'Value': '245, 245, 244' }
    ];

    //字体颜色和背景颜色冲突的下标（color）
    //var colorConflict = [3,7,15,27]

    //编辑器加载完后触发
    //d.addListener('ready', function (editor) {
    //调整编辑器高度
    //var ueHeight = document.getElementById('editHeight').offsetHeight - 132;
    //d.setHeight(ueHeight);
    //});

    var clickPop = new baidu.editor.ui.Popup({
        content: "",
        editor: d,
        _remove: function () {
            $(clickPop.anchorEl).remove();
            clickPop.hide();
        },
        _copy: function () {
            $(clickPop.anchorEl).prop('outerHTML');
            clickPop.hide();
        },
        select: function () {
            var range = d.selection.getRange();
            range.selectNode(clickPop.anchorEl);
            range.select();
        },
        showPalette: function () {
            if (document.getElementById("changecolor").style.display == 'block') {
                document.getElementById("changecolor").style.display = "none";
            } else {
                document.getElementById("changecolor").style.display = "block";
            }
            //tweetsaddself.isColor($(clickPop.anchorEl).context.innerHTML);
            //var reg = new RegExp("rgb", "g");
            //var aa = $(clickPop.anchorEl).context;
            //var bb = aa.innerHTML.replace(reg, "rgb(66,245,108)");
            //aa.innerHTML = bb;
            //debugger;
        },
        deleteStyle: function () {
            debugger;
            //var lod = section
            //var html = $(clickPop.anchorEl).removeAttr("style");
            //html.innerHTML = html.innerHTML;
            var html = $(clickPop.anchorEl).context;
            html.innerHTML = html.textContent;
        },
        selectedColor: function (colorValue) {
            var selectdcolor = document.getElementById('selectdcolor');
            selectdcolor.textContent = color[colorValue].Marking;
            selectdcolor.style.background = color[colorValue].Marking;

            //背景和字体冲突时改变字体颜色
            if (colorValue == 27 || colorValue == 7 || colorValue == 3 || colorValue == 15) {
                //背景为白色时字体变黑色
                selectdcolor.style.color = color[24].Marking;//黑色字体
            } else {
                selectdcolor.style.color = color[27].Marking;//白色字体
            }

            var html = $(clickPop.anchorEl).context;
            var htmlValue = html.innerHTML;
            //定位修改配置
            var htmlStyle = [
                'border-color: rgb',       //4条边框颜色
                'background-color: rgb',   //背景颜色
                'border-top-color: rgb',   //上边框颜色
                'border-bottom-color: rgb',//下边框颜色
                'border-left-color: rgb',  //左边框颜色
                'border-right-color: rgb'  //右边框颜色
            ];

            for (var i = 0; i < htmlStyle.length; i++) {
                //检查有几个同样的属性需要修改
                var regex = new RegExp(htmlStyle[i], 'g'); // 使用g表示整个字符串都要匹配
                var result = htmlValue.match(regex);
                var count = !result ? 0 : result.length;
                if (count == 0) {
                    continue;
                }

                var index = htmlValue.indexOf(htmlStyle[i]);
                if (index != -1) {
                    //拼接所有前段html
                    var backgroundFrontcount = "";
                    //需要修改的代码
                    var xyxg = htmlValue;
                    for (var j = 0; j < count; j++) {
                        //截取背景前HTML
                        var backgroundFront = xyxg.substring(0, index) + htmlStyle[i];
                        backgroundFrontcount = backgroundFrontcount + backgroundFront;
                        //获取背景后HTML
                        var backHtml = xyxg.substring(index);
                        //需要改变的最后位置
                        after = backHtml.indexOf(')') + 1;
                        if (after != -1) {
                            var splicing = '(' + color[colorValue].Value + ')' + backHtml.substring(after);
                            //后段需要修改的代码位置
                            index = splicing.indexOf(htmlStyle[i]);
                            if (index != -1) {
                                //重新赋值需要修改的后段代码
                                xyxg = splicing;
                                //修改index位置
                                backHtml = splicing;
                                backgroundFront = splicing;
                            } else {
                                backgroundFrontcount = backgroundFrontcount + splicing;
                                htmlValue = backgroundFrontcount;
                                break;
                            }
                        }
                    }

                    html.innerHTML = backgroundFrontcount;
                }
            }

        },
        _blank: function () {
            $('<p><br/></p>').insertAfter(clickPop.anchorEl);
        },
        _preblank: function () {
            $('<p><br/></p>').insertBefore(clickPop.anchorEl);
        },
        _video: function () {
            d.ui._dialogs['insertvideoDialog'] && d.ui._dialogs['insertvideoDialog'].open();
            d.ui._dialogs['insertvideoDialog'].anchorEl = clickPop.anchorEl;
        },
        className: 'edui-bubble'
    });



});

var current_active_v3item = null;

//UE.getEditor('editor').addListener('ready', function (editor) {
//    alert(111);
//    //editor.execCommand('focus'); //编辑器家在完成后，让编辑器拿到焦点
//});

//new ZeroClipboard.config({
//    swfPath: "ueditor/third-party/zeroclipboard/ZeroClipboard.swf"
//});
//var client = new ZeroClipboard($('.copy-editor-html'));
//$(function () {
//    $(window).resize(function () {
//        var win_height = $(window).height();

//        $('#editor,.edui-editor-iframeholder').height(area_height - 16);
//        $('#styleselect').height(area_height);
//        $('.content').height(area_height - 110);
//    }).trigger('resize');

//});