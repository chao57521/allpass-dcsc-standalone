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
** 创建人: 崔学全
** 创建日期: 2022年09月14日 19时55分
** 描 述: 添加创意
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var addideas = /** @class */ (function (_super) {
            __extends(addideas, _super);
            function addideas(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.ideaTitle = "";
                _this.sellPoints = [];
                // private coverUrl = "../../images/common/normalCover2.png";
                _this.coverUrl = "onlinepromotion/idea.jpg";
                _this.isSave = false;
                _this.isUpload = false;
                _this.ids = [];
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.promoUnitsID = new ap.scripts.common.acbbcommon().getQueryString("PromotionUnitsID");
                _this.hideplat = "";
                _this.saveEntity = {
                    PromotionUnitsID: "",
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    Image: "",
                    Title: "",
                    Platform: ""
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            addideas.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.saveBtn = new ap.ui.widget.button("saveBtn");
            };
            /*初始化静态数据*/
            addideas.prototype.renderData = function () {
                var self = this;
                self.action("/getOnlinePlanSetUpBasicInfo/" + loginEntity.taskDataID);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            addideas.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            addideas.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取基础数据
             * @param data
             */
            addideas.prototype.on_getOnlinePlanSetUpBasicInfo = function (data) {
                var self = this;
                if (data.length > 0) {
                    self.sellPoints = data[0].SellingPoints.split(",");
                    self.sellPoints.push(data[0].CreativeCore);
                    self.sellPoints = self.sellPoints.sort();
                    var list = [];
                    self.sellPoints.forEach(function (item) {
                        list.push(item.replace("\u200c", "").replace("\u200c", ""));
                    });
                    self.sellPoints = JSON.parse(JSON.stringify(list));
                }
            };
            /**
             * 按钮取消
             */
            addideas.prototype.cancelClick = function () {
                parent.Dialog.Close();
            };
            /**
             * 图片更换
             */
            addideas.prototype.editCover = function () {
                Dialog.Iframe("上传图片", 800, 450, 'editcover.html');
            };
            /**
             * 回传图片路径
             * @param data
             */
            addideas.prototype.saveCover = function (data) {
                var self = this;
                self.coverUrl = data;
                self.saveEntity.Image = data;
                self.isUpload = true;
            };
            /**
             * 投放平台选择
             * @param id
             */
            addideas.prototype.selectMuilt = function (id) {
                var self = addideasself;
                var index = self.ids.indexOf(id);
                if (index > -1)
                    self.ids.splice(index, 1);
                else
                    self.ids.push(id);
                self.hideplat = self.ids.toString();
                Vue.nextTick(function () {
                    $("#hideplat").validate();
                });
            };
            /**
             * 判断是否选中
             * @param id
             * @returns
             */
            addideas.prototype.isSelected = function (id) {
                var self = this;
                return self.ids.indexOf(id) > -1 ? true : false;
            };
            /**
             * 保存事件
             */
            addideas.prototype.saveBut = function () {
                var self = addideasself;
                if (!$(".m-formbox").validate()) {
                    return false;
                }
                // if (self.saveEntity.Image == "") {
                //     Dialog.Alert("创意图片未上传！", -1)
                //     return
                // }
                self.saveEntity.Image = self.coverUrl;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.PromotionUnitsID = self.promoUnitsID;
                self.saveEntity.Title = self.ideaTitle;
                self.saveEntity.Platform = self.ids.sort().toString();
                self.action("/insertPromotionCreatives/saveEntity");
            };
            /**
             * 保存回调
             * @param data
             */
            addideas.prototype.on_insertPromotionCreatives = function (data) {
                var self = addideasself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent.promomanageself.getCreativesData();
                        window.parent.Dialog.Close();
                    }, 1000);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            return addideas;
        }(ap.core.page));
        onlinestore.addideas = addideas;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var addideasself = new AllpassHVE.onlinestore.addideas("../workers/onlinepromotionbll.js");
