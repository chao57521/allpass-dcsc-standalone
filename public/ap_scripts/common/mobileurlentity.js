var ap;
(function (ap) {
    var scripts;
    (function (scripts) {
        var common;
        (function (common) {
            var mobileurlentity = /** @class */ (function () {
                function mobileurlentity() {
                    this.EntityName = "MobileUrlEntity";
                    this.acbbstore = new ap.utility.db.LocalStore("ACBB", ap.utility.db.DbType.sessionStorage);
                }
                Object.defineProperty(mobileurlentity, "instance", {
                    get: function () {
                        if (!this.obj)
                            this.obj = new mobileurlentity();
                        return this.obj;
                    },
                    enumerable: false,
                    configurable: true
                });
                mobileurlentity.prototype.getMobileUrlEntityEntity = function () {
                    var _mobileUrlEntity = this.acbbstore.get(this.EntityName);
                    var mobileUrlEntity = [];
                    if (_mobileUrlEntity) {
                        _mobileUrlEntity.forEach(function (value, index, arr) {
                            var obj = {};
                            obj.Url = value.Url;
                            obj.BlogID = value.BlogID;
                            obj.NowDate = value.NowDate;
                            obj.PageIndex = value.PageIndex;
                            obj.TabIndex = value.TabIndex;
                            obj.Scroll = value.Scroll;
                            obj.miniprigram = value.miniprigram;
                            mobileUrlEntity.push(obj);
                        });
                    }
                    return mobileUrlEntity;
                };
                mobileurlentity.prototype.setMobileUrlEntity = function (responseData) {
                    this.acbbstore.set(this.EntityName, responseData);
                };
                mobileurlentity.prototype.clearMobileUrlEntity = function () {
                    this.acbbstore.remove(this.EntityName);
                };
                mobileurlentity.obj = null;
                return mobileurlentity;
            }());
            common.mobileurlentity = mobileurlentity;
        })(common = scripts.common || (scripts.common = {}));
    })(scripts = ap.scripts || (ap.scripts = {}));
})(ap || (ap = {}));
