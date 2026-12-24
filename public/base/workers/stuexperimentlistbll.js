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
        var base;
        (function (base) {
            importScripts("../../ap_core/ap_worker.js");
            var stuexperimentlistbll = /** @class */ (function (_super) {
                __extends(stuexperimentlistbll, _super);
                function stuexperimentlistbll() {
                    return _super.call(this) || this;
                }
                //实验列表
                stuexperimentlistbll.prototype.getExperimentList = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.get(url + "GetExperimentList", { params: null }).then(function (response) {
                            callback(response.data);
                        }).catch(function (error) {
                            console.log(error);
                        });
                    });
                };
                //进入实验
                stuexperimentlistbll.prototype.enterExperiment = function (args, callback) {
                    this.initService("BaseAPI", function (url) {
                        axios.post(url + "EnterExperiment", args).then(function (response) {
                            callback(response.data);
                        });
                    });
                };
                return stuexperimentlistbll;
            }(ap.core.worker));
            base.stuexperimentlistbll = stuexperimentlistbll;
            var worker = new ap.module.base.stuexperimentlistbll();
        })(base = module.base || (module.base = {}));
    })(module = ap.module || (ap.module = {}));
})(ap || (ap = {}));
