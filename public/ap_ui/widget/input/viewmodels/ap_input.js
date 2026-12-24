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
** 描 述: input组件
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var ui;
    (function (ui) {
        var widget;
        (function (widget) {
            var input = /** @class */ (function (_super) {
                __extends(input, _super);
                /*构造函数*/
                function input(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(input.prototype, "value", {
                    /*value值设置*/
                    get: function () {
                        return this._control["value"] == null ? this._control["value"] : this._control["value"].toString().replace(/(^\s*)|(\s*$)/g, "");
                    },
                    set: function (value) {
                        this._control["value"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(input.prototype, "disabled", {
                    /*disabled值设置*/
                    get: function () {
                        return this._control["disabled"];
                    },
                    set: function (value) {
                        this._control["disabled"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                /*初始化组件*/
                input.prototype.init = function () {
                    Vue.component("ap-input", {
                        template: '<input :type="type" autocomplete="off" v-model="value" v-bind:laydire="laydire" v-on:input="onInput" :class="classname" :style="style" @blur="blur" @focus="focus" @keydown="keydown" @keyup="keyup" :placeholder="placeholder" :data-check="validate" :data-checkmsg="checkmsg" :maxlength="maxlength" :disabled="disabled"/>',
                        props: {
                            type: {
                                type: String,
                                default: "text"
                            },
                            style: String,
                            validate: [String, Object],
                            placeholder: [String],
                            checkmsg: [String, Object],
                            classname: {
                                type: String,
                                default: "allpass-input-regular"
                            },
                            laydire: String,
                            changefn: Function,
                            maxlength: String,
                            onkeydown: Function,
                            onkeyup: Function
                        },
                        data: function () {
                            return {
                                value: "",
                                disabled: false
                            };
                        },
                        watch: {
                            value: function (val) {
                                var self = this;
                                //仅对隐藏控件有效
                                if (this.type != "hidden")
                                    return;
                                if (!val)
                                    return;
                                setTimeout(function () {
                                    self.blur();
                                }, 10);
                            }
                        },
                        methods: {
                            onInput: function (event) {
                                if (this.changefn) {
                                    this.changefn(event);
                                }
                                //前者用v-model双向绑定,后者是data存储的input的值
                                this.$emit('input', event.target.value);
                                //this.storedvalue = event.target.value;
                            },
                            blur: function () {
                                if (!this.validate)
                                    return;
                                var dom = this.$el;
                                if (dom.getAttribute("data-blur") == "false")
                                    return false;
                                var isError = ap.ui.widget.Validate.validInput(dom);
                                return isError;
                            },
                            focus: function () {
                            },
                            keydown: function () {
                                if (this.onkeydown) {
                                    this.onkeydown();
                                }
                            },
                            keyup: function () {
                                if (this.onkeyup) {
                                    this.onkeyup();
                                }
                            }
                        },
                        created: function () {
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return input;
            }(ap.core.ui));
            widget.input = input;
        })(widget = ui.widget || (ui.widget = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
