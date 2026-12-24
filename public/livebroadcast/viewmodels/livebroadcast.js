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
** 创建日期: 2022年09月14日 11时50分
** 描 述:    直播营销-直播执行
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var livebroadcast = /** @class */ (function (_super) {
            __extends(livebroadcast, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function livebroadcast(businessName) {
                var _this = _super.call(this, businessName) || this;
                //是否保存
                _this.isSave = true;
                _this.isRender = false;
                _this.moduleType = ap.common.commonenum.LiveModuleName.宝贝推送;
                _this.moduleList = [];
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    taskDataID: loginEntity.taskDataID,
                };
                //查询场景实体
                _this.searchSceneEntity = {
                    experimentID: loginEntity.experimentID,
                    taskMainID: loginEntity.taskMainID
                };
                //推送保存实体
                _this.savePerformEntity = {
                    PerformID: acbbTips.GetValue("EmptyGUID"),
                    OperateID: "",
                    OperateType: 0,
                    OperateStatus: 0,
                    ExperimentID: loginEntity.experimentID
                };
                //保存弹幕
                _this.saveBarrageEntity = {
                    BarrageSetID: acbbTips.GetValue("EmptyGUID"),
                    BarrageAnswerID: "",
                    AnswerSetType: 0,
                    AnswerContent: "",
                    IsDefriend: 0,
                    ExperimentID: loginEntity.experimentID
                };
                //保存情景处理
                _this.saveSceneEntity = {
                    SceneDealID: "",
                    DealContent: "",
                    ExperimentID: loginEntity.experimentID
                };
                //图片路径
                _this.imgurl = commonFunction.getOss_base_file_url();
                //弹幕列表
                _this.barragelist = [];
                //宝贝推送
                _this.babyPushList = [];
                _this.babyPushStatus = 0;
                _this.babyPushID = "";
                //推送的宝贝信息
                _this.babyPushInfo = {
                    ProductImage: "",
                    ProductTitle: "",
                    ProductPrice: "",
                };
                //优惠券推送
                _this.couponsList = [];
                _this.couponStatus = 0;
                _this.couponsID = "";
                //抽奖推送
                _this.lotteryPushList = [];
                _this.lotteryPushID = "";
                _this.lotteryPushSatus = 0;
                //秒杀推送
                _this.seckillList = [];
                _this.seckillID = "";
                _this.seckillSatus = 0;
                //屏蔽词列表
                _this.blockWordList = [];
                _this.subBlockWordList = [];
                _this.curBlockWordClassify = 0;
                _this.blockWordIDs = "";
                //弹幕回答
                _this.barrageAnswerList = [];
                _this.curFansName = "";
                _this.curBarrageAnswerID = "";
                _this.curAnswerContent = "";
                _this.answerSetType = 0;
                //情景处理
                _this.sceneList = [];
                //当前情景
                _this.curScene = {
                    SceneDealID: "",
                    Scene: "",
                    DealContent: "",
                    SceneOrder: 0,
                    ScenIndex: 0
                };
                //当前情景选项
                _this.curSceneOption = [];
                //保存实体
                _this.saveEntity = {
                    ScriptPlanInfo: ""
                };
                //保存操作实体
                _this.saveOperateEntity = {
                    experimentID: loginEntity.experimentID
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            livebroadcast.prototype.initAtInteractive = function () {
                var self = livebroadcastself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /**
             * 初始化静态数据
             */
            livebroadcast.prototype.renderData = function () {
                var self = livebroadcastself;
                self.rightsidebar.taskSort = ap.common.commonenum.LivebroadcastTaskName.直播营销;
                self.moduleList = new ap.common.commonjson().liveModuleList;
                self.action("/getLivePerformList/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            livebroadcast.prototype.initAtComplete = function () {
                var self = livebroadcastself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            livebroadcast.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询结束回调函数
             * @param data
             */
            livebroadcast.prototype.on_getLivePerformList = function (data) {
                var self = livebroadcastself;
                if (data.ErrorInfo != null && data.ErrorInfo != "") {
                    Dialog.Alert(data.ErrorInfo, 8);
                    return;
                }
                self.babyPushList = data.BabyPushList;
                self.couponsList = data.CouponsList;
                self.lotteryPushList = data.LotteryPushList;
                self.seckillList = data.SeckillList;
                self.barragelist = data.BarrageList;
                self.barragelist.forEach(function (item) {
                    item.BarrageContent = item.BarrageContent.replace("#content#", loginEntity.examinationName);
                });
                data.PerformList.forEach(function (item) {
                    switch (item.OperateType) {
                        case ap.common.commonenum.LiveModuleName.宝贝推送:
                            self.babyPushStatus = item.OperateStatus;
                            self.babyPushID = item.OperateID;
                            if (self.babyPushStatus == ap.common.commonenum.operateStatus.已标记) {
                                for (var i = 0; i < self.babyPushList.length; i++) {
                                    var obj = self.babyPushList[i];
                                    if (obj.BabyPushID == self.babyPushID) {
                                        self.babyPushInfo.ProductImage = obj.ProductImage;
                                        self.babyPushInfo.ProductPrice = obj.ProductPrice;
                                        self.babyPushInfo.ProductTitle = obj.ProductTitle;
                                    }
                                }
                            }
                            break;
                        case ap.common.commonenum.LiveModuleName.优惠券推送:
                            self.couponStatus = item.OperateStatus;
                            self.couponsID = item.OperateID;
                            break;
                        case ap.common.commonenum.LiveModuleName.抽奖推送:
                            self.lotteryPushSatus = item.OperateStatus;
                            self.lotteryPushID = item.OperateID;
                            break;
                        case ap.common.commonenum.LiveModuleName.秒杀推送:
                            self.seckillSatus = item.OperateStatus;
                            self.seckillID = item.OperateID;
                            break;
                    }
                });
            };
            /**
             * 切换模块
             * @param key 模块key值
             */
            livebroadcast.prototype.btnSwithModule = function (key) {
                var self = livebroadcastself;
                self.moduleType = key;
                switch (key) {
                    case ap.common.commonenum.LiveModuleName.屏蔽管理:
                        self.action("/getShieldList/searchEntity");
                        break;
                    case ap.common.commonenum.LiveModuleName.弹幕回答:
                        self.action("/getBarrageAnswerList/searchEntity");
                        break;
                    case ap.common.commonenum.LiveModuleName.情景处理:
                        if (self.sceneList.length <= 0) {
                            self.action("/getScenList/searchSceneEntity");
                        }
                        break;
                }
            };
            /**
             * 屏蔽词列表-回调
             * @param data 屏蔽词列表
             */
            livebroadcast.prototype.on_getShieldList = function (data) {
                var self = livebroadcastself;
                self.blockWordList = data;
                self.isRender = true;
                if (self.blockWordList.length > 0) {
                    self.subBlockWordList = self.blockWordList[self.curBlockWordClassify].SubBlockWordList;
                }
            };
            /**
             * 绑定分类名称
             * @param key  分类key值
             */
            livebroadcast.prototype.bindClassify = function (key) {
                return ap.common.commonenum.Classify[key];
            };
            /**
             * 切换屏蔽词分类
             * @param index 数组下班
             */
            livebroadcast.prototype.btnblockWord = function (index) {
                var self = livebroadcastself;
                self.subBlockWordList = self.blockWordList[index].SubBlockWordList;
                self.curBlockWordClassify = self.blockWordList[index].Classify;
            };
            /**
             * 选择屏蔽词
             * @param blockWordID
             */
            livebroadcast.prototype.btnblockWordGroup = function (blockWordID) {
                var self = livebroadcastself;
                self.blockWordIDs = commonFunction.getMultipleChoiceResult(self.blockWordIDs, blockWordID);
            };
            /**
             * 点击移动至分组
             */
            livebroadcast.prototype.btnMoveGroup = function () {
                Dialog.Iframe("选择分组", 500, 200, 'movegroup.html');
            };
            /**
             * 重新加载屏蔽词
             */
            livebroadcast.prototype.reloadBlockWord = function () {
                var self = livebroadcastself;
                self.blockWordIDs = "";
                self.action("/getShieldList/searchEntity");
            };
            /**
             * 弹幕回答回调
             * @param data 弹幕回答列表
             */
            livebroadcast.prototype.on_getBarrageAnswerList = function (data) {
                var self = livebroadcastself;
                self.barrageAnswerList = data;
                self.curAnswerContent = "";
                self.curFansName = "";
                self.curBarrageAnswerID = "";
                self.curBlockWordClassify = 0;
                self.answerSetType = 0;
            };
            /**
             * 弹幕回复
             * @param index 数组
             */
            livebroadcast.prototype.btnReply = function (index) {
                var self = livebroadcastself;
                commonFunction.removeAllDomTips();
                var barrageEntity = self.barrageAnswerList[index];
                if (barrageEntity.AnswerSetType == ap.common.commonenum.AnswerSetType.拉黑) {
                    Dialog.Confirm("弹幕回答", 500, 400, "弹幕已拉黑，回复发布后，将取消拉黑操作，确定要回复吗？", "否", "是", function () {
                    }, function () {
                        livebroadcastself.answerSetType = ap.common.commonenum.AnswerSetType.回复;
                        livebroadcastself.curBarrageAnswerID = livebroadcastself.barrageAnswerList[index].BarrageAnswerID;
                        livebroadcastself.curAnswerContent = livebroadcastself.barrageAnswerList[index].AnswerContent;
                        livebroadcastself.curFansName = livebroadcastself.barrageAnswerList[index].FansName;
                    }, null);
                }
                else {
                    self.answerSetType = ap.common.commonenum.AnswerSetType.回复;
                    self.curBarrageAnswerID = self.barrageAnswerList[index].BarrageAnswerID;
                    self.curAnswerContent = self.barrageAnswerList[index].AnswerContent;
                    self.curFansName = self.barrageAnswerList[index].FansName;
                }
            };
            /**
             * 取消回复
             * @param index 数组
             */
            livebroadcast.prototype.btnCancelReplay = function (index) {
                var self = livebroadcastself;
                self.answerSetType = 0;
                self.curBarrageAnswerID = "";
                self.curAnswerContent = "";
                self.curFansName = "";
                commonFunction.removeAllDomTips();
            };
            /**
             * 发布弹幕
             */
            livebroadcast.prototype.btnPublish = function (index) {
                var self = livebroadcastself;
                if (!$("#divReplay" + index).validate()) {
                    return;
                }
                self.saveBarrageEntity.AnswerContent = self.curAnswerContent;
                self.saveBarrageEntity.AnswerSetType = self.answerSetType;
                self.saveBarrageEntity.BarrageAnswerID = self.curBarrageAnswerID;
                if (self.isSave) {
                    self.isSave = false;
                    self.action("/updateBarrageAnswerInfo/saveBarrageEntity");
                }
            };
            /**
             * 拉黑
             * @param index
             */
            livebroadcast.prototype.btnShield = function (index) {
                var self = livebroadcastself;
                var barrageEntity = self.barrageAnswerList[index];
                if (barrageEntity.AnswerSetType == ap.common.commonenum.AnswerSetType.回复) {
                    Dialog.Confirm("弹幕回答", 500, 400, "弹幕已回复，拉黑后，将取消回复操作，确定要拉黑吗？", "否", "是", function () {
                    }, function () {
                        if (barrageEntity.AnswerSetType == ap.common.commonenum.AnswerSetType.拉黑) {
                            self.saveBarrageEntity.AnswerSetType = 0;
                        }
                        else {
                            self.saveBarrageEntity.AnswerSetType = ap.common.commonenum.AnswerSetType.拉黑;
                        }
                        livebroadcastself.saveBarrageEntity.AnswerContent = "";
                        livebroadcastself.saveBarrageEntity.BarrageAnswerID = barrageEntity.BarrageAnswerID;
                        if (self.isSave) {
                            self.isSave = false;
                            self.action("/updateBarrageAnswerInfo/saveBarrageEntity");
                        }
                    }, null);
                }
                else {
                    if (barrageEntity.AnswerSetType == ap.common.commonenum.AnswerSetType.拉黑) {
                        self.saveBarrageEntity.AnswerSetType = 0;
                    }
                    else {
                        self.saveBarrageEntity.AnswerSetType = ap.common.commonenum.AnswerSetType.拉黑;
                    }
                    livebroadcastself.saveBarrageEntity.AnswerContent = "";
                    livebroadcastself.saveBarrageEntity.BarrageAnswerID = barrageEntity.BarrageAnswerID;
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/updateBarrageAnswerInfo/saveBarrageEntity");
                    }
                }
            };
            /**
             * 情景处理回调
             * @param data 情景处理列表
             */
            livebroadcast.prototype.on_getScenList = function (data) {
                var self = livebroadcastself;
                self.sceneList = data;
                self.curSceneOption = [];
                var flag = true;
                for (var i = 0; i < self.sceneList.length; i++) {
                    var obj = self.sceneList[i];
                    if (obj.DealContent == "") {
                        self.curScene.SceneDealID = obj.SceneDealID;
                        self.curScene.DealContent = obj.DealContent;
                        self.curScene.Scene = obj.Scene;
                        self.curScene.ScenIndex = i;
                        self.curSceneOption.push(obj.MeasureA);
                        self.curSceneOption.push(obj.MeasureB);
                        self.curSceneOption.push(obj.MeasureC);
                        self.curSceneOption.push(obj.MeasureD);
                        flag = false;
                        break;
                    }
                    else {
                        self.curScene.SceneOrder += 1;
                    }
                }
                if (flag) {
                    //全部做完，默认展示最后一条
                    var sceneCount = self.sceneList.length;
                    if (sceneCount > 0) {
                        var obj = self.sceneList[sceneCount - 1];
                        self.curScene.SceneDealID = obj.SceneDealID;
                        self.curScene.DealContent = obj.DealContent;
                        self.curScene.Scene = obj.Scene;
                        self.curScene.ScenIndex = (sceneCount - 1);
                        self.curScene.SceneOrder = sceneCount;
                        self.curSceneOption.push(obj.MeasureA);
                        self.curSceneOption.push(obj.MeasureB);
                        self.curSceneOption.push(obj.MeasureC);
                        self.curSceneOption.push(obj.MeasureD);
                    }
                }
            };
            /**
             * 情景处理
             * @param content
             */
            livebroadcast.prototype.btnDealScene = function (content) {
                var self = livebroadcastself;
                self.curScene.DealContent = content;
                self.sceneList[self.curScene.ScenIndex].DealContent = content;
                self.saveSceneEntity.SceneDealID = self.curScene.SceneDealID;
                self.saveSceneEntity.DealContent = self.curScene.DealContent;
                self.action("/updateSceneDealInfo/saveSceneEntity");
            };
            /**
             * 上一情景
             */
            livebroadcast.prototype.btnBeforeScene = function () {
                var self = livebroadcastself;
                if (self.curScene.ScenIndex > 0) {
                    self.curSceneOption = [];
                    var sceneCount = self.curScene.ScenIndex;
                    var obj = self.sceneList[sceneCount - 1];
                    self.curScene.SceneDealID = obj.SceneDealID;
                    self.curScene.DealContent = obj.DealContent;
                    self.curScene.Scene = obj.Scene;
                    self.curScene.ScenIndex -= 1;
                    self.curSceneOption.push(obj.MeasureA);
                    self.curSceneOption.push(obj.MeasureB);
                    self.curSceneOption.push(obj.MeasureC);
                    self.curSceneOption.push(obj.MeasureD);
                }
            };
            /**
             * 下一情景
             */
            livebroadcast.prototype.btnNextScene = function () {
                var self = livebroadcastself;
                if (self.curScene.ScenIndex < self.sceneList.length) {
                    self.curSceneOption = [];
                    var sceneCount = self.curScene.ScenIndex;
                    var obj = self.sceneList[sceneCount + 1];
                    self.curScene.SceneDealID = obj.SceneDealID;
                    self.curScene.DealContent = obj.DealContent;
                    self.curScene.Scene = obj.Scene;
                    self.curScene.ScenIndex += 1;
                    self.curSceneOption.push(obj.MeasureA);
                    self.curSceneOption.push(obj.MeasureB);
                    self.curSceneOption.push(obj.MeasureC);
                    self.curSceneOption.push(obj.MeasureD);
                }
            };
            /**
             * 宝贝推送-保存
             * @param operateID 宝贝编号
             */
            livebroadcast.prototype.btnBabyPush = function (operateID, index) {
                var self = livebroadcastself;
                self.savePerformEntity.OperateType = ap.common.commonenum.LiveModuleName.宝贝推送;
                self.savePerformEntity.OperateID = operateID;
                if (operateID == self.babyPushID) {
                    self.savePerformEntity.OperateStatus = (self.babyPushStatus == ap.common.commonenum.operateStatus.已取消
                        ? ap.common.commonenum.operateStatus.已标记
                        : ap.common.commonenum.operateStatus.已取消);
                }
                else {
                    self.savePerformEntity.OperateStatus = ap.common.commonenum.operateStatus.已标记;
                }
                if (self.isSave) {
                    self.isSave = false;
                    self.babyPushStatus = self.savePerformEntity.OperateStatus;
                    self.babyPushID = self.savePerformEntity.OperateID;
                    if (self.savePerformEntity.OperateStatus == ap.common.commonenum.operateStatus.已标记) {
                        var obj = self.babyPushList[index];
                        self.babyPushInfo.ProductImage = obj.ProductImage;
                        self.babyPushInfo.ProductPrice = obj.ProductPrice;
                        self.babyPushInfo.ProductTitle = obj.ProductTitle;
                    }
                    else {
                        self.babyPushInfo.ProductImage = "";
                        self.babyPushInfo.ProductPrice = "";
                        self.babyPushInfo.ProductTitle = "";
                    }
                    self.action("/updatePerformInfo/savePerformEntity");
                }
            };
            /**
             * 优惠券推送-保存
             * @param operateID 优惠券编号
             */
            livebroadcast.prototype.btnCouponsPush = function (operateID) {
                var self = livebroadcastself;
                self.savePerformEntity.OperateType = ap.common.commonenum.LiveModuleName.优惠券推送;
                self.savePerformEntity.OperateID = operateID;
                if (operateID == self.couponsID) {
                    self.savePerformEntity.OperateStatus = (self.couponStatus == ap.common.commonenum.operateStatus.已取消
                        ? ap.common.commonenum.operateStatus.已标记
                        : ap.common.commonenum.operateStatus.已取消);
                }
                else {
                    self.savePerformEntity.OperateStatus = ap.common.commonenum.operateStatus.已标记;
                }
                if (self.isSave) {
                    self.isSave = false;
                    self.couponStatus = self.savePerformEntity.OperateStatus;
                    self.couponsID = self.savePerformEntity.OperateID;
                    self.action("/updatePerformInfo/savePerformEntity");
                }
            };
            /**
             * 抽奖推送-保存
             * @param operateID 抽奖编号
             */
            livebroadcast.prototype.btnLotteryPush = function (operateID) {
                var self = livebroadcastself;
                self.savePerformEntity.OperateType = ap.common.commonenum.LiveModuleName.抽奖推送;
                self.savePerformEntity.OperateID = operateID;
                if (operateID == self.lotteryPushID) {
                    self.savePerformEntity.OperateStatus = (self.lotteryPushSatus == ap.common.commonenum.operateStatus.已取消
                        ? ap.common.commonenum.operateStatus.已标记
                        : ap.common.commonenum.operateStatus.已取消);
                }
                else {
                    self.savePerformEntity.OperateStatus = ap.common.commonenum.operateStatus.已标记;
                }
                if (self.isSave) {
                    self.isSave = false;
                    self.lotteryPushSatus = self.savePerformEntity.OperateStatus;
                    self.lotteryPushID = self.savePerformEntity.OperateID;
                    self.action("/updatePerformInfo/savePerformEntity");
                }
            };
            /**
             * 秒杀推送-保存
             * @param operateID 秒杀编号
             */
            livebroadcast.prototype.btnSeckillPush = function (operateID) {
                var self = livebroadcastself;
                self.savePerformEntity.OperateType = ap.common.commonenum.LiveModuleName.秒杀推送;
                self.savePerformEntity.OperateID = operateID;
                if (operateID == self.seckillID) {
                    self.savePerformEntity.OperateStatus = (self.seckillSatus == ap.common.commonenum.operateStatus.已取消
                        ? ap.common.commonenum.operateStatus.已标记
                        : ap.common.commonenum.operateStatus.已取消);
                }
                else {
                    self.savePerformEntity.OperateStatus = ap.common.commonenum.operateStatus.已标记;
                }
                if (self.isSave) {
                    self.isSave = false;
                    self.seckillSatus = self.savePerformEntity.OperateStatus;
                    self.seckillID = self.savePerformEntity.OperateID;
                    self.action("/updatePerformInfo/savePerformEntity");
                }
            };
            livebroadcast.prototype.seliveClick = function (index) {
                Dialog.Iframe("内容选择", 600, 400, 'liveselect.html?type=' + index);
            };
            livebroadcast.prototype.moveClick = function () {
                Dialog.Iframe("选择分组", 500, 200, 'movegroup.html');
            };
            /**
             * 保存宝贝/优惠券/抽奖/秒杀推送-回调
             * @param data
             */
            livebroadcast.prototype.on_updatePerformInfo = function (data) {
                var self = livebroadcastself;
                self.bindMessage(data);
            };
            /**
             * 保存屏蔽管理-回调
             * @param data
             */
            livebroadcast.prototype.on_updatePerformShieldInfo = function (data) {
                var self = livebroadcastself;
                self.bindMessage(data);
            };
            /**
             * 保存弹幕-回调
             * @param data
             */
            livebroadcast.prototype.on_updateBarrageAnswerInfo = function (data) {
                var self = livebroadcastself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    self.action("/getBarrageAnswerList/searchEntity");
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 保存情景处理-回调
             * @param data
             */
            livebroadcast.prototype.on_updateSceneDealInfo = function (data) {
                var self = livebroadcastself;
                self.isSave = true;
                if (data.flag > 0) {
                    //  Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 消息提示
             * @param data
             */
            livebroadcast.prototype.bindMessage = function (data) {
                var self = livebroadcastself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    Dialog.Alert(data.ErrorMessage, 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.已存在) {
                    Dialog.Alert("操作重复，请刷新页面重试", 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 确定并下一步
             */
            livebroadcast.prototype.btnConfrim = function () {
                commonFunction.removeAllDomTips();
                var self = livebroadcastself;
                self.action("/liveBroadOperation/saveOperateEntity");
                Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                setTimeout(function () {
                    window.location.href = "livedevops.html";
                }, 500);
            };
            /**
             * 操作步骤回调
             */
            livebroadcast.prototype.on_liveBroadOperation = function (data) {
            };
            /**
             * 上一步
             */
            livebroadcast.prototype.btnBefore = function () {
                window.location.href = "liveplan.html";
            };
            return livebroadcast;
        }(ap.core.page));
        live.livebroadcast = livebroadcast;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var livebroadcastself = new allpasshve.live.livebroadcast("../workers/livebll.js");
