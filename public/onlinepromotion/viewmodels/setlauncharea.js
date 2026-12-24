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
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 崔学全
** 创建日期: 2022828
** 描 述: 投放地域
**-----------------------------------------------------------------
******************************************************************/
var AllpassHVE;
(function (AllpassHVE) {
    var onlinestore;
    (function (onlinestore) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var setlauncharea = /** @class */ (function (_super) {
            __extends(setlauncharea, _super);
            function setlauncharea(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.tabLocationType = 1;
                _this.isSave = false;
                _this.setAllCrowd = false;
                //地图
                _this.dataList = [];
                //省份
                _this.province = [];
                //区域
                _this.areaList = [];
                _this.areaJson = [
                    {
                        "name": "华北地区", "children": [
                            { "name": "北京", "isActive": false }, { "name": "天津", "isActive": false },
                            { "name": "河北", "isActive": false }, { "name": "山西", "isActive": false },
                            { "name": "内蒙古", "isActive": false }
                        ], "isActive": false
                    },
                    {
                        "name": "东北地区", "children": [
                            { "name": "辽宁", "isActive": false }, { "name": "吉林", "isActive": false },
                            { "name": "黑龙江", "isActive": false }
                        ], "isActive": false
                    },
                    {
                        "name": "华东地区", "children": [
                            { "name": "上海", "isActive": false }, { "name": "福建", "isActive": false },
                            { "name": "山东", "isActive": false }, { "name": "安徽", "isActive": false },
                            { "name": "浙江", "isActive": false }, { "name": "江苏", "isActive": false }
                        ], "isActive": false
                    },
                    {
                        "name": "华中地区", "children": [
                            { "name": "河南", "isActive": false }, { "name": "湖北", "isActive": false },
                            { "name": "湖南", "isActive": false }, { "name": "江西", "isActive": false },
                        ], "isActive": false
                    },
                    {
                        "name": "华南地区", "children": [
                            { "name": "广东", "isActive": false }, { "name": "广西", "isActive": false },
                            { "name": "海南", "isActive": false }
                        ], "isActive": false
                    },
                    {
                        "name": "西南地区", "children": [
                            { "name": "四川", "isActive": false }, { "name": "重庆", "isActive": false },
                            { "name": "贵州", "isActive": false }, { "name": "云南", "isActive": false },
                            { "name": "西藏", "isActive": false }
                        ], "isActive": false
                    },
                    {
                        "name": "西北地区", "children": [
                            { "name": "陕西", "isActive": false }, { "name": "甘肃", "isActive": false },
                            { "name": "青海", "isActive": false }, { "name": "宁夏", "isActive": false },
                            { "name": "新疆", "isActive": false }
                        ], "isActive": false
                    },
                    {
                        "name": "其他地区", "children": [
                            { "name": "台湾", "isActive": false }, { "name": "香港", "isActive": false },
                            { "name": "澳门", "isActive": false }
                        ], "isActive": false
                    }
                ];
                _this.MarketDescribeRequest = {
                    ModuleName: 3,
                    ExperimentID: loginEntity.experimentID,
                    UserID: "",
                    TaskDataID: loginEntity.taskDataID,
                    DescriptionInfo: ""
                };
                _this.saveEntity = {
                    CheckedAll: 0,
                    RegionForm: ''
                };
                _this.isAreaFlowShow = false;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            setlauncharea.prototype.initAtInteractive = function () {
                var self = this;
                self.cancelBtn = new ap.ui.widget.button("cancelBtn");
                self.butSave = new ap.ui.widget.button("butSave");
            };
            /*初始化静态数据*/
            setlauncharea.prototype.renderData = function () {
                var self = setlaunchareaself;
                self.action("/getOnlinePlanDBInfo/" + loginEntity.experimentID);
            };
            /**
             * 获取数据
             * @param data
             */
            setlauncharea.prototype.on_getOnlinePlanDBInfo = function (data) {
                var self = setlaunchareaself;
                if (data != null) {
                    self.setAllCrowd = data.CheckedAll == 1 ? true : false;
                    if (data.RegionForm != null && data.RegionForm != '') {
                        var checked = JSON.parse(data.RegionForm);
                        self.areaJson.forEach(function (arr) {
                            var checked1 = checked.filter(function (p) { return p.name == arr.name; });
                            if (checked1.length > 0) {
                                arr.isActive = checked1[0].isActive;
                                checked1[0].children.forEach(function (ele) {
                                    arr.children.filter(function (i) { return i.name == ele.name; })[0].isActive = true;
                                });
                            }
                        });
                    }
                    //self.areaJson = (data.RegionForm != null && data.RegionForm != '') ? JSON.parse(data.RegionForm) : self.areaJson;
                }
            };
            /**
             * 按钮取消
             */
            setlauncharea.prototype.cancelBut = function () {
                window.parent.Dialog.Close();
            };
            /*页面js,css加载完成，相当于window.onload()*/
            setlauncharea.prototype.initAtComplete = function () {
                var self = setlaunchareaself;
            };
            /*初始化动态数据*/
            setlauncharea.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 设置全选
             */
            setlauncharea.prototype.selAllCrowd = function () {
                var self = setlaunchareaself;
                self.setAllCrowd = !self.setAllCrowd;
                if (self.setAllCrowd) {
                    self.areaJson.forEach(function (ele) {
                        ele.isActive = true;
                        ele.children.forEach(function (ele) {
                            ele.isActive = true;
                        });
                    });
                }
                else {
                    self.areaJson.forEach(function (ele) {
                        ele.isActive = false;
                        ele.children.forEach(function (ele) {
                            ele.isActive = false;
                        });
                    });
                }
            };
            /**
             * 设置行全选
             * @param index
             */
            setlauncharea.prototype.selRowCrowd = function (index) {
                var self = setlaunchareaself;
                self.areaJson[index].isActive = !self.areaJson[index].isActive;
                if (self.areaJson[index].isActive) {
                    self.areaJson[index].children.forEach(function (p) { return p.isActive = true; });
                }
                else {
                    self.areaJson[index].children.forEach(function (p) { return p.isActive = false; });
                }
                self.setAllCrowd = self.areaJson.filter(function (p) { return p.isActive == false; }).length > 0 ? false : true;
            };
            /**
             * 单选
             * @param index 区域索引
             * @param yindex 省市索引
             */
            setlauncharea.prototype.selCrowd = function (index, yindex) {
                var self = setlaunchareaself;
                self.areaJson[index].children[yindex].isActive = !self.areaJson[index].children[yindex].isActive;
                if (self.areaJson[index].children[yindex].isActive == false) {
                    self.areaJson[index].isActive = false;
                    self.setAllCrowd = false;
                }
                else {
                    var noCrowd = self.areaJson[index].children.filter(function (p) { return p.isActive == false; }).length;
                    if (noCrowd == 0) {
                        self.areaJson[index].isActive = true;
                    }
                    var count = 0;
                    self.areaJson.forEach(function (ele) {
                        count += ele.isActive == false ? 1 : 0;
                    });
                    self.setAllCrowd = count == 0 ? true : false;
                }
            };
            /**
             * 查看地域流量
             */
            setlauncharea.prototype.viewAreaFlow = function () {
                var self = setlaunchareaself;
                self.isAreaFlowShow = !self.isAreaFlowShow;
                if (self.isAreaFlowShow) {
                    if (loginEntity.taskDataID != undefined) {
                        self.action("/getOnlinePlanSetUpBasicInfo/" + loginEntity.taskDataID);
                    }
                }
            };
            /**
             * 获取基础数据回调
             * @param data
             */
            setlauncharea.prototype.on_getOnlinePlanSetUpBasicInfo = function (data) {
                var self = setlaunchareaself;
                if (data.length > 0) {
                    self.dataList = JSON.parse(data[0].DeliverieTraffic);
                    //self.province = JSON.parse(data[0].RegionalTraffic)
                    // self.areaList = JSON.parse(data[0].AreaTraffic)
                    var arr = JSON.parse(JSON.stringify(self.dataList));
                    // self.province = arr.splice(0, 10)
                    self.province = arr.splice(0, 20);
                    self.province.forEach(function (ele) {
                        ele.per = Math.round(ele.value / self.province[0].value * 100);
                    });
                    // 按 name 正序排序（A-Z）
                    self.province.sort(function (a, b) {
                        return a.name.localeCompare(b.name, 'zh-CN');
                    });
                    // self.areaList.forEach((ele) => {
                    //     ele.per = Math.round(ele.value / self.areaList[0].value * 100)
                    // })
                }
                //  地域分布
                var myChart = echarts.init(document.getElementById('chinamap'));
                var mapoption = {
                    tooltip: {
                        trigger: 'item',
                        formatter: function (params) {
                            if (params.value) {
                                return params.seriesName + '<br/>' + params.name + ' : ' + params.value;
                            }
                            else {
                                return params.seriesName + '<br/>' + params.name + ' : ' + '0';
                            }
                        }
                    },
                    visualMap: {
                        min: 0,
                        max: 30000,
                        left: '10px',
                        bottom: '5px',
                        text: ['高', '低'],
                        inRange: {
                            color: ['#dad5fd', '#725bfe']
                        },
                        show: true //图注
                    },
                    // ============================================
                    // 关键修改：移除 geo 组件，所有配置移到 series 中
                    // ============================================
                    series: [
                        {
                            name: '投放数：',
                            type: 'map',
                            map: 'china',
                            roam: false,
                            zoom: 1.2,
                            // ============================================
                            // 标签配置：显示省份名和数值
                            // ============================================
                            label: {
                                show: true,
                                formatter: function (params) {
                                    // 只显示有数值的省份，避免太拥挤
                                    if (params.value && params.value > 0) {
                                        return params.name + '\n' + params.value;
                                    }
                                    return params.name;
                                },
                                fontSize: 10,
                                color: '#333',
                                fontWeight: 'bold'
                            },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: 12,
                                    color: '#000'
                                },
                                itemStyle: {
                                    areaColor: '#F3B329',
                                    shadowOffsetX: 0,
                                    shadowOffsetY: 0,
                                    shadowBlur: 20,
                                    borderWidth: 0,
                                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                                }
                            },
                            itemStyle: {
                                normal: {
                                    borderColor: '#fff'
                                }
                            },
                            data: self.dataList
                        }
                    ]
                };
                myChart.setOption(mapoption);
            };
            /**
             * 切换区域
             * @param index
             */
            setlauncharea.prototype.tabLocationClick = function (index) {
                var self = this;
                self.tabLocationType = index;
            };
            /**
             * 保存事件
             * @returns
             */
            setlauncharea.prototype.saveBut = function () {
                var self = setlaunchareaself;
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                self.saveEntity.CheckedAll = self.setAllCrowd == false ? 0 : 1;
                var dataJson = [];
                var dataArea = JSON.parse(JSON.stringify(self.areaJson));
                dataArea.forEach(function (item) {
                    var checkedArea = item.children.filter(function (p) { return p.isActive == true; });
                    if (checkedArea.length > 0) {
                        dataJson.push(item);
                        item.children = checkedArea;
                    }
                });
                self.saveEntity.RegionForm = JSON.stringify(dataJson);
                self.MarketDescribeRequest.DescriptionInfo = JSON.stringify(self.saveEntity);
                self.action("/updateOnlinePlanBasic/MarketDescribeRequest");
            };
            /**
             * 保存回调
             * @param data
             */
            setlauncharea.prototype.on_updateOnlinePlanBasic = function (data) {
                var self = setlaunchareaself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                    window.parent.promoplanandunitself.setStatus(2);
                    setTimeout(function () {
                        self.cancelBut();
                    }, 1000);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), -1);
                }
            };
            setlauncharea.prototype.sortClick = function (type) {
                var temp = JSON.parse(JSON.stringify(this.province));
                var tempa = [];
                if (type == 1) {
                    tempa = __spreadArrays(temp).sort(function (a, b) { return a.value - b.value; });
                }
                else {
                    tempa = __spreadArrays(temp).sort(function (a, b) { return b.value - a.value; });
                }
                this.province = tempa;
            };
            return setlauncharea;
        }(ap.core.page));
        onlinestore.setlauncharea = setlauncharea;
    })(onlinestore = AllpassHVE.onlinestore || (AllpassHVE.onlinestore = {}));
})(AllpassHVE || (AllpassHVE = {}));
var setlaunchareaself = new AllpassHVE.onlinestore.setlauncharea("../workers/onlinepromotionbll.js");
