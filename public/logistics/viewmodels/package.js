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
var allpassdcsc;
(function (allpassdcsc) {
    var logistics;
    (function (logistics) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var crosspackage = /** @class */ (function (_super) {
            __extends(crosspackage, _super);
            function crosspackage(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.deliveOrderID = new ap.scripts.common.acbbcommon().getQueryString("deliveOrderID");
                _this.deliverID = new ap.scripts.common.acbbcommon().getQueryString("deliverID");
                _this.isSave = false;
                _this.deviceList = [
                    { id: 1, url: "../../images/student/bingdai.jpeg", title: "冰袋" },
                    { id: 2, url: "../../images/student/chongqitiao.jpeg", title: "防撞充气条" },
                    { id: 3, url: "../../images/student/jiaodai.jpeg", title: "胶带" },
                    { id: 4, url: "../../images/student/paomao.jpeg", title: "缓震泡沫" },
                    { id: 5, url: "../../images/student/niupizhi.jpeg", title: "牛皮纸" },
                    { id: 6, url: "../../images/student/zhixiang.jpeg", title: "纸箱" },
                    { id: 7, url: "../../images/student/pmzhixiang.jpeg", title: "泡沫纸箱" },
                    { id: 8, url: "../../images/student/qipaozhi.jpeg", title: "气泡纸" },
                    { id: 9, url: "../../images/student/baozhuangdai.jpeg", title: "服装包装袋" },
                    { id: 10, url: "../../images/student/qipaodai.jpeg", title: "快递气泡袋" },
                    { id: 11, url: "../../images/student/suliaodai.jpeg", title: "快递塑料袋" },
                    { id: 12, url: "../../images/student/ganzaoji.jpeg", title: "干燥剂" }
                ];
                _this.searchEntity = {
                    deliveOrderID: _this.deliveOrderID,
                    experimentID: loginEntity.experimentID
                };
                _this.packages = "";
                _this.packageList = [];
                _this.saveEntity = {
                    DeliverID: _this.deliverID,
                    DeliveOrderID: _this.deliveOrderID,
                    PickList: "",
                    Package: "",
                    FreightInfo: "",
                    DeliverInfo: "",
                    ExperimentID: loginEntity.experimentID,
                    OperationName: 2 //操作类型:1.打印拣货单/重新打印拣货单 2.包装/重新包装 3.运费估算 4.发货/重新发货
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            crosspackage.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            crosspackage.prototype.renderData = function () {
                var self = packageself;
                if (self.deliverID != acbbTips.GetValue("EmptyGUID")) {
                    self.action("/getDeliverInfo/searchEntity");
                }
            };
            /*页面js,css加载完成，相当于window.onload()*/
            crosspackage.prototype.initAtComplete = function () {
                var self = packageself;
            };
            /*初始化动态数据*/
            crosspackage.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            crosspackage.prototype.on_getDeliverInfo = function (data) {
                var self = packageself;
                if (data != null && data != "") {
                    self.packageList = data.Package.split(",");
                    self.packages = data.Package;
                }
            };
            /**
             * 选择
             * @param value
             */
            crosspackage.prototype.btnCheck = function (value) {
                var self = packageself;
                var indexFind = -1;
                self.packageList.forEach(function (item, index) {
                    if (item == value) {
                        indexFind = index;
                    }
                });
                if (indexFind > -1) {
                    self.packageList.splice(indexFind, 1);
                }
                else {
                    self.packageList.push(value);
                }
                self.packages = self.packageList.toString(',');
                //self.packages = commonFunction.getMultipleChoiceResult(self.packages, value);
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            crosspackage.prototype.bindStyle = function (value) {
                var self = packageself;
                var indexFind = -1;
                self.packageList.forEach(function (item, index) {
                    if (item == value) {
                        indexFind = index;
                    }
                });
                if (indexFind > -1) {
                    return true;
                }
                else {
                    return false;
                }
            };
            /**
             * 取消
             */
            crosspackage.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            /**
             * 确定
             */
            crosspackage.prototype.btnConfirm = function () {
                var self = packageself;
                if (self.packages == "") {
                    Dialog.Alert("至少选择1种包装方式", 8);
                    return;
                }
                self.saveEntity.Package = self.packages;
                self.action("/updateDeliverInfo/saveEntity");
            };
            /**
             * 保存-回调
             * @param data
             */
            crosspackage.prototype.on_updateDeliverInfo = function (data) {
                var self = packageself;
                self.isSave = false;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    parent["deliverylogismanageself"].reLoadList();
                    setTimeout(function () {
                        self.btnCancel();
                    }, 500);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, 5);
                    return;
                }
            };
            return crosspackage;
        }(ap.core.page));
        logistics.crosspackage = crosspackage;
    })(logistics = allpassdcsc.logistics || (allpassdcsc.logistics = {}));
})(allpassdcsc || (allpassdcsc = {}));
var packageself = new allpassdcsc.logistics.crosspackage("../workers/logisticorderbll.js");
