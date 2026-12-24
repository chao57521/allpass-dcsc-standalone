/// <reference path="acbbcommon.ts" />
var ap;
(function (ap) {
    var scripts;
    (function (scripts) {
        var common;
        (function (common) {
            var acbbconfig = /** @class */ (function () {
                function acbbconfig() {
                }
                //获取配置文件内容
                acbbconfig.prototype.GetConfig = function (name, path) {
                    var sessionStore = new ap.utility.db.LocalStore("ACBB_allpassdcsc", ap.utility.db.DbType.sessionStorage);
                    var content = sessionStore.get(name);
                    if (name == "acbbBasicConfig") { content = undefined; }
                    if (content == undefined) {
                        content = acbbAjaxPackage.ajax_getcontent(acbbCommon.GetPath(path));
                        sessionStore.set(name, content);
                    }
                    if (name == "acbbBasicConfig" && window.__fixStandaloneOrigin) {
                        window.__fixStandaloneOrigin(content);
                    }
                    content.GetValue = function (name) {
                        return content[name];
                    };
                    return content;
                };
                return acbbconfig;
            }());
            common.acbbconfig = acbbconfig;
        })(common = scripts.common || (scripts.common = {}));
    })(scripts = ap.scripts || (ap.scripts = {}));
})(ap || (ap = {}));
acbbConfig = new ap.scripts.common.acbbconfig();
acbbBasicConfig = acbbConfig.GetConfig("acbbBasicConfig", "/ap_scripts/config/acbb_basicconfig.acg");
acbbColumnsName = acbbConfig.GetConfig("acbbColumnsName", "/ap_scripts/config/acbb_columnsname.acg");
acbbTips = acbbConfig.GetConfig("acbbTips", "/ap_scripts/config/acbb_tips.acg");
acbbWCF = acbbConfig.GetConfig("acbbWCF", "/ap_scripts/config/acbb_wCF.acg");
acbbBasicConfig.GetPluginValue = function (pluginName) {
    var pluginConfig = acbbBasicConfig.platform[pluginName];
    return location.protocol + "//" + pluginConfig.ip + (pluginConfig.port ? ":" + pluginConfig.port : "") + "/" + pluginConfig.route;
};
acbbBasicConfig.GetPluginValueNoRoute = function (pluginName) {
    var pluginConfig = acbbBasicConfig.platform[pluginName];
    return location.protocol + "//" + pluginConfig.ip + (pluginConfig.port ? ":" + pluginConfig.port : "") + "/";
};
acbbBasicConfig.GetPluginImgIP = function (pluginName) {
    var pluginConfig = acbbBasicConfig.platform[pluginName];
    return pluginConfig.ip;
};
acbbBasicConfig.GetPluginValueImg = function (pluginName) {
    var pluginConfig = acbbBasicConfig.platform[pluginName];
    return location.protocol + "//" + pluginConfig.ip + (pluginConfig.port ? ":" + pluginConfig.port : "") + "/" + pluginConfig.img_Name + "/" + pluginConfig.folder_Name + "/";
};
acbbBasicConfig.GetPluginValueOffice = function (pluginName) {
    var pluginConfig = acbbBasicConfig.platform[pluginName];
    return location.protocol + "//" + pluginConfig.ip + (pluginConfig.port ? ":" + pluginConfig.port : "") + "/" + pluginConfig.img_Name + "/" + pluginConfig.folder_Name + "/";
};
acbbBasicConfig.GetPluginValueVideo = function (pluginName) {
    var pluginConfig = acbbBasicConfig.platform[pluginName];
    return location.protocol + "//" + pluginConfig.ip + (pluginConfig.port ? ":" + pluginConfig.port : "") + "/" + pluginConfig.img_Name + "/" + pluginConfig.folder_Name + "/";
};
//获取视频第一针图片地址
acbbBasicConfig.GetPluginValueVideoImg = function (pluginName) {
    var pluginConfig = acbbBasicConfig.platform[pluginName];
    return location.protocol + "//" + pluginConfig.ip + (pluginConfig.port ? ":" + pluginConfig.port : "") + "/" + pluginConfig.img_Name + "/" + pluginConfig.folder_Name + "?fileName=";
};
//获取微场景中上传图片的路径
acbbBasicConfig.GetEqshowUpload = function () {
    return acbbBasicConfig.GetValue("eqshowupload");
};
acbbBasicConfig.GetEqshowPreview = function () {
    return location.protocol + "//" + acbbBasicConfig.GetValue("file_IP")
        + acbbBasicConfig.GetValue("web_Name")
        + acbbBasicConfig.GetValue("eqshowview");
};
acbbBasicConfig.GetEqshowImage = function () {
    return location.protocol + "//" + acbbBasicConfig.GetValue("file_IP")
        + acbbBasicConfig.GetValue("web_Name")
        + acbbBasicConfig.GetValue("eqshowimage");
};
acbbBasicConfig.GetEqshowFile = function () {
    return location.protocol + "//" + acbbBasicConfig.GetValue("file_IP")
        + acbbBasicConfig.GetValue("web_Name")
        + acbbBasicConfig.GetValue("eqshowfile");
};
acbbWCF.GetValue = function (name) {
    return location.protocol + "//" + acbbBasicConfig.GetValue("wcf_IP")
        + acbbBasicConfig.GetValue("wcf_Name")
        + acbbWCF[name];
};
acbbColumnsName.GetColonValue = function (name) {
    return acbbColumnsName.GetValue(name) + "：";
};
acbbTips.GetColonValue = function (name) {
    return acbbTips.GetValue(name) + "：";
};

/* Standalone edition: always resolve service endpoints to the current browser origin */
window.__fixStandaloneOrigin = function (cfg) {
    var host = location.host;
    var hostname = location.hostname;
    var port = location.port;
    cfg.front_IP = host;
    cfg.file_IP = host;
    cfg.webapi_IP = host;
    cfg.filebase_Url = "/";
    var plats = cfg.platform || {};
    for (var k in plats) {
        if (!plats.hasOwnProperty(k)) continue;
        if ("ip" in plats[k]) plats[k].ip = hostname;
        if ("port" in plats[k]) plats[k].port = port;
    }
    return cfg;
};
window.__fixStandaloneOrigin(acbbBasicConfig);
