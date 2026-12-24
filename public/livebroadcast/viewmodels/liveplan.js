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
** 创建日期: 2022年09月13日 10时58分
** 描 述:    直播营销-直播策划
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var liveplan = /** @class */ (function (_super) {
            __extends(liveplan, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function liveplan(businessName) {
                var _this = _super.call(this, businessName) || this;
                //直播流程策划
                _this.liveDesignList = [];
                //单品脚本策划
                _this.scriptPlanList = [];
                //脚本列表
                _this.scriptList = [];
                //是否保存
                _this.isSave = true;
                _this.saveType = ap.common.commonenum.SaveType.保存;
                _this.isMessageTips = true;
                //查询实体
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID
                };
                //保存实体
                _this.saveEntity = {
                    ScriptPlanInfo: "",
                    OperateType: 1
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            liveplan.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /**
             * 初始化静态数据
             */
            liveplan.prototype.renderData = function () {
                var self = liveplanself;
                self.rightsidebar.taskSort = ap.common.commonenum.LivebroadcastTaskName.直播营销;
                self.action("/getLiveMarketList/searchEntity");
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            liveplan.prototype.initAtComplete = function () {
                var self = liveplanself;
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            liveplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 直播流程策划查询回调
             * @param data 直播流程策划列表
             */
            liveplan.prototype.on_getLiveMarketList = function (data) {
                var self = liveplanself;
                self.liveDesignList = data.LiveProcess;
                var tempScirptList = commonFunction.enumArrayValue(ap.common.commonenum.ScriptType, "", 0);
                var newScirptList = [];
                var scripts = "";
                if (data.LiveScript != null && data.LiveScript != '' && data.LiveScript.length > 0) {
                    self.scriptPlanList = data.LiveScript;
                    self.scriptPlanList.forEach(function (item) {
                        scripts += item.ScriptType + ",";
                    });
                    for (var i = 1; i < tempScirptList.length; i++) {
                        if (scripts.indexOf(tempScirptList[i].key) <= -1) {
                            newScirptList.push(tempScirptList[i]);
                        }
                    }
                }
                else {
                    self.scriptPlanList.push({
                        ScriptPlanID: acbbTips.GetValue("EmptyGUID"),
                        ScriptType: ap.common.commonenum.ScriptType.产品引入,
                        WordsTechnique: "",
                        StudentID: "",
                        ExperimentID: loginEntity.experimentID,
                        OrderNum: 1
                    });
                    for (var i = 1; i < tempScirptList.length; i++) {
                        newScirptList.push(tempScirptList[i]);
                    }
                }
                self.scriptList = newScirptList;
            };
            /**
             * 根据枚举key值获取策划流程枚举文本
             * @param key 策划流程key值
             */
            liveplan.prototype.bindProcessType = function (key) {
                return ap.common.commonenum.ProcessType[key];
            };
            /**
             * 根据枚举key值获取脚本策划类型枚举文本
             * @param key 脚本策划类型key值
             */
            liveplan.prototype.bindScriptType = function (key) {
                return ap.common.commonenum.ScriptType[key];
            };
            /**
             * 内容设计
             * @param liveProcessID 流程
             * @param processType 流程类型
             * @param index 索引
             */
            liveplan.prototype.btnDesign = function (liveProcessID, processType, index) {
                var self = liveplanself;
                Dialog.Iframe("内容设计", 600, 400, 'liveselect.html?liveProcessID=' + liveProcessID + "&processType=" + processType + "&index=" + index);
            };
            /**
             * 选择单品脚本策划
             * @param index 索引
             * @param key 脚本
             */
            liveplan.prototype.btnChoiseScript = function (index, key) {
                var self = liveplanself;
                self.scriptList.splice(index, 1);
                self.scriptPlanList.push({
                    ScriptPlanID: acbbTips.GetValue("EmptyGUID"),
                    ScriptType: key,
                    WordsTechnique: "",
                    StudentID: "",
                    ExperimentID: loginEntity.experimentID,
                    OrderNum: self.scriptPlanList.length + 1
                });
            };
            /**
             * 操作数组
             * @param index1 要移动数组的下标
             * @param index2 被替换数组的下标
             */
            liveplan.prototype.swapItems = function (index1, index2) {
                var self = liveplanself;
                var replaceArr = self.scriptPlanList[index1];
                replaceArr.OrderNum = index2 + 1;
                var newMoveOrder = index1 + 1;
                var spliceArr = self.scriptPlanList.splice(index2, 1, self.scriptPlanList[index1])[0];
                spliceArr.OrderNum = newMoveOrder;
                self.scriptPlanList[index1] = spliceArr;
                return self.scriptPlanList;
            };
            /**
             * 上移
             * @param index 数组索引
             */
            liveplan.prototype.btnMoveUp = function (index) {
                var self = liveplanself;
                var newArr = self.swapItems(index, index - 1);
                self.scriptPlanList = newArr;
                self.saveEntity.ScriptPlanInfo = JSON.stringify(self.scriptPlanList);
                if (self.isSave) {
                    self.isSave = false;
                    self.isMessageTips = false;
                    //移动
                    self.saveEntity.OperateType = 2;
                    self.action("/UpdateScriptPlanMulti/saveEntity");
                }
            };
            /**
             * 下移
             * @param index 数组索引
             */
            liveplan.prototype.btnMoveDown = function (index) {
                var self = liveplanself;
                var newArr = self.swapItems(index, index + 1);
                self.scriptPlanList = newArr;
                self.saveEntity.ScriptPlanInfo = JSON.stringify(self.scriptPlanList);
                if (self.isSave) {
                    self.isSave = false;
                    self.isMessageTips = false;
                    //移动
                    self.saveEntity.OperateType = 2;
                    self.action("/UpdateScriptPlanMulti/saveEntity");
                }
            };
            /**
             * 删除
             * @param index 数组索引
             */
            liveplan.prototype.btnDel = function (index) {
                var self = liveplanself;
                Dialog.DeleteMsg('单品脚本环节', function () {
                    //删除单品脚本环节
                    var objSplice = self.scriptPlanList.splice(index, 1)[0];
                    //添加脚本
                    self.scriptList.push({ key: objSplice.ScriptType, value: ap.common.commonenum.ScriptType[objSplice.ScriptType] });
                    var orderNumber = 1;
                    self.scriptPlanList.forEach(function (item) {
                        item.OrderNum = orderNumber;
                        orderNumber++;
                    });
                    self.saveEntity.ScriptPlanInfo = JSON.stringify(self.scriptPlanList);
                    //去掉tips
                    //commonFunction.removeInputTipsByID("txtScript" + index);
                    commonFunction.removeAllDomTips();
                    return;
                    if (self.isSave) {
                        self.isSave = false;
                        self.action("/delScriptPlan/saveEntity");
                    }
                });
            };
            /**
             * 保存
             * @param index 保存的项索引
             */
            liveplan.prototype.btnSave = function (index) {
                var self = liveplanself;
                self.saveType = ap.common.commonenum.SaveType.保存;
                if (!$("#liScript" + index).validate()) {
                    return;
                }
                var scriptEntity = self.scriptPlanList[index];
                self.saveEntity.ScriptPlanInfo = JSON.stringify(scriptEntity);
                if (self.isSave) {
                    self.isSave = false;
                    self.action("/UpdaeScirptPlanSingle/saveEntity");
                }
            };
            /**
             * 保存并下一步
             */
            liveplan.prototype.btnSaveNext = function () {
                var self = liveplanself;
                self.saveType = ap.common.commonenum.SaveType.保存并下一步;
                if (!$("#divScirpt").validate()) {
                    return;
                }
                self.saveEntity.ScriptPlanInfo = JSON.stringify(self.scriptPlanList);
                if (self.isSave) {
                    self.isSave = false;
                    //保存
                    self.saveEntity.OperateType = 1;
                    self.action("/UpdateScriptPlanMulti/saveEntity");
                }
            };
            /**
             * 单条保存回调
             * @param data
             */
            liveplan.prototype.on_UpdaeScirptPlanSingle = function (data) {
                var self = liveplanself;
                self.saveMessage(data);
            };
            /**
             * 多条保存回调
             * @param data
             */
            liveplan.prototype.on_UpdateScriptPlanMulti = function (data) {
                var self = liveplanself;
                self.saveMessage(data);
            };
            /**
             * 保存回调
             * @param data
             */
            liveplan.prototype.saveMessage = function (data) {
                var self = liveplanself;
                self.isSave = true;
                if (self.isMessageTips) {
                    if (data.flag > 0) {
                        Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                        if (self.saveType == ap.common.commonenum.SaveType.保存并下一步) {
                            setTimeout(function () {
                                window.location.href = "livebroadcast.html";
                            }, 500);
                        }
                    }
                    else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                        Dialog.Alert(data.ErrorMessage, 1);
                    }
                    else {
                        Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                    }
                }
                else {
                    self.isMessageTips = true;
                }
            };
            /**
            * 删除回调
            * @param data
            */
            liveplan.prototype.on_delScriptPlan = function (data) {
                var self = liveplanself;
                self.isSave = true;
                if (data.flag > 0) {
                    Dialog.Alert(acbbTips.GetValue("DeleteSuccess"), 1);
                }
                else if (data.flag == ap.common.commonenum.SaveOperate.系统异常) {
                    //Dialog.Alert(data.ErrorMessage, 8);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("DeleteError"), 5);
                }
            };
            return liveplan;
        }(ap.core.page));
        live.liveplan = liveplan;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var liveplanself = new allpasshve.live.liveplan("../workers/livebll.js");
