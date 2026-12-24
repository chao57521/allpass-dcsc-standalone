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
** 创建日期: 2023年01月09日 11时29分
** 描 述:    技能报告
**-----------------------------------------------------------------
******************************************************************/
var allpassdcsc;
(function (allpassdcsc) {
    var teacher;
    (function (teacher) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var skillreportlist = /** @class */ (function (_super) {
            __extends(skillreportlist, _super);
            /**
             * 构造函数
             * @param businessName
             */
            function skillreportlist(businessName) {
                var _this = _super.call(this, businessName, "/getClassList/searchClassEntity") || this;
                //班级列表
                _this.classList = [];
                //暂无数据
                _this.isNodata = false;
                //教师名称
                _this.TeacherName = "";
                //判断是否要刷新
                _this.tempClassID = "";
                _this.isRender = false;
                _this.isReaderList = false;
                _this.studentList = [];
                _this.isDownLoad = false;
                _this.colorArr = ['#91cc75', '#fac858', '#ee6666', '#5470c6'];
                _this.skillModuleList = [];
                _this.newData = [];
                _this.optionData = {};
                _this.arrName = [];
                _this.objData = {};
                _this.sumValue = 100;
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
                _this.downLoadSearchEntity = {
                    studentID: "",
                    classID: _this.classID
                };
                //实体查询条件
                _this.searchClassEntity = {
                    "TeacherID": loginEntity.userID
                };
                //学生实体查询条件
                _this.searchEntity = {
                    "pageIndex": { isVue: true, refid: "pager", key: "currentpage" },
                    "pageSize": 10,
                    "classID": acbbTips.GetValue("EmptyGUID"),
                    "studentContent": { isVue: true, refid: "txtSearch", key: "value" }
                };
                return _this;
            }
            /**
             * 页面开始交互 用于注册初始化Vue组件
             */
            skillreportlist.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
                self.toolbar = new ap.ui.com.toolbar("toolbar");
                self.txtSearch = new ap.ui.widget.input("txtSearch");
                //  self.table = new ap.ui.widget.table("table");
                self.pager = new ap.ui.widget.pager("pager");
            };
            /**
             * 初始化静态数据
             */
            skillreportlist.prototype.renderData = function () {
                var self = skillreportlistself;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.技能报告;
                //设置表头和每列对应字段
                // self.table.columns = [
                //     {
                //         'field': 'StudentNumber', 'text': '学号', 'classname': 'f-tal', title: true,
                //         fn(val) {
                //             return '<span class="f-toe w150">' + val + '</span>'
                //         }
                //     },
                //     {
                //         'field': 'RealName', 'text': '姓名', 'classname': 'f-tal', title: true, fn(val) {
                //             return '<span class="f-toe w150">' + val + '</span>'
                //         }
                //     },
                //     {
                //         'field': 'RowNumber', 'text': '考试次数', 'classname': 'f-tac', 'width': '80px', title: true, fn(value) {
                //             return value;
                //         }
                //     },
                //     {
                //         'field': 'operate', 'text': '操作', 'operations':
                //             [
                //                 { 'type': 'viewreport', 'text': '查看技能报告' },
                //                 { 'type': 'downloadreport', 'text': '下载技能报告' }
                //             ], 'fn': function (type, index, tabledata) {
                //                 if ((type == 'viewreport' || type == 'downloadreport') && tabledata[index].RowNumber == 0) {
                //                     return false;
                //                 }
                //                 return true;
                //             }
                //     }
                // ];
                //设置表格全选按钮状态
                // self.table.checkbox = {
                //     'visible': true,
                //     'width': '40px'
                // };
                //   self.table.key = "StudentID";
                self.pager.callback = function () {
                    self.action("/getStudentReportList/searchEntity");
                };
            };
            /**
             * 页面js,css加载完成，相当于window.onload()
             */
            skillreportlist.prototype.initAtComplete = function () {
            };
            /**
             * 初始化动态数据
             * @param evt
             */
            skillreportlist.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取班级列表回调
             * @param data 班级列表
             */
            skillreportlist.prototype.on_getClassList = function (data) {
                var self = this;
                self.classList = data;
                self.isRender = true;
                if (self.searchEntity.classID == acbbTips.GetValue("EmptyGUID") && self.classList.length > 0) {
                    self.classClick(self.classList[0].ClassID);
                }
                else {
                    self.classClick(self.searchEntity.classID);
                }
            };
            /**
             * 点击班级切换班级对应的学生
             * @param id 班级编号
             */
            skillreportlist.prototype.classClick = function (id) {
                var self = this;
                self.searchEntity.classID = id;
                self.txtSearch.value = "";
                self.pager.currentPage = 1;
                self.action("/getStudentReportList/searchEntity");
            };
            /**
             * 获取学生列表回调
             * @param data 学生信息
             */
            skillreportlist.prototype.on_getStudentReportList = function (data) {
                var self = this;
                self.studentList = data.Items;
                self.pager.pageCount = data.TotalPageCount;
                self.isReaderList = true;
                //   self.pager.pageTotalNum = data.TotalNum;
                // commonFunction.costPagers(self.table, self.pager, data);
                //     this.table.operateClick = function (index, value, event) {
                // if (value == "viewreport") {
                //     window.open("skillreportdetail.html?classID=" + self.searchEntity.classID + "&studentID=" + self.table.tabledata[index].StudentID, '_blank');
                // } else if (value == 'downloadreport') {
                //     self.isDownLoad = true;
                //     self.downLoadSearchEntity.studentID = self.table.tabledata[index].StudentID;
                //     self.downLoadSearchEntity.classID = self.searchEntity.classID;
                //     self.action("/getReportInfo/downLoadSearchEntity");
                // }
                //};
            };
            /**
             * 查看技能报告
             * @param studentID 学生编号
             */
            skillreportlist.prototype.btnViewreport = function (studentID) {
                var self = skillreportlistself;
                window.open("skillreportdetail.html?classID=" + self.searchEntity.classID + "&studentID=" + studentID, '_blank');
            };
            /**
             * 下载技能报告
             * @param studentID 学生编号
             */
            skillreportlist.prototype.btnDownloadreport = function (studentID) {
                var self = skillreportlistself;
                self.isDownLoad = true;
                self.downLoadSearchEntity.studentID = studentID;
                self.downLoadSearchEntity.classID = self.searchEntity.classID;
                self.action("/getReportInfo/downLoadSearchEntity");
            };
            /**
             * 查询任务信息
             */
            skillreportlist.prototype.btnSearch = function () {
                var self = skillreportlistself;
                self.pager.currentPage = 1;
                self.action("/getStudentReportList/searchEntity");
            };
            /**
            * 查询回调
            * @param data
            */
            skillreportlist.prototype.on_getReportInfo = function (data) {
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
                setTimeout(function () {
                    self.btnDowload();
                }, 1000);
            };
            /**
             * XXX_技能分析:技能维度适应性分析
             * @param skillsAnalysesList
             */
            skillreportlist.prototype.initSkillAnalysis = function (skillModuleList) {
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
            skillreportlist.prototype.initSkillLevel = function (avgTendList) {
                this.iechart_avgScore();
                this.intEchartsAvgTend(avgTendList);
            };
            /**
             * 平均成绩等级分布
             */
            skillreportlist.prototype.iechart_avgScore = function () {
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
                            // prettier-ignore
                            data: data_x,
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
                        }
                    ],
                    yAxis: [
                        {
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
                                    { name: '我的位置', value: "我在这里", xAxis: skillreportlistself.studentLevel.LevelName, yAxis: skillreportlistself.studentLevel.LevelRate }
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
            skillreportlist.prototype.intEchartsAvgTend = function (avgTendList) {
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
                        axisLabel: {
                            rotate: 20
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
            skillreportlist.prototype.initSkillModuleAnalysix = function (skillModuleScoreList, skillModuleCompetionList) {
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
                });
                self.optionData = self.getData(self.newData);
                self.arrName = this.getArrayValue(self.newData, "name");
                self.objData = this.array2obj(this.newData, "name");
                this.echart_skillMoudelAdvantage();
            };
            skillreportlist.prototype.getData = function (data) {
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
            skillreportlist.prototype.getArrayValue = function (array, key) {
                var key = key || "value";
                var res = [];
                if (array) {
                    array.forEach(function (t) {
                        res.push(t[key]);
                    });
                }
                return res;
            };
            skillreportlist.prototype.array2obj = function (array, key) {
                var resObj = {};
                for (var i = 0; i < array.length; i++) {
                    resObj[array[i][key]] = array[i];
                }
                return resObj;
            };
            /**
             * 各技能领域竞争力分析-图表
             */
            skillreportlist.prototype.echart_skillMoudelAdvantage = function () {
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
            skillreportlist.prototype.echart_dimension = function (containerID, indicatorData, seriesData, unitName) {
                // 各考试类型评分方式占比 综合成绩（含理论+技能）
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    legend: {
                        show: true,
                        x: 'right',
                        y: 'bottom',
                        orient: "vertical"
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
                    },
                    grid: {
                        bottom: '5%',
                        right: '3%',
                        left: '3%',
                        containLabel: true
                    },
                    radar: {
                        indicator: indicatorData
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
            skillreportlist.prototype.echart_skillAdapt = function (containerID, tag, tag_data) {
                var myChart = echarts.init(document.getElementById(containerID));
                var option = {
                    legend: {
                        show: false,
                        top: 'bottom',
                        data: ['Range', 'Average']
                    },
                    // grid: {
                    //     top: 100
                    // },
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
                    polar: {},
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
            skillreportlist.prototype.echart_Cons = function (containerID, yAxisData, seriesData) {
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
            skillreportlist.prototype.echart_graphs = function (containerID, seriesData) {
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
            skillreportlist.prototype.btnDowload = function () {
                var self = this;
                html2canvas($("#m-posterb"), {
                    onrendered: function (canvas) {
                        canvas.toBlob(function (blob) {
                            //下载的报告以班级-姓名-学号命名报告文件
                            saveAs(blob, self.studentInfo.ClassName + '-' + self.studentInfo.RealName + '-' + self.studentInfo.StudentNumber + '电子商务岗位技能分析报告.jpg');
                            self.isDownLoad = false;
                        });
                    }
                });
            };
            return skillreportlist;
        }(ap.core.page));
        teacher.skillreportlist = skillreportlist;
    })(teacher = allpassdcsc.teacher || (allpassdcsc.teacher = {}));
})(allpassdcsc || (allpassdcsc = {}));
var skillreportlistself = new allpassdcsc.teacher.skillreportlist("../workers/analysisbll.js");
