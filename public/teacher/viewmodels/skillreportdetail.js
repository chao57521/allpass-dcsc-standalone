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
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var skillreportdetail = /** @class */ (function (_super) {
            __extends(skillreportdetail, _super);
            function skillreportdetail(businessName) {
                var _this = 
                //super(businessName, '/queryStudent/searchEntity');
                _super.call(this, businessName, '') || this;
                _this.studentID = new ap.scripts.common.acbbcommon().getQueryString("studentID");
                _this.classID = new ap.scripts.common.acbbcommon().getQueryString("classID");
                _this.colorArr = ['#91cc75', '#fac858', '#ee6666', '#5470c6'];
                _this.skillModuleList = [];
                _this.studentInfo = {
                    RealName: "",
                    StudentNumber: "",
                    ClassName: "",
                    RowNumber: "",
                    MaxScore: "",
                };
                _this.studentLevel = {
                    LevelName: "",
                    LevelTips: "",
                    LevelRate: "",
                    CommonRate: 0
                };
                //实体查询条件
                _this.searchEntity = {
                    studentID: _this.studentID,
                    classID: _this.classID,
                    userID: loginEntity.userID
                };
                _this.newData = [];
                _this.optionData = {};
                _this.arrName = [];
                _this.objData = {};
                _this.sumValue = 100;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            skillreportdetail.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            skillreportdetail.prototype.renderData = function () {
                var self = this;
                self.action("/getReportInfo/searchEntity");
            };
            /*页面js,css加载完成，相当于window.onload()*/
            skillreportdetail.prototype.initAtComplete = function () {
            };
            /*初始化动态数据*/
            skillreportdetail.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            skillreportdetail.prototype.on_getReportInfo = function (data) {
                var self = this;
                //学生基本信息
                self.studentInfo = data.StudentInfo;
                self.studentLevel = data.StudentInfo.StudentLevel;
                self.skillModuleList = data.SkillModuleList;
                //技能总体水平
                self.initSkillLevel(data.AvgTendList);
                //技能模块分析
                self.initSkillModuleAnalysix(data.SkillModuleScoreList, data.SkillModuleCompetionList);
                //技能分析
                self.initSkillAnalysis(data.SkillModuleList);
                //技能图谱分析
                var graphs_seriesData = [];
                data.SkillGraphsList.forEach(function (item, index) {
                    graphs_seriesData.push({
                        name: item.LabelName,
                        value: item.Value
                    });
                });
                if (graphs_seriesData.length > 0) {
                    self.echart_graphs("echartH", graphs_seriesData);
                }
            };
            /**
             * XXX_技能分析:技能维度适应性分析
             * @param skillsAnalysesList
             */
            skillreportdetail.prototype.initSkillAnalysis = function (skillModuleList) {
                var self = this;
                skillModuleList.forEach(function (item, index) {
                    var radar_indicatorDataList = [];
                    var radar_seriesData = [];
                    var myScore = [];
                    var avgScore = [];
                    item.SkillModuleDimensList.forEach(function (list, row) {
                        radar_indicatorDataList.push({ name: list.DimensionName, max: 100 });
                        item.indicatorData = radar_indicatorDataList;
                        myScore.push(list.MyDimensionKeyScore);
                        avgScore.push(list.ClassDimensionKeyScore);
                    });
                    radar_seriesData.push({
                        value: avgScore,
                        name: "平均得分率"
                    });
                    radar_seriesData.push({
                        value: myScore,
                        name: "我的得分率"
                    });
                    item.seriesData = radar_seriesData;
                    var tag = [];
                    var tag_data = [];
                    var tag_dataCons = [];
                    //标签
                    item.LabelScoreAdvantage.forEach(function (list, row) {
                        tag.push(list.LabelName);
                        tag_data.push([0, list.LabelScoreRate]);
                        tag_dataCons.push(list.LabelScoareCompetionRate);
                    });
                    item.tag = tag;
                    item.tag_data = tag_data;
                    item.tag_dataCons = tag_dataCons;
                });
                Vue.nextTick(function () {
                    var j = 0;
                    var i = 0;
                    skillModuleList.forEach(function (item, index) {
                        //XXX_技能分析:技能维度适应性分析
                        if (item.indicatorData != null) {
                            self.echart_dimension("echart_dimension_" + index, item.indicatorData, item.seriesData, '%');
                        }
                        //XXX_技能分析:技能适应性分析
                        if (item.tag.length != 0 && item.tag_data.length != 0) {
                            self.echart_skillAdapt("echart_skill_" + index, item.tag, item.tag_data);
                        }
                        //XXX_技能分析:技能优势分析
                        if (item.tag.length != 0 && item.tag_dataCons.length != 0) {
                            self.echart_Cons("echart_Cons_" + index, item.tag, item.tag_dataCons);
                        }
                    });
                });
            };
            /**
             * 技能总体水平
             * @param avgTendList
             */
            skillreportdetail.prototype.initSkillLevel = function (avgTendList) {
                this.iechart_avgScore();
                this.intEchartsAvgTend(avgTendList);
            };
            /**
             * 平均成绩等级分布
             */
            skillreportdetail.prototype.iechart_avgScore = function () {
                var myChart = echarts.init(document.getElementById("echartA"));
                var data_x = ["A", "B+", "B", "C+", "C", "D+", "D", "E"];
                var data_y = [3, 7, 16, 24, 24, 16, 7, 3];
                var option = {
                    tooltip: {
                        trigger: 'axis',
                        formatter: '{b} : {c}%'
                    },
                    xAxis: [
                        {
                            data: data_x
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value'
                        }
                    ],
                    series: [
                        {
                            type: 'bar',
                            data: data_y,
                            barWidth: '50%',
                            itemStyle: {
                                color: '#6983fd'
                            },
                            markPoint: {
                                data: [
                                    { name: '我的位置', value: "我在这里", xAxis: skillreportdetailself.studentLevel.LevelName, yAxis: skillreportdetailself.studentLevel.LevelRate }
                                ],
                                effect: {
                                    show: true,
                                    shadowBlur: 0
                                },
                                itemStyle: {
                                    color: '#cb2239'
                                }
                            }
                        }
                    ]
                };
                option && myChart.setOption(option);
            };
            /**
            * 历次平均成绩趋势
            */
            skillreportdetail.prototype.intEchartsAvgTend = function (avgTendList) {
                var temp_x = [];
                var temp_y = [];
                avgTendList.forEach(function (item, index) {
                    if (index <= 9) {
                        temp_y.push(item.AvgScore);
                        temp_x.push(item.PlanName);
                    }
                });
                var myChart = echarts.init(document.getElementById('echartB'));
                var option = {
                    color: [' #60acfc'],
                    title: {
                        text: "",
                        left: 'center',
                        top: '10px'
                    },
                    xAxis: {
                        type: 'category',
                        data: temp_x,
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLine: {
                            lineStyle: {
                                color: '#aaa'
                            }
                        },
                        triggerEvent: true,
                        axisLabel: {
                            // rotate: 20,
                            formatter: function (params) {
                                var val = "";
                                var show = 10;
                                if (params.length > show) {
                                    val = params.substr(0, show) + '...';
                                    return val;
                                }
                                else {
                                    return params;
                                }
                            }
                        }
                    },
                    yAxis: {
                        type: 'value',
                        name: '分数',
                        min: '0',
                        max: '230',
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLine: {
                            lineStyle: {
                                color: '#aaa'
                            }
                        }
                    },
                    series: [
                        {
                            data: temp_y,
                            type: 'line',
                            smooth: true,
                            label: {
                                show: true,
                                position: 'top'
                            },
                            symbolSize: 3,
                            itemStyle: {
                                normal: {
                                    label: {
                                        show: true,
                                        position: 'top',
                                        fontSize: 9
                                    }
                                }
                            }
                        }
                    ]
                };
                myChart.setOption(option);
            };
            /**
             * 技能模块分析
             */
            skillreportdetail.prototype.initSkillModuleAnalysix = function (skillModuleScoreList, skillModuleCompetionList) {
                var self = this;
                //技能领域优势分析
                var radar_indicatorDataList = [];
                var radar_seriesData = [];
                var seriesData_Class = [];
                var seriesData_MySelf = [];
                skillModuleScoreList.forEach(function (item, index) {
                    radar_indicatorDataList.push({
                        name: ap.common.commonenum.SkillsModule[item.SkillsModule], max: 230
                    });
                    seriesData_Class.push(item.ClassSkillScore);
                    seriesData_MySelf.push(item.MySkillScore);
                });
                radar_seriesData.push({
                    value: seriesData_Class,
                    name: "班级平均分"
                });
                radar_seriesData.push({
                    value: seriesData_MySelf,
                    name: "我的平均分"
                });
                self.echart_dimension("echartE", radar_indicatorDataList, radar_seriesData, '分');
                var seriesAdvantage_y = [];
                var seriesAdvantage_x = [];
                var dataStyle = {
                    normal: {
                        label: {
                            show: false
                        },
                        labelLine: {
                            show: false
                        },
                    }
                };
                //技能领域竞争力分析
                skillModuleCompetionList.forEach(function (item, index) {
                    seriesAdvantage_x.push(ap.common.commonenum.SkillsModule[item.SkillsModule]);
                    self.newData.push({
                        name: ap.common.commonenum.SkillsModule[item.SkillsModule],
                        value: item.SkillScoreRate
                    });
                    // let radiusArr = [65 - index * 15 + '%', 57 - index * 15 + '%']
                    // seriesAdvantage_y.push({
                    //     type: 'pie',
                    //     clockWise: true,
                    //     hoverAnimation: false,
                    //     radius: radiusArr,
                    //     center: ["30%", "50%"],
                    //     label: {
                    //         show: false
                    //     },
                    //     itemStyle: dataStyle,
                    //     data: [
                    //         { value: item.SkillScoreRate, name: ap.common.commonenum.SkillsModule[item.SkillsModule] },
                    //         {
                    //             value: 100 - item.SkillScoreRate, name: '总数', tooltip: { show: false }, itemStyle: {
                    //                 color: "rgba(0,0,0,0)"
                    //             }
                    //         }
                    //     ]
                    // });
                });
                self.optionData = self.getData(self.newData);
                self.arrName = this.getArrayValue(self.newData, "name");
                self.objData = this.array2obj(this.newData, "name");
                this.echart_skillMoudelAdvantage();
            };
            skillreportdetail.prototype.getData = function (data) {
                var res = {
                    series: [],
                    yAxis: []
                };
                for (var i = 0; i < data.length; i++) {
                    res.series.push({
                        name: '比例',
                        type: 'pie',
                        clockWise: false,
                        z: 2,
                        hoverAnimation: false,
                        radius: [65 - i * 10 + '%', 58 - i * 10 + '%'],
                        center: ["50%", "50%"],
                        label: {
                            show: false,
                            position: 'inside',
                            color: '#99FFFF',
                            formatter: function (params) {
                                return params.value;
                            }
                        },
                        labelLine: {
                            show: false
                        },
                        data: [
                            {
                                value: data[i].value,
                                name: data[i].name
                            },
                            {
                                value: this.sumValue - (data[i].value),
                                name: '',
                                itemStyle: {
                                    color: "rgba(0,0,0,0)",
                                    borderWidth: 0
                                },
                                tooltip: {
                                    show: false
                                },
                                label: {
                                    show: false
                                },
                                hoverAnimation: false
                            }
                        ],
                        itemStyle: {
                            emphasis: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    });
                    res.series.push({
                        name: '',
                        type: 'pie',
                        silent: true,
                        z: 1,
                        clockWise: false,
                        hoverAnimation: false,
                        radius: [65 - i * 10 + '%', 58 - i * 10 + '%'],
                        center: ["50%", "50%"],
                        label: {
                            show: false
                        },
                        itemStyle: {
                            label: {
                                show: false,
                            },
                            labelLine: {
                                show: false
                            },
                            borderWidth: 5,
                        },
                        data: [{
                                value: 7.5,
                                itemStyle: {
                                    color: "rgb(204, 204, 204)",
                                    borderWidth: 0
                                },
                                tooltip: {
                                    show: false
                                },
                                hoverAnimation: false
                            }, {
                                value: 2.5,
                                name: '',
                                itemStyle: {
                                    color: "rgba(0,0,0,0)",
                                    borderWidth: 0
                                },
                                tooltip: {
                                    show: false
                                },
                                hoverAnimation: false
                            }]
                    });
                    res.yAxis.push(data[i].name);
                }
                return res;
            };
            skillreportdetail.prototype.getArrayValue = function (array, key) {
                var key = key || "value";
                var res = [];
                if (array) {
                    array.forEach(function (t) {
                        res.push(t[key]);
                    });
                }
                return res;
            };
            skillreportdetail.prototype.array2obj = function (array, key) {
                var resObj = {};
                for (var i = 0; i < array.length; i++) {
                    resObj[array[i][key]] = array[i];
                }
                return resObj;
            };
            /**
             * 各技能领域竞争力分析-图表
             */
            skillreportdetail.prototype.echart_skillMoudelAdvantage = function () {
                var self = this;
                var myChartAdvantage = echarts.init(document.getElementById('divAdvantage'));
                var option = {
                    color: ['#91cc75', '#fac858', '#ee6666', '#5470c6'],
                    legend: {
                        show: true,
                        icon: "circle",
                        top: '10%',
                        bottom: '55%',
                        left: "50%",
                        data: self.arrName,
                        width: 40,
                        itemGap: 5,
                        formatter: function (name) {
                            return "{title|" + name + " 模块超过了}{value|" + (self.objData[name].value).toFixed(2) + "%}  {title|的用户。}";
                        },
                        textStyle: {
                            rich: {
                                title: {
                                    fontSize: 14
                                },
                                value: {
                                    fontSize: 14,
                                    color: "#5470c6"
                                }
                            }
                        },
                    },
                    tooltip: {
                        show: false,
                        trigger: "item",
                    },
                    // grid: {
                    //     top: '16%',
                    //     bottom: '60%',
                    //     left: "50%",
                    //     containLabel: false
                    // },
                    yAxis: [{
                            type: 'category',
                            inverse: false,
                            axisLine: {
                                show: false
                            },
                            axisTick: {
                                show: false
                            },
                            axisLabel: {
                                interval: 0,
                                inside: true,
                                textStyle: {
                                    color: '#99FFFF',
                                    fontSize: 15,
                                },
                                show: false
                            },
                            max: 5,
                            data: self.optionData.yAxis
                        }],
                    xAxis: [{
                            show: false
                        }],
                    series: self.optionData.series
                };
                // 使用刚指定的配置项和数据显示图表。画布为 myCharts  true为显示
                if (option && typeof option === "object") {
                    myChartAdvantage.setOption(option, true);
                }
            };
            /**
             * 雷达图
             */
            skillreportdetail.prototype.echart_dimension = function (containerID, indicatorData, seriesData, unitName) {
                // 各考试类型评分方式占比 综合成绩（含理论+技能）
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    legend: {
                        show: true,
                        orient: "vertical",
                        x: 'right',
                        y: 'bottom'
                    },
                    tooltip: {
                        show: true,
                        formatter: function (params) {
                            //  console.log(params);
                            // // console.log( this.radar.indicatorData);
                            var relVal = '';
                            relVal += params.name;
                            for (var i = 0; i < params.data.value.length; i++) {
                                relVal += '<br/>' + indicatorData[i].name + ' : ' + params.data.value[i] + unitName;
                            }
                            return relVal;
                        }
                        //formatter: "{b}: {c}%"
                        // formatter: '{a}<br/>  {b} : {c}%'
                    },
                    calculable: true,
                    // grid: {
                    //     bottom: '5%',
                    //     right: '3%',
                    //     left: '3%',
                    //     containLabel: true
                    // },
                    radar: {
                        indicator: indicatorData,
                    },
                    series: [
                        {
                            type: 'radar',
                            data: seriesData,
                            itemStyle: {
                                normal: {
                                    color: function (colors) {
                                        var colorList = ['#91cc75', '#fac858', '#ee6666', '#6983fd'];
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
             * 技能适应性分析
             */
            skillreportdetail.prototype.echart_skillAdapt = function (containerID, tag, tag_data) {
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    legend: {
                        show: false,
                        top: 'bottom',
                        data: ['Range', 'Average']
                    },
                    angleAxis: {
                        type: 'category',
                        data: tag
                    },
                    tooltip: {
                        show: true,
                        formatter: '{a}<br/>  {b} : {c}%'
                    },
                    radiusAxis: {
                        axisTick: {
                            show: false
                        },
                        axisLine: {
                            show: false
                        },
                        axisLabel: {
                            show: false
                        },
                    },
                    polar: {
                        center: ['50%', '50%'],
                    },
                    series: [
                        {
                            type: 'bar',
                            itemStyle: {
                                color: 'transparent'
                            },
                            data: tag_data.map(function (d) {
                                return d[0];
                            }),
                            coordinateSystem: 'polar',
                            stack: 'Min Max',
                            silent: true
                        },
                        {
                            type: 'bar',
                            data: tag_data.map(function (d) {
                                return d[1] - d[0];
                            }),
                            itemStyle: {
                                normal: {
                                    color: function (colors) {
                                        var colorList = ['#91cc75', '#fac858', '#ee6666', '#18b9b2', '#f9c956', '#75bedc', '#6983fd'];
                                        return colorList[colors.dataIndex];
                                    }
                                },
                            },
                            coordinateSystem: 'polar',
                            name: '标签的得分率',
                            stack: 'Min Max'
                        },
                        {
                            type: 'bar',
                            itemStyle: {
                                color: 'transparent'
                            },
                            data: tag_data.map(function (d) {
                                return 0;
                            }),
                            coordinateSystem: 'polar',
                            stack: 'Average',
                            silent: true,
                            z: 10
                        },
                        {
                            type: 'bar',
                            data: tag_data.map(function (d) {
                                return this.barHeight * 2;
                            }),
                            coordinateSystem: 'polar',
                            name: 'Average',
                            stack: 'Average',
                            barGap: '-100%',
                            z: 10
                        }
                    ]
                };
                // 使用刚指定的配置项和数据显示图表。画布为 myCharts  true为显示
                if (option && typeof option === "object") {
                    myChart.setOption(option, true);
                }
            };
            /**
             * XXX_技能分析:技能优势分析
             * @param containerID id
             * @param yAxisData 轴值
             * @param seriesData 数据
             */
            skillreportdetail.prototype.echart_Cons = function (containerID, yAxisData, seriesData) {
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    color: ['#6983fd'],
                    title: {
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        trigger: "xAxis",
                        // formatter: '{b}岁：{c}人',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    yAxis: {
                        type: 'category',
                        data: yAxisData,
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLine: {
                            lineStyle: {
                                color: '#aaa'
                            }
                        },
                        axisLabel: {
                            rotate: 20
                        }
                    },
                    xAxis: {
                        type: 'value',
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLine: {
                            lineStyle: {
                                color: '#aaa'
                            }
                        }
                    },
                    grid: {
                        top: '5%',
                        bottom: '5%',
                        right: '15%',
                        left: '0%',
                        containLabel: true
                    },
                    series: [{
                            name: '技能',
                            data: seriesData,
                            type: 'bar',
                            barWidth: '10px',
                            itemStyle: {
                                emphasis: {
                                    barBorderRadius: 20
                                },
                                normal: {
                                    //柱形图圆角，初始化效果
                                    barBorderRadius: [0, 8, 8, 0]
                                }
                            },
                            label: {
                                show: true,
                                position: 'right',
                                valueAnimation: true,
                                formatter: "{c}%"
                            }
                        }]
                };
                myChart.setOption(option);
            };
            /**
             * 技能图谱分析
             * @param containerID
             * @param seriesData
             */
            skillreportdetail.prototype.echart_graphs = function (containerID, seriesData) {
                var self = this;
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    tooltip: {
                        trigger: 'item',
                        axisPointer: {
                            type: 'shadow'
                        },
                        formatter: "{b}: {c}%",
                    },
                    series: [
                        {
                            type: 'treemap',
                            data: [
                                {
                                    name: 'nodeA',
                                    value: 100,
                                    children: seriesData
                                },
                            ],
                            breadcrumb: { show: false },
                            // 缩放
                            roam: false,
                            // 点击节点
                            nodeClick: false,
                            color: ['rgba(50, 218, 221, 1)', 'rgba(182, 162, 222, 1)', 'rgba(216, 122, 128, 1)',
                                'rgba(190, 177, 239, 1)', 'rgba(141, 152, 179, 1)', 'rgba(7, 191, 132, 0.56078431372549)',
                                'rgba(35, 143, 243, 0.533333333333333)', 'rgba(149, 242, 4, 0.541176470588235)',
                                'rgba(245, 154, 35, 1)'],
                        }
                    ]
                };
                // 使用刚指定的配置项和数据显示图表。画布为 myCharts  true为显示
                if (option && typeof option === "object") {
                    myChart.setOption(option, true);
                }
            };
            /**
             * 下载报告
             */
            skillreportdetail.prototype.btnDowload = function () {
                var self = this;
                html2canvas($("#m-posterb"), {
                    onrendered: function (canvas) {
                        canvas.toBlob(function (blob) {
                            //下载的报告以班级-姓名-学号命名报告文件
                            saveAs(blob, self.studentInfo.ClassName + '-' + self.studentInfo.RealName + '-' + self.studentInfo.StudentNumber + '电子商务岗位技能分析报告.jpg');
                        });
                    }
                });
            };
            /**
             * 关闭
             */
            skillreportdetail.prototype.btnClose = function () {
                window.close();
            };
            return skillreportdetail;
        }(ap.core.page));
        teacher.skillreportdetail = skillreportdetail;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var skillreportdetailself = new allpassdcsc.teacher.skillreportdetail("../workers/analysisbll.js");
