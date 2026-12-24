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
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        importScripts("../../ap_core/ap_worker.js");
        var practicerecordsbll = /** @class */ (function (_super) {
            __extends(practicerecordsbll, _super);
            function practicerecordsbll() {
                return _super.call(this) || this;
            }
            //分页查询前台学习记录
            practicerecordsbll.prototype.getPracticeRecordPageList = function (args, callback) {
                this.initService("TeacherAPI", function (url) {
                    axios.get(url + "GetPracticeRecordPageList", { params: args }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                });
            };
            return practicerecordsbll;
        }(ap.core.worker));
        admin.practicerecordsbll = practicerecordsbll;
        var worker = new allpasshve.admin.practicerecordsbll();
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
