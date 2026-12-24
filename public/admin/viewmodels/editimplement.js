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
 ** 创建日期: 2022年04月26日
 ** 描 述: 管理员
 **-----------------------------------------------------------------
 ******************************************************************/
var allpasshve;
(function (allpasshve) {
    var admin;
    (function (admin) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var editimplement = /** @class */ (function (_super) {
            __extends(editimplement, _super);
            function editimplement(businessName) {
                var _this = _super.call(this, businessName, '') || this;
                _this.isSave = false;
                _this.index = new ap.scripts.common.acbbcommon().getQueryString("index");
                _this.secType = "";
                _this.saveEneity = {
                    PromotionGuaranteeID: "00000000-0000-0000-0000-000000000000",
                    Content: "",
                    Type: { isVue: true, refid: "selStatus", key: "value" },
                    Answer: 1,
                    Options: [{ "id": 1, "option": "选项一：", "content": "", "answer": true },
                        { "id": 2, "option": "选项二：", "content": "", "answer": false },
                        { "id": 3, "option": "选项三：", "content": "", "answer": false }]
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            editimplement.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
                self.selStatus = new ap.ui.widget.select("selStatus");
            };
            /*初始化静态数据*/
            editimplement.prototype.renderData = function () {
                var self = this;
                self.selStatus.options = new ap.common.commonjson().planChannels;
                self.selStatus.text = "请选择";
                var planOptions = (window.parent && window.parent !== window && parent.marketingPlanSelf && parent.marketingPlanSelf.PlanOptions) || [];
                if (self.index != "" && planOptions[self.index]) {
                    var PlanOptions = planOptions[self.index];
                    self.saveEneity.PromotionGuaranteeID = PlanOptions.PromotionGuaranteeID;
                    self.saveEneity.Content = PlanOptions.Content;
                    //self.saveEneity.Type = PlanOptions.Type;
                    self.saveEneity.Answer = PlanOptions.Answer;
                    try { self.saveEneity.Options = typeof PlanOptions.Options === "string" ? JSON.parse(PlanOptions.Options) : (PlanOptions.Options || self.saveEneity.Options); } catch (e) { }
                    self.selStatus.text = new ap.common.commonjson().planChannels[PlanOptions.Type - 1].text;
                    self.selStatus.value = PlanOptions.Type;
                    self.secType = new ap.common.commonjson().planChannels[PlanOptions.Type - 1].text;
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            editimplement.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            editimplement.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            editimplement.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            editimplement.prototype.save = function () {
                var self = editImplementSelf;
                if (!$(".m-formbox").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.action("/updatePromotionGuarante/saveEneity");
            };
            editimplement.prototype.selClick = function (text) {
                var self = editImplementSelf;
                self.secType = text;
                Vue.nextTick(function () {
                    $("#hidSel").validate();
                });
            };
            editimplement.prototype.on_updatePromotionGuarante = function (data) {
                var _this = this;
                if (data.flag == 1) {
                    Dialog.Alert("保存成功！", 1);
                    parent.marketingPlanSelf.srcBzChannge();
                    setTimeout(function () {
                        _this.cancelBut();
                    }, 1000);
                }
                else if (data.flag == -2) {
                    Dialog.Alert("保存失败！", -1);
                }
            };
            editimplement.prototype.changeType = function (index) {
                var self = editImplementSelf;
                self.saveEneity.Options.forEach(function (ele) {
                    if (ele.id == index + 1) {
                        ele.answer = true;
                        self.saveEneity.Answer = ele.id;
                    }
                    else {
                        ele.answer = false;
                    }
                });
            };
            editimplement.prototype.addOption = function () {
                var self = editImplementSelf;
                if (self.saveEneity.Options.length == 5) {
                    Dialog.Alert("最多只能添加5个选项！", -1);
                    return;
                }
                if (self.saveEneity.Options.length == 3) {
                    var option = { "id": 4, "option": "选项四：", "content": "", "answer": false };
                    self.saveEneity.Options.push(option);
                }
                else {
                    var option = { "id": 5, "option": "选项五：", "content": "", "answer": false };
                    self.saveEneity.Options.push(option);
                }
            };
            return editimplement;
        }(ap.core.page));
        admin.editimplement = editimplement;
    })(admin = allpasshve.admin || (allpasshve.admin = {}));
})(allpasshve || (allpasshve = {}));
var editImplementSelf = new allpasshve.admin.editimplement("../workers/marketingplanbll.js");
