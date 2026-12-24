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
            var backmenu = /** @class */ (function (_super) {
                __extends(backmenu, _super);
                function backmenu(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(backmenu.prototype, "options", {
                    get: function () {
                        return this._control["options"];
                    },
                    set: function (value) {
                        this._control["options"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(backmenu.prototype, "defaultOption", {
                    get: function () {
                        return this._control["defaultOption"];
                    },
                    set: function (value) {
                        this._control["defaultOption"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(backmenu.prototype, "defaultSubOption", {
                    get: function () {
                        return this._control["defaultSuboption"];
                    },
                    set: function (value) {
                        this._control["defaultSuboption"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(backmenu.prototype, "modelName", {
                    get: function () {
                        return this._control["modelName"];
                    },
                    set: function (value) {
                        this._control["modelName"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(backmenu.prototype, "logoName", {
                    get: function () {
                        return this._control["logoName"];
                    },
                    set: function (value) {
                        this._control["logoName"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(backmenu.prototype, "roleName", {
                    get: function () {
                        return this._control["roleName"];
                    },
                    set: function (value) {
                        this._control["roleName"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                //private LoginEntity: ap.scripts.common.ILoginEntity;
                backmenu.prototype.init = function () {
                    var self = this;
                    Vue.component("ap-backmenu", {
                        template: Base64.decode(sessionStorage["ap-hvet-backmenu"]),
                        props: {
                            navindex: String
                        },
                        data: function () {
                            return {
                                value: "",
                                options: [],
                                title: "",
                                defaultOption: 0,
                                defaultSuboption: 0,
                                modelName: "首页",
                                logoName: "",
                                isActive: false,
                                roleName: ""
                            };
                        },
                        created: function () {
                            var self = this;
                            var LoginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                            self.roleName = ap.common.commonenum.UserType[LoginEntity.userRole];
                        },
                        methods: {
                            menuClick: function (index, href) {
                                //this.defaultSuboption = index;
                                if (href != '') {
                                    window.location.href = href;
                                }
                                //console.log(index,this.defaultSuboption);
                            },
                            submenuClick: function (index, href) {
                                //this.defaultSuboption = index;
                                window.location.href = href;
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                return backmenu;
            }(ap.core.ui));
            com.backmenu = backmenu;
        })(com = ui.com || (ui.com = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
