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
var allpassdcsc;
(function (allpassdcsc) {
    var base;
    (function (base) {
        importScripts("../../ap_core/ap_worker.js");
        var analysisbll = /** @class */ (function (_super) {
            __extends(analysisbll, _super);
            /**
             * 构造函数
             */
            function analysisbll() {
                return _super.call(this) || this;
            }
            /**
             * 根据学生编号获取学生班级和教师
             * @param args 接口参数
             * @param callback 回调函数
             */
            analysisbll.prototype.getStudentClassReport = function (args, callback) {
                this.initService("BaseAPI", function (url) {
                    axios.get(url + "GetStudentClassReport", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            /**
             * 报告
             * @param args 接口参数
             * @param callback 回调函数
             */
            analysisbll.prototype.getReportInfo = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetReportInfo", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return analysisbll;
        }(ap.core.worker));
        base.analysisbll = analysisbll;
        var worker = new allpassdcsc.base.analysisbll();
    })(base = allpassdcsc.base || (allpassdcsc.base = {}));
})(allpassdcsc || (allpassdcsc = {}));
