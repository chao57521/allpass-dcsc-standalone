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
    var base;
    (function (base) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var mypracticestatic = /** @class */ (function (_super) {
            __extends(mypracticestatic, _super);
            /*构造函数*/
            function mypracticestatic(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.taskID = new ap.scripts.common.acbbcommon().getQueryString("taskID");
                _this.practice_x = [];
                _this.practice_y = [];
                _this.practiceList = [];
                _this.isShow = false;
                _this.searchEntity = {
                    studentID: loginEntity.userID,
                    experimentID: loginEntity.experimentID,
                    taskID: _this.taskID
                };
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            mypracticestatic.prototype.initAtInteractive = function () {
            };
            /*页面js,css加载完成，相当于window.onload()*/
            mypracticestatic.prototype.initAtComplete = function () {
            };
            /*初始化静态数据*/
            mypracticestatic.prototype.renderData = function () {
                var self = mypracticestaticself;
                self.action("/getPracticeList/searchEntity");
            };
            /*初始化动态数据*/
            mypracticestatic.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 查询回调
             * @param data
             */
            mypracticestatic.prototype.on_getPracticeList = function (data) {
                mypracticestaticself.practiceList = data;
                if (mypracticestaticself.practiceList.length > 0) {
                    mypracticestaticself.isShow = false;
                }
                else {
                    mypracticestaticself.isShow = true;
                }
                var temp_x = [];
                var temp_y = [];
                data.forEach(function (item, index) {
                    if (index <= 9) {
                        temp_y.push(item.PracticeScore.toFixed(2));
                        temp_x.push(index + 1);
                    }
                });
                mypracticestaticself.practice_x = temp_x;
                mypracticestaticself.practice_y = temp_y;
                mypracticestaticself.intChart();
            };
            /**
            * 加载报表
            */
            mypracticestatic.prototype.intChart = function () {
                var myChartA = echarts.init(document.getElementById('echartA'));
                var optionA = {
                    color: [' #60acfc'],
                    title: {
                        text: "",
                        left: 'center',
                        top: '10px'
                    },
                    xAxis: {
                        type: 'category',
                        data: mypracticestaticself.practice_x
                    },
                    yAxis: {
                        type: 'value',
                        name: '分数',
                        min: '0',
                        max: '100'
                    },
                    series: [
                        {
                            data: mypracticestaticself.practice_y,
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
                myChartA.setOption(optionA);
            };
            /**
             * 绑定日期格式
             * @param currentTime 需要转换格式的日期
             */
            mypracticestatic.prototype.bindDatetime = function (currentTime) {
                return commonFunction.dateToReplyAll(commonFunction.dateparse(currentTime));
            };
            return mypracticestatic;
        }(ap.core.page));
        base.mypracticestatic = mypracticestatic;
    })(base = allpassdcsc.base || (allpassdcsc.base = {}));
})(allpassdcsc || (allpassdcsc = {}));
var mypracticestaticself = new allpassdcsc.base.mypracticestatic("../workers/taskbll.js");
