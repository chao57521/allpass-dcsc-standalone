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
** 创建日期: 2022-09-02
** 描 述: 投放平台
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var setplat = /** @class */ (function (_super) {
            __extends(setplat, _super);
            function setplat(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isPlatFlowShow = false;
                _this.MarketDescribeRequest = {
                    ModuleName: 2,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.PcOutside = false;
                _this.MbInside = false;
                _this.MbOutside = false;
                _this.isSave = false;
                _this.platformTraffic = [];
                _this.saveEntity = {
                    PcOutside: 0,
                    MbInside: 0,
                    MbOutside: 0
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            setplat.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            setplat.prototype.renderData = function () {
                var self = setplatself;
                self.action("/getOnlinePlanDBInfo/" + loginEntity.experimentID);
            };
            /**
             * 获取保存结果
             * @param data
             */
            setplat.prototype.on_getOnlinePlanDBInfo = function (data) {
                var self = setplatself;
                if (data != null) {
                    self.PcOutside = (data.PcOutside == 0 || data.PcOutside == null) ? false : true;
                    self.MbInside = (data.MbInside == 0 || data.MbInside == null) ? false : true;
                    self.MbOutside = (data.MbOutside == 0 || data.MbOutside == null) ? false : true;
                }
            };
            /**
             * 按钮取消
             */
            setplat.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            setplat.prototype.initAtComplete = function () {
                var self = setplatself;
            };
            /*初始化动态数据*/
            setplat.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查看平台流量
             */
            setplat.prototype.viewPlatFlow = function () {
                var self = this;
                self.isPlatFlowShow = !self.isPlatFlowShow;
                if (self.isPlatFlowShow) {
                    self.action("/getOnlinePlanSetUpBasicInfo/" + loginEntity.taskDataID);
                }
            };
            /**
             * 获取基础数据回调
             * @param data
             */
            setplat.prototype.on_getOnlinePlanSetUpBasicInfo = function (data) {
                var self = setplatself;
                if (data.length > 0) {
                    self.platformTraffic = JSON.parse(data[0].PlatformTraffic);
                    self.platformTraffic.forEach(function (item) {
                        if (item.name != "" && item.name != null) {
                            if (item.name.indexOf('计算机端') > -1) {
                                item.name = item.name.replace("计算机端", "PC端");
                            }
                        }
                    });
                }
                //平台流量
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    color: ['#91cc75', '#fac858', '#ee6666', '#5470c6'],
                    tooltip: {
                        trigger: 'item',
                        formatter: '{b} : {d}%'
                    },
                    legend: {
                        icon: "circle",
                        itemWidth: 10,
                        itemHeight: 10,
                        bottom: '5%',
                        selectedMode: false
                    },
                    series: [
                        {
                            name: '使用人群性别占比',
                            type: 'pie',
                            radius: '50%',
                            label: {
                                show: true,
                                formatter: '{c}%'
                            },
                            labelLine: {
                                show: true
                            },
                            center: ['50%', '50%'],
                            data: self.platformTraffic
                        }
                    ]
                };
                myChartA.setOption(optionA);
            };
            /**
             * 平台切换
             * @param index
             */
            setplat.prototype.switchClick = function (index) {
                var self = setplatself;
                if (index == 1)
                    self.PcOutside = !self.PcOutside;
                if (index == 2)
                    self.MbInside = !self.MbInside;
                if (index == 3)
                    self.MbOutside = !self.MbOutside;
            };
            /**
             * 保存事件
             * @returns
             */
            setplat.prototype.saveBut = function () {
                var self = setplatself;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.PcOutside = self.PcOutside == false ? 0 : 1;
                self.saveEntity.MbInside = self.MbInside == false ? 0 : 1;
                self.saveEntity.MbOutside = self.MbOutside == false ? 0 : 1;
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                self.action("/updateOnlinePlanBasic/MarketDescribeRequest");
            };
            /**
             * 更新投放平台回调
             * @param data
             */
            setplat.prototype.on_updateOnlinePlanBasic = function (data) {
                var self = setplatself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    window.parent.promoplanandunitself.setStatus(1);
                    setTimeout(function () {
                        self.cancelBut();
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            return setplat;
        }(ap.core.page));
        onlinestore.setplat = setplat;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var setplatself = new AllpassHVE.onlinestore.setplat("../workers/onlinepromotionbll.js");
