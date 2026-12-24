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
** 创建人:   ls
** 创建日期: 2022年12月06日 11时45分
** 描 述: 操作想请
**-----------------------------------------------------------------
******************************************************************/
var allpasslecx;
(function (allpasslecx) {
    var base;
    (function (base) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var operationdetail = /** @class */ (function (_super) {
            __extends(operationdetail, _super);
            function operationdetail(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.skillsModule = new ap.scripts.common.acbbcommon().getQueryString("skillsModule");
                _this.mainPoint = new ap.scripts.common.acbbcommon().getQueryString("mainPoint");
                _this.operateList = [];
                //查询条件
                _this.searchEntity = {
                    experimentID: loginEntity.experimentID,
                    studentID: loginEntity.userID,
                    skillsModule: _this.skillsModule,
                    mainPoint: _this.mainPoint
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            operationdetail.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            operationdetail.prototype.renderData = function () {
                var self = operationdetailself;
                self.action("/getOperationlist/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            operationdetail.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            operationdetail.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            operationdetail.prototype.on_getOperationlist = function (data) {
                operationdetailself.operateList = data;
            };
            /**
            * 綁定操作项
            * @param key 操作key
            * @returns 根据key获取值
            */
            operationdetail.prototype.bindPoint = function (key) {
                var self = operationdetailself;
                switch (parseInt(self.skillsModule)) {
                    case ap.common.commonenum.SkillsModule.商品描述模板设计:
                        return ap.common.commonenum.CommoditydescribeOperatePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.软文营销:
                        return ap.common.commonenum.SoftmarketOperatePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店推广:
                        return ap.common.commonenum.OnlinepromotionOperatePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.客户服务与管理:
                        return ap.common.commonenum.CustomerOperatePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.新媒体营销:
                        return ap.common.commonenum.NewmediaOperatePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播营销:
                        return ap.common.commonenum.LivebroadcastOperatePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店营销策划方案:
                        return ap.common.commonenum.StoreplanOperatePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.短视频营销:
                        return ap.common.commonenum.VideoPlanPoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.农产品电商运营:
                        return ap.common.commonenum.RuralPoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.跨境电商运营:
                        return ap.common.commonenum.CrossStorePoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.电子商务物流:
                        return ap.common.commonenum.LogisticPoint[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播销售:
                        return ap.common.commonenum.LiveOperatePoint[key];
                        break;
                }
            };
            /**
             * 绑定状态
             * @param operateSatus
             */
            operationdetail.prototype.bindOperateStatus = function (mainPoint, point, operateSatus) {
                var self = operationdetailself;
                if (parseInt(self.skillsModule) == ap.common.commonenum.SkillsModule.客户服务与管理) {
                    if (mainPoint == 1) {
                        // if (operateSatus == 0) {
                        //     return "<span class='f-gray'>未完成</span>";
                        // } else if (operateSatus == 1) {
                        //     return "<span class='f-cgreen'>" + ap.common.commonenum.OperateStatus[operateSatus] + "</span>";
                        // } else {
                        //     return "<span class='f-gray'>" + ap.common.commonenum.OperateStatus[operateSatus] + "</span>";
                        // }
                        return operateSatus + "/7";
                    }
                    else if (mainPoint == 2) {
                        return operateSatus + "/25";
                    }
                    else if (mainPoint == 3) {
                        return operateSatus + "/12";
                    }
                }
                else if (parseInt(self.skillsModule) == ap.common.commonenum.SkillsModule.直播销售 && point == ap.common.commonenum.LiveOperatePoint.直播开场策划) {
                    return operateSatus + "/4";
                }
                else if (parseInt(self.skillsModule) == ap.common.commonenum.SkillsModule.直播销售 && point == ap.common.commonenum.LiveOperatePoint.直播结尾策划) {
                    return operateSatus + "/2";
                }
                else {
                    if (operateSatus == 0) {
                        return "<span class='f-gray'>未完成</span>";
                    }
                    else if (operateSatus == 1) {
                        return "<span class='f-cgreen'>" + ap.common.commonenum.OperateStatus[operateSatus] + "</span>";
                    }
                    else {
                        return "<span class='f-gray'>" + ap.common.commonenum.OperateStatus[operateSatus] + "</span>";
                    }
                }
            };
            return operationdetail;
        }(ap.core.page));
        base.operationdetail = operationdetail;
    })(base = allpasslecx.base || (allpasslecx.base = {}));
})(allpasslecx || (allpasslecx = {}));
var operationdetailself = new allpasslecx.base.operationdetail("../workers/taskbll.js");
