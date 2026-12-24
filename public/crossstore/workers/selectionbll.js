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
** 创建日期: 2023年07月05日 17时00分
** 描 述:    跨境店铺运营_选品
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var ruralcommerce;
    (function (ruralcommerce) {
        importScripts("../../ap_core/ap_worker.js");
        var selectionbll = /** @class */ (function (_super) {
            __extends(selectionbll, _super);
            function selectionbll() {
                return _super.call(this) || this;
            }
            /**
            * 获取学生做的选品
            * @param args 接口参数
            * @param callback 回调函数
            */
            selectionbll.prototype.getGetSelectionList = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetGetSelectionList", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 获取学生做的选品
            * @param args 接口参数
            * @param callback 回调函数
            */
            selectionbll.prototype.getSelectionInfo = function (args, callback) {
                var res = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetSelectionInfo", { params: res }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 插入/编辑选品
             * @param args 接口参数
             * @param callback 回调函数
             */
            selectionbll.prototype.updateSelectionInfo = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateSelectionInfo", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return selectionbll;
        }(ap.core.worker));
        ruralcommerce.selectionbll = selectionbll;
        var worker = new allpassdcsc.ruralcommerce.selectionbll();
    })(ruralcommerce = allpassdcsc.ruralcommerce || (allpassdcsc.ruralcommerce = {}));
})(allpassdcsc || (allpassdcsc = {}));
