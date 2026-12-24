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
** 创建人: zg
** 创建日期: 2021年09月27日
** 描 述: 教师端-实验管理
**-----------------------------------------------------------------
******************************************************************/
var allpasshve;
(function (allpasshve) {
    var jury;
    (function (jury) {
        var loginEntity = ap.scripts.common.loginentity.instance.getLoginEntity();
        var grade = /** @class */ (function (_super) {
            __extends(grade, _super);
            function grade(businessName) {
                var _this = _super.call(this, businessName) || this;
                _this.experimentID = new ap.scripts.common.acbbcommon().getQueryString("experimentID");
                _this.planID = new ap.scripts.common.acbbcommon().getQueryString("planID");
                _this.studentID = new ap.scripts.common.acbbcommon().getQueryString("studentID");
                _this.skillsModule = parseInt(new ap.scripts.common.acbbcommon().getQueryString("skillsModule"));
                _this.examinerStatus = ap.common.commonenum.ExaminerStatus.已提交;
                //当前学生编号
                _this.currentStudentID = '';
                //阅卷人评分
                _this.judgeScoreSetList = [];
                //当前阅卷人评分
                _this.currentTeacherScoreList = [];
                //成绩详情
                _this.modelScoreDetail = [];
                _this.currentStudentIndex = -1;
                //是否下一个，1：是，2否
                _this.isNext = 2;
                /**
                 * 保存学生成绩
                 */
                _this.saveEntity = {
                    studentID: _this.studentID,
                    experimentID: _this.experimentID,
                    skillsModule: _this.skillsModule,
                    modelScoreDetail: [],
                };
                _this.studentWorks = null;
                /**
                 * 查询学生作品
                 */
                _this.studentWorksEntity = {
                    experimentID: _this.experimentID,
                    skillsModule: _this.skillsModule,
                    studentID: _this.studentID,
                };
                _this.studentList = [];
                _this.isSave = false;
                _this.studentEntity = {
                    experimentID: _this.experimentID,
                    skillsModule: _this.skillsModule,
                    examinerStatus: 0,
                };
                //IP端口封面图片第一针前缀
                _this.ipPort = commonFunction.getOss_base_video_file_url();
                //图片路径
                _this.imgurl = commonFunction.getOss_base_file_url();
                _this.fileUrl = acbbBasicConfig.GetPluginValueNoRoute("officeread");
                //内置工具封面地址
                _this.coverImageUrl = location.protocol + "//" + acbbBasicConfig.webapi_IP + ap.common.commonenum.StaticFiles.coverImageUrl;
                //店铺装修
                //装修商品标题
                _this.designTitle = "";
                //商品图片
                _this.commodityImageUrl = "";
                //=================商品信息管理====================
                //商品信息
                _this.commodityDescriptionList = [];
                //装修
                _this.designDescriptionList = [];
                //图片
                _this.promotionImage = "";
                //是否显示装修模块中显示商品信息管理
                _this.isDesignCommdity = false;
                //=================详情展示模块管理=================
                //图片
                _this.detailImage = "";
                _this.digitalShowInfoList = [];
                //==================购物辅助模块管理=================
                _this.auxiliaryImage = "";
                //==================短视频营销======================
                _this.coverUrl = "";
                _this.videoUrl = "";
                _this.scenarioWritingTitle = '';
                _this.scenarioWritingList = [];
                _this.isRender = false;
                _this.totalScore = 0;
                _this.studentScoreTotal = 0;
                return _this;
            }
            /*页面开始交互 用于注册初始化Vue组件*/
            grade.prototype.initAtInteractive = function () {
                var self = this;
                self.header = new ap.ui.com.backheader("backheader");
                self.menu = new ap.ui.com.backmenu("backmenu");
            };
            /*初始化静态数据*/
            grade.prototype.renderData = function () {
                var self = this;
                //菜单
                self.menu.options = commonFunction.getMenu(ap.common.commonenum.UserType.教师);
                self.menu.defaultOption = ap.common.commonenum.TeacherMenu.成绩管理;
                self.action("/getCommonExperimentModuleDBList/" + self.experimentID);
            };
            /**
             * 获取阅卷模块回调
             * @param data
             */
            grade.prototype.on_getCommonExperimentModuleDBList = function (data) {
                var self = gradeself;
                data.forEach(function (value) {
                    if (value.SkillsModule == self.skillsModule) {
                        self.examinerStatus = value.ScoreStatus;
                    }
                });
                self.action("/getAllJudgeScoreSetList/" + self.skillsModule);
            };
            /*页面js,css加载完成，相当于window.onload()*/
            grade.prototype.initAtComplete = function () {
                var self = this;
            };
            /*初始化动态数据*/
            grade.prototype.renderDataAsync = function (evt) {
                this[evt.data.callback](evt.data.data);
            };
            /**
             * 获取阅卷人评分详情
             * @param data 返回值
             */
            grade.prototype.on_getAllJudgeScoreSetList = function (data) {
                var self = gradeself;
                self.currentTeacherScoreList = data;
                self.action("/getAllExaminerExamineeScoreList/studentEntity");
            };
            /**
             * 查询裁判考生列表(已进入的考生)
             * @param data 返回值
             */
            grade.prototype.on_getAllExaminerExamineeScoreList = function (data) {
                var self = gradeself;
                self.studentList = data;
                self.getStudentScoreTotal();
                if (self.studentList.length > 0) {
                    if (self.studentID) {
                        self.checkStudentID(self.studentID);
                    }
                    else {
                        self.checkStudentID(self.studentList[0].StudentID);
                    }
                }
            };
            //选中某一个考生
            grade.prototype.checkStudentID = function (studentID) {
                var self = gradeself;
                if (self.currentStudentID == studentID) {
                    return;
                }
                self.currentStudentID = studentID;
                commonFunction.removeAllDomTips();
                //绑定学生成绩
                //获取单个学生成绩详情
                var modeScoreDetail = [];
                self.studentList.forEach(function (value, index, array) {
                    if (value.StudentID == self.currentStudentID) {
                        self.currentStudentIndex = index;
                        if (value.IsScore == ap.common.commonenum.IsScore.是) {
                            modeScoreDetail = JSON.parse(value.ModeScoreDetail);
                        }
                    }
                });
                self.currentTeacherScoreList.forEach(function (value, index, array) {
                    if (modeScoreDetail && modeScoreDetail.length > 0) {
                        value.StudentScore = modeScoreDetail[index].toString();
                    }
                    else {
                        value.StudentScore = '';
                    }
                });
                self.getWorks();
                self.getTotalScore();
            };
            /**
             * 获取学生作品
             */
            grade.prototype.getWorks = function () {
                var self = gradeself;
                self.studentWorksEntity.studentID = self.currentStudentID;
                self.action("/getStudentWorks/studentWorksEntity");
            };
            /**
             * 学生作品回调
             * @param data 返回值
             */
            grade.prototype.on_getStudentWorks = function (data) {
                var self = gradeself;
                self.studentWorks = data;
                if (self.skillsModule == ap.common.commonenum.SkillsModule.商品描述模板设计) {
                    var commodityDescriptionTemplateDB = JSON.parse(data.commodityDescriptionTemplateDB);
                    if (commodityDescriptionTemplateDB && commodityDescriptionTemplateDB != "") {
                        self.goodsTitle = commodityDescriptionTemplateDB.GoodsTitle;
                        if (self.goodsTitle != "" && self.goodsTitle != null) {
                            self.isDesignCommdity = true;
                            self.designTitle = self.goodsTitle;
                        }
                        else {
                            self.isDesignCommdity = false;
                            self.designTitle = '';
                        }
                        //商品促销模块管理
                        var promotionType = commodityDescriptionTemplateDB.PromotionType == 0 ? ap.common.commonenum.PromotionType.优惠券 : commodityDescriptionTemplateDB.PromotionType;
                        if (promotionType == ap.common.commonenum.PromotionType.优惠券) {
                            if (commodityDescriptionTemplateDB.CouponInfo != null && commodityDescriptionTemplateDB.CouponInfo != "") {
                                var couponInfo = JSON.parse(commodityDescriptionTemplateDB.CouponInfo);
                                self.promotionImage = couponInfo.FileName;
                            }
                            else {
                                self.promotionImage = '';
                            }
                        }
                        else if (promotionType == ap.common.commonenum.PromotionType.限时折扣) {
                            var disCountInfo = JSON.parse(commodityDescriptionTemplateDB.DiscountInfo);
                            self.promotionImage = disCountInfo.FileName;
                        }
                        else if (promotionType == ap.common.commonenum.PromotionType.满减) {
                            var reduceCouponInfo = JSON.parse(commodityDescriptionTemplateDB.FullRedureInfo);
                            self.promotionImage = reduceCouponInfo.FileName;
                        }
                        //详情页
                        var detailImageInfo = commodityDescriptionTemplateDB.DetailImageInfo;
                        if (detailImageInfo != "" && detailImageInfo != null) {
                            self.detailImage = JSON.parse(detailImageInfo).FileName;
                        }
                        else {
                            self.detailImage = '';
                        }
                        //细节展示模块管理
                        if (commodityDescriptionTemplateDB.DigitalShowInfo != null && commodityDescriptionTemplateDB.DigitalShowInfo != "") {
                            self.digitalShowInfoList = JSON.parse(commodityDescriptionTemplateDB.DigitalShowInfo);
                        }
                        else {
                            self.digitalShowInfoList = [];
                        }
                        //购物辅助模块管理
                        var auxiliaryContent = commodityDescriptionTemplateDB.AuxiliaryContent == null ? "" : commodityDescriptionTemplateDB.AuxiliaryContent;
                        var auxiliaryImageInfo = commodityDescriptionTemplateDB.AuxiliaryImageInfo;
                        if (auxiliaryImageInfo != "" && auxiliaryImageInfo != null) {
                            self.auxiliaryImage = JSON.parse(auxiliaryImageInfo).FileName;
                        }
                        else {
                            self.auxiliaryImage = '';
                        }
                    }
                    else {
                        self.isDesignCommdity = false;
                        self.designTitle = '';
                        self.promotionImage = '';
                        self.detailImage = '';
                        self.digitalShowInfoList = [];
                        self.auxiliaryImage = '';
                    }
                    var com = JSON.parse(data.com);
                    if (com != null && com != "") {
                        self.commodityDescriptionList = JSON.parse(com.CommodityDescription);
                        self.designDescriptionList = JSON.parse(com.ShortDescription);
                        self.commodityImageUrl = com.ImageUrl;
                    }
                }
                if (self.skillsModule == ap.common.commonenum.SkillsModule.网店营销策划方案) {
                    if (data && data.PdfPath != '') {
                        self.scenarioWritingTitle = self.fileUrl + data.PdfPath;
                    }
                    else {
                        self.scenarioWritingTitle = '';
                    }
                }
                if (self.skillsModule == ap.common.commonenum.SkillsModule.短视频营销) {
                    if (data.Category == 1) {
                        self.coverUrl = self.ipPort + data.CoverUrl;
                        self.videoUrl = self.ipPort + data.VideoUrl;
                    }
                    else {
                        self.coverUrl = self.coverImageUrl + data.CoverUrl;
                        self.videoUrl = self.coverImageUrl + data.VideoUrl;
                    }
                }
                if (self.skillsModule == ap.common.commonenum.SkillsModule.直播销售) {
                    var myVideo = document.getElementById("videoid");
                    var myaudio = document.getElementById("audioid");
                    if (data) {
                        //
                        myVideo.src = "http://" + data.VideoUrl;
                        myaudio.src = "http://" + data.AudioUrl;
                        myVideo.onplay = function (e) {
                            myaudio.play();
                        };
                        myVideo.onpause = function (e) {
                            myaudio.pause();
                        };
                        myVideo.ended = function (e) {
                            myaudio.currentTime = 0;
                            myaudio.pause();
                        };
                        myVideo.onseeked = function (e) {
                            var timespan = e.target.currentTime;
                            myaudio.currentTime = timespan;
                        };
                        //self.VoiceDtail=JSON.parse(data.VoiceDtail);
                    }
                    else {
                        //self.VoiceDtail=[];
                        myVideo.src = '';
                        myaudio.src = '';
                    }
                }
                self.isRender = true;
            };
            /**
            * 获取技能模块名称
            * @param skillsModule 技能模块
            */
            grade.prototype.getModuleName = function (skillsModule) {
                return ap.common.commonenum.SkillsModule[skillsModule];
            };
            /**
             * 保存
             * @param isNext 是否下一个
             */
            grade.prototype.save = function (isNext) {
                var self = gradeself;
                if (!$(".teacscore").validate()) {
                    return false;
                }
                if (self.isSave) {
                    return;
                }
                self.isSave = true;
                var modelScoreDetail = [];
                self.currentTeacherScoreList.forEach(function (value) {
                    modelScoreDetail.push(parseInt(value.StudentScore));
                });
                self.saveEntity.studentID = self.currentStudentID;
                self.saveEntity.modelScoreDetail = modelScoreDetail;
                self.isNext = isNext;
                self.action("/saveStudentScore/saveEntity");
            };
            /**
             * 保存成绩回调
             * @param data 返回值
             */
            grade.prototype.on_saveStudentScore = function (data) {
                var self = gradeself;
                self.isSave = false;
                //给学生列表复制
                if (data.flag == 1) {
                    var modeScoreDetail = [];
                    self.currentTeacherScoreList.forEach(function (value) {
                        modeScoreDetail.push(parseInt(value.StudentScore));
                    });
                    self.studentList.forEach(function (value, index, array) {
                        if (value.StudentID == self.currentStudentID) {
                            value.ModelScore = self.totalScore;
                            value.IsScore = ap.common.commonenum.IsScore.是;
                            value.ModeScoreDetail = JSON.stringify(modeScoreDetail);
                        }
                    });
                    self.getStudentScoreTotal();
                    if (self.isNext == 1) {
                        //已经是最后一个
                        if (self.currentStudentIndex == self.studentList.length - 1) {
                            Dialog.Alert("当前是最后一个学生", 8);
                            return;
                        }
                        self.checkStudentID(self.studentList[self.currentStudentIndex + 1].StudentID);
                    }
                }
            };
            /**
             * 获取总分
             */
            grade.prototype.getTotalScore = function () {
                var self = gradeself;
                var totalScore = 0;
                var regex = /^[0-9]\d*$/;
                self.currentTeacherScoreList.forEach(function (value) {
                    if (value.StudentScore) {
                        if (value.StudentScore.replace(/\s+/g, "") != "" && regex.test(value.StudentScore) && parseInt(value.StudentScore) <= value.Score) {
                            totalScore += parseInt(value.StudentScore);
                        }
                    }
                });
                self.totalScore = totalScore;
            };
            /**
             * 获取学生评分总数
             */
            grade.prototype.getStudentScoreTotal = function () {
                var self = gradeself;
                var studentScoreTotal = 0;
                self.studentList.forEach(function (value) {
                    if (value.IsScore == ap.common.commonenum.IsScore.是) {
                        studentScoreTotal++;
                    }
                });
                self.studentScoreTotal = studentScoreTotal;
            };
            // 折叠       
            grade.prototype.foldClick = function () {
                var self = gradeself;
                // self.hasMenu = false; 
                // self.foldshow = true; 
                Dialog.Iframe("学生列表", 800, 400, 'examine2.html');
            };
            grade.prototype.goToBack = function () {
                var self = gradeself;
                window.location.href = "../views/score.html?experimentID=" + self.experimentID + '&planID=' + self.planID + '&skillsModule=' + self.skillsModule;
            };
            /**
             * 获取脚本策划名称
             * @param ScriptType
             */
            grade.prototype.getScriptTypeName = function (scriptType) {
                return ap.common.commonenum.ScriptType[scriptType];
            };
            //拍摄
            grade.prototype.videoClick = function (VideoUrl) {
                if (VideoUrl == '') {
                    Dialog.Alert("视频未上传", 8);
                    return;
                }
                Dialog.Iframe("视频播放", 800, 600, '../../newmedia/views/previewvideo.html?videourl=' + VideoUrl);
            };
            /**
             * 获取视频封面地址
             * @param VideoUrl 视频名称
             */
            grade.prototype.getVideoImg = function (VideoUrl) {
                var self = gradeself;
                return commonFunction.getOss_base_videoCover_file_url(VideoUrl);
            };
            /**
            * 视频预览
            */
            grade.prototype.videoPlay = function (VideoUrl) {
                var self = this;
                if (VideoUrl == '') {
                    Dialog.Alert("视频未上传", 8);
                    return;
                }
                Dialog.Iframe("视频播放", 800, 600, '../../base/views/videourlplay.html?FileUrl=' + VideoUrl);
            };
            return grade;
        }(ap.core.page));
        jury.grade = grade;
    })(jury = allpasshve.jury || (allpasshve.jury = {}));
})(allpasshve || (allpasshve = {}));
var gradeself = new allpasshve.jury.grade("../workers/examinermanagebll.js");
