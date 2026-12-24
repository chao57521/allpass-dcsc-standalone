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
** 创建人: 何健伟
** 创建日期: 2017年12月15日 09时00分
** 描 述: pager组件
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var ui;
    (function (ui) {
        var widget;
        (function (widget) {
            var splitpager = /** @class */ (function (_super) {
                __extends(splitpager, _super);
                function splitpager(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(splitpager.prototype, "pageCount", {
                    //页数
                    get: function () {
                        return this._control["pagecount"];
                    },
                    set: function (value) {
                        this._control["pagecount"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(splitpager.prototype, "pageTotalNum", {
                    //总页数
                    get: function () {
                        return this._control["pageTotalNum"];
                    },
                    set: function (value) {
                        this._control["pageTotalNum"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(splitpager.prototype, "currentPage", {
                    //目前页面
                    get: function () {
                        return this._control["currentpage"];
                    },
                    set: function (value) {
                        this._control["currentpage"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(splitpager.prototype, "callback", {
                    //回调
                    get: function () {
                        return this._control["callback"];
                    },
                    set: function (value) {
                        this._control["callback"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(splitpager.prototype, "pageSize", {
                    //回调
                    get: function () {
                        return this._control["pageSize"];
                    },
                    set: function (value) {
                        this._control["pageSize"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                splitpager.prototype.init = function () {
                    Vue.component("ap-splitpager", {
                        created: function () {
                            this.$options.template = Base64.decode(sessionStorage["ap-hvet-splitpager"]);
                        },
                        data: function () {
                            return {
                                pages: [],
                                currentpage: 1,
                                pageSize: 10,
                                pagecount: 0,
                                pageTotalNum: 0,
                                startindex: {
                                    type: Number,
                                    default: 1
                                },
                                endindex: {
                                    type: Number,
                                    default: 1
                                },
                                isPageEmpty: false,
                                pageinterval: 5
                            };
                        },
                        watch: {
                            pagecount: function () {
                                //如果当前页数大于页码数量就调到最后一页，用于删除最后一页所有数据
                                if (this.currentpage > this.pagecount) {
                                    this.pages = [];
                                    //这里考虑两种情况
                                    if (this.pagecount % this.pageinterval > 0) {
                                        this.startindex = this.currentpage - this.currentpage % this.pageinterval + 1;
                                        this.endindex = this.pagecount >= (this.currentpage - this.currentpage % this.pageinterval + this.pageinterval) ? (this.currentpage - this.currentpage % this.pageinterval + this.pageinterval) : this.pagecount;
                                    }
                                    else {
                                        this.startindex = this.pagecount == 0 || (this.pagecount - this.pageinterval + 1) <= 0 ? 1 : this.pagecount - this.pageinterval + 1;
                                        this.endindex = this.pagecount <= 0 ? 1 : this.pagecount;
                                    }
                                    this.currentpage = this.pagecount == 0 ? 1 : this.pagecount;
                                    for (var i = this.startindex; i <= this.endindex; i++) {
                                        this.pages.push(i);
                                    }
                                }
                                else if (this.currentpage > 1) {
                                    //用户点击过新页
                                    this.pages = [];
                                    this.startindex = this.currentpage - this.currentpage % this.pageinterval + 1;
                                    this.endindex = this.pagecount >= (this.currentpage - this.currentpage % this.pageinterval + this.pageinterval) ? (this.currentpage - this.currentpage % this.pageinterval + this.pageinterval) : this.pagecount;
                                    //this.currentpage = currentpage;
                                    for (var i = this.startindex; i <= this.endindex; i++) {
                                        this.pages.push(i);
                                    }
                                }
                                else {
                                    this.pages = [];
                                    this.startindex = 1;
                                    this.endindex = (this.startindex + this.pageinterval - 1) < this.pagecount ? (this.startindex + this.pageinterval - 1) : this.pagecount;
                                    this.currentpage = this.pagecount == 0 || this.currentpage <= 0 ? 1 : this.currentpage;
                                    for (var i = this.startindex; i <= this.endindex; i++) {
                                        this.pages.push(i);
                                    }
                                }
                            },
                            endindex: function () {
                                this.pages = [];
                                //先置空渲染完成再次重新复制渲染,解决“在第六页时,点击上一页,光标从第一页闪跳一下，再跳转至第五页”
                                this.$nextTick(function () {
                                    for (var i = this.startindex; i <= this.endindex; i++) {
                                        this.pages.push(i);
                                    }
                                });
                            },
                            currentpage: function () {
                                if (this.currentpage == 1) {
                                    this.gotopagefirst();
                                }
                                this.callback();
                            }
                        },
                        methods: {
                            prepage: function () {
                                if (this.currentpage <= 1)
                                    return;
                                this.currentpage -= 1;
                                var index = Math.floor((this.currentpage - 1) / this.pageinterval);
                                if (this.currentpage < this.startindex) {
                                    this.startindex = this.pageinterval * index + 1;
                                    this.endindex = this.pageinterval * (index + 1);
                                }
                            },
                            nextpage: function () {
                                if (this.currentpage >= this.pagecount)
                                    return;
                                this.currentpage += 1;
                                if (this.currentpage > this.endindex) {
                                    this.startindex += this.pageinterval;
                                    this.endindex += this.pageinterval;
                                    this.endindex = this.pagecount > this.endindex ? this.endindex : this.pagecount;
                                }
                            },
                            preinterval: function () {
                                var index = Math.floor((this.currentpage - 1) / this.pageinterval);
                                index = index - 1 > 0 ? index - 1 : 0;
                                this.currentpage = index * this.pageinterval + 1;
                                this.startindex = this.currentpage;
                                this.endindex = (this.startindex + this.pageinterval) > this.pagecount ? this.pagecount : (this.startindex + this.pageinterval - 1);
                            },
                            nextinterval: function () {
                                var index = Math.floor((this.currentpage - 1) / this.pageinterval);
                                var totalindex = Math.floor(this.pagecount / this.pageinterval);
                                index = index + 1 < totalindex ? index + 1 : totalindex;
                                this.currentpage = index * this.pageinterval + 1;
                                this.startindex = this.currentpage;
                                this.endindex = (this.startindex + this.pageinterval) > this.pagecount ? this.pagecount : (this.startindex + this.pageinterval - 1);
                            },
                            gotopage: function (pageindex) {
                                this.currentpage = pageindex;
                            },
                            gotopagefirst: function () {
                                this.startindex = 1;
                                this.endindex = (this.startindex + this.pageinterval - 1) < this.pagecount ? (this.startindex + this.pageinterval - 1) : this.pagecount;
                            },
                            callback: function () {
                            },
                            changePagesize: function () {
                                var pageSize = parseInt(event.currentTarget.options[event.currentTarget.selectedIndex].value);
                                this.pageSize = pageSize;
                                this.callback();
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return splitpager;
            }(ap.core.ui));
            widget.splitpager = splitpager;
        })(widget = ui.widget || (ui.widget = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
