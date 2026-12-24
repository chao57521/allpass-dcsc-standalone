/// <reference path="ap_indexedb.ts" />
/// <reference path="../ajax/ap_ajax.ts" />
/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品部
** 创建人:      ly
** 创建日期:    2017年2月15日
** 描 述:       数据埋点
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var scripts;
    (function (scripts) {
        var dbloadscript = /** @class */ (function () {
            function dbloadscript() {
                this.ScriptPath = "";
                //当前层级
                this.CurrentIndex = 0;
                this.CurrentScriptLength = 1;
                this.ScriptLoadDoneCnt = 0;
            }
            dbloadscript.prototype.Load = function () {
                if (this.Scripts.length == 0)
                    return;
                this.CreateScript();
            };
            ///获取当前需要Load的js
            dbloadscript.prototype.GetCurrentLoadScript = function () {
                if (this.CurrentIndex > this.Scripts.length - 1) {
                    return null;
                }
                return this.Scripts[this.CurrentIndex];
            };
            //创建script
            dbloadscript.prototype.CreateScript = function () {
                var CurrentLoadScript = this.GetCurrentLoadScript();
                if (CurrentLoadScript == null) {
                    if (this.CallBack) {
                        this.CallBack();
                    }
                    return;
                }
                var LoadScript;
                this.CurrentScriptLength = CurrentLoadScript.length;
                this.ScriptLoadDoneCnt = 0;
                CurrentLoadScript.forEach(function (value) {
                    var script = document.createElement("script");
                    script.src = this.ScriptPath + value;
                    script.async = true;
                    document.head.appendChild(script);
                    script.onload = function () {
                        this.LoadNext();
                    }.bind(this);
                    //ref.parentNode.insertBefore(script, ref);
                }.bind(this));
            };
            dbloadscript.prototype.LoadNext = function () {
                this.ScriptLoadDoneCnt += 1;
                if (this.CurrentScriptLength == this.ScriptLoadDoneCnt) {
                    this.MoveNext();
                }
            };
            //load下一级js
            dbloadscript.prototype.MoveNext = function () {
                this.CurrentIndex += 1;
                if (this.CurrentIndex > this.Scripts.length) {
                    return;
                }
                //创建script标签
                this.CreateScript();
            };
            return dbloadscript;
        }());
        scripts.dbloadscript = dbloadscript;
    })(scripts = ap.scripts || (ap.scripts = {}));
})(ap || (ap = {}));
(function (ap) {
    var utility;
    (function (utility) {
        var db;
        (function (db) {
            //设备类型
            var ModelType;
            (function (ModelType) {
                ModelType[ModelType["PC"] = 0] = "PC";
                ModelType[ModelType["Phone"] = 1] = "Phone";
            })(ModelType = db.ModelType || (db.ModelType = {}));
            var DataBuriedPoint = /** @class */ (function () {
                function DataBuriedPoint() {
                    //定时发送时间
                    this.timeOut = 10000;
                    //indexdb数据库名            
                    this.dbName = "allpassdbp";
                    //模块表名
                    this.storeName = "dbpmodules";
                    //系统配置名
                    this.cstoreName = "dbpclient";
                    //默认为PC端数据埋点
                    this.dbpType = ModelType.PC;
                    this.columns = [
                        { name: 'id', primary: true },
                        { name: 'modulename', index: true },
                        { name: 'number', index: true },
                        { name: 'softname', index: true }
                    ];
                    this.ccolumns = [
                        { name: 'id', primary: true },
                        { name: 'resolution', index: true },
                        { name: 'operatesystem', index: true }
                    ];
                    this.phoneColumns = this.columns.concat({ name: 'softversion', index: true });
                    this.phoneCColumns = this.ccolumns.concat({ name: 'model', index: true });
                    //数据发送请求方式
                    this.type = "POST";
                    //true:已发送,false:未发送
                    this.hasSend = false;
                    //false:存在indexDB,true：不存在indexDB
                    this.hasIndexDB = false;
                    //模块名
                    this.moduleName = "";
                }
                //初始化
                DataBuriedPoint.prototype.Init = function () {
                    var scripts = [
                        ["../../ap_utility/dbp/localforage.min.js"],
                        ["../../ap_utility/dbp/ap_indexedb.js"]
                    ];
                    var loadjs = new ap.scripts.dbloadscript();
                    loadjs.Scripts = scripts;
                    loadjs.CallBack = function () {
                        //初始化创建数据库
                        this.createDB();
                        //刷新浏览器或关闭浏览器提示信息
                        this.onBeforeUnload();
                        //定时器
                        this.setInterval();
                    }.bind(this);
                    loadjs.Load();
                };
                //创建数据库
                DataBuriedPoint.prototype.createDB = function () {
                    //初始化db
                    //this.dbStore = new ap.utility.db.dataBaseStore(this.dbName);
                    //if (this.dbpType == ModelType.Phone) {
                    //    //创建手机端数据库
                    //    this.dbStore.addStores([{
                    //        storeName: this.storeName,
                    //        columns: this.phoneColumns
                    //    },
                    //        {
                    //            storeName: this.cstoreName,
                    //            columns: this.phoneCColumns
                    //        }]);
                    //}
                    //else {
                    //    //创建PC端数据库
                    //    this.dbStore.addStores([{
                    //        storeName: this.storeName,
                    //        columns: this.columns
                    //    },
                    //        {
                    //            storeName: this.cstoreName,
                    //            columns: this.ccolumns
                    //        }]);
                    //}
                    this.dbStore = new ap_utilities.ap_indexedb();
                    this.dbStore.Name = this.dbName;
                    this.hasIndexDB = true;
                };
                //获取终端设备系统环境
                DataBuriedPoint.prototype.getClientSystem = function () {
                    var u = navigator.userAgent;
                    //判断Mac
                    var isMac = (navigator.platform == "Mac68K") || (navigator.platform == "MacPPC") || (navigator.platform == "Macintosh") || (navigator.platform == "MacIntel");
                    if (isMac) {
                        return "Mac";
                    }
                    //判断Unix
                    var isUnix = (navigator.platform == "X11") && !isWin && !isMac;
                    if (isUnix) {
                        return "Unix";
                    }
                    //判断Linux
                    var isLinux = (String(navigator.platform).indexOf("Linux") > -1);
                    if (isLinux) {
                        //判断android终端设备
                        if (u.match(/android/i)) {
                            var isAndriod = u.match(/Android ([\d.]+)/i);
                            return isAndriod[0];
                        }
                        else {
                            return "Linux";
                        }
                    }
                    //判断Ios终端设备
                    if (u.match(/iPhone/i)) {
                        var isIos = u.match(/iPhone OS [0-9]_\d[_\d]* /i);
                        return isIos[0];
                    }
                    //判断Window
                    var isWin = (navigator.platform == "Win32") || (navigator.platform == "Windows");
                    var appVersion = navigator.appVersion;
                    if (isWin) {
                        var isWin2K = appVersion.indexOf("Windows NT 5.0") > -1 || appVersion.indexOf("Windows 2000") > -1;
                        if (isWin2K)
                            return "Win2000";
                        var isWinXP = appVersion.indexOf("Windows NT 5.1") > -1 || appVersion.indexOf("Windows XP") > -1;
                        if (isWinXP)
                            return "WinXP";
                        var isWin2003 = appVersion.indexOf("Windows NT 5.2") > -1 || appVersion.indexOf("Windows 2003") > -1;
                        if (isWin2003)
                            return "Win2003";
                        var isWinVista = appVersion.indexOf("Windows NT 6.0") > -1 || appVersion.indexOf("Windows Vista") > -1;
                        if (isWinVista)
                            return "WinVista";
                        var isWin7 = appVersion.indexOf("Windows NT 6.1") > -1 || appVersion.indexOf("Windows 7") > -1;
                        if (isWin7)
                            return "Win7";
                        var isWin8 = appVersion.indexOf("Windows NT 6.2") > -1 || appVersion.indexOf("Windows NT 6.3") > -1;
                        if (isWin8)
                            return "Win8";
                        var isWin10 = appVersion.indexOf("Windows NT 10.0") > -1;
                        if (isWin10)
                            return "Win10";
                    }
                    return "other";
                };
                //获取手机型号
                DataBuriedPoint.prototype.getClientModel = function () {
                    var u = navigator.userAgent;
                    var phoneModel = "";
                    if (u.match(/iPhone/i)) {
                        var sysArray = "";
                        //根据分辨率判断手机型号
                        var width = window.screen.width;
                        var height = window.screen.height;
                        // iphone 6 plus
                        if (width == 414 || height == 736) {
                            sysArray = "iphone 6 plus";
                        }
                        //iphone 6
                        else if (width == 375 || height == 667) {
                            sysArray = "iphone 6";
                        }
                        //iphone 5
                        else if (width == 320 || height == 568) {
                            sysArray = "iphone 5";
                        }
                        //iphone 4
                        else if (width == 320 || height == 480) {
                            sysArray = "iphone 4";
                        }
                        phoneModel = sysArray;
                    }
                    //如果是android设备终端
                    if (u.match(/android/i)) {
                        var sysandroidArray = u.match(";\s?([^;]+?)\s?(Build)?/");
                        phoneModel = sysandroidArray[1];
                    }
                    return phoneModel;
                };
                //插入数据
                DataBuriedPoint.prototype.Insert = function (moduleName, callback) {
                    var obj = this;
                    var dbStore = obj.dbStore;
                    obj.moduleName = moduleName;
                    //针对IOS设备safari浏览器IndexDB兼容问题
                    if (dbStore == undefined) {
                        var e = {
                            name: "no"
                        };
                        obj.checkIndexDB(e, callback);
                        return;
                    }
                    dbStore.useStore(obj.storeName);
                    //针对firefox浏览器43版本出现此问题UnknownError,直接向服务器提交数据
                    dbStore.checkIndexDB = function (e) {
                        obj.checkIndexDB(e, callback);
                    };
                    dbStore.GetAllValues(function (data) {
                        var flag = false;
                        //遍历数据源，查找相同项
                        var allNum = data.length;
                        var j = 1;
                        var params = {
                            modulename: obj.moduleName,
                            softname: obj.softName,
                            id: 0,
                            number: 0
                        };
                        //手机端数据埋点
                        if (obj.dbpType == ModelType.Phone) {
                            params.softversion = obj.softVersion;
                        }
                        for (var i = 0; i < allNum; i++) {
                            dbStore.useStore(obj.storeName);
                            dbStore.Get(i + 1, function (err, data) {
                                //有相同数据更新Number
                                if (data && obj.moduleName == data.modulename && obj.softName == data.softname) {
                                    params.id = data.id;
                                    params.number = data.number + 1;
                                    flag = true;
                                    dbStore.useStore(obj.storeName);
                                    dbStore.Set(params.id, params, function () {
                                        if (callback) {
                                            callback();
                                        }
                                        else {
                                            obj.ajaxPost(obj);
                                        }
                                    });
                                }
                                //遍历到最后一条，查找无相同项，执行if中语句
                                if (j == allNum && !flag) {
                                    dbStore.useStore(obj.storeName);
                                    //重置参数值
                                    params.id = allNum + 1;
                                    params.number = 1;
                                    dbStore.Set(params.id, params, function () {
                                        if (callback) {
                                            callback();
                                        }
                                        else {
                                            obj.ajaxPost(obj);
                                        }
                                    });
                                }
                                j++;
                            });
                        }
                        //indexDB中无记录，插入新的记录
                        if (allNum == 0) {
                            dbStore.useStore(obj.storeName);
                            params.id = allNum + 1;
                            params.number = 1;
                            dbStore.Set(params.id, params, function () {
                                if (callback) {
                                    callback(moduleName);
                                }
                                else {
                                    obj.ajaxPost(obj);
                                }
                            });
                        }
                    });
                };
                //检查indexdb是否存在
                DataBuriedPoint.prototype.checkIndexDB = function (e, callback) {
                    var obj = this;
                    if (obj.hasIndexDB)
                        return;
                    if ((e.name == "no" || e.name == "VersionError" || e.name == "UnknownError") && obj.moduleName != "") {
                        obj.hasIndexDB = true;
                        var ajax = new ap.utility.ajax.ajax();
                        ajax.url = obj.url;
                        ajax.type = obj.type;
                        //配置ajax参数
                        var data = {
                            id: 1,
                            modulename: obj.moduleName,
                            softname: obj.softName,
                            number: 1
                        };
                        var sysParam = {
                            resolution: window.screen.width + "*" + window.screen.height,
                            operatesystem: obj.getClientSystem()
                        };
                        //是否为手机端数据埋点
                        if (obj.dbpType == ModelType.Phone) {
                            //获取终端设备型号
                            sysParam.model = obj.getClientModel();
                            //获取版本号
                            data.softversion = obj.softVersion;
                        }
                        ajax.data = { "moduleParam": "[" + JSON.stringify(data) + "]", "clientParam": "[" + JSON.stringify(sysParam) + "]" };
                        ajax.onSuccess = function (response) {
                            var json = eval('(' + response + ')');
                            if (json.IsSuccess == "1") {
                                //清除数据
                                obj.moduleName = "";
                                obj.hasIndexDB = false;
                                if (callback) {
                                    callback();
                                }
                                else {
                                    obj.ajaxPost(obj);
                                }
                            }
                            //console.log(json.Message);
                        };
                        ajax.onError = function (response) {
                            if (response == "") {
                                //console.log("启动宿主服务");
                            }
                            else {
                                //console.log("更新失败");
                            }
                        };
                        ajax.debug = true;
                        ajax.load();
                    }
                };
                //删除数据库
                DataBuriedPoint.prototype.deleteDB = function () {
                    ////this.dbStore.deleteDataBase();
                    this.dbStore.Clear(null);
                };
                //删除indexDB中store
                DataBuriedPoint.prototype.deleteStore = function (storeName) {
                    this.dbStore.useStore(storeName);
                    ////this.dbStore.deleteStore(storeName);
                    this.dbStore.Clear(null);
                };
                //清空数据
                DataBuriedPoint.prototype.clear = function (storeName) {
                    this.dbStore.useStore(storeName);
                    ////this.dbStore.clear();
                    this.dbStore.Clear(null);
                };
                //Ajax
                DataBuriedPoint.prototype.ajaxPost = function (obj) {
                    if (obj == null) {
                        obj = this;
                    }
                    if (this.hasSend) {
                        return;
                    }
                    this.hasSend = true;
                    var ajax = new ap.utility.ajax.ajax();
                    ajax.url = obj.url;
                    ajax.type = obj.type;
                    obj.dbStore.useStore(obj.storeName);
                    //取indexDB中的所有数据
                    obj.dbStore.GetAllValues(function (data) {
                        //查询客户端配置表中是否有数据
                        obj.dbStore.useStore(obj.cstoreName);
                        obj.dbStore.GetAllValues(function (cdata) {
                            //如果客户端配置表不存在
                            if (cdata.length == 0) {
                                //初始化浏览器配置参数
                                var sysParam = {
                                    resolution: window.screen.width + "*" + window.screen.height,
                                    operatesystem: obj.getClientSystem()
                                };
                                //是否为手机端数据埋点
                                if (obj.dbpType == ModelType.Phone) {
                                    //获取终端设备型号
                                    sysParam.model = obj.getClientModel();
                                }
                                //保存浏览器配置
                                obj.dbStore.useStore(obj.cstoreName);
                                obj.dbStore.Set(1, {
                                    resolution: window.screen.width + "*" + window.screen.height,
                                    operatesystem: obj.getClientSystem(),
                                    model: sysParam.model //add by yqj
                                }, function (err, ndata) {
                                    //配置ajax参数
                                    ajax.data = { "moduleParam": JSON.stringify(data), "clientParam": JSON.stringify(ndata) }; //"[" + JSON.stringify(sysParam) + "]" };
                                    obj.ajaxCallBack(ajax, obj);
                                });
                            }
                            else {
                                //无数据的情况，不发送
                                if (data.length == 0) {
                                    obj.hasSend = false;
                                    //console.log("暂无数据");
                                    return;
                                }
                                ajax.data = { "moduleParam": JSON.stringify(data), "clientParam": JSON.stringify(cdata) }; //[] };
                                obj.ajaxCallBack(ajax, obj);
                            }
                        });
                    });
                };
                //Ajax 回调事件
                DataBuriedPoint.prototype.ajaxCallBack = function (ajax, obj) {
                    ajax.onSuccess = function (response) {
                        var json = eval('(' + response + ')');
                        if (json.IsSuccess == "1") {
                            //清除数据
                            obj.clear(obj.storeName);
                            obj.hasSend = false;
                        }
                        //console.log(json.Message);
                    };
                    ajax.onError = function (response) {
                        if (response == "") {
                            //console.log("启动宿主服务");
                        }
                        else {
                            //console.log("更新失败");
                        }
                        obj.hasSend = false;
                    };
                    ajax.debug = true;
                    ajax.load();
                };
                //刷新浏览器或关闭浏览器提示信息
                DataBuriedPoint.prototype.onBeforeUnload = function () {
                    var obj = this;
                    window.onbeforeunload = function (e) {
                        obj.ajaxPost(obj);
                        return;
                    };
                };
                //定时器
                DataBuriedPoint.prototype.setInterval = function () {
                    var obj = this;
                    var interval = setInterval(function () {
                        //if (obj.hasIndexDB) {
                        //    clearInterval(interval);
                        //} 
                        obj.ajaxPost(obj);
                    }.bind(obj), 5000); //obj.timeOut
                };
                return DataBuriedPoint;
            }());
            db.DataBuriedPoint = DataBuriedPoint;
        })(db = utility.db || (utility.db = {}));
    })(utility = ap.utility || (ap.utility = {}));
})(ap || (ap = {}));
