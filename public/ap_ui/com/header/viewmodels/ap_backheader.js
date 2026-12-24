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
            var backheader = /** @class */ (function (_super) {
                __extends(backheader, _super);
                function backheader(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(backheader.prototype, "logoPath", {
                    get: function () {
                        return this._control["logoPath"];
                    },
                    set: function (value) {
                        this._control["logoPath"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(backheader.prototype, "title", {
                    get: function () {
                        return this._control["title"];
                    },
                    set: function (value) {
                        this._control["title"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(backheader.prototype, "roleName", {
                    get: function () {
                        return this._control["roleName"];
                    },
                    set: function (value) {
                        this._control["roleName"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                backheader.prototype.init = function () {
                    Vue.component("ap-backheader", {
                        template: Base64.decode(sessionStorage["ap-hvet-backheader"]),
                        data: function () {
                            return {
                                logoPath: "",
                                title: "",
                                roleName: ""
                            };
                        },
                        created: function () {
                            var self = this;
                            var LoginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                            self.logoPath = LoginEntity.logoPath;
                            self.title = LoginEntity.backTitle;
                            self.roleName = ap.common.commonenum.UserType[LoginEntity.userRole];
                        },
                        methods: {
                            logoutClick: function () {
                                window.location.href = "../../login.html";
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return backheader;
            }(ap.core.ui));
            com.backheader = backheader;
        })(com = ui.com || (ui.com = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
