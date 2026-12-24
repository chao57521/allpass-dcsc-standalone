/// <reference path="localforage.d.ts" />
var ap_utilities;
(function (ap_utilities) {
    var ap_indexedb = /** @class */ (function () {
        function ap_indexedb() {
        }
        ap_indexedb.prototype.Init = function () {
        };
        ap_indexedb.prototype.joinKey = function (key) {
            if (!this.Name) {
                this.Name = this.idGenerator();
            }
            return this.Name + "*" + key;
        };
        ap_indexedb.prototype.useStore = function (name) {
            this.Name = name;
        };
        ap_indexedb.prototype.checkIndexDB = function (e) {
        };
        ap_indexedb.prototype.checkEnv = function () {
            //firefox 43版本，读取indexedb数据创建blob有问题，因此直接使用内存下载，不支持断点
            var isFirefox = navigator.userAgent.toUpperCase().indexOf("FIREFOX") ? true : false; //是否是火狐
            if (isFirefox) {
                ////this.checkIndexDB(new Error(""));
            }
        };
        /*
        id生成器，为每个方法生成一个唯一id,用于执行后的回调
        */
        ap_indexedb.prototype.idGenerator = function (a) {
            if (a === void 0) { a = null; }
            return a ? (a ^ Math.random() * 16 >> a / 4).toString(16) : (1e7 + -1e3 + -4e3 + -8e3 + -1e11).toString(16).replace(/[018]/g, this.idGenerator);
        };
        /**
         * 设置属性值
         * @param key 键
         * @param value 值
         * @param callback 回调
         */
        ap_indexedb.prototype.Set = function (key, value, callback) {
            key = this.joinKey(key);
            return localforage.setItem(key, value, callback);
        };
        /**
         * 取值
         * @param key 键
         * @param callback 回调
         */
        ap_indexedb.prototype.Get = function (key, callback) {
            key = this.joinKey(key);
            return localforage.getItem(key, callback);
        };
        /**
         * 删除值
         * @param key 键
         */
        ap_indexedb.prototype.Remove = function (key) {
            key = this.joinKey(key);
            return localforage.removeItem(key);
        };
        /**
         * 取得所有值
         * @param callback 回调
         */
        ap_indexedb.prototype.GetAllValues = function (callback) {
            var result = [];
            localforage.keys(function (err, keys) {
                if (keys) {
                    var len = keys.length;
                    if (len == 0) {
                        if (callback)
                            callback(result);
                        return;
                    }
                    var i = 0;
                    var hasValue = false;
                    var rkeys = [];
                    for (var index in keys) {
                        var key = keys[index];
                        (function (key) {
                            if (key.substr(0, this.Name.length) === this.Name) {
                                hasValue = true;
                                rkeys.push(key);
                            }
                        }.bind(this))(key);
                    }
                    if (!hasValue) {
                        if (callback)
                            callback(result);
                    }
                    else {
                        len = rkeys.length;
                        var _loop_1 = function (key_1) {
                            localforage.getItem(key_1, function (err, value) {
                                var abstractKey = key_1.substr(this.Name.length + 1);
                                result[abstractKey] = value;
                                i++;
                                console.log(i);
                                if (i == len) {
                                    if (callback)
                                        callback(result);
                                }
                            }.bind(this_1));
                        };
                        var this_1 = this;
                        for (var _i = 0, rkeys_1 = rkeys; _i < rkeys_1.length; _i++) {
                            var key_1 = rkeys_1[_i];
                            _loop_1(key_1);
                        }
                    }
                }
                else {
                    if (callback)
                        callback(result);
                }
            }.bind(this));
        };
        /**
         * 取得总数量
         * @param callback
         */
        ap_indexedb.prototype.GetCount = function (callback) {
            var result = 0;
            var keys = localforage.keys(function (err, keys) {
                if (keys) {
                    var len = keys.length;
                    if (len == 0) {
                        if (callback)
                            callback(result);
                        return;
                    }
                    var i = 0;
                    var hasValue = false;
                    for (var index in keys) {
                        var key = keys[index];
                        (function (key) {
                            if (key.substr(0, this.Name.length) === this.Name) {
                                hasValue = true;
                                result++;
                            }
                            i++;
                            if (i == len) {
                                if (callback)
                                    callback(result);
                            }
                        }.bind(this))(key);
                    }
                    if (!hasValue) {
                        if (callback)
                            callback(result);
                    }
                }
                else {
                    if (callback)
                        callback(result);
                }
            }.bind(this));
        };
        /**
         * 清空数据
         * @param callback 回调
         */
        ap_indexedb.prototype.Clear = function (callback) {
            localforage.keys(function (err, keys) {
                if (keys) {
                    var len = keys.length;
                    var i = 0;
                    var hasValue = false;
                    var self = this;
                    for (var index in keys) {
                        var key = keys[index];
                        (function (key) {
                            if (key.substr(0, self.Name.length) === self.Name) {
                                hasValue = true;
                                localforage.removeItem(key);
                            }
                            i++;
                            if (i == len) {
                                if (callback)
                                    callback();
                            }
                        })(key);
                    }
                    if (!hasValue) {
                        if (callback)
                            callback();
                    }
                }
                else {
                    if (callback)
                        callback();
                }
            }.bind(this));
        };
        return ap_indexedb;
    }());
    ap_utilities.ap_indexedb = ap_indexedb;
})(ap_utilities || (ap_utilities = {}));
