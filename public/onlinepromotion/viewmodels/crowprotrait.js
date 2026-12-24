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
** 创建日期: 20220914
** 描 述: 查看平台人群画像
**-----------------------------------------------------------------
******************************************************************/
var allpassnmxp;
(function (allpassnmxp) {
    var student;
    (function (student) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var crowprotrait = /** @class */ (function (_super) {
            __extends(crowprotrait, _super);
            function crowprotrait(businessName) {
                var _this = _super.call(this, businessName, '') || this;
                //是否结束
                _this.isEnding = true;
                _this.tabType = 1;
                _this.echartaData = [
                    { name: '0~20元' },
                    { name: '20~50元' },
                    { name: '50~100元' },
                    { name: '100~300元' },
                    { name: '300元以上' }
                ];
                _this.echartbData = [
                    { name: '女' },
                    { name: '男' }
                ];
                _this.echartcData = [
                    { name: '18~24岁' },
                    { name: '25~29岁' },
                    { name: '30~34岁' },
                    { name: '35~39岁' },
                    { name: '40~49岁' },
                    { name: '50岁以上' },
                ];
                _this.echartdData = [
                    { name: '300元以下' },
                    { name: '300~399元' },
                    { name: '400~549元' },
                    { name: '550-749元' },
                    { name: '750~1049元' },
                    { name: '1050元及以上' }
                ];
                _this.echarteData = [
                    { name: '一级城市' },
                    { name: '二级城市' },
                    { name: '三级城市' },
                    { name: '四级城市' },
                    { name: '五级城市' },
                    { name: '六级城市' },
                ];
                _this.echartfData = [
                    { name: '公务员' },
                    { name: '医护人员' },
                    { name: '白领' },
                    { name: '教职工' },
                    { name: '学生' },
                    { name: '媒体从业者' },
                    { name: '科研人员' },
                    { name: '金融从业者' },
                    { name: '其他' }
                ];
                _this.echartgData = [];
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            crowprotrait.prototype.initAtInteractive = function () {
                var self = this;
            };
            /*初始化静态数据*/
            crowprotrait.prototype.renderData = function () {
                var self = this;
                self.action("/getOnlinePlanSetUpBasicInfo/" + loginEntity.taskDataID);
            };
            /**
             * 获取基础数据回调
             * @param data
             */
            crowprotrait.prototype.on_getOnlinePlanSetUpBasicInfo = function (data) {
                var self = this;
                if (data.length > 0) {
                    self.echartaData.forEach(function (item, index) {
                        item.value = Number(data[0].UnitPrice.split(',')[index]);
                    });
                    self.echartbData.forEach(function (item, index) {
                        item.value = Number(data[0].Sex.split(',')[index]);
                    });
                    self.echartcData.forEach(function (item, index) {
                        item.value = Number(data[0].Age.split(',')[index]);
                    });
                    self.echarteData.forEach(function (item, index) {
                        item.value = Number(data[0].MonthlyQuota.split(',')[index]); //城市数据
                    });
                    self.echartfData.forEach(function (item, index) {
                        item.value = Number(data[0].ResidentCityLevel.split(',')[index]); //职业
                    });
                    self.echartdData.forEach(function (item, index) {
                        item.value = Number(data[0].Occupation.split(',')[index]); //额度数据
                    });
                    self.echartgData = data[0].SpecialCrowds.split(',').reverse();
                    self.echartA(); //类目笔单价
                    self.echartB(); //性别
                    self.echartC(); //年龄
                    self.echartD(); //收入占比
                    self.echartE(); //城市
                    self.echartF(); //岗位
                    self.echartG(); //话题分析-网民话题       
                }
            };
            /**
             * 类目笔单价
             */
            crowprotrait.prototype.echartA = function () {
                var self = this;
                var myChartA = echarts.init(document.getElementById('echartA'));
                var echartA = {
                    color: ['#73c0de', '#5470c6', '#91cc75', '#fac858', '#ee6666', '#ee66bc', '#094cb1', '#4c90f5'],
                    tooltip: {
                        // trigger: 'item'
                        formatter: '{a}<br>{b}：{c}%'
                    },
                    series: [
                        {
                            name: '价格',
                            type: 'pie',
                            center: ['50%', '50%'],
                            data: self.echartaData,
                            label: {
                                show: true,
                                position: "outer",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{b}',
                            },
                            //牵引线条
                            labelLine: {
                                normal: {
                                    show: true,
                                    length: 5
                                }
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
                myChartA.setOption(echartA);
            };
            /**
            * 性别
            */
            crowprotrait.prototype.echartB = function () {
                var myChartB = echarts.init(document.getElementById('echartB'));
                var optionB = {
                    color: ['#73c0de', '#5470c6', '#91cc75', '#fac858', '#ee6666', '#ee66bc', '#094cb1', '#4c90f5'],
                    tooltip: {
                        // trigger: 'item'
                        formatter: '{a}<br>{b}：{c}%'
                    },
                    series: [
                        {
                            name: '性别',
                            type: 'pie',
                            center: ['50%', '50%'],
                            data: this.echartbData,
                            label: {
                                show: true,
                                position: "outer",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{b}',
                            },
                            //牵引线条
                            labelLine: {
                                normal: {
                                    show: true,
                                    length: 5
                                }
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
            };
            /**
            * 年龄
            */
            crowprotrait.prototype.echartC = function () {
                var myChartC = echarts.init(document.getElementById('echartC'));
                var optionC = {
                    color: ['#73c0de', '#5470c6', '#91cc75', '#fac858', '#ee6666', '#ee66bc', '#094cb1', '#4c90f5'],
                    tooltip: {
                        // trigger: 'item'
                        formatter: '{a}<br>{b}：{c}%'
                    },
                    series: [
                        {
                            name: '年龄',
                            type: 'pie',
                            center: ['50%', '50%'],
                            data: this.echartcData,
                            label: {
                                show: true,
                                position: "outer",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{b}',
                            },
                            //牵引线条
                            labelLine: {
                                normal: {
                                    show: true,
                                    length: 5
                                }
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
                myChartC.setOption(optionC);
            };
            /**
            * 收入
            */
            crowprotrait.prototype.echartD = function () {
                var myChartD = echarts.init(document.getElementById('echartD'));
                var optionD = {
                    color: ['#73c0de', '#5470c6', '#91cc75', '#fac858', '#ee6666', '#ee66bc', '#094cb1', '#4c90f5'],
                    tooltip: {
                        // trigger: 'item'
                        formatter: '{a}<br>{b}：{c}%'
                    },
                    series: [
                        {
                            name: '消费额度',
                            type: 'pie',
                            center: ['50%', '50%'],
                            data: this.echartdData,
                            label: {
                                show: true,
                                position: "outer",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{b}',
                            },
                            //牵引线条
                            labelLine: {
                                normal: {
                                    show: true,
                                    length: 5
                                }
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
                myChartD.setOption(optionD);
            };
            /**
            * 城市
            */
            crowprotrait.prototype.echartE = function () {
                var myChartE = echarts.init(document.getElementById('echartE'));
                var optionE = {
                    color: ['#73c0de', '#5470c6', '#91cc75', '#fac858', '#ee6666', '#ee66bc', '#094cb1', '#4c90f5'],
                    tooltip: {
                        // trigger: 'item'
                        formatter: '{a}<br>{b}：{c}%'
                    },
                    series: [
                        {
                            name: '城市级别',
                            type: 'pie',
                            center: ['50%', '50%'],
                            data: this.echarteData,
                            label: {
                                show: true,
                                position: "outer",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{b}',
                            },
                            //牵引线条
                            labelLine: {
                                normal: {
                                    show: true,
                                    length: 5
                                }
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
                myChartE.setOption(optionE);
            };
            /**
            * 岗位
            */
            crowprotrait.prototype.echartF = function () {
                var myChartF = echarts.init(document.getElementById('echartF'));
                var optionF = {
                    color: ['#73c0de', '#5470c6', '#91cc75', '#fac858', '#ee6666', '#ee66bc', '#094cb1', '#4c90f5', '#1f3e85', '#4cd13c', '#e7c623'],
                    tooltip: {
                        // trigger: 'item'
                        formatter: '{a}<br>{b}：{c}%'
                    },
                    series: [
                        {
                            name: '职业',
                            type: 'pie',
                            center: ['50%', '50%'],
                            data: this.echartfData,
                            label: {
                                show: true,
                                position: "outer",
                                //模板变量有 {a}, {b}，{c}，{d}，{e}，分别表示系列名，数据名，数据值等。
                                formatter: '{b}',
                            },
                            //牵引线条
                            labelLine: {
                                normal: {
                                    show: true,
                                    length: 5
                                }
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
                myChartF.setOption(optionF);
            };
            /**
            * 特殊人群
            */
            crowprotrait.prototype.echartG = function () {
                var myChartG = echarts.init(document.getElementById('echartG'));
                var optionG = {
                    color: ['#6983fd'],
                    xAxis: {
                        type: 'value',
                        axisLabel: {
                            formatter: '{value}%'
                        }
                    },
                    yAxis: {
                        type: 'category',
                        data: ['领用活动红包的访客', '加购收藏同类商品的访客', '购买同类预售商品的访客', '活动未成交访客', '领用购物券的访客',
                            '高购买频次的访客',
                            '喜好折扣商品的访客',
                            '高消费金额的访客',
                            '资深平台的访客',
                            '喜欢店铺新品的访客',
                            '喜欢相似商品的访客',
                            '购买过同类店铺商品的访客',
                            '浏览过同类店铺商品的访客',
                            '收藏过店内商品的访客',
                            '购买过店内商品的访客',
                            '店内商品放入购物车的访客',
                            '浏览未购买店内商品的访客',
                            '浏览过猜你喜欢的访客',
                            '智能拉新人群',
                            '店铺长期价值人群',
                            '浏览过广告推广的访客'
                        ]
                    },
                    grid: {
                        left: '20%'
                    },
                    series: [{
                            name: '综合指数',
                            data: this.echartgData,
                            type: 'bar',
                            barWidth: '15px',
                            itemStyle: {
                                emphasis: {
                                    barBorderRadius: 30
                                },
                                normal: {
                                    //柱形图圆角，初始化效果
                                    barBorderRadius: [0, 8, 8, 0]
                                }
                            },
                            label: {
                                show: true,
                                formatter: '{c}%',
                                position: 'right',
                                valueAnimation: true
                            }
                        }]
                };
                myChartG.setOption(optionG);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            crowprotrait.prototype.initAtComplete = function () {
                var self = crowprotraitself;
            };
            /*初始化动态数据*/
            crowprotrait.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 图片切换
             * @param index
             */
            crowprotrait.prototype.tabClick = function (index) {
                var self = this;
                this.tabType = index;
            };
            return crowprotrait;
        }(ap.core.page));
        student.crowprotrait = crowprotrait;
    })(student = allpassnmxp.student || (allpassnmxp.student = {}));
})(allpassnmxp || (allpassnmxp = {}));
var crowprotraitself = new allpassnmxp.student.crowprotrait("../workers/onlinepromotionbll.js");
