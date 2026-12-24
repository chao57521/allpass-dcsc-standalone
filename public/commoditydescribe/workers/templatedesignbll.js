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
** 描 述:    商品描述模板设计bll
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var module;
    (function (module) {
        var lotemplatedesign;
        (function (lotemplatedesign) {
            importScripts("../../ap_core/ap_worker.js");
            var templatedesignbll = /** @class */ (function (_super) {
                __extends(templatedesignbll, _super);
                function templatedesignbll() {
                    return _super.call(this) || this;
                }
                /**
                 * 获取该考试下学生商品描述模板设计信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                templatedesignbll.prototype.getDescriptionTemplateInfoByUser = function (args, callback) {
                    this.initService("CommodityDescribeAPI", function (url) {
                        axios.get(url + "GetDescriptionTemplateInfoByUser", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 获取该考试下学生商品描述模板设计信息
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                templatedesignbll.prototype.getCommodityDescription = function (args, callback) {
                    this.initService("CommodityDescribeAPI", function (url) {
                        var condition = {
                            taskDataID: args
                        };
                        axios.get(url + "GetCommodityDescription", { params: condition }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 保存商品描述模板设计
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                templatedesignbll.prototype.updateDescriptionTemplateInfo = function (args, callback) {
                    this.initService("CommodityDescribeAPI", function (url) {
                        axios.post(url + 'UpdateDescriptionTemplateInfo', args).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 保存商品描述模板设计（删除细节展示模块）
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                templatedesignbll.prototype.delScriptionTemplateInfo = function (args, callback) {
                    this.initService("CommodityDescribeAPI", function (url) {
                        axios.post(url + 'UpdateDescriptionTemplateInfo', args).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                /**
                 * 获取已创建平台
                 * @param args 接口参数
                 * @param callback 回调函数
                 */
                templatedesignbll.prototype.uploadFileToOss = function (args, callback) {
                    var res = {
                        url: args.url,
                        type: args.type
                    };
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "UploadFileToOss", { params: res }).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                return templatedesignbll;
            }(ap.core.worker));
            lotemplatedesign.templatedesignbll = templatedesignbll;
            var worker = new ap.module.lotemplatedesign.templatedesignbll();
        })(lotemplatedesign = module.lotemplatedesign || (module.lotemplatedesign = {}));
    })(module = ap.module || (ap.module = {}));
})(ap || (ap = {}));
