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
** 创建日期: 2022年09月15日 15时38分
** 描 述:    直播营销-直播执行-屏蔽词分组
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var movegroup = /** @class */ (function (_super) {
            __extends(movegroup, _super);
            /**
             * 实体查询条件
             * @param businessName
             */
            function movegroup(businessName) {
                var _this = _super.call(this, businessName) || this;
                //是否保存
                _this.isSave = true;
                _this.clsssfiyList = [];
                _this.classfiy = 0;
                //保存实体
                _this.saveEntity = {
                    Classify: 0,
                    BlockWordIDs: "",
                    ExperimentID: loginEntity.experimentID,
                    DefaultBlockWordIDs: loginEntity.basicData.BlockWordIDs
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            movegroup.prototype.initAtInteractive = function () {
                var self = movegroupself;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /**
             * 初始化静态数据
             */
            movegroup.prototype.renderData = function () {
                var self = movegroupself;
                self.clsssfiyList = commonFunction.enumArrayValue(ap.common.commonenum.Classify, "", 0);
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            movegroup.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            movegroup.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 选择分组
             * @param key 分组key值
             */
            movegroup.prototype.btnGroup = function (key) {
                var self = movegroupself;
                self.classfiy = key;
            };
            /**
             * 保存
             */
            movegroup.prototype.btnSave = function () {
                var self = movegroupself;
                var blockWordIDs = window.parent["livebroadcastself"].blockWordIDs;
                if (blockWordIDs == "") {
                    Dialog.Alert("请先选择屏蔽词", 8);
                    return;
                }
                else {
                    self.saveEntity.BlockWordIDs = blockWordIDs;
                    self.saveEntity.Classify = self.classfiy;
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/updatePerformBlockWordInfo/saveEntity");
                    }
                }
            };
            /**
             * 保存回调
             * @param data
             */
            movegroup.prototype.on_updatePerformBlockWordInfo = function (data) {
                var self = movegroupself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.parent["livebroadcastself"].reloadBlockWord();
                        self.btnCancel();
                    }, 500);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 关闭窗体
             */
            movegroup.prototype.btnCancel = function () {
                window.parent.Dialog.Close();
            };
            return movegroup;
        }(ap.core.page));
        live.movegroup = movegroup;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var movegroupself = new allpasshve.live.movegroup("../workers/livebll.js");
