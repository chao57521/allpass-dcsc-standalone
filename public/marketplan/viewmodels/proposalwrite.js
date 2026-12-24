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
** 创建日期:
** 描 述:
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var marketplan;
    (function (marketplan) {
        var loginentity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var proposalwrite = /** @class */ (function (_super) {
            __extends(proposalwrite, _super);
            function proposalwrite(businessName) {
                var _this = _super.call(this, businessName, '') || this;
                _this.isSave = false;
                _this.delIndex = -1;
                _this.delSubIndex = -1;
                _this.budgetCount = 7;
                _this.totalBudget = "--";
                //其他预算
                _this.otherBudgetCount = 0;
                _this.budgetList = [];
                //ppt
                _this.template = {};
                _this.readHost = acbbBasicConfig.GetPluginValueNoRoute("officeread");
                _this.readPath = "";
                _this.readPathTemp = "";
                _this.setIntervalTemp = null;
                _this.imagePathList = [];
                _this.ispptUpload = false;
                _this.uploadMessage = "ppt正在上传，请稍等……";
                _this.searchEntity = {
                    experimentID: loginentity.experimentID
                };
                _this.saveEntity = {
                    BudgetInfo: "",
                    FileName: "",
                    NewFileName: "",
                    PdfPath: "",
                    ExperimentID: loginentity.experimentID
                };
                _this.template.templateID = "templateUpload";
                _this.template.downLoadFolder = acbbBasicConfig.GetValue("name");
                _this.template.templateUrl = acbbBasicConfig.GetPluginValue("download") + "/GetFile?filePath=" + _this.template.downLoadFolder + "/&fileName=";
                _this.template.isUpload = false;
                _this.template.noUpload = true;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            proposalwrite.prototype.initAtInteractive = function () {
                var self = proposalwriteself;
                //初始化头部
                self.header = new ap.ui.com.header("header");
                self.rightsidebar = new ap.ui.com.rightsidebar("rightsidebar");
            };
            /*初始化静态数据*/
            proposalwrite.prototype.renderData = function () {
                var self = this;
                self.rightsidebar.taskSort = ap.common.commonenum.StoreplanTaskName.网店营销策划方案;
                self.bindUpload();
                self.action("/getProposalWrite/searchEntity");
            };
            /**
             * ppt上传
             */
            proposalwrite.prototype.bindUpload = function () {
                var self = proposalwriteself;
                var upload = new ap.utility.upload.UploadPackage();
                upload.resourcesUpdate(this.template.templateID, this.template.downLoadFolder, "*.ppt;*.pptx", new ap.scripts.common.acbbcommon().GetPath("/ap_utility/upload/pptbutton.html"), function (file, response) {
                    self.saveEntity.FileName = response.FileName;
                    self.saveEntity.NewFileName = response.NewFileName;
                    self.saveEntity.PdfPath = response.PdfPath;
                    proposalwriteself.checkFileExistsCallBack(true);
                }, null);
                // var upload = new ap.utility.upload.UploadPackage();
                // upload.resourcesUpdate(this.template.templateID, this.template.downLoadFolder, "*.ppt;*.pptx", new ap.scripts.common.acbbcommon().GetPath("/ap_utility/upload/pptbutton.html"), function (file, response) {
                //     self.saveEntity.FileName = response.FileName;
                //     self.saveEntity.NewFileName = response.NewFileName;
                //     self.saveEntity.PdfPath = response.PdfPath;
                //     self.uploadMessage = "ppt正在上传，请稍等……";
                //     self.ispptUpload = true;
                //     proposalwriteself.readPathTemp = self.readHost + response.PdfPath
                //     self.setIntervalTemp = setInterval(
                //         function checkFileExists() {
                //             var xhr = new XMLHttpRequest();
                //             xhr.onreadystatechange = function () {
                //                 if (xhr.readyState === 4) {
                //                     if (xhr.status === 200) {
                //                         proposalwriteself.checkFileExistsCallBack(true);
                //                     } else {
                //                         proposalwriteself.checkFileExistsCallBack(false);
                //                     }
                //                 }
                //             };
                //             xhr.open('HEAD', proposalwriteself.readPathTemp);
                //             xhr.send();
                //         }, 500)
                // }, null);
            };
            /**
             * 检查回调，有回调代表成功
             * @param flag
             */
            proposalwrite.prototype.checkFileExistsCallBack = function (flag) {
                if (flag) {
                    clearInterval(proposalwriteself.setIntervalTemp);
                    proposalwriteself.readPath = proposalwriteself.readPathTemp;
                    var self = proposalwriteself;
                    if (!self.isSave) {
                        self.isSave = true;
                        self.saveEntity.BudgetInfo = JSON.stringify(self.budgetList);
                        self.action("/updateProposalWrite/saveEntity");
                    }
                }
                else {
                    //生成pdf失败
                }
            };
            proposalwrite.prototype.on_updateProposalWrite = function (data) {
                var self = proposalwriteself;
                self.isSave = false;
                self.uploadMessage = "ppt上传成功";
                setTimeout(function () {
                    self.ispptUpload = false;
                }, 500);
            };
            /**
             * 查询回调
             * @param data
             */
            proposalwrite.prototype.on_getProposalWrite = function (data) {
                var self = proposalwriteself;
                if (data.Table != null && data.Table.length > 0) {
                    var budgetObj = data.Table[0];
                    if (budgetObj.BudgetInfo != null && budgetObj.BudgetInfo != "") {
                        self.budgetList = JSON.parse(budgetObj.BudgetInfo);
                        var totalCount_1 = 0;
                        var totalBudget_1 = 0;
                        self.budgetList.forEach(function (item) {
                            item.SubInfo.forEach(function (list) {
                                if (list.SubFeeBudget != null && list.SubFeeBudget != "") {
                                    list.SubFeeBudget = parseFloat(list.SubFeeBudget).toFixed(2);
                                }
                            });
                            totalCount_1 += item.SubInfo.length;
                            if (item.TotalBudget != "" && item.TotalBudget != 0 && item.TotalBudget != "--") {
                                item.TotalBudget = parseFloat(item.TotalBudget);
                                totalBudget_1 += item.TotalBudget;
                                item.TotalBudget = item.TotalBudget.toFixed(2);
                            }
                        });
                        self.budgetCount = totalCount_1;
                        self.totalBudget = totalBudget_1.toFixed(2);
                        self.otherBudgetCount = self.budgetList[3].SubInfo.length;
                    }
                    else {
                        self.bindBudgetInfo();
                    }
                }
                else {
                    self.bindBudgetInfo();
                }
                if (data.Table1 != null && data.Table1.length > 0) {
                    self.saveEntity.FileName = data.Table1[0].FileName;
                    self.saveEntity.NewFileName = data.Table1[0].NewFileName;
                    self.saveEntity.PdfPath = data.Table1[0].PdfPath;
                }
            };
            proposalwrite.prototype.bindBudgetInfo = function () {
                var self = proposalwriteself;
                //初始化费用预算
                self.budgetList = [
                    {
                        BudgetName: "采购预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "商品采购预算", SubFeeBudget: "" },
                            { SubBudgetName: "商品物流预算", SubFeeBudget: "" }]
                    },
                    {
                        BudgetName: "开店预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "员工工资预算", SubFeeBudget: "" },
                            { SubBudgetName: "开店装修预算", SubFeeBudget: "" }]
                    },
                    {
                        BudgetName: "推广预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "站内推广预算", SubFeeBudget: "" },
                            { SubBudgetName: "站外推广预算", SubFeeBudget: "" }]
                    },
                    {
                        BudgetName: "其他预算",
                        TotalBudget: "--",
                        SubInfo: [{ SubBudgetName: "", SubFeeBudget: "" }]
                    },
                ];
            };
            /*页面js,css加载完成，相当于window.onload()*/
            proposalwrite.prototype.initAtComplete = function () {
                var self = proposalwriteself;
            };
            /*初始化动态数据*/
            proposalwrite.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 添加预算项
             * @param index
             * @param subindex
             */
            proposalwrite.prototype.btnAddBudget = function () {
                var self = proposalwriteself;
                var otherLength = self.budgetList[3].SubInfo.length;
                var obj = self.budgetList[3].SubInfo[otherLength - 1];
                // if (obj.SubBudgetName == "" || obj.SubFeeBudget == "") {
                //     Dialog.AlertTime("请填写完成已添加的预算项再添加新预算项", 8, 2000);
                //     return;
                // } else {
                //     self.budgetList[3].SubInfo.push({ SubBudgetName: "", SubFeeBudget: "" });
                //     self.budgetCount += 1;
                //     self.otherBudgetCount = self.budgetList[3].SubInfo.length;
                // }
                self.budgetList[3].SubInfo.push({ SubBudgetName: "", SubFeeBudget: "" });
                self.budgetCount += 1;
                self.otherBudgetCount = self.budgetList[3].SubInfo.length;
            };
            /**
             * 删除预算项
             * @param index
             * @param subindex
             */
            proposalwrite.prototype.btnDelBudget = function (index, subindex) {
                var self = proposalwriteself;
                self.delIndex = index;
                self.delSubIndex = subindex;
                self.budgetList[self.delIndex].SubInfo.splice(self.delSubIndex, 1);
                self.budgetCount -= 1;
                self.otherBudgetCount = self.budgetList[3].SubInfo.length;
                var subTotalBudget = 0;
                self.budgetList[self.delIndex].SubInfo.forEach(function (x) {
                    if (x.SubFeeBudget != null && x.SubFeeBudget != '') {
                        subTotalBudget += parseFloat(x.SubFeeBudget);
                    }
                });
                self.budgetList[self.delIndex].TotalBudget = subTotalBudget.toFixed(2);
                commonFunction.removeAllDomTips();
                // if (!$("#tbform").validate()) {
                //     return false;
                // }
                //  Dialog.DeleteMsg("费用预算项", self.bindDelBudget);
                // self.budgetList[index].SubInfo.splice(subindex, 1);
                // self.budgetCount -= 1;
                // self.otherBudgetCount = self.budgetList[3].SubInfo.length;
                self.bindBudgetScore(index, subindex);
            };
            /**
             * 执行删除任务具体方法
             */
            proposalwrite.prototype.bindDelBudget = function () {
                var self = proposalwriteself;
                if (!self.isSave) {
                    self.isSave = true;
                    debugger;
                    self.budgetList[self.delIndex].SubInfo.splice(self.delSubIndex, 1);
                    self.budgetCount -= 1;
                    self.otherBudgetCount = self.budgetList[3].SubInfo.length;
                    var subTotalBudget_1 = 0;
                    self.budgetList[self.delIndex].SubInfo.forEach(function (x) {
                        if (x.SubFeeBudget != null && x.SubFeeBudget != '') {
                            subTotalBudget_1 += parseFloat(x.SubFeeBudget);
                        }
                    });
                    self.budgetList[self.delIndex].TotalBudget = subTotalBudget_1.toFixed(2);
                    commonFunction.removeAllDomTips();
                    self.saveEntity.BudgetInfo = JSON.stringify(self.budgetList);
                    self.action("/delProposalWrite/saveEntity");
                }
            };
            /**
             * 删除预算项
             * @param data
             */
            proposalwrite.prototype.on_delProposalWrite = function (data) {
                var self = proposalwriteself;
                self.bindBudgetScore(self.delIndex, self.delSubIndex);
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert("删除成功", 1);
                }
                else {
                    Dialog.Alert("删除失败", 5);
                }
            };
            /**
             * 预算累计计算
             * @param index
             * @param subindex
             */
            proposalwrite.prototype.bindBudgetScore = function (index, subindex) {
                var self = proposalwriteself;
                //self.totalBudget = 0;
                console.log(1);
                var itemBudget = 0;
                self.budgetList[index].SubInfo.forEach(function (item) {
                    if (!isNaN(item.SubFeeBudget) && item.SubFeeBudget != "" && item.SubFeeBudget != 0 && item.SubFeeBudget != "--") {
                        itemBudget += parseFloat(item.SubFeeBudget);
                    }
                });
                self.budgetList[index].TotalBudget = itemBudget.toFixed(2);
                var totalBudget = 0;
                self.budgetList.forEach(function (item) {
                    if (!isNaN(item.TotalBudget) && item.TotalBudget != "" && item.TotalBudget != 0 && item.TotalBudget != '--') {
                        totalBudget += parseFloat(item.TotalBudget);
                    }
                });
                self.totalBudget = totalBudget.toFixed(2);
            };
            /**
             * 保存
             */
            proposalwrite.prototype.btnSave = function () {
                var self = proposalwriteself;
                if (!$("#tbform").validate()) {
                    return false;
                }
                if (!self.isSave) {
                    self.isSave = true;
                    self.saveEntity.BudgetInfo = JSON.stringify(self.budgetList);
                    self.action("/updateBudgetInfo/saveEntity");
                }
            };
            /**
             * 保存-回调
             * @param data
             */
            proposalwrite.prototype.on_updateBudgetInfo = function (data) {
                var self = proposalwriteself;
                self.isSave = false;
                if (data.flag == 1) {
                    Dialog.Alert(acbbTips.GetValue("SaveSuccess"), 1);
                }
                else {
                    Dialog.Alert(acbbTips.GetValue("SaveError"), 5);
                }
            };
            /**
             * 下载报告
             */
            proposalwrite.prototype.btnDowload = function () {
                var self = proposalwriteself;
                Dialog.Iframe("导出图片", 1020, 610, 'importpic.html');
            };
            /**
             * 预览
             */
            proposalwrite.prototype.btnReview = function () {
                var self = proposalwriteself;
                self.uploadMessage = "ppt预览中，请稍等，不影响计算得分……";
                self.ispptUpload = true;
                proposalwriteself.readPathTemp = self.readHost + self.saveEntity.PdfPath;
                self.setIntervalTemp = setInterval(function checkFileExists() {
                    var xhr = new XMLHttpRequest();
                    xhr.onreadystatechange = function () {
                        if (xhr.readyState === 4) {
                            if (xhr.status === 200) {
                                self.ispptUpload = false;
                                clearInterval(proposalwriteself.setIntervalTemp);
                                if (self.saveEntity.FileName != null && self.saveEntity.FileName != "") {
                                    window.open('previewwriteplan.html?experimentID=' + loginentity.experimentID, "11");
                                }
                            }
                            else {
                                //proposalwriteself.checkFileExistsCallBack(false);
                            }
                        }
                    };
                    xhr.open('HEAD', proposalwriteself.readPathTemp);
                    xhr.send();
                }, 500);
                // if (self.saveEntity.FileName != null && self.saveEntity.FileName != "") {
                //     window.open('previewwriteplan.html?experimentID=' + loginentity.experimentID, "11");
                // } else {
                //     Dialog.Alert("还未上传ppt", 8);
                // }
            };
            proposalwrite.prototype.downloadppt = function () {
                var self = this;
                commonFunction.downloadfile(acbbBasicConfig.filebase_Url + "/" + acbbBasicConfig.platform.officeread.img_Name + '/' + self.saveEntity.NewFileName + "?v=" + acbbBasicConfig.version, self.saveEntity.FileName);
            };
            return proposalwrite;
        }(ap.core.page));
        marketplan.proposalwrite = proposalwrite;
    })(marketplan = allpasshve.marketplan || (allpasshve.marketplan = {}));
})(allpasshve || (allpasshve = {}));
var proposalwriteself = new allpasshve.marketplan.proposalwrite("../workers/marketplanbll.js");
