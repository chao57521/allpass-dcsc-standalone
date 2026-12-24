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
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var live;
    (function (live) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var lbplan = /** @class */ (function (_super) {
            __extends(lbplan, _super);
            function lbplan(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                //直播开场策划
                _this.openPlanList = [];
                _this.ProductExpPlanExpTypeList = new ap.common.commonjson().ProductExpPlanExpTypeList;
                _this.PlanExpTypeList = [{ ProductExpPlanID: commonFunction.newGuid(), ExpType: 1, ExpContent: '' }];
                _this.EndContent = "";
                _this.EndScriptID = "";
                //保存实体
                _this.saveEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    ControlTechniquesIDs: [],
                    productExpPlanEntities: []
                };
                _this.ControlTechniquesIDs = [];
                _this.ControlTechniquesIDsStr = '';
                /* 查询条件 */
                _this.seachEntity = {
                    TaskDataID: loginEntity.taskDataID,
                    ExperimentID: loginEntity.experimentID,
                };
                // 添加商品讲解策划
                _this.addProductExpPlanEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    // 商品讲解策划类型：1、商品引入，2、售后，3、使用体验，4、特点，5、功效，6、价格，7、下场直播预告，8、物流，9、引导转化
                    ExpType: 0,
                };
                // 移动商品讲解策划
                _this.moveProductExpPlanEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    // 商品讲解策划类型：1、商品引入，2、售后，3、使用体验，4、特点，5、功效，6、价格，7、下场直播预告，8、物流，9、引导转化
                    ExpType: 0,
                    MoveType: 1
                };
                // 删除商品讲解策划
                _this.removeProductExpPlanEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    // 商品讲解策划类型：1、商品引入，2、售后，3、使用体验，4、特点，5、功效，6、价格，7、下场直播预告，8、物流，9、引导转化
                    ExpType: 0
                };
                // 保存商品讲解策划
                _this.saveProductExpPlanEntity = {
                    StudentID: loginEntity.userID,
                    ExperimentID: loginEntity.experimentID,
                    TaskDataID: loginEntity.taskDataID,
                    // 商品讲解策划类型：1、商品引入，2、售后，3、使用体验，4、特点，5、功效，6、价格，7、下场直播预告，8、物流，9、引导转化
                    ExpType: 0,
                    ExpContent: ''
                };
                _this.ControlTechniques = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            lbplan.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                //初始化右边栏        
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            lbplan.prototype.renderData = function () {
                var self = lblanself;
                self.rightsidebar.taskSort = ap.common.commonenum.LivebroadcastTaskName.直播营销;
                self.action("/getOpenPlanInfo/seachEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            lbplan.prototype.initAtComplete = function () {
                var self = lblanself;
            };
            /*初始化动态数据*/
            lbplan.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            lbplan.prototype.on_getOpenPlanInfo = function (data) {
                var self = lblanself;
                var ChooseBasicOpenPlanID = '';
                var OptionContent = '';
                data.SelfIntroduction.forEach(function (value) {
                    if (value.ChooseBasicOpenPlanID == value.BasicOpenPlanID) {
                        ChooseBasicOpenPlanID = value.ChooseBasicOpenPlanID;
                        OptionContent = value.OptionContent;
                    }
                });
                self.openPlanList.push({ ChooseBasicOpenPlanID: ChooseBasicOpenPlanID, OptionContent: OptionContent, Title: ap.common.commonenum.OpenPlannType[ap.common.commonenum.OpenPlannType.自我介绍], OpenPlannType: ap.common.commonenum.OpenPlannType.自我介绍 });
                ChooseBasicOpenPlanID = '';
                OptionContent = '';
                data.LiveStreamingPlan.forEach(function (value) {
                    if (value.ChooseBasicOpenPlanID == value.BasicOpenPlanID) {
                        ChooseBasicOpenPlanID = value.ChooseBasicOpenPlanID;
                        OptionContent = value.OptionContent;
                    }
                });
                self.openPlanList.push({ ChooseBasicOpenPlanID: ChooseBasicOpenPlanID, OptionContent: OptionContent, Title: ap.common.commonenum.OpenPlannType[ap.common.commonenum.OpenPlannType.直播计划], OpenPlannType: ap.common.commonenum.OpenPlannType.直播计划 });
                ChooseBasicOpenPlanID = '';
                OptionContent = '';
                data.MarketingActivities.forEach(function (value) {
                    if (value.ChooseBasicOpenPlanID == value.BasicOpenPlanID) {
                        ChooseBasicOpenPlanID = value.ChooseBasicOpenPlanID;
                        OptionContent = value.OptionContent;
                    }
                });
                self.openPlanList.push({ ChooseBasicOpenPlanID: ChooseBasicOpenPlanID, OptionContent: OptionContent, Title: ap.common.commonenum.OpenPlannType[ap.common.commonenum.OpenPlannType.营销活动], OpenPlannType: ap.common.commonenum.OpenPlannType.营销活动 });
                ChooseBasicOpenPlanID = '';
                OptionContent = '';
                data.WarmUpActivities.forEach(function (value) {
                    if (value.ChooseBasicOpenPlanID == value.BasicOpenPlanID) {
                        ChooseBasicOpenPlanID = value.ChooseBasicOpenPlanID;
                        OptionContent = value.OptionContent;
                    }
                });
                self.openPlanList.push({ ChooseBasicOpenPlanID: ChooseBasicOpenPlanID, OptionContent: OptionContent, Title: ap.common.commonenum.OpenPlannType[ap.common.commonenum.OpenPlannType.暖场活动], OpenPlannType: ap.common.commonenum.OpenPlannType.暖场活动 });
                self.action("/getProductExpPlan/seachEntity");
            };
            //选择
            lbplan.prototype.setOpenPlanInfo = function (openPlannType, basicOpenPlanID, optionContent) {
                var self = lblanself;
                self.openPlanList[openPlannType - 1].ChooseBasicOpenPlanID = basicOpenPlanID;
                self.openPlanList[openPlannType - 1].OptionContent = optionContent;
            };
            lbplan.prototype.chooseOpenPlannType = function (openPlannType) {
                var self = lblanself;
                Dialog.Iframe(ap.common.commonenum.OpenPlannType[openPlannType], 600, 400, 'liveselect.html?openPlannType=' + openPlannType);
            };
            /**
             * 添加商品讲解策划
             * @param expType
             */
            lbplan.prototype.addExpType = function (expType, isChoose) {
                var self = lblanself;
                if (isChoose == 1) {
                    return;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.addProductExpPlanEntity.ExpType = expType;
                self.action("/addProductExpPlan/addProductExpPlanEntity");
            };
            lbplan.prototype.on_addProductExpPlan = function (data) {
                var self = lblanself;
                self.isSave = false;
                if (data.flag == -1) {
                    Dialog.Alert("已添加对应的环节", 8);
                    return;
                }
                if (data.flag == 1) {
                    var entity = JSON.parse(data.result);
                    self.ProductExpPlanExpTypeList[entity.ExpType - 1].isChoose = 1;
                    self.PlanExpTypeList.push({ ProductExpPlanID: entity.ProductExpPlanID, ExpType: entity.ExpType, ExpContent: '' });
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            /**
             * 移动商品讲解策划
             * @param type 1：上移，2、下移
             * @param ExpType 类型
             */
            lbplan.prototype.move = function (type, ExpType) {
                var self = lblanself;
                self.moveProductExpPlanEntity.ExpType = ExpType;
                self.moveProductExpPlanEntity.MoveType = type;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.action("/moveProductExpPlan/moveProductExpPlanEntity");
            };
            lbplan.prototype.on_moveProductExpPlan = function (data) {
                var self = lblanself;
                self.isSave = false;
                if (data.flag == -3) {
                    Dialog.Alert("系统异常", 8);
                    return;
                }
                if (data.flag == 1) {
                    var currentIndex = -1;
                    self.PlanExpTypeList.forEach(function (item, index, array) {
                        if (item.ExpType == self.moveProductExpPlanEntity.ExpType) {
                            currentIndex = index;
                        }
                    });
                    if (currentIndex != -1) {
                        if (ap.common.commonenum.MoveType.上移 == self.moveProductExpPlanEntity.MoveType) {
                            self.PlanExpTypeList[currentIndex] = self.PlanExpTypeList.splice(currentIndex - 1, 1, self.PlanExpTypeList[currentIndex])[0];
                        }
                        else {
                            self.PlanExpTypeList[currentIndex] = self.PlanExpTypeList.splice(currentIndex + 1, 1, self.PlanExpTypeList[currentIndex])[0];
                        }
                    }
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            lbplan.prototype.on_getProductExpPlan = function (data) {
                var self = lblanself;
                self.ProductExpPlanExpTypeList.forEach(function (item) {
                    data.forEach(function (value) {
                        if (value.ExpType == item.ExpType) {
                            item.ExpContent = value.ExpContent;
                            item.isChoose = 1;
                        }
                    });
                });
                data.forEach(function (value) {
                    if (value.ExpType == ap.common.commonenum.ProductExpPlanExpType.商品引入) {
                        self.PlanExpTypeList[0].ExpContent = value.ExpContent;
                        self.PlanExpTypeList[0].ProductExpPlanID = value.ProductExpPlanID;
                    }
                    else {
                        self.PlanExpTypeList.push(value);
                    }
                });
                self.action("/getPlanEndInfo/seachEntity");
            };
            lbplan.prototype.getExpTypeName = function (ExpType) {
                return ap.common.commonenum.ProductExpPlanExpType[ExpType];
            };
            lbplan.prototype.remove = function (ExpType) {
                var self = lblanself;
                self.removeProductExpPlanEntity.ExpType = ExpType;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.action("/removeProductExpPlan/removeProductExpPlanEntity");
            };
            lbplan.prototype.on_removeProductExpPlan = function (data) {
                var self = lblanself;
                self.isSave = false;
                if (data.flag == -3) {
                    Dialog.Alert("系统异常", 8);
                    return;
                }
                if (data.flag == 1) {
                    self.ProductExpPlanExpTypeList[self.removeProductExpPlanEntity.ExpType - 1].isChoose = 2;
                    var currentIndex = -1;
                    self.PlanExpTypeList.forEach(function (item, index, array) {
                        if (item.ExpType == self.removeProductExpPlanEntity.ExpType) {
                            currentIndex = index;
                        }
                    });
                    if (currentIndex != -1) {
                        self.PlanExpTypeList.splice(currentIndex, 1);
                    }
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            lbplan.prototype.saveExpPlan = function (index) {
                var self = lblanself;
                self.saveProductExpPlanEntity.ExpType = self.PlanExpTypeList[index].ExpType;
                self.saveProductExpPlanEntity.ExpContent = self.PlanExpTypeList[index].ExpContent;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.action("/saveProductExpPlan/saveProductExpPlanEntity");
            };
            lbplan.prototype.on_saveProductExpPlan = function (data) {
                var self = lblanself;
                self.isSave = false;
                if (data.flag == -3) {
                    Dialog.Alert("系统异常", 8);
                    return;
                }
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            lbplan.prototype.on_getPlanEndInfo = function (data) {
                var self = lblanself;
                self.ControlTechniques = data.ControlTechniques;
                if (data.PlanEndEntity) {
                    if (data.PlanEndEntity.ControlTechniquesIDs) {
                        self.ControlTechniquesIDs = JSON.parse(data.PlanEndEntity.ControlTechniquesIDs);
                        self.ControlTechniquesIDsStr = self.ControlTechniquesIDs.toString();
                    }
                    self.EndScriptID = data.PlanEndEntity.EndScriptID;
                    data.ClosingScript.forEach(function (item) {
                        if (item.BasicPlanEndID == data.PlanEndEntity.EndScriptID) {
                            self.EndContent = item.EndContent;
                        }
                    });
                }
            };
            /**
             * 选择当前id
             * @param id 当前id
             */
            lbplan.prototype.checkOne = function (id) {
                var self = lblanself;
                if (self.isCheckOne(id)) {
                    var index = self.ControlTechniquesIDs.indexOf(id);
                    self.ControlTechniquesIDs.splice(index, 1);
                }
                else {
                    self.ControlTechniquesIDs.push(id);
                }
                self.ControlTechniquesIDsStr = self.ControlTechniquesIDs.toString();
                // Vue.nextTick(function(){
                //     $('#hidPlanEntity').validate()
                // })
            };
            /**
             * 是否选中当前ID
             * @param id 当前id
             */
            lbplan.prototype.isCheckOne = function (id) {
                var self = lblanself;
                var index = self.ControlTechniquesIDs.indexOf(id);
                if (index > -1) {
                    return true;
                }
                return false;
            };
            //选择
            lbplan.prototype.setEndContent = function (endScriptID, endContent) {
                var self = lblanself;
                self.EndContent = endContent;
                self.EndScriptID = endScriptID;
            };
            lbplan.prototype.endingClick = function () {
                Dialog.Iframe("结尾话术", 800, 350, 'endingscript.html');
            };
            //保存
            lbplan.prototype.save = function () {
                var self = lblanself;
                // if(!$('#hidPlanEntity').validate())
                // {
                //     return;
                // }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.ControlTechniquesIDs = self.ControlTechniquesIDs;
                self.saveEntity.productExpPlanEntities = self.PlanExpTypeList;
                self.action("/savePlanEndInfo/saveEntity");
            };
            lbplan.prototype.on_savePlanEndInfo = function (data) {
                var self = lblanself;
                self.isSave = false;
                if (data.flag == -3) {
                    Dialog.Alert("系统异常", 8);
                    return;
                }
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    commonFunction.Delay1000(function () {
                        window.location.href = "../views/livebroadcast.html";
                    });
                }
                else {
                    Dialog.Alert(data.ErrorMessage, -1);
                }
            };
            return lbplan;
        }(ap.core.page));
        live.lbplan = lbplan;
    })(live = allpasshve.live || (allpasshve.live = {}));
})(allpasshve || (allpasshve = {}));
var lblanself = new allpasshve.live.lbplan("../workers/livebll.js");
