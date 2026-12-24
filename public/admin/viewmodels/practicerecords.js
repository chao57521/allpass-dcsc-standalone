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
        var practicerecords = /** @class */ (function (_super) {
            __extends(practicerecords, _super);
            function practicerecords(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.keyWord = "";
                _this.list = [];
                _this.total = 0;
                _this.isRender = false;
                _this.searchEntity = {
                    keyWord: "",
                    pageIndex: 1,
                    pageSize: 50
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            practicerecords.prototype.initAtInteractive = function () {
                var self = practicerecordsSelf;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
            };
            /*初始化静态数据*/
            practicerecords.prototype.renderData = function () {
                var self = practicerecordsSelf;
                var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
                self.menu.options = commonFunction.getMenu(loginEntity.userRole == 3 ? ap.common.commonenum.UserType.管理员 : ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = 7;
                self.search();
            };
            /*页面js,css加载完成*/
            practicerecords.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            practicerecords.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /*查询*/
            practicerecords.prototype.search = function () {
                var self = practicerecordsSelf;
                self.searchEntity.keyWord = self.keyWord;
                self.action("/getPracticeRecordPageList/searchEntity");
            };
            /*查询回调*/
            practicerecords.prototype.on_getPracticeRecordPageList = function (data) {
                var self = practicerecordsSelf;
                if (data && data.Items) {
                    self.list = data.Items;
                    self.total = data.TotalNum;
                }
                else {
                    self.list = [];
                    self.total = 0;
                }
                self.isRender = true;
            };
            return practicerecords;
        }(ap.core.page));
        admin.practicerecords = practicerecords;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var practicerecordsSelf = new allpasshve.admin.practicerecords("../workers/practicerecordsbll.js");
