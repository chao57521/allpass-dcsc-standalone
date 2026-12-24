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
** 创建人: 杜梦婕
** 创建日期: 2022年3月24日 16时00分
** 描 述: datepicker组件_hh:mm
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var ui;
    (function (ui) {
        var widget;
        (function (widget) {
            var ap_time = /** @class */ (function (_super) {
                __extends(ap_time, _super);
                function ap_time(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(ap_time.prototype, "value", {
                    //设置值
                    get: function () {
                        return this._control["value"];
                    },
                    set: function (value) {
                        this._control["value"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                ap_time.prototype.init = function () {
                    var datepicker = this;
                    Vue.component("ap-time", {
                        template: Base64.decode(sessionStorage["ap-hvet-time"]),
                        data: function () {
                            return {
                                hour: "",
                                minute: "",
                                value: "",
                                disableddate: "",
                                popupDisplay: false,
                                hourList: ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23"],
                                minuteList: ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "51", "52", "53", "54", "55", "56", "57", "58", "59"]
                            };
                        },
                        props: {
                            classname: [String],
                            validate: [String, Object],
                            checkmsg: [String, Object],
                            toggle: {
                                type: String,
                                default: "down"
                            },
                            callback: {
                                type: Function
                            }
                        },
                        created: function () {
                            this.currDate = new Date;
                        },
                        watch: {
                            value: function () {
                                this.hour = this.value.split(':')[0];
                                this.minute = this.value.split(':')[1];
                            }
                        },
                        methods: {
                            inputClick: function (e) {
                                this.popupDisplay = true;
                                var self = this;
                                datepicker.winClick(self.$el, function () {
                                    self.popupDisplay = false;
                                    self.validatefn();
                                });
                            },
                            hourClick: function (val) {
                                this.hour = val;
                                this.getValue();
                            },
                            minuteClick: function (val) {
                                this.minute = val;
                                this.getValue();
                            },
                            parse: function (str) {
                                var date;
                                try {
                                    var list = str.split(':');
                                    if (list.length == 2 && parseInt(list[0]) && parseInt(list[1])) {
                                        return {
                                            hour: list[0],
                                            minute: list[1]
                                        };
                                    }
                                    return null;
                                }
                                catch (e) {
                                    return date = {
                                        hour: "00",
                                        minute: "00"
                                    };
                                }
                            },
                            getValue: function () {
                                if (this.hour != "" && this.minute != "") {
                                    this.value = this.hour + ":" + this.minute;
                                    if (this.callback) {
                                        this.callback();
                                    }
                                }
                            },
                            validatefn: function () {
                                if (!this.validate)
                                    return;
                                var dom = this.$el.querySelector(".Wdate");
                                if (dom.getAttribute("data-blur") == "false")
                                    return false;
                                var isError = ap.ui.widget.Validate.validInput(dom);
                                return isError;
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return ap_time;
            }(ap.core.ui));
            widget.ap_time = ap_time;
        })(widget = ui.widget || (ui.widget = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
