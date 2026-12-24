/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 刘淑
** 创建日期: 2017年09月05日 18时58分
** 描 述: 邮件工具组件
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var common;
    (function (common) {
        var emailvalite;
        (function (emailvalite_1) {
            var emailvalite = /** @class */ (function () {
                /*构造函数*/
                function emailvalite(opt) {
                    this.container = null;
                    this.items = null;
                    this.input = null;
                    this.containerCls = null;
                    this.itemCls = null;
                    this.activeCls = null;
                    this.width = null;
                    this.opacity = null;
                    this.data = null;
                    this.active = null;
                    this.visible = false;
                    this.isshow = true;
                    var self = this;
                    //添加邮箱特效的文本框
                    self.input = opt.input;
                    //div样式
                    self.containerCls = opt.containerCls || 'suggest-container';
                    //每一项的样式
                    self.itemCls = opt.itemCls || 'suggest-item';
                    //鼠标经过样式
                    self.activeCls = opt.activeCls || 'suggest-item focus';
                    //文本框宽度
                    self.width = opt.width;
                    //文本框透明度
                    self.opacity = opt.opacity;
                    //要添加的邮箱建议类型，这里固定9个，适合公司使用；也可以自定义添加
                    self.data = opt.data || ["qq.com", "163.com", "126.com", "sina.com", "sohu.com", "yeah.net", "hotmail.com", "allpass.com"];
                    self.inputname = opt.inputname;
                    //页面加载渲染特效
                    self.init();
                }
                /*页面加载渲染特效方法*/
                emailvalite.prototype.init = function () {
                    var self = this;
                    self.container = window.document.createElement('div');
                    self.attr(self.container, 'class', this.containerCls);
                    self.attr(self.container, 'id', "emailsuggest");
                    //当前窗口动态添加div
                    window.document.body.appendChild(self.container);
                    //给动态添加的div添加各种属性，保证能够和文本框相对齐
                    self.setPos();
                    var input = self.input;
                    //给文本框添加键盘按下松开事件
                    self.on(input, 'keyup', function (e) {
                        if (input.value == '') {
                            self.hide();
                        }
                        else {
                            self.onKeyup(e);
                        }
                    });
                    //给文本框添加失去焦点事件
                    self.on(input, 'blur', function (e) {
                        self.hide();
                    });
                    self.on(input, "focus", function (e) {
                        if (self.isshow) {
                            if (input.value == '') {
                                self.hide();
                            }
                            else {
                                self.onKeyup(0);
                            }
                        }
                    });
                    //鼠标经过事件
                    self.onMouseover();
                    //鼠标按下事件
                    self.onMousedown();
                };
                /*属性赋值*/
                emailvalite.prototype.attr = function (el, name, val) {
                    if (val === undefined) {
                        return el.getAttribute(name);
                    }
                    else {
                        el.setAttribute(name, val);
                        name == 'class' && (el.className = val);
                    }
                };
                /*浏览器验证*/
                emailvalite.prototype.brow = function (ua) {
                    return {
                        ie: /msie/.test(ua) && !/opera/.test(ua),
                        opera: /opera/.test(ua),
                        firefox: /firefox/.test(ua)
                    };
                };
                /*获取选中元素属性*/
                emailvalite.prototype.getPos = function (el) {
                    var pos = [0, 0], a = el;
                    if (el.getBoundingClientRect) {
                        var box = el.getBoundingClientRect();
                        pos = [box.left, box.top];
                    }
                    else {
                        while (a && a.offsetParent) {
                            pos[0] += a.offsetLeft;
                            pos[1] += a.offsetTop;
                            a = a.offsetParent;
                        }
                    }
                    return pos;
                };
                /*给div动态添加属性*/
                emailvalite.prototype.setPos = function () {
                    var input = this.input, pos = this.getPos(input), brow = this.brow, width = this.width, opacity = this.opacity, container = this.container;
                    container.style.cssText =
                        'position:absolute;overflow:hidden;left:'
                            + pos[0] + 'px;top:'
                            + (pos[1] + input.offsetHeight + window.pageYOffset) + 'px;width:'
                            + (brow.firefox ? input.clientWidth : input.offsetWidth - 1) + 'px;';
                    if (width) {
                        container.style.width = width + 'px';
                    }
                    if (opacity) {
                        if (this.brow.ie) {
                            container.style.filter = 'Alpha(Opacity=' + opacity * 100 + ');';
                        }
                        else {
                            container.style.opacity = (opacity == 1 ? '' : '' + opacity);
                        }
                    }
                };
                ;
                /*显示div*/
                emailvalite.prototype.show = function () {
                    this.setPos();
                    this.container.style.visibility = 'visible';
                    this.visible = true;
                };
                /*隐藏div*/
                emailvalite.prototype.hide = function () {
                    this.container.style.visibility = 'hidden';
                    this.visible = false;
                };
                /*添加事件*/
                emailvalite.prototype.on = function (el, type, fn) {
                    el.addEventListener ? el.addEventListener(type, fn, false) : el.attachEvent('on' + type, fn);
                };
                /*移除事件*/
                emailvalite.prototype.un = function (el, type, fn) {
                    el.removeEventListener ? el.removeEventListener(type, fn, false) : el.detachEvent('on' + type, fn);
                };
                /*键盘按下松开：键盘快捷键控制选项*/
                emailvalite.prototype.onKeyup = function (e) {
                    if (this.isshow) {
                        var container = this.container, input = this.input, iCls = this.itemCls, aCls = this.activeCls;
                        if (this.visible) {
                            switch (e.keyCode) {
                                // 回车默认文本框赋值第一个
                                case 13:
                                    if (this.active) {
                                        this.inputname.value = this.active.firstChild.data;
                                        this.hide();
                                    }
                                    return;
                                // 方向键上
                                case 38:
                                    if (this.active == null) {
                                        this.active = container.lastChild;
                                        this.attr(this.active, 'class', aCls);
                                        this.inputname.value = this.active.firstChild.data;
                                    }
                                    else {
                                        if (this.active.previousSibling != null) {
                                            this.attr(this.active, 'class', iCls);
                                            this.active = this.active.previousSibling;
                                            this.attr(this.active, 'class', aCls);
                                            this.inputname.value = this.active.firstChild.data;
                                        }
                                        else {
                                            this.attr(this.active, 'class', iCls);
                                            this.active = null;
                                            input.focus();
                                            this.inputname.value = input.getAttribute("curr_val");
                                        }
                                    }
                                    return;
                                // 方向键下:控制文本框值
                                case 40:
                                    if (this.active == null) {
                                        this.active = container.firstChild;
                                        this.attr(this.active, 'class', aCls);
                                        this.inputname.value = this.active.firstChild.data;
                                    }
                                    else {
                                        if (this.active.nextSibling != null) {
                                            this.attr(this.active, 'class', iCls);
                                            this.active = this.active.nextSibling;
                                            this.attr(this.active, 'class', aCls);
                                            // input.value = this.active.firstChild.data;
                                            this.inputname.value = this.active.firstChild.data;
                                        }
                                        else {
                                            this.attr(this.active, 'class', iCls);
                                            this.active = null;
                                            input.focus();
                                            this.inputname.value = input.getAttribute("curr_val");
                                        }
                                    }
                                    return;
                            }
                        }
                        //ESC键:隐藏div
                        if (e.keyCode == 27) {
                            this.hide();
                            this.inputname.value = this.attr(input, 'curr_val');
                            return;
                        }
                        if (input.value.indexOf('@') != -1) {
                            return;
                        }
                        this.items = [];
                        if (this.attr(input, 'curr_val') != input.value) {
                            this.container.innerHTML = '';
                            for (var i = 0, len = this.data.length; i < len; i++) {
                                var item = window.document.createElement('div');
                                this.attr(item, 'class', this.itemCls);
                                item.innerHTML = input.value + '@' + this.data[i];
                                this.items[i] = item;
                                this.container.appendChild(item);
                            }
                            this.attr(input, 'curr_val', input.value);
                        }
                        this.show();
                    }
                };
                /*鼠标经过div，添加样式*/
                emailvalite.prototype.onMouseover = function () {
                    var self = this, icls = this.itemCls, acls = this.activeCls;
                    this.on(this.container, 'mouseover', function (e) {
                        var target = e.target || e.srcElement;
                        if (target.className == icls) {
                            if (self.active) {
                                self.active.className = icls;
                            }
                            target.className = acls;
                            self.active = target;
                        }
                    });
                };
                /*鼠标按下事件：隐藏div*/
                emailvalite.prototype.onMousedown = function () {
                    var self = this;
                    this.on(this.container, 'mousedown', function (e) {
                        var target = e.target || e.srcElement;
                        if (target.getAttribute("class") != self.containerCls) {
                            self.inputname.value = target.innerHTML;
                        }
                        self.hide();
                    });
                };
                /*隐藏邮箱提示*/
                emailvalite.prototype.remove = function () {
                    this.isshow = false;
                };
                /*添加邮箱提示*/
                emailvalite.prototype.add = function () {
                    this.isshow = true;
                };
                return emailvalite;
            }());
            emailvalite_1.emailvalite = emailvalite;
        })(emailvalite = common.emailvalite || (common.emailvalite = {}));
    })(common = ap.common || (ap.common = {}));
})(ap || (ap = {}));
