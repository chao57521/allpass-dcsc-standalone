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
var ap;
(function (ap) {
    var module;
    (function (module) {
        var admin;
        (function (admin) {
            importScripts("../../ap_core/ap_worker.js");
            var feedbackbll = /** @class */ (function (_super) {
                __extends(feedbackbll, _super);
                function feedbackbll() {
                    return _super.call(this) || this;
                }
                //
                feedbackbll.prototype.feedBackSave = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + "FeedBackSave", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                //
                feedbackbll.prototype.getStudentFeedBackPageList = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "GetStudentFeedBackPageList", { params: args }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                return feedbackbll;
            }(ap.core.worker));
            admin.feedbackbll = feedbackbll;
            var worker = new ap.module.admin.feedbackbll();
        })(admin = module.admin || (module.admin = {}));
    })(module = ap.module || (ap.module = {}));
})(ap || (ap = {}));
