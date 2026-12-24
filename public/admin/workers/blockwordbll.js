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
** 创建日期: 2022年09月23日 11时56分
** 描 述:    屏蔽词管理bll
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        importScripts("../../ap_core/ap_worker.js");
        var blockwordbll = /** @class */ (function (_super) {
            __extends(blockwordbll, _super);
            /**
             * 构造函数
             */
            function blockwordbll() {
                return _super.call(this) || this;
            }
            /**
             * 获取屏蔽词列表
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.getBlockWordList = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "GetBlockWordList", { params: null }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            /**
            * 保存屏蔽词
            * @param args 接口参数
            * @param callback 回调函数
            */
            blockwordbll.prototype.updateBlockWordInfo = function (args, callback) {
                this.initService("AdminAPI", function (url) {
                    axios.post(url + 'UpdateBlockWordInfo', args).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 删除屏蔽词
             * @param args 接口参数
             * @param callback 回调函数
             */
            blockwordbll.prototype.delBlockWordInfo = function (args, callback) {
                var self = this;
                this.initService("AdminAPI", function (url) {
                    axios.get(url + "DelBlockWordInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    });
                });
            };
            return blockwordbll;
        }(ap.core.worker));
        admin.blockwordbll = blockwordbll;
        var worker = new allpasshve.admin.blockwordbll();
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
