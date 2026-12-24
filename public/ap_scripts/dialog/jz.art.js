(function (jz) {

    if (typeof (jz) != "function") {return}

    var ready = {
        getPath: function () {
            var js = document.scripts, script = js[js.length - 1], jsPath = script.src;
            if (script.getAttribute('merge')) return;
            return jsPath.substring(0, jsPath.lastIndexOf("/") + 1);
        }()
    }

    //弹窗基础仓库
    jz.art = {
        //叠堆起始值
        zindex: 9999998,
        //js路径
        path:ready.getPath,
        //载入配件
        use: function (module, fn, readyMethod) {
            var i = 0, head = document.getElementsByTagName('head')[0];
            var module = module.replace(/\s/g, '');
            var iscss = /\.css$/.test(module);
            var node = document.createElement(iscss ? 'link' : 'script');
            var id = 'layui_layer_' + module.replace(/\.|\//g, '');
            if (!jz.art.path) return;
            if (iscss) {
                node.rel = 'stylesheet';
            }
            node[iscss ? 'href' : 'src'] = /^http:\/\//.test(module) ? module : jz.art.path + module;
            node.id = id;
            if (!jz(id)[0]) {
                head.appendChild(node);
            }
            //轮询加载就绪
            ; (function poll() {
                ; (iscss ? parseInt(jz(id).css('width')) === 1989 : jz[readyMethod || id]) ? function () {
                    fn && fn();
                    try { iscss || head.removeChild(node); } catch (e) { };
                }() : setTimeout(poll, 100);
            }());
            return this;
        },
        //创建
        create: function (e, c) {
            var o = document.createElement(e);
            c != undefined && c != "" && (o.className = c);
            return o;
        },
        //弹出层包
        wrap: function (obj) {
            var art = this.create('div', 'jzart jzart-anim');
            art.id = "jzart" + jz.random();
            if (obj.fixed) { art.style.position = "fixed"; }
            return art;
        },
        //头部
        top: function () {
            var top = this.create('div', 'jzart-top');
            top.id = "jzarttop" + jz.random();
            return top;
        },
        //头部 - 标题
        title: function (obj) {
            var title = this.create('div', 'jzart-top-title');
            title.innerHTML = obj.title == undefined ? "消息" : obj.title;
            return title;
        },
        //头部 - 关闭
        close: function (obj) {
            var close = this.create('a', ' jzart-ico jzart-top-close jzart-top-close1');
            if (obj.closeBtn) {
                var closeclass="jzart-ico jzart-top-close jzart-top-close"+obj.closeBtn;
                close = this.create('a', closeclass);
            }
            close.href = "javascript:void(0);";
            close.id = "jzarttopclose" + jz.random();
            close.title = "关闭";
            return close;
        },
        //底部按钮包
        bottom: function () {
            return this.create('div', 'jzart-bottom');
        },
        //底部 - 确定按钮
        ok: function (obj) {
            var ok = this.create('a', 'art-ok');
            ok.href = "javascript:void(0);";
            ok.id = "jzartok" + jz.random();
            ok.innerHTML = obj.okValue == undefined ? "确定" : obj.okValue;
            return ok;
        },
        //底部 - 取消按钮
        cancel: function (obj) {
            var cancel = this.create('a', 'art-cancel');
            cancel.href = "javascript:void(0);";
            cancel.id = "jzartcancel" + jz.random();
            cancel.innerHTML = obj.cancelValue == undefined ? "取消" : obj.cancelValue;
            return cancel;
        },
        //文本内容
        content: function (obj) {
            var content = this.create('div', 'jzart-content');
            obj.width != undefined && (content.style.minWidth = obj.width + "px");
            content.innerHTML = obj.content == undefined ? "" : obj.content;
            return content;
        },
        icon: function (obj) {
            var content = this.create('div', 'jzart-content jzart-padding');
            obj.width != undefined && (content.style.minWidth = obj.width + "px");
            var className = (obj.icon != undefined ? 'jzart-ico  jzart-ico' + obj.icon : '');
            var i = this.create('i', className);
            content.innerHTML = obj.content == undefined ? i.outerHTML: i.outerHTML+obj.content;
            return content;
        },
        //弹窗页面
        iframe: function (obj) {
            var iframe = this.create('iframe', 'jzart-iframe');
            iframe.src = obj.src;
            iframe.frameBorder = "0";
            iframe.scrolling = obj.scrolling ? "auto" : "no";
            if (typeof obj.width === "number") { iframe.style.width = obj.width + "px"; }
            if (typeof obj.height === "number") { iframe.style.height = obj.height + "px"; }
            return iframe;
        },
        //居中
        center: function (t,obj) {
            if (t.style.position == "fixed") {
                t.style.top = (jz.visualH(document) / 2) - (t.offsetHeight / 2) + "px";
                t.style.left = (jz.visualW(document) / 2) - (t.offsetWidth / 2) + "px";
            } else {
                //t.style.top = (jz.visualH(document) / 2) + jz.scrollH(document) - (t.offsetHeight / 2) + "px";              
                t.style.top = (jz.visualH(document) / 2) - (t.offsetHeight / 2) + "px";
                t.style.left = (jz.visualW(document) / 2) + jz.scrollW(document) - (t.offsetWidth / 2) + "px";
            }
            if (obj == undefined)            {
                return;
            }
            var type = typeof obj.offset === 'object';
            if (type) {
                t.style.top = obj.offset[0];
                t.style.left = obj.offset[1] || t.style.left;
            }
        },
        //遮罩层
        mask: function () {
            var mask = this.create('div', 'jzart-mask');
            return mask;
        },
        index:"",
        msgId: "",
        tipId: ""
    };

    /*  弹窗实现 参数列表：

     *  title：标题    text/html（jz.msg默认无）
     *  type: 原始层模式['dialog', 'iframe','msg' 'tips']
     *  icon：图标默认值为1、2、3、4......... 默认为0
     *  content：文本信息    text/html（jz.msg、jz.confirm 显示的文本或html，jz.iframe不传）
     *  time：倒计时关闭 单位：秒     number（jz.msg默认4秒，jz.confirm、jz.iframe默认不关闭）
     *  blank：点击空白关闭    bool（默认false，此关闭不触发弹窗关闭事件 有遮罩层失效）
     *  mask：遮罩层    bool（默认 false）
     *  fixed：绝对位置  bool（position:fixed）
     *  single：只弹出一个    bool
     *  offset：弹框位置
     *  shade: 遮罩层的 [0.4, '#000']
     *  drag：拖动     bool（jz.msg默认false，jz.confirm、jz.iframe 默认true）
     *  ok：确定回调     function（确定回调）
     *  okValue：确定按钮文本      text（默认“确定”，有确定按钮则生效）
     *  cancel：取消回调  function/bool（取消回调/不显示取消按钮）
     *  cancelValue：取消按钮文本      text（默认“取消”,有取消按钮则生效）
     *  close；窗口关闭回调    function/bool（关闭回调/不显示，jz.confirm没有，合并为cancel事件）
     *  src：弹窗地址    text（jz.msg、jz.confirm不传）
     *  width：弹窗宽度 单位：px     number（默认 400）
     *  height: 弹窗高度 单位：px      number（默认 200）
     *  scrolling: 弹窗滚动条    bool（默认false）
     */
    jz.msg = function (obj) {
        //外包
        var msg = jz.art.wrap(obj), id = msg.id;
        //弹窗堆叠顺序
        msg.style.zIndex = jz.art.zindex;
        //增加样式
        if (obj.type == "dialog") //confirm提示层
        {
            msg.className = msg.className + " jzart-dialog";
        }
        else if (obj.type == "iframe")
        { //弹出框          
            if (obj.closeBtn != undefined && obj.closeBtn != "")
            {
                msg.className = msg.className + " jzart-iframe  jzart-iframe"+obj.closeBtn;
            }
            else
            {
                msg.className = msg.className + " jzart-iframe";
            }          
        }
        else {//msg层
            msg.className = msg.className + " jzart-dialog jzart-msg jzart-hui ";
        }

        //活动窗口 顶部显示
        jz(msg).mousedown(function () { jz.art.zindex += 1; this.style.zIndex = jz.art.zindex; });
        //头部 有标题的前提
        if (obj.title != undefined) {
            //头部包
            var top = jz.art.top(),
            //标题
            title = jz.art.title(obj);
            //显示关闭按钮
            if (obj.close != false) {
                var close = jz.art.close(obj);
                top.appendChild(close);
                //关闭回调
                jz(close).click(function () {
                    if ((obj.close == undefined || obj.close() != false)) {
                        var iframeobj = document.getElementsByClassName('jzart-iframe');
                        if (iframeobj.length > 1) {
                            iframeobj[1].contentWindow.document.write('');
                            iframeobj[1].contentWindow.close();
                        }
                        jz(id).remove()
                        jz(id + "mask").remove();
                    }
                });
            }
            //载入头部
            top.appendChild(title);
            msg.appendChild(top);
        }
        else {
          //显示关闭按钮
          if (obj.close != false) {
            var close = jz.art.close(obj);
            document.body.appendChild(close);
            //关闭回调
            jz(close).click(function () {
                if ((obj.close == undefined || obj.close() != false)) {
                    var iframeobj = document.getElementsByClassName('jzart-iframe');
                    if (iframeobj.length > 1) {
                        iframeobj[1].contentWindow.document.write('');
                        iframeobj[1].contentWindow.close();
                    }
                jz(id).remove();
                jz(id + "mask").remove();
                jz(close.id).remove();
              }
            });
          }
        }
        //载入内容 没传入 src的前提
        if (obj.content != undefined && obj.src == undefined) {
            var content = jz.art.content(obj);
            //弹出框iframe
            if (obj.type != "iframe") {
                content = jz.art.icon(obj);
            }
            msg.appendChild(content);
        }
        //载入iframe
        if (obj.src != undefined) {
            var iframe = jz.art.iframe(obj);
            msg.appendChild(iframe);
            //关闭按钮的id 与 iframe的name属性值一样
            //子页面调用关闭 获取window.name值 模拟点击父页面id等于window.name的关闭按钮 触发关闭回调
            if (close) { close.id = iframe.name = "jzartiframe" + jz.random(); }
        }
        //底部按钮包 有标题的前提 没传入 src
        if (obj.title != undefined && obj.src == undefined) {
            var bottom = jz.art.bottom();
            //显示取消按钮
            if (obj.cancel != false) {
                //取消按钮
                var cancel = jz.art.cancel(obj);
                bottom.appendChild(cancel);
                //取消回调
                jz(cancel).click(function () {
                    if ((obj.cancel == undefined || obj.cancel() != false)) {
                        jz(id).remove(); jz(id + "mask").remove();
                    }
                })
            }
            //确定按钮
            var ok = jz.art.ok(obj);
            bottom.appendChild(ok);
            //确定回调
            jz(ok).click(function () {
                if ((obj.ok == undefined || obj.ok() != false)) {
                    jz(id).remove(); jz(id + "mask").remove();
                }
            });
            //载入底部按钮包
            msg.appendChild(bottom);
        }
        //显示遮罩层
        if (obj.mask) {
            var mask = jz.art.mask();
            mask.id = id + "mask";
            mask.style.zIndex = jz.art.zindex - 1;
            obj.shade=obj.shade != undefined ? obj.shade : [0.4, '#000'];
            mask.style.opacity = obj.shade[0];
            mask.style.background = obj.shade[1];
            document.body.appendChild(mask);
        }
        //弹出一个
        if (obj.single != false) { jz(jz.art.msgId).remove(); jz(jz.art.msgId + "mask").remove(); jz.art.msgId = id; }
        //显示弹窗
        document.body.appendChild(msg);
        //默认3秒关闭
        if (obj.time == undefined) { jz(id).remove(3000); jz(id + "mask").remove(3000); }
        else { if (obj.time != 0) { jz(id).remove(obj.time); jz(id + "mask").remove(obj.time); } }
        //点击空白关闭
        if (obj.blank && !obj.mask) { jz(id).blankClick() }
        //拖动
        if (obj.drag) {
            if (obj.title != undefined){
                jz(id).drag(top);
            }
            else {
                jz(id).drag();
            }
        }

        //弹出框方向由offset属性决定,否则全部居中显示
        jz.art.center(msg,obj);

        if (window.addEventListener) {
            window.addEventListener("resize", function () { jz.art.center(msg,obj) }, false);
        } else { window.attachEvent("onresize", function () { jz.art.center(msg, obj) }); }
        jz.index = id;
        return id;
    };

    /*  confirm  */
    jz.confirm = function (obj) {
        return jz.msg({
            title: obj.title == undefined ? "消息" : obj.title,
            type:"dialog",
            content: obj.content,
            icon:obj.icon,
            width: obj.width,
            time: obj.time == undefined ? 0 : obj.time,
            single: obj.single == undefined ? false : obj.single,
            drag: obj.drag == undefined ? true : obj.drag,
            blank: obj.blank,
            fixed: obj.fixed,
            mask: obj.mask,
            shade: obj.shade,
            ok: obj.ok,
            okValue: obj.okValue,
            cancel: obj.cancel,
            cancelValue: obj.cancelValue,
            close: obj.close
        })
    };

    /*  子页面回调 iframe关闭事件 子页面传入window.name  title:false则失效 */
    jz.closeback = function (name) { try { jz(name)[0].click(); } catch (e) { } };
    /*  iframe  */
    jz.iframe = function (obj) {
        return jz.msg({
            title: obj.title == false ? undefined : obj.title == undefined ? "窗口" : obj.title,
            type: "iframe",
            src: obj.src,
            time: obj.time == undefined ? 0 : obj.time,
            single: obj.single,
            drag: obj.drag == undefined ? true : obj.drag,
            blank: obj.blank,
            offset: obj.offset,
            closeBtn:obj.closeBtn,
            fixed: obj.fixed,
            mask: obj.mask,
            shade: obj.shade,
            width: obj.width,
            height: obj.height,
            scrolling: obj.scrolling,
            close: obj.close
        })
    };

    /*  小提示 tip  参数列表：
     *  target：id/object（提示目标id或对象）
     *  content：提示信息    text/html
     *  single：只弹出一个    bool
     *  time：倒计时关闭 单位：秒     number（默认不关闭）
     *  blank：点击空白关闭    bool（默认false）
     *  focus：焦点选中目标    bool（默认false）
     */
    jz.tip = function (obj) {
        //提示目标
        var tar = jz(obj.target)[0],
        //提示包
        tip = jz.art.wrap(obj), id = tip.id;
        tip.className += " " + obj.target.id;
        //弹窗堆叠顺序
        tip.style.zIndex = jz.art.zindex;
        //修改样式
        tip.className = tip.className + ' jzart-tips';
        //内容
        var content = jz.art.content(obj),align = 'bottom';//方向
        jz.each("top right left bottom".split(" "), function () {
            if (obj.align == this) { align = this; return false; }
        });
        //默认方向向下
        if (obj.align == undefined){
            obj.align = align;//方向
        }
        //三角符号
        var i = jz.art.create('i', 'jzart-TipsG');
        i.className += " jzart-tips-" + align;
        var oldinnerHTML = content.innerHTML;
        content.innerHTML += i.outerHTML;
        tip.appendChild(content);

        //活动窗口 顶部显示
        jz(tip).mousedown(function () { jz.art.zindex += 1; this.style.zIndex = jz.art.zindex; });
        //载入提示
        document.body.appendChild(tip);
        //弹出一个
        if (obj.single != false) { jz(jz.art.tipId).remove(); jz.art.tipId = id; }
        //倒计时关闭
        if (obj.time != undefined && obj.time != 0) { jz(id).remove(obj.time); }
        //点击空白关闭
        if (obj.blank) { jz(id).blankClick() }
        //选中焦点
        if (obj.focus) { tar.focus() }

        var oH, oW, x, y = 0;
        function autowh(align) {
             oH = tar.offsetHeight, oW = tar.offsetWidth,
                x = jz.xy(tar).sLeft, y = jz.xy(tar).sTop;

             switch (align) {
                case "top":
                    //t.style.top = y - tip.offsetHeight - 13 + "px";
                    tip.style.top = y - tip.offsetHeight - 10 + "px";
                    tip.style.left = (oW > 40 ? x : x - 25 + (oW / 2)) + "px";
                    i.className = "jzart-TipsG jzart-tips-" + align;
                    break;
                case "right":
                    //tip.style.top = oH > 40 ? y + "px" : y - 25 + (oH / 2) + "px";
                    tip.style.top = y + "px";
                    tip.style.left = x + oW + 13 + "px";
                    i.className = "jzart-TipsG jzart-tips-" + align;
                    break;
                case "left":
                    //tip.style.top = oH > 40 ? y + "px" : y - 25 + (oH / 2) + "px";
                    tip.style.top = y + "px";
                    tip.style.left = x - tip.offsetWidth - 13 + "px";
                    i.className = "jzart-TipsG jzart-tips-" + align;
                    break;
                default: //默认下方
                    //tip.style.top = y + oH + 13 + "px";
                    tip.style.top = y + oH + 10 + "px";
                    tip.style.left = oW > 40 ? x + "px" : x - 25 + (oW / 2) + "px";
                    i.className = "jzart-TipsG jzart-tips-" + align;
                    break;  //对象小于50 三角符号指向对象中间
             }

             content.innerHTML =oldinnerHTML+ i.outerHTML;
             tip.appendChild(content);
        };

        //根据位置重新定位
        function autoAlign(align) {
            autowh(align);

            /* 8*2为小三角形占据的空间 */
            if (align === "top") {
                y - (jz.scrollH(document) + tip.offsetHeight + 8 * 2) < 0 && autowh("bottom");
            } else if (align === "right") {
                jz.visualW(document) - (x + oW + tip.offsetWidth + 8 * 2) > 0 || autowh("left")();
            } else if (align === "left") {
                tip.offsetWidth + 8 * 2 - x > 0 && autowh("right");
            } else {
                (y - jz.scrollH(document) + oH + tip.offsetHeight + 8 * 2) - jz.visualH(document) > 0 && autowh("top");
            }
        }

        autoAlign(obj.align)

        if (window.addEventListener) {
            window.addEventListener("resize", function () { autoAlign(obj.align) }, false);
        } else { window.attachEvent("onresize", function () { autoAlign(obj.align) }); }
        //当前jz的层id序号
        jz.index = id;
        return id;
    };

    /*关闭*/
    jz.close = function () {
        document.getElementsByClassName('jzart-iframe')[1].contentWindow.document.write('');
        document.getElementsByClassName('jzart-iframe')[1].contentWindow.close();
        jz(jz.index).remove();
        jz(jz.index + "mask").remove();
    }

    //全部关闭
    jz.closeAll = function () {
        jz('.jzart').remove();
        jz('.jzart-mask').remove();
    }

    //关闭tips
    jz.closeTips = function () {
        jz('.layui-layer-content').remove();
    }

    jz.art.use('skin/jz.art.css');

})(apdialog)
