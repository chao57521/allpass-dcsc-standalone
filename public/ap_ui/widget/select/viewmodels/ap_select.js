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
var ap;
(function (ap) {
    var ui;
    (function (ui) {
        var widget;
        (function (widget) {
            var select = /** @class */ (function (_super) {
                __extends(select, _super);
                function select(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(select.prototype, "value", {
                    get: function () {
                        return this._control["value"];
                    },
                    set: function (value) {
                        this._control["value"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(select.prototype, "text", {
                    get: function () {
                        return this._control["wrappedText"];
                    },
                    set: function (value) {
                        this._control["wrappedText"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(select.prototype, "options", {
                    get: function () {
                        return this._control["options"];
                    },
                    set: function (value) {
                        this._control["options"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(select.prototype, "data", {
                    get: function () {
                        return this._control["data"];
                    },
                    set: function (value) {
                        this._control["data"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(select.prototype, "dataValueField", {
                    get: function () {
                        return this._control["dataValueField"];
                    },
                    set: function (value) {
                        this._control["dataValueField"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(select.prototype, "dataTextField", {
                    get: function () {
                        return this._control["dataTextField"];
                    },
                    set: function (value) {
                        this._control["dataTextField"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(select.prototype, "isEnable", {
                    get: function () {
                        return this._control["isEnable"];
                    },
                    set: function (value) {
                        this._control["isEnable"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                select.prototype.init = function () {
                    var select = this;
                    Vue.component("ap-select", {
                        template: '<div :class="className" data-id="m-select">' +
                            '<div  v-on:mouseleave="divMouseout" class="dropdown" data-id="m-select">' +
                            '<div class="dropdown-toggle" @click="buttonClick" data-id="m-select" ><label v-bind:title="wrappedText" :style="{width:swidth}" data-id="m-select">{{wrappedText}}</label><span class="arrow" data-id="m-select"><i data-id="m-select"></i></span></div>' +
                            '<div class="scroll-list-wrap"  data-id="m-select" data-scroll="scrollMe" v-show="isshow" >' +
                            '<ul class="option scroll-list" :style="ulstyle" v-on:mouseleave="divMouseout" data-id="m-select">' +
                            '<li data-id="m-select" v-for="(item,index) in options" @click="itemClick(index)"><a data-id="m-select" v-bind:title="item.text">{{item.text}}</a></li >' +
                            '</ul>' +
                            '</div><div data-id="m-select" v-show="isscrollshow" class="scroll-bg" style="height: 170px; top:33px"><div class="scroll-block"  style="height: 40px;" :style={top:top}></div></div>' +
                            '</div>' +
                            '</div>',
                        props: {
                            text: String,
                            type: String,
                            btnstyle: {
                                type: String,
                                default: ""
                            },
                            swidth: {
                                type: String,
                                default: "133px"
                            },
                            ulstyle: {
                                type: String,
                                default: ""
                            },
                            itemcallback: {
                                type: Function
                            },
                            liheight: {
                                type: String,
                                default: "24px"
                            },
                            className: {
                                type: String,
                                default: "m-select"
                            }
                        },
                        data: function () {
                            return {
                                options: [],
                                value: "",
                                data: [],
                                dataValueField: "",
                                dataTextField: "",
                                display: true,
                                isEnable: true,
                                wrappedText: this.text,
                                width: 1582,
                                height: 1400,
                                heightfix: 120,
                                scrollBarHeightDiff: 0,
                                factHeightDiff: 0,
                                cssCore: 'webkit',
                                isValidDrag: false,
                                top: "0px",
                                heightFix: 400,
                                _top: 0,
                                max: 321,
                                nowTop: 0,
                                scrollArr: [],
                                start: {},
                                delta: {},
                                _thisScroll: "",
                                _t: false,
                                sb: "",
                                sk: "",
                                step: 0,
                                h: 0,
                                H: 0,
                                isshow: false,
                                isscrollshow: false
                            };
                        },
                        watch: {
                            data: function () {
                                var self = this;
                                if (!(this.dataValueField && this.dataTextField))
                                    return;
                                this.options = [];
                                this.data.forEach(function (value, index, arr) {
                                    var obj = {};
                                    obj.value = value[self.dataValueField];
                                    obj.text = value[self.dataTextField];
                                    self.options.push(obj);
                                });
                            },
                            options: function () {
                                var self = this;
                                var o = self.$el.querySelector(".scroll-list-wrap");
                                while (o.tagName.toUpperCase() !== 'BODY') {
                                    self._thisScroll = o.getAttribute('data-scroll');
                                    if (self._thisScroll) {
                                        self.scrollArr.push(self._thisScroll);
                                        break;
                                    }
                                    else {
                                        o = o.parentNode;
                                    }
                                }
                                ;
                                //var H = self.$el.querySelector("#" + self.contain).offsetHeight;
                                var H = self.options.length * parseFloat(self.liheight.split("px")[0]);
                                var fd = self.factHeightDiff;
                                var fx = self.heightfix;
                                var h = fx ? fx : self.height - fd;
                                h = H - 1 < h ? H : h;
                                var fh = self.scrollBarHeightDiff;
                                var S = h - fh;
                                var s = h / H * S;
                                s = s > S ? S + 1 : s;
                                //self.$el.querySelector(".scroll-list-wrap").style.width = self.swidth;
                                self.$el.querySelector(".scroll-list-wrap").style.height = h + 'px';
                                self.h = h;
                                self.H = H;
                                //console.log(h + "," + H);
                                try {
                                    self.$el.querySelector(".scroll-bg").style.height = S + 'px';
                                    self.$el.querySelector(".scroll-block").style.height = s * 0.9 + 'px';
                                }
                                catch (e) {
                                }
                                self.max = ~~(S - s + 1);
                                self.step = s;
                                self.$el.querySelector(".scroll-list").style.position = "relative";
                                o.onmouseover = function (e) {
                                    e.cancelBubble = true;
                                    o.onmousewheel = self.wheelScroll;
                                    /*Firefox注册事件*/
                                    if (document.addEventListener) {
                                        o.addEventListener('DOMMouseScroll', self.wheelScroll, false);
                                    }
                                    select.winClick(self.$el, function () {
                                        self.isshow = false;
                                        self.isscrollshow = false;
                                    });
                                };
                                self.$el.onmousedown = function (e) {
                                    if (e.target.className == "scroll-bg") {
                                        self.sb = e.target;
                                        self.bgMouseDown();
                                    }
                                    else if (e.target.className == "scroll-block") {
                                        self.sb = self.$el.querySelector(".scroll-bg");
                                        self.sk = e.target;
                                        self.skMouseDown();
                                    }
                                    else {
                                    }
                                };
                                //self.$el.onmouseout = function (e) {
                                //    select.windMouseout(self.$el, function () {
                                //        self.isshow = false;
                                //        self.isscrollshow = false;
                                //    });
                                //}
                                document.body.onmouseup = function () {
                                    document.body.onmousemove = null;
                                    if (self.isValidDrag) {
                                        self.restart();
                                    }
                                };
                            }
                        },
                        created: function () {
                            this.cssCore = function (testCss) {
                                switch (true) {
                                    case testCss.webkitTransition === '':
                                        return 'webkit';
                                        break;
                                    case testCss.MozTransition === '':
                                        return 'Moz';
                                        break;
                                    case testCss.msTransition === '':
                                        return 'ms';
                                        break;
                                    case testCss.OTransition === '':
                                        return 'O';
                                        break;
                                    default:
                                        return '';
                                }
                            };
                            //(document.createElement('ComicView').style);
                            //document.getElementById(".scroll-list").style.position = "absolute";
                        },
                        methods: {
                            divMouseout: function (e) {
                                //divmouseoption
                                //if(  e.currentTarget.getAttribute("data-id") == "divmouseoption"){
                                this.isshow = false;
                                this.isscrollshow = false;
                            },
                            buttonClick: function () {
                                if (!this.isEnable) {
                                    return;
                                }
                                if (!this.options) {
                                    return;
                                }
                                if (!this.isshow) {
                                    this.isshow = true;
                                    if (this.H === this.h) {
                                        //this.$el.querySelector(".scroll-bg").style.display = 'none';
                                        this.isscrollshow = false;
                                    }
                                    else {
                                        //this.$el.querySelector(".scroll-bg").style.display = 'block';
                                        this.isscrollshow = true;
                                    }
                                }
                                else {
                                    this.isshow = false;
                                    this.isscrollshow = false;
                                }
                            },
                            itemClick: function (index) {
                                var self = this;
                                this.isshow = false;
                                this.isscrollshow = false;
                                self.wrappedText = self.options[index].text;
                                this.$emit("input", self.options[index].value);
                                self.value = self.options[index].value;
                                if (self.itemcallback) {
                                    this.itemcallback(self.wrappedText, self.value);
                                }
                            },
                            //备注：原名cssCore
                            cssCoreClick: function (testCss) {
                                switch (true) {
                                    case testCss.webkitTransition === '':
                                        return 'webkit';
                                        break;
                                    case testCss.MozTransition === '':
                                        return 'Moz';
                                        break;
                                    case testCss.msTransition === '':
                                        return 'ms';
                                        break;
                                    case testCss.OTransition === '':
                                        return 'O';
                                        break;
                                    default:
                                        return '';
                                }
                            },
                            translate: function () {
                                if (this.cssCore !== '') {
                                    return function (o, x, y) {
                                        o[this.cssCore + 'Transform'] = 'translate(' + x + 'px,' + y + 'px) translateZ(0)';
                                    };
                                }
                                else {
                                    return function (o, x, y) {
                                        o.left = x + 'px';
                                        o.top = y + 'px';
                                    };
                                }
                            }(),
                            pull: function (e) {
                                if (this._top < 0) {
                                    this._top = 0;
                                }
                                else if (this._top > this.max) {
                                    this._top = this.max;
                                }
                                try {
                                    this.top = this._top + 'px';
                                    //this.translate(this.$el.querySelector(".scroll-list").style, 0, (this._top / this.max * (this.h - this.H)) >> 0);
                                    this.$el.querySelector(".scroll-list").style.top = ((this._top / this.max * (this.h - this.H)) >> 0) + "px";
                                }
                                catch (e) {
                                }
                                //this.top = parseInt(this.top.split("px")[0]) + 8 + "px";
                            },
                            goScroll: function (e) {
                                var len = this.scrollArr.length, o;
                                e = e || window.event;
                                if (e.preventDefault) {
                                    e.preventDefault();
                                }
                                else {
                                    e.returnValue = false;
                                }
                                if (this.isValidDrag) {
                                    this.delta = {
                                        X: e.clientX - this.start.X,
                                        Y: e.clientY - this.start.Y
                                    };
                                    this._top = this.nowTop + this.delta.Y;
                                    this.pull();
                                }
                            },
                            runScroll: function (e) {
                            },
                            wheelScroll: function (e) {
                                var isFromScroll = false, direct, thisScroll, o;
                                e = e || window.event;
                                o = e.target || e.srcElement;
                                while (o.tagName.toUpperCase() !== 'BODY') {
                                    thisScroll = o.getAttribute('data-scroll');
                                    if (thisScroll) {
                                        isFromScroll = true;
                                        break;
                                    }
                                    else {
                                        o = o.parentNode;
                                    }
                                }
                                if (!isFromScroll)
                                    return;
                                if (e.preventDefault) {
                                    e.preventDefault();
                                }
                                else {
                                    e.returnValue = false;
                                }
                                direct = -e.wheelDelta || e.detail;
                                direct = direct < 0 ? -1 : 1;
                                this.wheelMove(direct);
                            },
                            wheelMove: function (dir) {
                                this._top = this.nowTop + (this.h / this.options.length / 2) * dir;
                                this.pull();
                                this.nowTop = this._top;
                            },
                            skMouseDown: function (e) {
                                this.isValidDrag = true;
                                document.body.onmousemove = this.goScroll;
                                this.addClass(this.sb, 'scroll-scrolling');
                                this.removeClass(this.$el.querySelector(".scroll-list"), "moved");
                                e = e || window.event;
                                this.start = {
                                    X: e.clientX,
                                    Y: e.clientY,
                                    time: +new Date
                                };
                                this.delta = {};
                            },
                            bgMouseDown: function (e) {
                                e = e || window.event;
                                //if ((e.target || e.srcElement) === sk) return
                                this._top = e.offsetY < this.nowTop ? this.nowTop - (this.step * .7) >> 0
                                    : this.nowTop + (this.step * .7) >> 0;
                                this.pull();
                                this.nowTop = this._top;
                            },
                            addClass: function (o, cls) {
                                var oN = o.className;
                                if (oN.indexOf(cls) === -1) {
                                    o.className = oN + ' ' + cls;
                                }
                            },
                            removeClass: function (o, cls) {
                                var oN = o.className, arrName, arrNow;
                                if (oN.indexOf(cls) === -1)
                                    return;
                                arrName = oN.split(' ');
                                arrNow = arrName.length;
                                while (arrNow--) {
                                    if (arrName[arrNow] === cls) {
                                        arrName.splice(arrNow, 1);
                                    }
                                }
                                o.className = arrName.join(' ');
                            },
                            restart: function () {
                                this.isValidDrag = false;
                                this.removeClass(this.sb, 'scroll-scrolling');
                                this.addClass(this.$el.querySelector(".scroll-list"), 'moved');
                                if (!this.delta.Y)
                                    return;
                                this.nowTop = this._top;
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            var self = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                            //if (document.addEventListener) {
                            //    document.addEventListener('DOMMouseScroll', self.wheelScroll, false);
                            //}
                        }
                    });
                };
                return select;
            }(ap.core.ui));
            widget.select = select;
        })(widget = ui.widget || (ui.widget = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
