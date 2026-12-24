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
** 创建日期: 20220419
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var softmarket;
    (function (softmarket) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var articlemarketing = /** @class */ (function (_super) {
            __extends(articlemarketing, _super);
            function articlemarketing(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.isSave = false;
                _this.secType1 = "";
                _this.secType2 = "";
                _this.secType3 = "";
                _this.MarketDescribeRequest = {
                    ModuleName: 1,
                    ExperimentID: loginentity.experimentID,
                    UserID: "",
                    TaskDataID: loginentity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.saveEntity = {
                    SearchScope: "",
                    AgeDivision1: "",
                    AgeDivision2: "",
                    Sex: 0,
                    province1: "",
                    province2: "",
                    province3: "",
                    ageList: [
                        { value: "" },
                        { value: "" },
                        { value: "" },
                        { value: "" },
                        { value: "" }
                    ],
                    sexList: [
                        { value: "" },
                        { value: "" }
                    ],
                    areaList: []
                };
                _this.callBackData = {};
                //搜索范围
                _this.value = [];
                _this.keysel = ["水果", "红富士", "苹果"];
                _this.tabLocationType = 1;
                _this.ageList = [];
                _this.sexList = [];
                _this.province = [];
                //区域
                _this.areaList = [];
                _this.options = new ap.common.commonjson().softmarketSearchScopeOptions;
                return _this;
            }
            Object.defineProperty(articlemarketing.prototype, "sumProvinceValue", {
                get: function () {
                    var s = 0;
                    this.province.forEach(function (ele) {
                        s = s + ele.value;
                    });
                    return s;
                },
                enumerable: false,
                configurable: true
            });
            /*页面开始交互 用于注册初始化Vue组件*/
            articlemarketing.prototype.initAtInteractive = function () {
                var self = this;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
                self.selStatus1 = new ap.ui.widget.select("selStatus1");
                self.selStatus2 = new ap.ui.widget.select("selStatus2");
                self.selStatus3 = new ap.ui.widget.select("selStatus3");
                self.province1 = new ap.ui.widget.input("province1");
                self.province2 = new ap.ui.widget.input("province2");
                self.province3 = new ap.ui.widget.input("province3");
            };
            /*初始化静态数据*/
            articlemarketing.prototype.renderData = function () {
                var self = this;
                self.rightsidebar.taskSort = ap.common.commonenum.SoftmarketTaskName.软文营销;
                //下拉框初始化
                self.selStatus1.options = new ap.common.commonjson().searchScope;
                self.selStatus2.options = new ap.common.commonjson().searchScope;
                self.selStatus3.options = new ap.common.commonjson().marketSex;
                self.selStatus1.text = new ap.common.commonjson().projectDefalutOption[0].text;
                self.selStatus2.text = new ap.common.commonjson().projectDefalutOption[0].text;
                self.selStatus3.text = new ap.common.commonjson().projectDefalutOption[0].text;
                self.action("/getSoftWorkBasicData/" + loginentity.taskDataID);
            };
            /*查询结束回调函数*/
            articlemarketing.prototype.on_getSoftMarketInfoByUser = function (data) {
                var self = articlemarketingself;
                if (data != null) {
                    self.saveEntity.SearchScope = data.SearchScope;
                    self.value = data.SearchScope.split(',');
                    self.selStatus1.text = self.selStatus1.options[data.AgeDivision1 - 1].text;
                    self.selStatus1.value = data.AgeDivision1;
                    self.secType1 = self.selStatus1.text;
                    self.selStatus2.text = self.selStatus2.options[data.AgeDivision2 - 1].text;
                    self.selStatus2.value = data.AgeDivision2;
                    self.secType2 = self.selStatus2.text;
                    self.selStatus3.text = self.selStatus3.options[data.Sex - 1].text;
                    self.selStatus3.value = data.Sex;
                    self.secType3 = self.selStatus3.text;
                    self.province1.value = data.province1;
                    self.province2.value = data.province2;
                    self.province3.value = data.province3;
                    var AgeListTemp = JSON.parse(data.AgeList);
                    ;
                    AgeListTemp.forEach(function (item) {
                        item.value = item.value.toFixed(2);
                    });
                    self.saveEntity.ageList = AgeListTemp;
                    var SexListTemp = JSON.parse(data.SexList);
                    SexListTemp.forEach(function (item) {
                        item.value = item.value.toFixed(2);
                    });
                    self.saveEntity.sexList = SexListTemp;
                    var temp = JSON.parse(data.AreaList);
                    temp.forEach(function (item) {
                        item.value = item.value.toFixed(2);
                    });
                    self.saveEntity.areaList = temp;
                }
                else {
                    this.selStatus1.text = "请选择";
                    this.selStatus2.text = "请选择";
                    this.selStatus3.text = "请选择";
                }
            };
            articlemarketing.prototype.formatAgeContent = function (index) {
                if (index == 0) {
                    return '≤19';
                }
                else if (index == 1) {
                    return '20-29';
                }
                else if (index == 2) {
                    return '30-39';
                }
                else if (index == 3) {
                    return '40-49';
                }
                else if (index == 4) {
                    return '≥50';
                }
                return "";
            };
            articlemarketing.prototype.formatSexContent = function (index) {
                if (index == 0) {
                    return '男性';
                }
                else if (index == 1) {
                    return '女性';
                }
                return "";
            };
            /**
             * 排序-升序
             * @param sortName 排序字段
             */
            articlemarketing.prototype.compareASC = function (sortName) {
                return function (a, b) {
                    var value1 = a[sortName];
                    var value2 = b[sortName];
                    if (value1 > value2) {
                        return 1;
                    }
                    else if (value1 < value2) {
                        return -1;
                    }
                    else {
                        return 0;
                    }
                };
            };
            /**
             * 基础数据回调
             * @param data
             */
            articlemarketing.prototype.on_getSoftWorkBasicData = function (data) {
                var self = this;
                if (data[0] != undefined) {
                    var age = JSON.parse(data[0].AgeProfile);
                    var ageListTemp = [];
                    age.forEach(function (item) {
                        ageListTemp.push(item.value);
                    });
                    self.ageList = ageListTemp;
                    var sex = JSON.parse(data[0].SexProfile);
                    var sexListTemp = [];
                    sex.forEach(function (item) {
                        sexListTemp.push({ value: item.value, name: item.text });
                    });
                    self.sexList = sexListTemp;
                    //self.province = JSON.parse(data[0].Capitals);
                    //self.province = JSON.parse(data[0].Capitals).sort(self.compareASC("province"));
                    // self.areaList = JSON.parse(data[0].Region);province
                    self.areaList = JSON.parse(data[0].Region);
                    self.saveEntity.areaList = JSON.parse(JSON.stringify(self.areaList));
                    self.saveEntity.areaList.forEach(function (item) {
                        item.value = "";
                    });
                    self.action("/getSoftMarketInfoByUser/" + loginentity.experimentID);
                }
                // 年龄分布
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    color: ['#2779ff'],
                    title: {
                        subtext: '人群指数',
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        formatter: '{b}岁：{c}',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: ['≤19', '20-29', '30-39', '40-49', '≥50'],
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLabel: {
                            rotate: 20
                        }
                    },
                    yAxis: {
                        type: 'value',
                        axisLabel: {
                            formatter: '{value} ',
                        },
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        }
                    },
                    grid: {
                        bottom: '5%',
                        right: '3%',
                        left: '3%',
                        containLabel: true
                    },
                    series: [{
                            name: '年龄分布',
                            data: self.ageList,
                            type: 'bar',
                            barWidth: '25px',
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}"
                            }
                        }]
                };
                myChartA.setOption(optionA);
                var myChartB = echarts.init(document.getElementById('echartB'));
                var optionB = {
                    color: ['#2779ff', '#ff9600'],
                    tooltip: {
                        formatter: '{b}:{c}'
                    },
                    series: [
                        {
                            name: '性别',
                            type: 'pie',
                            center: ['50%', '50%'],
                            radius: "80%",
                            data: self.sexList,
                            label: {
                                show: true,
                                position: "outside",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{b}：{c}',
                            },
                            labelLine: {
                                normal: {
                                    show: true,
                                    length: 10,
                                    length2: 10,
                                },
                                emphasis: {
                                    show: true,
                                },
                            },
                            emphasis: {
                                itemStyle: {
                                    shadowBlur: 10,
                                    shadowOffsetX: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            }
                        }
                    ]
                };
                myChartB.setOption(optionB);
                // var myChartC = echarts.init(document.getElementById('echartC'));
                // var optionC = {
                //     color: ['#6983fd'],
                //     title: {
                //         // text: '地域分布',
                //         subtext: '占比',
                //         left: '10px',
                //         top: '10px'
                //     },
                //     tooltip: {
                //         formatter: '{b}：{c}%',
                //         axisPointer: {
                //             type: 'shadow'
                //         }
                //     },
                //     xAxis: {
                //         type: 'category',
                //         data: self.province.map(x => x.province),
                //         //网格样式
                //         splitLine: {
                //             show: true,
                //             lineStyle: {
                //                 color: ['rgb(229, 233, 242)'],
                //                 width: 1,
                //                 type: 'solid'
                //             }
                //         },
                //         axisLabel: {
                //             rotate: 20
                //         }
                //     },
                //     yAxis: {
                //         type: 'value',
                //         axisLabel: {
                //             formatter: '{value} %',
                //         },
                //         //网格样式
                //         splitLine: {
                //             show: true,
                //             lineStyle: {
                //                 color: ['rgb(229, 233, 242)'],
                //                 width: 1,
                //                 type: 'solid'
                //             }
                //         }
                //     },
                //     grid: {
                //         bottom: '5%',
                //         right: '3%',
                //         left: '3%',
                //         containLabel: true
                //     },
                //     series: [{
                //         name: '地域分布',
                //         data: self.province.map(x => x.value),
                //         type: 'bar',
                //         barWidth: '15px',
                //         itemStyle: {
                //             emphasis: {
                //                 barBorderRadius: 20
                //             },
                //             normal: {
                //                 //柱形图圆角，初始化效果
                //                 barBorderRadius: [8, 8, 0, 0]
                //             }
                //         },
                //         label: {
                //             show: true,
                //             position: 'top',
                //             valueAnimation: true,
                //             formatter: "{c}%"
                //         }
                //     }]
                // };
                // myChartC.setOption(optionC);
                var myChartD = echarts.init(document.getElementById('echartD'));
                var optionD = {
                    color: ['#2779ff'],
                    title: {
                        // text: '地域分布',
                        subtext: '人群指数',
                        left: '10px',
                        top: '10px'
                    },
                    tooltip: {
                        formatter: '{b}：{c}',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    xAxis: {
                        type: 'category',
                        data: self.areaList.map(function (e) { return e.text; }),
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLabel: {
                            rotate: 20
                        }
                    },
                    yAxis: {
                        type: 'value',
                        axisLabel: {
                            formatter: '{value}',
                        },
                        //网格样式
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: ['rgb(229, 233, 242)'],
                                width: 1,
                                type: 'solid'
                            }
                        }
                    },
                    grid: {
                        bottom: '5%',
                        right: '2%',
                        left: '2%',
                        containLabel: true
                    },
                    series: [{
                            name: '地域分布',
                            data: self.areaList.map(function (e) { return e.value; }),
                            type: 'bar',
                            barWidth: '35px',
                            label: {
                                show: true,
                                position: 'top',
                                valueAnimation: true,
                                formatter: "{c}"
                            }
                        }]
                };
                myChartD.setOption(optionD);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            articlemarketing.prototype.initAtComplete = function () {
                var self = articlemarketingself;
            };
            /*初始化动态数据*/
            articlemarketing.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 切换区域
             * @param index
             */
            articlemarketing.prototype.tabLocationClick = function (index) {
                var self = this;
                self.tabLocationType = index;
            };
            /**
             * 搜索范围
             * @param value
             */
            articlemarketing.prototype.handleChange = function (value) {
                var self = articlemarketingself;
                self.saveEntity.SearchScope = value.toString();
            };
            /**
             * 年龄分布
             * @param text
             */
            articlemarketing.prototype.selClick1 = function (text) {
                var self = articlemarketingself;
                self.secType1 = text;
                Vue.nextTick(function () {
                    $("#hidSel1").validate();
                });
            };
            /**
             * 年龄分布
             * @param text
             */
            articlemarketing.prototype.selClick2 = function (text) {
                var self = articlemarketingself;
                self.secType2 = text;
                Vue.nextTick(function () {
                    $("#hidSel2").validate();
                });
            };
            /**
             * 年龄分布
             * @param text
             */
            articlemarketing.prototype.selClick3 = function (text) {
                var self = articlemarketingself;
                self.secType3 = text;
                Vue.nextTick(function () {
                    $("#hidSel3").validate();
                });
            };
            /**
             * 保存
             */
            articlemarketing.prototype.save = function () {
                var self = articlemarketingself;
                self.comfirmNext();
            };
            /**
             * 确认下一步
             * @returns
             */
            articlemarketing.prototype.comfirmNext = function () {
                var self = articlemarketingself;
                if (!$(".m-stuconbox").validate()) {
                    return false;
                }
                if (self.saveEntity.SearchScope == "") {
                    Dialog.Alert("请选择商品搜索范围！", -1);
                    return;
                }
                self.MarketDescribeRequest.ExperimentID = self.MarketDescribeRequest.ExperimentID;
                self.saveEntity.AgeDivision1 = self.selStatus1.value;
                self.saveEntity.AgeDivision2 = self.selStatus2.value;
                self.saveEntity.Sex = self.selStatus3.value;
                self.saveEntity.province1 = self.province1.value;
                self.saveEntity.province2 = self.province2.value;
                self.saveEntity.province3 = self.province3.value;
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                if (!self.isSave) {
                    self.isSave = true;
                    self.action("/updateSoftMarketInfo/MarketDescribeRequest");
                }
            };
            /**
             * 保存回调
             * @param data
             */
            articlemarketing.prototype.on_updateSoftMarketInfo = function (data) {
                var self = articlemarketingself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    setTimeout(function () {
                        window.location.href = "softtextplan.html";
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                    self.action("/getSoftMarketInfoByUser/" + self.MarketDescribeRequest.ExperimentID);
                }
            };
            return articlemarketing;
        }(ap.core.page));
        softmarket.articlemarketing = articlemarketing;
    })(softmarket = allpasshve.softmarket || (allpasshve.softmarket = {}));
})(allpasshve || (allpasshve = {}));
var articlemarketingself = new allpasshve.softmarket.articlemarketing("../workers/articlemarketingbll.js");
