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
            //表格
            var table = /** @class */ (function (_super) {
                __extends(table, _super);
                function table(id) {
                    var _this = _super.call(this, id) || this;
                    _this.init();
                    return _this;
                }
                Object.defineProperty(table.prototype, "columns", {
                    //table列
                    get: function () {
                        return this._control["columns"];
                    },
                    set: function (value) {
                        this._control["columns"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "checkbox", {
                    //checkbox样式
                    get: function () {
                        return this._control["checkbox"];
                    },
                    set: function (value) {
                        this._control["checkbox"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "tabledata", {
                    //列表数据
                    get: function () {
                        return this._control["tabledata"];
                    },
                    set: function (value) {
                        this._control["tabledata"] = value;
                        table.i += 1;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "key", {
                    //主键
                    get: function () {
                        return this._control["key"];
                    },
                    set: function (value) {
                        this._control["key"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "disabled", {
                    //置灰选项
                    get: function () {
                        return this._control["disabled"];
                    },
                    set: function (value) {
                        this._control["disabled"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "values", {
                    //checkbox点中以后的根据key获取的返回值
                    get: function () {
                        return this._control["values"];
                    },
                    set: function (value) {
                        this._control["values"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "indexes", {
                    //checkbox点中以后的index
                    get: function () {
                        return this._control["indexes"];
                    },
                    set: function (value) {
                        this._control["indexes"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "checkboxClick", {
                    //checkbox点击
                    get: function () {
                        return this._control["checkboxclick"];
                    },
                    set: function (value) {
                        this._control["checkboxclick"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "operateClick", {
                    //操作列点击
                    get: function () {
                        return this._control["operateclick"];
                    },
                    set: function (value) {
                        this._control["operateclick"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "showAllSelected", {
                    //全选按钮显示
                    get: function () {
                        return this._control["showallselected"];
                    },
                    set: function (value) {
                        this._control["showallselected"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                Object.defineProperty(table.prototype, "TotalCount", {
                    get: function () {
                        return this._control["TotalCount"];
                    },
                    set: function (value) {
                        this._control["TotalCount"] = value;
                    },
                    enumerable: false,
                    configurable: true
                });
                table.prototype.init = function () {
                    Vue.component("ap-table", {
                        template: Base64.decode(sessionStorage["ap-hvet-table"]),
                        data: function () {
                            return {
                                init: true,
                                columns: [],
                                checkbox: {},
                                tabledata: [],
                                checked: [],
                                allchecked: false,
                                key: "",
                                values: [],
                                indexes: [],
                                disabled: [],
                                showallselected: true,
                                TotalCount: 1
                            };
                        },
                        updated: function () {
                            //用计数器来区分开始的没有数据和表格后面的没有数据
                            if (table.i > 0) {
                                this.init = false;
                            }
                        },
                        watch: {
                            tabledata: function (val) {
                                var self = this;
                                self.checked = [];
                                self.values = [];
                                if (!self.init) {
                                    self.indexes = [];
                                }
                                this.tabledata.forEach(function (val, index, arr) {
                                    if (self.indexes.indexOf(index) > -1) {
                                        self.checked.push({ "checked": true });
                                        self.values.push(self.tabledata[index][self.key]);
                                    }
                                    else {
                                        self.checked.push({ "checked": false });
                                    }
                                });
                                self.allchecked = false;
                                //修改在第一页全选，添加一条数据后，全选报错的问题
                                //if (self.disabled.length <= 0) {
                                //    this.tabledata.forEach(function (val, index, arr) {
                                //        self.disabled.push({ "disabled": false });
                                //    })
                                //}
                            }
                        },
                        methods: {
                            operateclick: function (index, event) {
                                alert(index + ":::" + event);
                            },
                            checkboxclick: function (index, value, event) {
                                //如果置灰就返回
                                if (this.disabled[index] && this.disabled[index].disabled)
                                    return;
                                var self = this;
                                var count = 0;
                                var abledcount = 0;
                                self.values = [];
                                self.indexes = [];
                                this.checked[index].checked = !this.checked[index].checked;
                                this.checked.forEach(function (val, index, arr) {
                                    if (!val.checked) {
                                        self.allchecked = false;
                                    }
                                    else {
                                        count++;
                                        self.values.push(self.tabledata[index][self.key]);
                                        self.indexes.push(index);
                                    }
                                });
                                this.disabled.forEach(function (val, index, arr) {
                                    if (self.disabled[index].disabled)
                                        abledcount++;
                                });
                                if (count == (this.tabledata.length - abledcount)) {
                                    this.allchecked = true;
                                }
                            },
                            selectallclick: function (event) {
                                var self = this;
                                this.values = [];
                                this.indexes = [];
                                if (this.allchecked) {
                                    this.checked.forEach(function (val, index, arr) {
                                        //修改在第一页全选，添加一条数据后，全选报错的问题
                                        if (self.disabled.length <= 0 || !self.disabled[index].disabled) {
                                            self.checked[index].checked = false;
                                        }
                                    });
                                    this.allchecked = false;
                                }
                                else {
                                    this.checked.forEach(function (val, index, arr) {
                                        //修改在第一页全选，添加一条数据后，全选报错的问题
                                        if (self.disabled.length <= 0 || !self.disabled[index].disabled) {
                                            self.checked[index].checked = true;
                                            self.values.push(self.tabledata[index][self.key]);
                                            self.indexes.push(index);
                                        }
                                    });
                                    this.allchecked = true;
                                }
                            }
                        },
                        mounted: function () {
                            var _this = this;
                            ap.core.ui.CONTROLS[this.$el.id]._control = this.$root.$children.filter(function (ctl, index) { return ctl.$el.id == _this.$el.id; })[0];
                        }
                    });
                };
                table.i = 0;
                return table;
            }(ap.core.ui));
            widget.table = table;
        })(widget = ui.widget || (ui.widget = {}));
    })(ui = ap.ui || (ap.ui = {}));
})(ap || (ap = {}));
