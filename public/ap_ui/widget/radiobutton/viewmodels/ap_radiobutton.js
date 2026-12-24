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
            var radiobutton = /** @class */ (function (_super) {
                __extends(radiobutton, _super);
                function radiobutton(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(radiobutton.prototype, "value", {
                    get: function () {
                        return this._control["value"];
                    },
                    set: function (value) {
                        this._control["value"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(radiobutton.prototype, "options", {
                    get: function () {
                        return this._control["options"];
                    },
                    set: function (value) {
                        this._control["options"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(radiobutton.prototype, "data", {
                    get: function () {
                        return this._control["data"];
                    },
                    set: function (value) {
                        this._control["data"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(radiobutton.prototype, "dataValueField", {
                    get: function () {
                        return this._control["dataValueField"];
                    },
                    set: function (value) {
                        this._control["dataValueField"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(radiobutton.prototype, "dataTextField", {
                    get: function () {
                        return this._control["dataTextField"];
                    },
                    set: function (value) {
                        this._control["dataTextField"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                radiobutton.prototype.init = function () {
                    Vue.component("ap-radiobutton", {
                        template: '<div class="allpass-rb-outer">' +
                            '<label v-for="(value,index) in options" class="m-radio"  @click="rdclick(value.value)" style="padding-right:8px;"><i :class="radioclass(index)"></i>{{value.text}}</label>' +
                            '</div>',
                        data: function () {
                            return {
                                value: "",
                                options: [],
                                data: [],
                                dataValueField: "",
                                dataTextField: ""
                            };
                        },
                        props: {
                            callback: Function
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
                            }
                        },
                        methods: {
                            radioclass: function (index) {
                                if (this.value) {
                                    return this.value == this.options[index].value ? "u-radio icon-radio icon-radiosel" : "u-radio icon-radio";
                                }
                                else {
                                    return "u-radio icon-radio";
                                }
                            },
                            rdclick: function (value) {
                                this.value = value;
                                console.log(value);
                                this.$emit('input', value);
                                if (this.callback) {
                                    this.callback(value);
                                }
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return radiobutton;
            }(ap.core.ui));
            widget.radiobutton = radiobutton;
        })(widget = ui.widget || (ui.widget = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
