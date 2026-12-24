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
** 创建人:   刘淑
** 创建日期: 2022年08月24日 15时07分
** 描 述:   系统设置bll
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        importScripts("../../ap_core/ap_worker.js");
        var copyrightmanagebll = /** @class */ (function (_super) {
            __extends(copyrightmanagebll, _super);
            function copyrightmanagebll() {
                return _super.call(this) || this;
            }
            /**
             * 根据是否默认查询版权信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            copyrightmanagebll.prototype.getCopyRight = function (args, callback) {
                var self = this;
                var condition = { isDefault: 2 };
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetCopyRight", { params: condition }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 保存系统设置信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            copyrightmanagebll.prototype.updateCopyrightInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateCopyrightInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return copyrightmanagebll;
        }(ap.core.worker));
        admin.copyrightmanagebll = copyrightmanagebll;
        var worker = new allpasshve.admin.copyrightmanagebll();
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
