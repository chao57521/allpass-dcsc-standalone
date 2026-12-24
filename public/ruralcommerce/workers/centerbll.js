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
** 创建人:   ls
** 创建日期: 2023年05月12日 17时42分
** 描 述:    农产品农产品选品
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        importScripts("../../ap_core/ap_worker.js");
        var centerbll = /** @class */ (function (_super) {
            __extends(centerbll, _super);
            function centerbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取学生做的数据中心数据
             * @param args 接口参数
             * @param callback 回调函数
             */
            centerbll.prototype.getDataCenterInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("RuralCommerceAPI", function (url) {
                    axios.get(url + "GetDataCenterInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑数据中心
             * @param args 接口参数
             * @param callback 回调函数
             */
            centerbll.prototype.updateDataCenterInfo = function (args, callback) {
                this.initService("RuralCommerceAPI", function (url) {
                    axios.post(url + "UpdateDataCenterInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return centerbll;
        }(ap.core.worker));
        ruralcommerce.centerbll = centerbll;
        var worker = new allpassdcsc.ruralcommerce.centerbll();
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
