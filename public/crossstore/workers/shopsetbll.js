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
    var crossstore;
    (function (crossstore) {
        importScripts("../../ap_core/ap_worker.js");
        var shopsetbll = /** @class */ (function (_super) {
            __extends(shopsetbll, _super);
            function shopsetbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取店铺信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopsetbll.prototype.getShopSetInfo = function (args, callback) {
                var parm = {
                    experimentID: args
                };
                this.initService("CrossStoreAPI", function (url) {
                    axios.get(url + "GetShopSetInfo", { params: parm }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
             * 更新/添加店铺信息
             * @param args 接口参数
             * @param callback 回调函数
             */
            shopsetbll.prototype.updateShopSet = function (args, callback) {
                this.initService("CrossStoreAPI", function (url) {
                    axios.post(url + "UpdateShopSet", args).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return shopsetbll;
        }(ap.core.worker));
        crossstore.shopsetbll = shopsetbll;
        var worker = new allpassdcsc.crossstore.shopsetbll();
    })(crossstore = allpassdcsc.crossstore || (allpassdcsc.crossstore = {}));
})(allpassdcsc || (allpassdcsc = {}));
