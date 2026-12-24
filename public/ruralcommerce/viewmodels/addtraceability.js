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
** 创建人:
** 创建日期: 2020年12月14日
** 描 述: 添加脚本策划
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var ruralcommerce;
    (function (ruralcommerce) {
        var addtraceability = /** @class */ (function (_super) {
            __extends(addtraceability, _super);
            function addtraceability(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.traceSourceInfo = [];
                _this.list = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            addtraceability.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            addtraceability.prototype.renderData = function () {
                var self = this;
                var defaultTrace = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '种植时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '采收时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 4, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 5, type: 2, name: '全生长期图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 6, type: 2, name: '肥料使用记录', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 7, type: 2, name: '农药使用记录', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 8, type: 2, name: '关键环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 9, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 10, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                var parentTrace = (window.parent && window.parent !== window && parent.productinfoself && parent.productinfoself.traceSourceInfo && parent.productinfoself.traceSourceInfo.length) ? parent.productinfoself.traceSourceInfo : defaultTrace;
                self.traceSourceInfo = JSON.parse(JSON.stringify(parentTrace));
                self.list = [];
                var lasttype = 0;
                var index = -1;
                self.traceSourceInfo.forEach(function (item) {
                    if (item.type != lasttype) {
                        index++;
                        var data = { type: item.type, data: [item] };
                        self.list.push(data);
                    }
                    else {
                        self.list[index].data.push(item);
                    }
                    lasttype = item.type;
                });
            };
            /*页面js,css加载完成，相当于window.onload()*/
            addtraceability.prototype.initAtComplete = function () {
                var self = addtraceabilityself;
            };
            /*初始化动态数据*/
            addtraceability.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            addtraceability.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            addtraceability.prototype.save = function () {
                var self = addtraceabilityself;
                var isEmpty = 1;
                self.list.forEach(function (item) {
                    item.data.forEach(function (subitem) {
                        if (subitem.isChoose == 1) {
                            isEmpty = 2;
                        }
                    });
                });
                if (isEmpty == 1) {
                    Dialog.Alert("请至少选择一个", 8);
                    return;
                }
                parent.productinfoself.settraceability(self.list);
                window.parent.Dialog.Close();
            };
            addtraceability.prototype.checkitem = function (index, subindex) {
                var self = addtraceabilityself;
                if (self.list[index].data[subindex].isChoose == 1) {
                    self.list[index].data[subindex].isChoose = 2;
                }
                else {
                    self.list[index].data[subindex].isChoose = 1;
                }
            };
            return addtraceability;
        }(ap.core.page));
        ruralcommerce.addtraceability = addtraceability;
    })(ruralcommerce = AllpassHVE.ruralcommerce || (AllpassHVE.ruralcommerce = {}));
})(AllpassHVE || (AllpassHVE = {}));
var addtraceabilityself = new AllpassHVE.ruralcommerce.addtraceability("../workers/productbll.js");
