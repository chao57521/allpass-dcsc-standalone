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
** 创建日期: 2022年09月30日 13:48
** 描 述: 管理员-考情分析
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var testanalysisview = /** @class */ (function (_super) {
            __extends(testanalysisview, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function testanalysisview(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.planID = new ap.scripts.common.acbbcommon().getQueryString("planID");
                _this.isAllModule = false;
                //查询实体
                _this.searchEntity = {
                    planID: _this.planID
                };
                _this.testTime = "";
                _this.planInfo = {
                    PlanName: "",
                    StartTime: "",
                    EndTime: "",
                    StudentCount: 0
                };
                _this.firstSkillsModuleName = "";
                _this.firstModuleTitle = "";
                _this.firstExperiment = "";
                _this.firstEnterCount = "";
                _this.firstEnterTitle = "";
                _this.secondSkillsModuleName = "";
                _this.secondModuleTitle = "";
                _this.secondExperiment = "";
                _this.secondEnterCount = "";
                _this.secondEnterTitle = "";
                //考试基本信息-实验相关信息
                _this.experimentList = [];
                //考生批次
                _this.testBatchNames = "";
                _this.moduleList = [];
                _this.moduleNameList = ["总分"];
                _this.moduleSeriesList = [];
                //考试成绩分布-实验
                _this.experimentRegionList = [];
                _this.experimentScoreList = [];
                //考试成绩分布-模块
                _this.moduleRegionList = [];
                _this.modulePieList = [];
                //第一次测试成绩统计
                _this.firstResultStatistical = [];
                //第二次测试成绩统计
                _this.secondResultStatistical = [];
                _this.firstEnterStudentCount = 0;
                _this.secondEnterStudentCount = 0;
                //
                _this.experimentAnalyDetailList = [];
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            testanalysisview.prototype.initAtInteractive = function () {
                var self = testanalysisviewself;
                self.header = new ap.ui.com.backheader("backheader");
            };
            /**
             * 初始化静态数据
             */
            testanalysisview.prototype.renderData = function () {
                var self = testanalysisviewself;
                //控制显示得分详情
                self.isAllModule = acbbBasicConfig.isallmodule;
                self.action("/getStudentAnalysis/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            testanalysisview.prototype.initAtComplete = function () {
                var swiper = new Swiper('.swiper-container', {
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                    autoplay: {
                        delay: 5000,
                        disableOnInteraction: false,
                    }
                });
                var swiper = new Swiper('.swiper-container.swiper2', {
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                    autoplay: {
                        delay: 5000,
                        disableOnInteraction: false,
                    }
                });
            };
            /*初始化动态数据*/
            testanalysisview.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询结束回调函数
             * @param data
             */
            testanalysisview.prototype.on_getStudentAnalysis = function (data) {
                var _this = this;
                var self = testanalysisviewself;
                self.planInfo = data.PlanInfo[0];
                //self.testTime = self.planInfo.StartTime.replace('T', '  ') + '至<br/>' + self.planInfo.EndTime.replace('T', '  ');
                //实验信息
                self.experimentList = data.ExperimentAnalyDetailList;
                self.experimentList.forEach(function (item, index) {
                    var number = self.bindFormatNumber(item.ExperimentSort);
                    var peopleRate = (item.EnterCount * 100 / self.planInfo.StudentCount).toFixed(2);
                    if (self.testTime == "") {
                        self.testTime = item.StartTime.replace('T', '  ') + "~" + item.EndTime.replace('T', '  ');
                    }
                    else {
                        self.testTime += "<br/>" + item.StartTime.replace('T', '  ') + "~" + item.EndTime.replace('T', '  ');
                    }
                    if (item.ExperimentSort == 1) {
                        self.firstEnterStudentCount = item.EnterCount;
                        self.firstSkillsModuleName = self.bindSkillModuleMulti(item.SkillsModuleName);
                        self.firstExperiment = number;
                        self.firstEnterCount = item.EnterCount + '人（' + peopleRate + '%）';
                        self.firstEnterTitle = "第" + number + "次测试人数：";
                        self.firstModuleTitle = "第" + number + "次测试模块：";
                    }
                    else if (item.ExperimentSort == 2) {
                        self.secondEnterStudentCount = item.EnterCount;
                        self.secondSkillsModuleName = self.bindSkillModuleMulti(item.SkillsModuleName);
                        self.secondExperiment = self.bindFormatNumber(item.ExperimentSort);
                        self.secondEnterCount = item.EnterCount + '人（' + peopleRate + '%）';
                        self.secondEnterTitle = "第" + number + "次测试人数：";
                        self.secondModuleTitle = "第" + number + "次测试模块：";
                    }
                });
                //考生批次
                self.testBatchNames = data.BatchList;
                //测试成绩统计
                var statisticalList = data.ResultStatistical;
                self.experimentAnalyDetailList = data.ExperimentAnalyDetailList;
                if (statisticalList != null && statisticalList != "") {
                    statisticalList.forEach(function (item) {
                        if (item.SortNumber == 1) {
                            self.firstResultStatistical.push({
                                ModuleName: ap.common.commonenum.SkillsModule[item.SkillsModule],
                                AvgScore: _this.firstEnterStudentCount > 0 ? (item.TotalScore / _this.firstEnterStudentCount).toFixed(2) : 0,
                                MaxScore: item.MaxScore,
                                MinScore: item.MinScore
                            });
                        }
                        else if (item.SortNumber == 2) {
                            self.secondResultStatistical.push({
                                ModuleName: ap.common.commonenum.SkillsModule[item.SkillsModule],
                                AvgScore: _this.firstEnterStudentCount > 0 ? (item.TotalScore / _this.secondEnterStudentCount).toFixed(2) : 0,
                                MaxScore: item.MaxScore,
                                MinScore: item.MinScore
                            });
                        }
                    });
                }
                //考试模块分值分布
                self.bindSkillModuleHistogram(data.ModuleList);
                //考试成绩分布-各考试场次成绩分布柱状图
                self.bindExperimentScoreHistogram(data.ExperimentRegionList);
                // 考试成绩分布-各考试场次模块成绩分布饼图
                self.bindExperimentSkillModuleScorePie();
            };
            /**
             * 考试模块分值分布-柱状图
             * @param moduleList
             */
            testanalysisview.prototype.bindSkillModuleHistogram = function (moduleList) {
                var self = testanalysisviewself;
                self.moduleList = moduleList;
                var legendDataList = [];
                if (self.moduleList.length == 2) {
                    legendDataList.push({
                        type: 'category',
                        position: 'bottom',
                        data: ['第一次测试']
                    });
                }
                else if (self.moduleList.length == 4) {
                    legendDataList.push({
                        type: 'category',
                        position: 'bottom',
                        data: ['第一次测试', '',]
                    });
                    legendDataList.push({
                        type: 'category',
                        position: 'bottom',
                        data: ['', '第二次测试',]
                    });
                }
                self.moduleList.forEach(function (item, index) {
                    self.moduleNameList.push(ap.common.commonenum.SkillsModule[item.SkillsModule]);
                    if (index == 0) {
                        self.moduleSeriesList.push({
                            name: '总分',
                            type: 'bar',
                            xAxisIndex: 0,
                            data: [230],
                            barWidth: 20
                        });
                    }
                    else if (index == 2) {
                        self.moduleSeriesList.push({
                            name: '总分',
                            type: 'bar',
                            xAxisIndex: 1,
                            data: ['', 230],
                            barWidth: 20
                        });
                    }
                    if (item.SortNumber == 1) {
                        self.moduleSeriesList.push({
                            name: ap.common.commonenum.SkillsModule[item.SkillsModule],
                            type: 'bar',
                            xAxisIndex: 0,
                            data: [item.ExperimentScore],
                            barWidth: 20
                        });
                        // self.moduleSeriesList[0].data[0] = (self.moduleSeriesList[0].data[0] + item.ExperimentScore)
                    }
                    else if (item.SortNumber == 2) {
                        self.moduleSeriesList.push({
                            name: ap.common.commonenum.SkillsModule[item.SkillsModule],
                            type: 'bar',
                            xAxisIndex: 1,
                            data: ['', item.ExperimentScore],
                            barWidth: 20
                        });
                    }
                });
                //考试模块分值分布报表
                self.echartModule(legendDataList);
            };
            /**
             * 考试成绩分布-各考试场次成绩分布柱状图
             * @param experimentRegionList
             */
            testanalysisview.prototype.bindExperimentScoreHistogram = function (experimentRegionList) {
                var self = testanalysisviewself;
                self.experimentRegionList = experimentRegionList;
                //实验得分
                self.experimentRegionList.forEach(function (item, index) {
                    var tempList = [];
                    item.ExperimentRegionList.forEach(function (list) {
                        if (item.ExperimentSort == 1) {
                            var calculate = self.firstEnterStudentCount == 0 ? 0.00 : (list.DistributionCount * 100 / self.firstEnterStudentCount).toFixed(2);
                            tempList.push(calculate);
                        }
                        else {
                            var calculate = self.secondEnterStudentCount == 0 ? 0.00 : (list.DistributionCount * 100 / self.secondEnterStudentCount).toFixed(2);
                            tempList.push(calculate);
                        }
                    });
                    // self.experimentScoreList.push(tempList);
                    self.experimentScoreList.push({
                        name: item.ExperimentSort == 0 ? '测试最终成绩占比' : '第' + self.bindFormatNumber(index) + '次测试成绩占比',
                        type: 'bar',
                        barWidth: '30px',
                        tooltip: {
                            valueFormatter: function (value) {
                                return value + ' 分';
                            }
                        },
                        data: tempList,
                    });
                });
                //各考试场次成绩分布报表
                self.echartExperimentScore();
            };
            /**
             * 考试成绩分布-各考试场次模块成绩分布饼图
             */
            testanalysisview.prototype.bindExperimentSkillModuleScorePie = function () {
                var self = testanalysisviewself;
                self.experimentAnalyDetailList.forEach(function (item, index) {
                    //self.modulePieList = [];
                    if (item.skillModuleRegionList != null && item.skillModuleRegionList != "" && item.skillModuleRegionList != "null") {
                        item.skillModuleRegionList.forEach(function (row, index1) {
                            var tempList = [];
                            row.SkillModuleRegion.forEach(function (list) {
                                var calculate = (item.EnterCount == 0 ? 0.00 : (list.DistributionCount * 100 / item.EnterCount).toFixed(2));
                                tempList.push({ value: calculate, name: ap.common.commonenum.ExperimentDistribution[list.ExperimentDistribution] });
                            });
                            self.modulePieList.push(tempList);
                        });
                    }
                    ;
                });
                Vue.nextTick(function () {
                    var j = 0;
                    var i = 0;
                    self.modulePieList.forEach(function (pieItem, index2) {
                        if (index2 == 2) {
                            i = 1;
                            j = 0;
                        }
                        else if (index2 != 0) {
                            j++;
                        }
                        self.echartPie("echart_" + i + "_" + j, "dd", pieItem);
                    });
                });
                //考试成绩分布-各考试场次成绩分布
                // self.moduleRegionList = skillModuleList;
                // let i = 0;
                // self.moduleRegionList.forEach(item => {
                //     let tempList = [];
                //     item.SkillModuleRegion.forEach(list => {
                //         let calculate = (list.DistributionCount * 100 / self.planInfo.StudentCount).toFixed(2);
                //         tempList.push({ value: calculate, name: ap.common.commonenum.ExperimentDistribution[list.ExperimentDistribution] });
                //     });
                //     self.modulePieList.push(tempList);
                // });
                // Vue.nextTick(function () {
                //     self.modulePieList.forEach((item, index) => {
                //         self.echartPie("echart" + index, "dd", item);
                //     });
                // });
            };
            /**
             * 绑定多个模块
             * @param skillModules 模块集合
             */
            testanalysisview.prototype.bindSkillModuleMulti = function (skillModules) {
                var skillModuleList = skillModules.split('，');
                var moduleNames = "";
                skillModuleList.forEach(function (item, index) {
                    if (index == 0) {
                        moduleNames += ap.common.commonenum.SkillsModule[item] + '<br/>';
                    }
                    else {
                        moduleNames += ap.common.commonenum.SkillsModule[item];
                    }
                });
                return moduleNames;
            };
            /**
             * 绑定单个模块
             * @param skillModules 模块集合
             */
            testanalysisview.prototype.bindSkillModuleOne = function (skillModule) {
                return '（' + ap.common.commonenum.SkillsModule[skillModule] + '）';
            };
            /**
             * 绑定单个模块
             * @param skillModules 模块集合
             */
            testanalysisview.prototype.bindSkillModule = function (skillModule) {
                return ap.common.commonenum.SkillsModule[skillModule];
            };
            /**
             * 考试模块分值分布
             */
            testanalysisview.prototype.echartModule = function (legendDataList) {
                var self = testanalysisviewself;
                // 考试成绩及格率
                var myChart = echarts.init(document.getElementById('echartA'));
                var option = {
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        },
                        // 进行数据处理,去掉提示框中一些x轴坐标为空的数据显示.
                        formatter: function (params) {
                            var html = '';
                            if (params.length != 0) {
                                // 可以自己打印一下console.info(params[0]);
                                var getName = params[0].name;
                                html += getName + '<br/>';
                                for (var i = 0; i < params.length; i++) {
                                    // 如果为0 为空的数据我们不要了(你们可以直接判断 > 0)
                                    if (params[i].value != null &&
                                        params[i].value != 0 &&
                                        params[i].value != '') {
                                        html += params[i].marker;
                                        html += params[i].seriesName + ': ' + params[i].value + '分' + '<br/>';
                                    }
                                }
                            }
                            return html;
                        }
                    },
                    legend: {
                        data: self.moduleNameList,
                        orient: 'vertical',
                        x: 'right',
                        y: '0',
                        icon: "circle",
                        itemWidth: 10,
                        itemHeight: 10
                    },
                    grid: {
                        bottom: '5%',
                        right: '25%',
                        left: '5%',
                        containLabel: true
                    },
                    xAxis: legendDataList,
                    yAxis: [
                        {
                            type: 'value'
                        }
                    ],
                    series: self.moduleSeriesList
                };
                // 使用刚指定的配置项和数据显示图表。画布为 myCharts  true为显示
                if (option && typeof option === "object") {
                    myChart.setOption(option, true);
                }
            };
            /**
             * 各考试场次成绩分布
             */
            testanalysisview.prototype.echartExperimentScore = function () {
                var self = testanalysisviewself;
                // 考试成绩及格率
                var myChart = echarts.init(document.getElementById('echartD'));
                var option = {
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'cross',
                            crossStyle: {
                                color: '#999'
                            }
                        },
                        formatter: function (params) {
                            var relVal = params[0].name;
                            for (var i = 0, l = params.length; i < l; i++) {
                                relVal += '<br/>' + params[i].marker + params[i].seriesName + ' : ' + Number(params[i].value) + '%';
                            }
                            return relVal;
                        },
                    },
                    legend: {
                        data: ['第一次测试成绩', '第二次测试成绩'],
                        orient: 'vertical',
                        x: 'right',
                        y: '0',
                        icon: "circle",
                        itemWidth: 10,
                        itemHeight: 10
                    },
                    grid: {
                        bottom: '5%',
                        right: '3%',
                        left: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: ['0~70分', '70~110分', '110~150分', '150~190分', '190~230分'],
                            axisPointer: {
                                type: 'shadow'
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            name: '占比',
                            axisLabel: {
                                formatter: '{value} %'
                            }
                        }
                    ],
                    series: self.experimentScoreList
                };
                // 使用刚指定的配置项和数据显示图表。画布为 myCharts  true为显示
                if (option && typeof option === "object") {
                    myChart.setOption(option, true);
                }
            };
            /**
             * 饼图
             * @param containID div
             * @param moduleName 模块
             * @param pieData 饼图数据
             */
            testanalysisview.prototype.echartPie = function (containID, moduleName, pieData) {
                // 考试成绩及格率
                var myChart = echarts.init(document.getElementById(containID));
                var option = {
                    tooltip: {
                        trigger: 'item',
                        formatter: function (params) {
                            return params.value + '%</br>' + params.name;
                        },
                    },
                    series: [
                        {
                            type: 'pie',
                            radius: '55%',
                            data: pieData,
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            itemStyle: {
                                normal: {
                                    color: function (colors) {
                                        var colorList = [
                                            '#fc8251',
                                            '#5470c6',
                                            '#91cd77',
                                            '#ef6567',
                                            '#f9c956',
                                            '#75bedc'
                                        ];
                                        return colorList[colors.dataIndex];
                                    }
                                },
                            }
                        }
                    ]
                };
                // 使用刚指定的配置项和数据显示图表。画布为 myCharts  true为显示
                if (option && typeof option === "object") {
                    myChart.setOption(option, true);
                }
            };
            /**
            * 綁定功能
            * @param key 功能key
            * @returns 根据key获取值
            */
            testanalysisview.prototype.bindFunction = function (key, skillModule) {
                var self = testanalysisviewself;
                switch (parseInt(skillModule)) {
                    case ap.common.commonenum.SkillsModule.商品描述模板设计:
                        return ap.common.commonenum.CommodityDescribeFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.软文营销:
                        return ap.common.commonenum.SoftMarketFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店推广:
                        return ap.common.commonenum.OnlinePromotionFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.客户服务与管理:
                        return ap.common.commonenum.CustomerFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.新媒体营销:
                        return ap.common.commonenum.NewMediaFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播营销:
                        return ap.common.commonenum.LiveCastFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店营销策划方案:
                        return ap.common.commonenum.StorePlanFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.短视频营销:
                        return ap.common.commonenum.VideoPlanFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.农产品电商运营:
                        return ap.common.commonenum.RuralFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.跨境电商运营:
                        return ap.common.commonenum.CrossStoreFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.电子商务物流:
                        return ap.common.commonenum.LogisticFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播销售:
                        return ap.common.commonenum.LogisticFunctionName[key];
                        break;
                }
            };
            /**
             * 綁定子功能
             * @param key 子功能key
             * @returns 根据key获取值
             */
            testanalysisview.prototype.bindSubFunction = function (key, skillModule) {
                var self = testanalysisviewself;
                switch (parseInt(skillModule)) {
                    case ap.common.commonenum.SkillsModule.商品描述模板设计:
                        return ap.common.commonenum.CommodityDescribeSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.软文营销:
                        return ap.common.commonenum.SoftMarketSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店推广:
                        return ap.common.commonenum.OnlinePromotionSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.客户服务与管理:
                        return ap.common.commonenum.CustomerSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.新媒体营销:
                        return ap.common.commonenum.NewMediaSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播营销:
                        return ap.common.commonenum.LiveCastSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.网店营销策划方案:
                        return ap.common.commonenum.StorePlanSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.短视频营销:
                        return ap.common.commonenum.VideoPlanSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.农产品电商运营:
                        return ap.common.commonenum.RuralSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.跨境电商运营:
                        return ap.common.commonenum.CrossStoreSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.电子商务物流:
                        return ap.common.commonenum.LogisticSubFunctionName[key];
                        break;
                    case ap.common.commonenum.SkillsModule.直播销售:
                        return ap.common.commonenum.LogisticSubFunctionName[key];
                        break;
                }
            };
            /**
             * 合并单元格
             * @param functionName 功能序号
             */
            testanalysisview.prototype.getWorkFieldrowspan = function (functionName, systemScoreList) {
                var self = testanalysisviewself;
                var totalCount = 0;
                systemScoreList.forEach(function (item) {
                    if (item.FunctionName == functionName) {
                        totalCount += 1;
                    }
                });
                return totalCount;
            };
            /**
             * 转换阿拉伯数字
             * @param key 枚举key
             */
            testanalysisview.prototype.bindFormatNumber = function (key) {
                return ap.common.commonenum.FormatNumber[key];
            };
            /**
             * 关闭窗口
             */
            testanalysisview.prototype.btnClose = function () {
                window.close();
            };
            return testanalysisview;
        }(ap.core.page));
        teacher.testanalysisview = testanalysisview;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var testanalysisviewself = new allpassdcsc.teacher.testanalysisview("../workers/analysisbll.js");
