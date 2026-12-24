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
        var com;
        (function (com) {
            var toolbar = /** @class */ (function (_super) {
                __extends(toolbar, _super);
                function toolbar(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                toolbar.prototype.init = function () {
                    Vue.component("ap-toolbar", {
                        template: Base64.decode(sessionStorage["ap-hvet-toolbar"]),
                        props: {
                            fn: Function
                        },
                        methods: {
                            buttonClick: function () {
                                if (typeof (this.fn) == "function") {
                                    this.fn();
                                }
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return toolbar;
            }(ap.core.ui));
            com.toolbar = toolbar;
        })(com = ui.com || (ui.com = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
