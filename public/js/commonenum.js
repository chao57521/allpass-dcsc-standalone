/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 杜梦婕
** 创建日期: 2018年4月27日 10时23分
** 描 述: 枚举类
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var common;
    (function (common) {
        var commonenum;
        (function (commonenum) {
            /*软件名称*/
            var SoftwareName;
            (function (SoftwareName) {
                SoftwareName[SoftwareName["\u7535\u5B50\u5546\u52A1\u7C7B\u4E13\u4E1A\u8003\u8BD5\u5E73\u53F0"] = 1] = "\u7535\u5B50\u5546\u52A1\u7C7B\u4E13\u4E1A\u8003\u8BD5\u5E73\u53F0";
            })(SoftwareName = commonenum.SoftwareName || (commonenum.SoftwareName = {}));
            /*角色：角色：1、学生 2、教师 3、管理员 */
            var UserType;
            (function (UserType) {
                UserType[UserType["\u5B66\u751F"] = 1] = "\u5B66\u751F";
                UserType[UserType["\u6559\u5E08"] = 2] = "\u6559\u5E08";
                UserType[UserType["\u7BA1\u7406\u5458"] = 3] = "\u7BA1\u7406\u5458";
            })(UserType = commonenum.UserType || (commonenum.UserType = {}));
            /**
             *  农村电商运营
             */
            var RuralcommerceMenu;
            (function (RuralcommerceMenu) {
                RuralcommerceMenu[RuralcommerceMenu["\u5E97\u94FA\u8BBE\u7F6E"] = 1] = "\u5E97\u94FA\u8BBE\u7F6E";
                RuralcommerceMenu[RuralcommerceMenu["\u5546\u54C1\u7BA1\u7406"] = 2] = "\u5546\u54C1\u7BA1\u7406";
                RuralcommerceMenu[RuralcommerceMenu["\u5546\u54C1\u5206\u7C7B"] = 21] = "\u5546\u54C1\u5206\u7C7B";
                RuralcommerceMenu[RuralcommerceMenu["\u5546\u54C1\u5217\u8868"] = 22] = "\u5546\u54C1\u5217\u8868";
                RuralcommerceMenu[RuralcommerceMenu["\u5546\u54C1\u53D1\u5E03"] = 23] = "\u5546\u54C1\u53D1\u5E03";
                RuralcommerceMenu[RuralcommerceMenu["\u5E97\u94FA\u88C5\u4FEE"] = 3] = "\u5E97\u94FA\u88C5\u4FEE";
                RuralcommerceMenu[RuralcommerceMenu["\u8425\u9500\u7BA1\u7406"] = 4] = "\u8425\u9500\u7BA1\u7406";
                RuralcommerceMenu[RuralcommerceMenu["\u57FA\u7840\u4FC3\u9500"] = 41] = "\u57FA\u7840\u4FC3\u9500";
                RuralcommerceMenu[RuralcommerceMenu["\u521B\u610F\u8425\u9500"] = 42] = "\u521B\u610F\u8425\u9500";
                RuralcommerceMenu[RuralcommerceMenu["\u76F4\u64AD\u63A8\u5E7F"] = 43] = "\u76F4\u64AD\u63A8\u5E7F";
                RuralcommerceMenu[RuralcommerceMenu["\u8BA2\u5355\u7BA1\u7406"] = 5] = "\u8BA2\u5355\u7BA1\u7406";
                RuralcommerceMenu[RuralcommerceMenu["\u8BA2\u5355\u53D1\u8D27"] = 51] = "\u8BA2\u5355\u53D1\u8D27";
                RuralcommerceMenu[RuralcommerceMenu["\u552E\u540E\u8BA2\u5355"] = 52] = "\u552E\u540E\u8BA2\u5355";
                RuralcommerceMenu[RuralcommerceMenu["\u6570\u636E\u4E2D\u5FC3"] = 6] = "\u6570\u636E\u4E2D\u5FC3";
            })(RuralcommerceMenu = commonenum.RuralcommerceMenu || (commonenum.RuralcommerceMenu = {}));
            var CrossStoreMenu;
            (function (CrossStoreMenu) {
                CrossStoreMenu[CrossStoreMenu["\u5E97\u94FA\u8BBE\u7F6E"] = 1] = "\u5E97\u94FA\u8BBE\u7F6E";
                CrossStoreMenu[CrossStoreMenu["\u5546\u54C1\u7BA1\u7406"] = 2] = "\u5546\u54C1\u7BA1\u7406";
                CrossStoreMenu[CrossStoreMenu["\u5546\u54C1\u53D1\u5E03"] = 21] = "\u5546\u54C1\u53D1\u5E03";
                CrossStoreMenu[CrossStoreMenu["\u5546\u54C1\u7EF4\u62A4"] = 22] = "\u5546\u54C1\u7EF4\u62A4";
                CrossStoreMenu[CrossStoreMenu["\u8425\u9500\u7BA1\u7406"] = 3] = "\u8425\u9500\u7BA1\u7406";
                CrossStoreMenu[CrossStoreMenu["\u5E73\u53F0\u6D3B\u52A8"] = 31] = "\u5E73\u53F0\u6D3B\u52A8";
                CrossStoreMenu[CrossStoreMenu["\u5E97\u94FA\u6D3B\u52A8"] = 32] = "\u5E97\u94FA\u6D3B\u52A8";
                CrossStoreMenu[CrossStoreMenu["\u5E97\u94FA\u8425\u9500"] = 33] = "\u5E97\u94FA\u8425\u9500";
                CrossStoreMenu[CrossStoreMenu["\u8BA2\u5355\u7BA1\u7406"] = 4] = "\u8BA2\u5355\u7BA1\u7406";
                CrossStoreMenu[CrossStoreMenu["\u8BC4\u4EF7\u7BA1\u7406"] = 5] = "\u8BC4\u4EF7\u7BA1\u7406";
                CrossStoreMenu[CrossStoreMenu["Feedback"] = 51] = "Feedback";
                CrossStoreMenu[CrossStoreMenu["Reviews"] = 52] = "Reviews";
            })(CrossStoreMenu = commonenum.CrossStoreMenu || (commonenum.CrossStoreMenu = {}));
            var LogisticWareHouseMenu;
            (function (LogisticWareHouseMenu) {
                LogisticWareHouseMenu[LogisticWareHouseMenu["\u4ED3\u5E93\u7BA1\u7406\u7CFB\u7EDF"] = 1] = "\u4ED3\u5E93\u7BA1\u7406\u7CFB\u7EDF";
                LogisticWareHouseMenu[LogisticWareHouseMenu["\u8BBE\u5907\u7BA1\u7406"] = 11] = "\u8BBE\u5907\u7BA1\u7406";
                LogisticWareHouseMenu[LogisticWareHouseMenu["\u5165\u5E93\u7BA1\u7406"] = 12] = "\u5165\u5E93\u7BA1\u7406";
                LogisticWareHouseMenu[LogisticWareHouseMenu["\u4ED3\u50A8\u89C4\u5212"] = 13] = "\u4ED3\u50A8\u89C4\u5212";
                LogisticWareHouseMenu[LogisticWareHouseMenu["\u5E93\u5B58\u9884\u8B66"] = 14] = "\u5E93\u5B58\u9884\u8B66";
            })(LogisticWareHouseMenu = commonenum.LogisticWareHouseMenu || (commonenum.LogisticWareHouseMenu = {}));
            var LogisticOrderMenu;
            (function (LogisticOrderMenu) {
                LogisticOrderMenu[LogisticOrderMenu["\u8BA2\u5355\u7BA1\u7406\u7CFB\u7EDF"] = 1] = "\u8BA2\u5355\u7BA1\u7406\u7CFB\u7EDF";
                LogisticOrderMenu[LogisticOrderMenu["\u5408\u4F5C\u7269\u6D41\u7BA1\u7406"] = 11] = "\u5408\u4F5C\u7269\u6D41\u7BA1\u7406";
                LogisticOrderMenu[LogisticOrderMenu["\u53D1\u8D27\u7269\u6D41\u7BA1\u7406"] = 12] = "\u53D1\u8D27\u7269\u6D41\u7BA1\u7406";
                LogisticOrderMenu[LogisticOrderMenu["\u9006\u5411\u7269\u6D41\u7BA1\u7406"] = 13] = "\u9006\u5411\u7269\u6D41\u7BA1\u7406";
            })(LogisticOrderMenu = commonenum.LogisticOrderMenu || (commonenum.LogisticOrderMenu = {}));
            var LogisticExpressMenu;
            (function (LogisticExpressMenu) {
                LogisticExpressMenu[LogisticExpressMenu["\u5FEB\u9012\u7BA1\u7406\u7CFB\u7EDF"] = 1] = "\u5FEB\u9012\u7BA1\u7406\u7CFB\u7EDF";
                LogisticExpressMenu[LogisticExpressMenu["\u5FEB\u9012\u53D6\u4EF6"] = 11] = "\u5FEB\u9012\u53D6\u4EF6";
                LogisticExpressMenu[LogisticExpressMenu["\u5FEB\u9012\u96C6\u6563"] = 12] = "\u5FEB\u9012\u96C6\u6563";
                LogisticExpressMenu[LogisticExpressMenu["\u8FD0\u8F93\u89C4\u5212"] = 13] = "\u8FD0\u8F93\u89C4\u5212";
            })(LogisticExpressMenu = commonenum.LogisticExpressMenu || (commonenum.LogisticExpressMenu = {}));
            /**
             * 模块名称：1.商品基本信息 2.价格与库存 3.详细设计 4.物流
             */
            var ProductModuleName;
            (function (ProductModuleName) {
                ProductModuleName[ProductModuleName["\u5546\u54C1\u57FA\u672C\u4FE1\u606F"] = 1] = "\u5546\u54C1\u57FA\u672C\u4FE1\u606F";
                ProductModuleName[ProductModuleName["\u4EF7\u683C\u4E0E\u5E93\u5B58"] = 2] = "\u4EF7\u683C\u4E0E\u5E93\u5B58";
                ProductModuleName[ProductModuleName["\u8BE6\u7EC6\u8BBE\u8BA1"] = 3] = "\u8BE6\u7EC6\u8BBE\u8BA1";
                ProductModuleName[ProductModuleName["\u7269\u6D41"] = 4] = "\u7269\u6D41";
            })(ProductModuleName = commonenum.ProductModuleName || (commonenum.ProductModuleName = {}));
            //用户性别
            var EnumUserSex;
            (function (EnumUserSex) {
                EnumUserSex[EnumUserSex["\u7537"] = 1] = "\u7537";
                EnumUserSex[EnumUserSex["\u5973"] = 2] = "\u5973";
            })(EnumUserSex = commonenum.EnumUserSex || (commonenum.EnumUserSex = {}));
            /**
             * 保存提示语
             */
            var SaveOperate;
            (function (SaveOperate) {
                SaveOperate[SaveOperate["\u5DF2\u5B58\u5728"] = -1] = "\u5DF2\u5B58\u5728";
                SaveOperate[SaveOperate["\u4FDD\u5B58\u6210\u529F"] = 1] = "\u4FDD\u5B58\u6210\u529F";
                SaveOperate[SaveOperate["\u4FDD\u5B58\u5931\u8D25"] = -2] = "\u4FDD\u5B58\u5931\u8D25";
                SaveOperate[SaveOperate["\u7CFB\u7EDF\u5F02\u5E38"] = -3] = "\u7CFB\u7EDF\u5F02\u5E38";
                SaveOperate[SaveOperate["\u8BF7\u5148\u64CD\u4F5C\u4E0A\u4E00\u6B65"] = -4] = "\u8BF7\u5148\u64CD\u4F5C\u4E0A\u4E00\u6B65";
            })(SaveOperate = commonenum.SaveOperate || (commonenum.SaveOperate = {}));
            /*管理员菜单名称*/
            var AdminMenu;
            (function (AdminMenu) {
                AdminMenu[AdminMenu["\u7528\u6237\u7BA1\u7406"] = 1] = "\u7528\u6237\u7BA1\u7406";
                AdminMenu[AdminMenu["\u4EFB\u52A1\u67E5\u770B"] = 2] = "\u4EFB\u52A1\u67E5\u770B";
                AdminMenu[AdminMenu["\u7CFB\u7EDF\u8BBE\u7F6E"] = 3] = "\u7CFB\u7EDF\u8BBE\u7F6E";
                AdminMenu[AdminMenu["\u8D26\u53F7\u7BA1\u7406"] = 4] = "\u8D26\u53F7\u7BA1\u7406";
                AdminMenu[AdminMenu["\u53CD\u9988\u7BA1\u7406"] = 5] = "\u53CD\u9988\u7BA1\u7406";
                AdminMenu[AdminMenu["\u5E38\u89C1\u95EE\u9898\u7BA1\u7406"] = 6] = "\u5E38\u89C1\u95EE\u9898\u7BA1\u7406";
                // 考生管理 = 1,
                // 考试管理 = 2,
                // //考试监控 = 2,
                // 阅卷管理 = 3,
                // 成绩管理 = 4,
                // //考情分析 = 6,
                // // 试卷管理 = 6,
                // 任务管理 = 5,
                // 标签库查看 = 6,
                // 系统设置 = 7,
                // 报告管理 = 8
            })(AdminMenu = commonenum.AdminMenu || (commonenum.AdminMenu = {}));
            /*教师菜单名称*/
            var TeacherMenu;
            (function (TeacherMenu) {
                TeacherMenu[TeacherMenu["\u73ED\u7EA7\u7BA1\u7406"] = 1] = "\u73ED\u7EA7\u7BA1\u7406";
                TeacherMenu[TeacherMenu["\u8003\u8BD5\u7BA1\u7406"] = 2] = "\u8003\u8BD5\u7BA1\u7406";
                TeacherMenu[TeacherMenu["\u6210\u7EE9\u7BA1\u7406"] = 3] = "\u6210\u7EE9\u7BA1\u7406";
                TeacherMenu[TeacherMenu["\u6280\u80FD\u62A5\u544A"] = 4] = "\u6280\u80FD\u62A5\u544A";
                TeacherMenu[TeacherMenu["\u4EFB\u52A1\u67E5\u770B"] = 5] = "\u4EFB\u52A1\u67E5\u770B";
                TeacherMenu[TeacherMenu["\u8D26\u53F7\u7BA1\u7406"] = 6] = "\u8D26\u53F7\u7BA1\u7406";
            })(TeacherMenu = commonenum.TeacherMenu || (commonenum.TeacherMenu = {}));
            /**
             * 考试模式
             */
            var experimentType;
            (function (experimentType) {
                experimentType[experimentType["\u7EC3\u4E60\u6A21\u5F0F"] = 1] = "\u7EC3\u4E60\u6A21\u5F0F";
                experimentType[experimentType["\u8003\u8BD5\u6A21\u5F0F"] = 2] = "\u8003\u8BD5\u6A21\u5F0F";
            })(experimentType = commonenum.experimentType || (commonenum.experimentType = {}));
            /*系统设置*/
            var CopyRight;
            (function (CopyRight) {
                CopyRight[CopyRight["\u7248\u6743\u4FE1\u606F"] = 1] = "\u7248\u6743\u4FE1\u606F";
                CopyRight[CopyRight["\u9875\u9762\u6807\u9898\u8BBE\u7F6E"] = 2] = "\u9875\u9762\u6807\u9898\u8BBE\u7F6E";
                CopyRight[CopyRight["Logo\u8BBE\u7F6E"] = 3] = "Logo\u8BBE\u7F6E";
            })(CopyRight = commonenum.CopyRight || (commonenum.CopyRight = {}));
            /**
             * 上传下载路径配置
             */
            var DownAndUpload;
            (function (DownAndUpload) {
                DownAndUpload["jpgurl"] = "allpassdcsc/image";
                DownAndUpload["voiceurl"] = "allpassdcsc/voice";
                DownAndUpload["videourl"] = "allpassdcsc/video";
                DownAndUpload["officeurl"] = "allpassdcsc/office"; //office地址  
            })(DownAndUpload = commonenum.DownAndUpload || (commonenum.DownAndUpload = {}));
            /**
             * 上传下载文件大小
             */
            var DownAndUploadSize;
            (function (DownAndUploadSize) {
                DownAndUploadSize[DownAndUploadSize["jpg"] = 1024] = "jpg";
                DownAndUploadSize[DownAndUploadSize["img"] = 2048] = "img";
                DownAndUploadSize[DownAndUploadSize["voice"] = 5120] = "voice";
                DownAndUploadSize[DownAndUploadSize["video"] = 51200] = "video";
                DownAndUploadSize[DownAndUploadSize["office"] = 10240] = "office"; //office大小  
            })(DownAndUploadSize = commonenum.DownAndUploadSize || (commonenum.DownAndUploadSize = {}));
            /*是否默认*/
            var IsDefault;
            (function (IsDefault) {
                IsDefault[IsDefault["\u9ED8\u8BA4"] = 1] = "\u9ED8\u8BA4";
                IsDefault[IsDefault["\u975E\u9ED8\u8BA4"] = 2] = "\u975E\u9ED8\u8BA4";
            })(IsDefault = commonenum.IsDefault || (commonenum.IsDefault = {}));
            /**
             * 技能模块
             */
            var SkillsModule;
            (function (SkillsModule) {
                SkillsModule[SkillsModule["\u5546\u54C1\u63CF\u8FF0\u6A21\u677F\u8BBE\u8BA1"] = 1] = "\u5546\u54C1\u63CF\u8FF0\u6A21\u677F\u8BBE\u8BA1";
                SkillsModule[SkillsModule["\u8F6F\u6587\u8425\u9500"] = 2] = "\u8F6F\u6587\u8425\u9500";
                SkillsModule[SkillsModule["\u7F51\u5E97\u63A8\u5E7F"] = 3] = "\u7F51\u5E97\u63A8\u5E7F";
                SkillsModule[SkillsModule["\u5BA2\u6237\u670D\u52A1\u4E0E\u7BA1\u7406"] = 4] = "\u5BA2\u6237\u670D\u52A1\u4E0E\u7BA1\u7406";
                SkillsModule[SkillsModule["\u65B0\u5A92\u4F53\u8425\u9500"] = 5] = "\u65B0\u5A92\u4F53\u8425\u9500";
                SkillsModule[SkillsModule["\u76F4\u64AD\u8425\u9500"] = 6] = "\u76F4\u64AD\u8425\u9500";
                SkillsModule[SkillsModule["\u7F51\u5E97\u8425\u9500\u7B56\u5212\u65B9\u6848"] = 7] = "\u7F51\u5E97\u8425\u9500\u7B56\u5212\u65B9\u6848";
                SkillsModule[SkillsModule["\u77ED\u89C6\u9891\u8425\u9500"] = 8] = "\u77ED\u89C6\u9891\u8425\u9500";
                SkillsModule[SkillsModule["\u519C\u4EA7\u54C1\u7535\u5546\u8FD0\u8425"] = 9] = "\u519C\u4EA7\u54C1\u7535\u5546\u8FD0\u8425";
                SkillsModule[SkillsModule["\u8DE8\u5883\u7535\u5546\u8FD0\u8425"] = 10] = "\u8DE8\u5883\u7535\u5546\u8FD0\u8425";
                SkillsModule[SkillsModule["\u7535\u5B50\u5546\u52A1\u7269\u6D41"] = 11] = "\u7535\u5B50\u5546\u52A1\u7269\u6D41";
                SkillsModule[SkillsModule["\u76F4\u64AD\u9500\u552E"] = 12] = "\u76F4\u64AD\u9500\u552E";
            })(SkillsModule = commonenum.SkillsModule || (commonenum.SkillsModule = {}));
            /**
             * 任务资源
             */
            var TaskSourceType;
            (function (TaskSourceType) {
                TaskSourceType[TaskSourceType["\u8D44\u6E90\u9644\u4EF6"] = 1] = "\u8D44\u6E90\u9644\u4EF6";
                TaskSourceType[TaskSourceType["\u8D44\u6E90\u8BF4\u660E"] = 2] = "\u8D44\u6E90\u8BF4\u660E";
                TaskSourceType[TaskSourceType["\u65E0\u8D44\u6E90"] = 3] = "\u65E0\u8D44\u6E90";
            })(TaskSourceType = commonenum.TaskSourceType || (commonenum.TaskSourceType = {}));
            /**
             * 商品描述模板设计功能
             */
            var CommodityDescribeFunctionName;
            (function (CommodityDescribeFunctionName) {
                CommodityDescribeFunctionName[CommodityDescribeFunctionName["\u5546\u54C1\u4FE1\u606F\u7BA1\u7406"] = 1] = "\u5546\u54C1\u4FE1\u606F\u7BA1\u7406";
                CommodityDescribeFunctionName[CommodityDescribeFunctionName["\u5546\u54C1\u4FC3\u9500\u6A21\u5757"] = 2] = "\u5546\u54C1\u4FC3\u9500\u6A21\u5757";
                CommodityDescribeFunctionName[CommodityDescribeFunctionName["\u5546\u54C1\u8BE6\u60C5\u5C55\u793A\u6A21\u5757"] = 3] = "\u5546\u54C1\u8BE6\u60C5\u5C55\u793A\u6A21\u5757";
                CommodityDescribeFunctionName[CommodityDescribeFunctionName["\u5546\u54C1\u7EC6\u8282\u5C55\u793A\u6A21\u5757"] = 4] = "\u5546\u54C1\u7EC6\u8282\u5C55\u793A\u6A21\u5757";
                CommodityDescribeFunctionName[CommodityDescribeFunctionName["\u8D2D\u7269\u8F85\u52A9\u6A21\u5757"] = 5] = "\u8D2D\u7269\u8F85\u52A9\u6A21\u5757";
            })(CommodityDescribeFunctionName = commonenum.CommodityDescribeFunctionName || (commonenum.CommodityDescribeFunctionName = {}));
            /**
             * 商品描述模板设计子功能
             */
            var CommodityDescribeSubFunctionName;
            (function (CommodityDescribeSubFunctionName) {
                // 商品标题 = 1,
                // 促销活动种类与内容设置 = 2,
                // 图片尺寸要求 = 3,
                // //尺寸选择,
                // 品牌与商品名称,
                // 展示样式,
                // 展示策略,
                // 详情文案,
                // 图片数量要求,
                // 购物辅助内容
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u5546\u54C1\u6807\u9898\u5B57\u6570"] = 1] = "\u5546\u54C1\u6807\u9898\u5B57\u6570";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u5546\u54C1\u6807\u9898"] = 2] = "\u5546\u54C1\u6807\u9898";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u4FC3\u9500\u6D3B\u52A8\u79CD\u7C7B"] = 3] = "\u4FC3\u9500\u6D3B\u52A8\u79CD\u7C7B";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u4FC3\u9500\u6D3B\u52A8\u5185\u5BB9"] = 4] = "\u4FC3\u9500\u6D3B\u52A8\u5185\u5BB9";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u56FE\u7247\u5C3A\u5BF8"] = 5] = "\u56FE\u7247\u5C3A\u5BF8";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u54C1\u724C\u540D\u79F0"] = 6] = "\u54C1\u724C\u540D\u79F0";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u5546\u54C1\u540D\u79F0"] = 7] = "\u5546\u54C1\u540D\u79F0";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u7EC6\u8282\u5C55\u793A\u6837\u5F0F"] = 8] = "\u7EC6\u8282\u5C55\u793A\u6837\u5F0F";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u7EC6\u8282\u5C55\u793A\u7B56\u7565"] = 9] = "\u7EC6\u8282\u5C55\u793A\u7B56\u7565";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u7EC6\u8282\u5C55\u793A\u6587\u6848"] = 10] = "\u7EC6\u8282\u5C55\u793A\u6587\u6848";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u56FE\u7247\u6570\u91CF"] = 11] = "\u56FE\u7247\u6570\u91CF";
                CommodityDescribeSubFunctionName[CommodityDescribeSubFunctionName["\u8D2D\u7269\u8F85\u52A9\u5185\u5BB9"] = 12] = "\u8D2D\u7269\u8F85\u52A9\u5185\u5BB9";
            })(CommodityDescribeSubFunctionName = commonenum.CommodityDescribeSubFunctionName || (commonenum.CommodityDescribeSubFunctionName = {}));
            /**
             * 软文营销 功能
             */
            var SoftMarketFunctionName;
            (function (SoftMarketFunctionName) {
                SoftMarketFunctionName[SoftMarketFunctionName["\u76EE\u6807\u7528\u6237\u5206\u6790"] = 1] = "\u76EE\u6807\u7528\u6237\u5206\u6790";
                SoftMarketFunctionName[SoftMarketFunctionName["\u8F6F\u6587\u7B56\u5212"] = 2] = "\u8F6F\u6587\u7B56\u5212";
                SoftMarketFunctionName[SoftMarketFunctionName["\u8F6F\u6587\u521B\u4F5C\u4E0E\u53D1\u5E03"] = 3] = "\u8F6F\u6587\u521B\u4F5C\u4E0E\u53D1\u5E03";
            })(SoftMarketFunctionName = commonenum.SoftMarketFunctionName || (commonenum.SoftMarketFunctionName = {}));
            /**
             * 软文营销子功能
             */
            var SoftMarketSubFunctionName;
            (function (SoftMarketSubFunctionName) {
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u641C\u7D22\u8303\u56F4\u786E\u5B9A"] = 1] = "\u641C\u7D22\u8303\u56F4\u786E\u5B9A";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u4EBA\u7FA4\u5C5E\u6027\u63CF\u8FF0"] = 2] = "\u4EBA\u7FA4\u5C5E\u6027\u63CF\u8FF0";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u5730\u57DF\u5206\u5E03\u63CF\u8FF0"] = 3] = "\u5730\u57DF\u5206\u5E03\u63CF\u8FF0";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u5185\u5BB9\u8981\u7D20"] = 4] = "\u5185\u5BB9\u8981\u7D20";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u5546\u54C1\u6807\u9898"] = 5] = "\u5546\u54C1\u6807\u9898";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u4EF7\u683C"] = 6] = "\u4EF7\u683C";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u5546\u54C1\u56FE\u7247"] = 7] = "\u5546\u54C1\u56FE\u7247";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u5E97\u94FA\u540D\u79F0"] = 8] = "\u5E97\u94FA\u540D\u79F0";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u8D2D\u4E70\u6309\u94AE"] = 9] = "\u8D2D\u4E70\u6309\u94AE";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u8F6F\u6587\u6807\u9898"] = 10] = "\u8F6F\u6587\u6807\u9898";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u8F6F\u6587\u5C01\u9762"] = 11] = "\u8F6F\u6587\u5C01\u9762";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u8F6F\u6587\u56FE\u7247\u6570\u91CF"] = 12] = "\u8F6F\u6587\u56FE\u7247\u6570\u91CF";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u8F6F\u6587\u56FE\u7247\u5927\u5C0F"] = 13] = "\u8F6F\u6587\u56FE\u7247\u5927\u5C0F";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u8F6F\u6587\u5B57\u6570"] = 14] = "\u8F6F\u6587\u5B57\u6570";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u5546\u54C1\u4FE1\u606F"] = 15] = "\u5546\u54C1\u4FE1\u606F";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u8FDD\u6CD5\u8FDD\u89C4\u5185\u5BB9"] = 16] = "\u8FDD\u6CD5\u8FDD\u89C4\u5185\u5BB9";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u6BB5\u843D\u5B57\u6570"] = 17] = "\u6BB5\u843D\u5B57\u6570";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u6BB5\u843D\u4E2A\u6570"] = 18] = "\u6BB5\u843D\u4E2A\u6570";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u5546\u54C1\u94FE\u63A5"] = 19] = "\u5546\u54C1\u94FE\u63A5";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u53D1\u5E03\u65F6\u95F4"] = 20] = "\u53D1\u5E03\u65F6\u95F4";
                SoftMarketSubFunctionName[SoftMarketSubFunctionName["\u4F20\u64AD\u5E73\u53F0"] = 21] = "\u4F20\u64AD\u5E73\u53F0";
            })(SoftMarketSubFunctionName = commonenum.SoftMarketSubFunctionName || (commonenum.SoftMarketSubFunctionName = {}));
            /**
             *  网店推广功能
             */
            var OnlinePromotionFunctionName;
            (function (OnlinePromotionFunctionName) {
                OnlinePromotionFunctionName[OnlinePromotionFunctionName["\u5546\u54C1\u6807\u9898\u4F18\u5316"] = 1] = "\u5546\u54C1\u6807\u9898\u4F18\u5316";
                OnlinePromotionFunctionName[OnlinePromotionFunctionName["\u5546\u54C1\u56FE\u7247\u4F18\u5316"] = 2] = "\u5546\u54C1\u56FE\u7247\u4F18\u5316";
                OnlinePromotionFunctionName[OnlinePromotionFunctionName["\u63A8\u5E7F\u8BA1\u5212\u57FA\u7840\u8BBE\u7F6E"] = 3] = "\u63A8\u5E7F\u8BA1\u5212\u57FA\u7840\u8BBE\u7F6E";
                OnlinePromotionFunctionName[OnlinePromotionFunctionName["\u63A8\u5E7F\u5355\u5143\u8C03\u6574"] = 4] = "\u63A8\u5E7F\u5355\u5143\u8C03\u6574";
                OnlinePromotionFunctionName[OnlinePromotionFunctionName["\u63A8\u5E7F\u5355\u5143\u8BBE\u7F6E"] = 5] = "\u63A8\u5E7F\u5355\u5143\u8BBE\u7F6E";
            })(OnlinePromotionFunctionName = commonenum.OnlinePromotionFunctionName || (commonenum.OnlinePromotionFunctionName = {}));
            /**
             *  网店推广子功能
             */
            var OnlinePromotionSubFunctionName;
            (function (OnlinePromotionSubFunctionName) {
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u5173\u952E\u8BCD\u5206\u7C7B"] = 1] = "\u5173\u952E\u8BCD\u5206\u7C7B";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u7C7B\u522B\u5FC5\u586B"] = 2] = "\u7C7B\u522B\u5FC5\u586B";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u6807\u9898\u8D28\u91CF"] = 3] = "\u6807\u9898\u8D28\u91CF";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u65E5\u9650\u989D"] = 4] = "\u65E5\u9650\u989D";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u6295\u653E\u5E73\u53F0"] = 5] = "\u6295\u653E\u5E73\u53F0";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u6295\u653E\u5730\u57DF"] = 6] = "\u6295\u653E\u5730\u57DF";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u6295\u653E\u65F6\u95F4"] = 7] = "\u6295\u653E\u65F6\u95F4";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u5220\u9664\u5173\u952E\u8BCD"] = 8] = "\u5220\u9664\u5173\u952E\u8BCD";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u8C03\u6574\u5173\u952E\u8BCD\u51FA\u4EF7"] = 9] = "\u8C03\u6574\u5173\u952E\u8BCD\u51FA\u4EF7";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u8C03\u6574\u5339\u914D\u65B9\u5F0F"] = 10] = "\u8C03\u6574\u5339\u914D\u65B9\u5F0F";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u5220\u9664\u7CBE\u9009\u4EBA\u7FA4"] = 11] = "\u5220\u9664\u7CBE\u9009\u4EBA\u7FA4";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u8C03\u6574\u4EBA\u7FA4\u51FA\u4EF7"] = 12] = "\u8C03\u6574\u4EBA\u7FA4\u51FA\u4EF7";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u521B\u610F\u8C03\u6574"] = 13] = "\u521B\u610F\u8C03\u6574";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u65B0\u5EFA\u5546\u54C1\u63A8\u5E7F\u5355\u5143"] = 14] = "\u65B0\u5EFA\u5546\u54C1\u63A8\u5E7F\u5355\u5143";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u6DFB\u52A0\u5173\u952E\u8BCD"] = 15] = "\u6DFB\u52A0\u5173\u952E\u8BCD";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u5173\u952E\u8BCD\u51FA\u4EF7"] = 16] = "\u5173\u952E\u8BCD\u51FA\u4EF7";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u7CBE\u9009\u4EBA\u7FA4\u6570\u91CF"] = 17] = "\u7CBE\u9009\u4EBA\u7FA4\u6570\u91CF";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u57FA\u7840\u5C5E\u6027\u4EBA\u7FA4"] = 18] = "\u57FA\u7840\u5C5E\u6027\u4EBA\u7FA4";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u7279\u5B9A\u5C5E\u6027\u4EBA\u7FA4"] = 19] = "\u7279\u5B9A\u5C5E\u6027\u4EBA\u7FA4";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u521B\u610F\u6570\u91CF"] = 20] = "\u521B\u610F\u6570\u91CF";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u521B\u610F\u6807\u9898\u6838\u5FC3\u8BCD"] = 21] = "\u521B\u610F\u6807\u9898\u6838\u5FC3\u8BCD";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u521B\u610F\u6807\u9898\u542B5\u4E2A\u521B\u610F\u9009\u8BCD"] = 22] = "\u521B\u610F\u6807\u9898\u542B5\u4E2A\u521B\u610F\u9009\u8BCD";
                OnlinePromotionSubFunctionName[OnlinePromotionSubFunctionName["\u6295\u653E\u7AEF\u53E3"] = 23] = "\u6295\u653E\u7AEF\u53E3";
            })(OnlinePromotionSubFunctionName = commonenum.OnlinePromotionSubFunctionName || (commonenum.OnlinePromotionSubFunctionName = {}));
            /**
             * 客户服务模板设计功能
             */
            var CustomerFunctionName;
            (function (CustomerFunctionName) {
                CustomerFunctionName[CustomerFunctionName["\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u7B56\u7565\u5236\u5B9A"] = 1] = "\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u7B56\u7565\u5236\u5B9A";
                CustomerFunctionName[CustomerFunctionName["\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D"] = 2] = "\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D";
                CustomerFunctionName[CustomerFunctionName["\u5F85\u4ED8\u6B3E\u7684\u8BA2\u5355\u5904\u7406"] = 3] = "\u5F85\u4ED8\u6B3E\u7684\u8BA2\u5355\u5904\u7406";
                CustomerFunctionName[CustomerFunctionName["\u5F85\u53D1\u8D27\u7684\u8BA2\u5355\u5904\u7406"] = 4] = "\u5F85\u53D1\u8D27\u7684\u8BA2\u5355\u5904\u7406";
                CustomerFunctionName[CustomerFunctionName["\u5F85\u6536\u8D27\u7684\u8BA2\u5355\u5904\u7406"] = 5] = "\u5F85\u6536\u8D27\u7684\u8BA2\u5355\u5904\u7406";
                CustomerFunctionName[CustomerFunctionName["\u5DF2\u8BC4\u4EF7\u7684\u8BA2\u5355\u5904\u7406"] = 6] = "\u5DF2\u8BC4\u4EF7\u7684\u8BA2\u5355\u5904\u7406";
            })(CustomerFunctionName = commonenum.CustomerFunctionName || (commonenum.CustomerFunctionName = {}));
            /**
             *客户服务模板设计子功能
             */
            var CustomerSubFunctionName;
            (function (CustomerSubFunctionName) {
                CustomerSubFunctionName[CustomerSubFunctionName["\u95EE\u9898\u81EA\u52A8\u56DE\u590D"] = 1] = "\u95EE\u9898\u81EA\u52A8\u56DE\u590D";
                CustomerSubFunctionName[CustomerSubFunctionName["\u54A8\u8BE2\u56DE\u590D"] = 2] = "\u54A8\u8BE2\u56DE\u590D";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5305\u542B\u4ED8\u6B3E"] = 3] = "\u5305\u542B\u4ED8\u6B3E";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5305\u542B\u793C\u8C8C\u7528\u8BED"] = 4] = "\u5305\u542B\u793C\u8C8C\u7528\u8BED";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5B57\u6570\u8FBE\u6807"] = 5] = "\u5B57\u6570\u8FBE\u6807";
                CustomerSubFunctionName[CustomerSubFunctionName["\u6838\u5BF9\u8BA2\u5355"] = 6] = "\u6838\u5BF9\u8BA2\u5355";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5907\u6CE8\u7C7B\u578B"] = 7] = "\u5907\u6CE8\u7C7B\u578B";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5907\u6CE8\u8BE6\u60C5"] = 8] = "\u5907\u6CE8\u8BE6\u60C5";
                CustomerSubFunctionName[CustomerSubFunctionName["\u53D6\u6D88\u8BA2\u5355\u5BA1\u6838"] = 9] = "\u53D6\u6D88\u8BA2\u5355\u5BA1\u6838";
                CustomerSubFunctionName[CustomerSubFunctionName["\u53D1\u8D27"] = 10] = "\u53D1\u8D27";
                CustomerSubFunctionName[CustomerSubFunctionName["\u65B0\u5730\u5740"] = 11] = "\u65B0\u5730\u5740";
                CustomerSubFunctionName[CustomerSubFunctionName["\u59D3\u540D"] = 12] = "\u59D3\u540D";
                CustomerSubFunctionName[CustomerSubFunctionName["\u7535\u8BDD"] = 13] = "\u7535\u8BDD";
                CustomerSubFunctionName[CustomerSubFunctionName["\u90AE\u7BB1"] = 14] = "\u90AE\u7BB1";
                CustomerSubFunctionName[CustomerSubFunctionName["\u53D1\u7968\u7C7B\u578B"] = 15] = "\u53D1\u7968\u7C7B\u578B";
                CustomerSubFunctionName[CustomerSubFunctionName["\u53D1\u7968\u62AC\u5934"] = 16] = "\u53D1\u7968\u62AC\u5934";
                CustomerSubFunctionName[CustomerSubFunctionName["\u4FEE\u6539\u5730\u5740"] = 17] = "\u4FEE\u6539\u5730\u5740";
                CustomerSubFunctionName[CustomerSubFunctionName["\u7533\u8BF7\u7C7B\u578B"] = 18] = "\u7533\u8BF7\u7C7B\u578B";
                CustomerSubFunctionName[CustomerSubFunctionName["\u7533\u8BF7\u5904\u7406"] = 19] = "\u7533\u8BF7\u5904\u7406";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5FEB\u9012\u516C\u53F8"] = 20] = "\u5FEB\u9012\u516C\u53F8";
                CustomerSubFunctionName[CustomerSubFunctionName["\u7269\u6D41\u5355\u53F7"] = 21] = "\u7269\u6D41\u5355\u53F7";
                CustomerSubFunctionName[CustomerSubFunctionName["\u7269\u6D41\u95EE\u9898"] = 22] = "\u7269\u6D41\u95EE\u9898";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5185\u90E8\u6838\u5B9E"] = 23] = "\u5185\u90E8\u6838\u5B9E";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5F02\u5E38\u7C7B\u578B"] = 24] = "\u5F02\u5E38\u7C7B\u578B";
                CustomerSubFunctionName[CustomerSubFunctionName["\u5F02\u5E38\u5904\u7406"] = 25] = "\u5F02\u5E38\u5904\u7406";
            })(CustomerSubFunctionName = commonenum.CustomerSubFunctionName || (commonenum.CustomerSubFunctionName = {}));
            /**
             * 新媒体营销模块功能
             */
            var NewMediaFunctionName;
            (function (NewMediaFunctionName) {
                NewMediaFunctionName[NewMediaFunctionName["\u77ED\u89C6\u9891\u5236\u4F5C\u4E0E\u53D1\u5E03"] = 1] = "\u77ED\u89C6\u9891\u5236\u4F5C\u4E0E\u53D1\u5E03";
                NewMediaFunctionName[NewMediaFunctionName["\u77ED\u89C6\u9891\u8425\u9500\u7B56\u5212"] = 2] = "\u77ED\u89C6\u9891\u8425\u9500\u7B56\u5212";
                NewMediaFunctionName[NewMediaFunctionName["\u77ED\u89C6\u9891\u8425\u9500\u6D3B\u52A8\u65B9\u6848"] = 3] = "\u77ED\u89C6\u9891\u8425\u9500\u6D3B\u52A8\u65B9\u6848";
            })(NewMediaFunctionName = commonenum.NewMediaFunctionName || (commonenum.NewMediaFunctionName = {}));
            /**
             * 新媒体营销模块子功能
             */
            var NewMediaSubFunctionName;
            (function (NewMediaSubFunctionName) {
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u5185\u5BB9\u8981\u7D20\u5B57\u6570"] = 1] = "\u5185\u5BB9\u8981\u7D20\u5B57\u6570";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u5185\u5BB9\u8981\u7D20\u5173\u952E\u8BCD"] = 2] = "\u5185\u5BB9\u8981\u7D20\u5173\u952E\u8BCD";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u5185\u5BB9\u8981\u7D20\u8FDD\u6CD5\u8FDD\u89C4\u5185\u5BB9"] = 3] = "\u5185\u5BB9\u8981\u7D20\u8FDD\u6CD5\u8FDD\u89C4\u5185\u5BB9";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u753B\u9762\u6BD4\u4F8B"] = 4] = "\u753B\u9762\u6BD4\u4F8B";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u89C6\u9891\u65F6\u957F"] = 5] = "\u89C6\u9891\u65F6\u957F";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u89C6\u9891\u5206\u8FA8\u7387"] = 6] = "\u89C6\u9891\u5206\u8FA8\u7387";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u5E73\u53F0\u9009\u62E9"] = 8] = "\u5E73\u53F0\u9009\u62E9";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u89C6\u9891\u7B80\u4ECB"] = 9] = "\u89C6\u9891\u7B80\u4ECB";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u5B9A\u65F6\u53D1\u5E03\u65F6\u95F4"] = 10] = "\u5B9A\u65F6\u53D1\u5E03\u65F6\u95F4";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u6027\u522B\u53EF\u89C6\u5316"] = 11] = "\u6027\u522B\u53EF\u89C6\u5316";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u5E74\u9F84\u53EF\u89C6\u5316"] = 12] = "\u5E74\u9F84\u53EF\u89C6\u5316";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u6D88\u8D39\u80FD\u529B\u53EF\u89C6\u5316"] = 13] = "\u6D88\u8D39\u80FD\u529B\u53EF\u89C6\u5316";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u6D88\u8D39\u5BF9\u8C61\u53EF\u89C6\u5316"] = 14] = "\u6D88\u8D39\u5BF9\u8C61\u53EF\u89C6\u5316";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u7528\u6237\u6027\u522B"] = 15] = "\u7528\u6237\u6027\u522B";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u7528\u6237\u5E74\u9F84"] = 16] = "\u7528\u6237\u5E74\u9F84";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u7528\u6237\u6D88\u8D39\u80FD\u529B"] = 17] = "\u7528\u6237\u6D88\u8D39\u80FD\u529B";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u8425\u9500\u4E3B\u9898\u786E\u8BA4"] = 18] = "\u8425\u9500\u4E3B\u9898\u786E\u8BA4";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u8425\u9500\u76EE\u6807\u786E\u8BA4"] = 19] = "\u8425\u9500\u76EE\u6807\u786E\u8BA4";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u5185\u5BB9\u5F62\u5F0F\u9009\u62E9"] = 20] = "\u5185\u5BB9\u5F62\u5F0F\u9009\u62E9";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u514D\u8D39\u63A8\u5E7F\u6E20\u9053"] = 21] = "\u514D\u8D39\u63A8\u5E7F\u6E20\u9053";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u4ED8\u8D39\u63A8\u5E7F\u6E20\u9053"] = 22] = "\u4ED8\u8D39\u63A8\u5E7F\u6E20\u9053";
                NewMediaSubFunctionName[NewMediaSubFunctionName["PPT\u6A21\u677F\u4E0B\u8F7D"] = 23] = "PPT\u6A21\u677F\u4E0B\u8F7D";
                NewMediaSubFunctionName[NewMediaSubFunctionName["\u56FE\u7247\u5BFC\u51FA"] = 24] = "\u56FE\u7247\u5BFC\u51FA";
            })(NewMediaSubFunctionName = commonenum.NewMediaSubFunctionName || (commonenum.NewMediaSubFunctionName = {}));
            /**
             * 直播营销功能
             */
            var LiveCastFunctionName;
            (function (LiveCastFunctionName) {
                LiveCastFunctionName[LiveCastFunctionName["\u76F4\u64AD\u7B56\u5212"] = 1] = "\u76F4\u64AD\u7B56\u5212";
                LiveCastFunctionName[LiveCastFunctionName["\u76F4\u64AD\u6267\u884C"] = 2] = "\u76F4\u64AD\u6267\u884C";
                LiveCastFunctionName[LiveCastFunctionName["\u76F4\u64AD\u8FD0\u7EF4"] = 3] = "\u76F4\u64AD\u8FD0\u7EF4";
            })(LiveCastFunctionName = commonenum.LiveCastFunctionName || (commonenum.LiveCastFunctionName = {}));
            /**
             * 直播营销子功能
             */
            var LiveCastSubFunctionName;
            (function (LiveCastSubFunctionName) {
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u76F4\u64AD\u6D41\u7A0B\u7B56\u5212"] = 1] = "\u76F4\u64AD\u6D41\u7A0B\u7B56\u5212";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u5355\u54C1\u811A\u672C\u7B56\u5212"] = 2] = "\u5355\u54C1\u811A\u672C\u7B56\u5212";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u5B9D\u8D1D\u63A8\u9001"] = 3] = "\u5B9D\u8D1D\u63A8\u9001";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u4F18\u60E0\u5238\u63A8\u9001"] = 4] = "\u4F18\u60E0\u5238\u63A8\u9001";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u62BD\u5956\u63A8\u9001"] = 5] = "\u62BD\u5956\u63A8\u9001";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u79D2\u6740\u63A8\u9001"] = 6] = "\u79D2\u6740\u63A8\u9001";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u5C4F\u853D\u7BA1\u7406"] = 7] = "\u5C4F\u853D\u7BA1\u7406";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u5F39\u5E55\u56DE\u7B54"] = 8] = "\u5F39\u5E55\u56DE\u7B54";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u60C5\u666F\u5904\u7406"] = 9] = "\u60C5\u666F\u5904\u7406";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u8BA2\u5355\u5904\u7406"] = 10] = "\u8BA2\u5355\u5904\u7406";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u5F39\u5E55\u7C89\u4E1D\u6570\u636E"] = 11] = "\u5F39\u5E55\u7C89\u4E1D\u6570\u636E";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u5F39\u5E55\u8BCD\u4E91"] = 12] = "\u5F39\u5E55\u8BCD\u4E91";
                LiveCastSubFunctionName[LiveCastSubFunctionName["\u5F39\u5E55\u5546\u54C1\u9700\u6C42\u6E05\u5355"] = 13] = "\u5F39\u5E55\u5546\u54C1\u9700\u6C42\u6E05\u5355";
            })(LiveCastSubFunctionName = commonenum.LiveCastSubFunctionName || (commonenum.LiveCastSubFunctionName = {}));
            /**
             * 功能
             */
            var StorePlanFunctionName;
            (function (StorePlanFunctionName) {
                StorePlanFunctionName[StorePlanFunctionName["\u7F51\u5E97\u57FA\u672C\u60C5\u51B5\u63CF\u8FF0"] = 1] = "\u7F51\u5E97\u57FA\u672C\u60C5\u51B5\u63CF\u8FF0";
                StorePlanFunctionName[StorePlanFunctionName["\u8D44\u91D1\u57FA\u7840\u89C4\u5212"] = 2] = "\u8D44\u91D1\u57FA\u7840\u89C4\u5212";
                StorePlanFunctionName[StorePlanFunctionName["\u5E02\u573ASWOT\u5206\u6790"] = 3] = "\u5E02\u573ASWOT\u5206\u6790";
                StorePlanFunctionName[StorePlanFunctionName["\u7ADE\u54C1\u5206\u6790"] = 4] = "\u7ADE\u54C1\u5206\u6790";
                StorePlanFunctionName[StorePlanFunctionName["\u76EE\u6807\u4EBA\u7FA4\u5206\u6790"] = 5] = "\u76EE\u6807\u4EBA\u7FA4\u5206\u6790";
                StorePlanFunctionName[StorePlanFunctionName["\u5E02\u573A\u6F5C\u529B\u5206\u6790"] = 6] = "\u5E02\u573A\u6F5C\u529B\u5206\u6790";
                StorePlanFunctionName[StorePlanFunctionName["\u5546\u54C1\u5B9A\u4EF7"] = 7] = "\u5546\u54C1\u5B9A\u4EF7";
                StorePlanFunctionName[StorePlanFunctionName["\u4FC3\u9500\u5229\u76CA\u70B9\u8BBE\u8BA1"] = 8] = "\u4FC3\u9500\u5229\u76CA\u70B9\u8BBE\u8BA1";
                StorePlanFunctionName[StorePlanFunctionName["\u63A8\u5E7F\u7B56\u7565\u8BBE\u8BA1"] = 9] = "\u63A8\u5E7F\u7B56\u7565\u8BBE\u8BA1";
                StorePlanFunctionName[StorePlanFunctionName["\u6CD5\u5F8B\u6CD5\u89C4\u4FDD\u969C"] = 10] = "\u6CD5\u5F8B\u6CD5\u89C4\u4FDD\u969C";
                StorePlanFunctionName[StorePlanFunctionName["\u8D39\u7528\u9884\u7B97"] = 11] = "\u8D39\u7528\u9884\u7B97";
                StorePlanFunctionName[StorePlanFunctionName["PPT\u4E0A\u4F20"] = 12] = "PPT\u4E0A\u4F20";
            })(StorePlanFunctionName = commonenum.StorePlanFunctionName || (commonenum.StorePlanFunctionName = {}));
            /**
             * 子功能
             */
            var StorePlanSubFunctionName;
            (function (StorePlanSubFunctionName) {
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7F51\u5E97\u540D\u79F0"] = 1] = "\u7F51\u5E97\u540D\u79F0";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7F51\u5E97\u7ECF\u8425\u7C7B\u76EE"] = 2] = "\u7F51\u5E97\u7ECF\u8425\u7C7B\u76EE";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7F51\u5E97\u7C7B\u522B"] = 3] = "\u7F51\u5E97\u7C7B\u522B";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7F51\u5E97\u4E3B\u8425\u5546\u54C1"] = 4] = "\u7F51\u5E97\u4E3B\u8425\u5546\u54C1";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u91C7\u8D2D\u9884\u7B97\u8D39\u7528"] = 5] = "\u91C7\u8D2D\u9884\u7B97\u8D39\u7528";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u63A8\u5E7F\u9884\u7B97\u8D39\u7528"] = 6] = "\u63A8\u5E7F\u9884\u7B97\u8D39\u7528";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u5176\u4ED6\u9884\u7B97\u8D39\u7528"] = 7] = "\u5176\u4ED6\u9884\u7B97\u8D39\u7528";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u8D39\u7528\u603B\u8BA1"] = 8] = "\u8D39\u7528\u603B\u8BA1";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u5E02\u573ASWOT\u5206\u6790"] = 9] = "\u5E02\u573ASWOT\u5206\u6790";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7ADE\u54C1\u5206\u6790"] = 10] = "\u7ADE\u54C1\u5206\u6790";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u76EE\u6807\u4EBA\u7FA4\u5206\u6790"] = 11] = "\u76EE\u6807\u4EBA\u7FA4\u5206\u6790";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u5E02\u573A\u6F5C\u529B\u5206\u6790"] = 12] = "\u5E02\u573A\u6F5C\u529B\u5206\u6790";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u5546\u54C1\u6210\u672C"] = 13] = "\u5546\u54C1\u6210\u672C";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u5546\u54C1\u5B9A\u4EF7\u65B9\u6CD5\u53CA\u4EF7\u683C\u533A\u95F4"] = 14] = "\u5546\u54C1\u5B9A\u4EF7\u65B9\u6CD5\u53CA\u4EF7\u683C\u533A\u95F4";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u5546\u54C1\u5356\u70B9"] = 15] = "\u5546\u54C1\u5356\u70B9";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u5229\u76CA\u70B9\u8BBE\u7F6E"] = 16] = "\u5229\u76CA\u70B9\u8BBE\u7F6E";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u63A8\u5E7F\u76EE\u6807"] = 17] = "\u63A8\u5E7F\u76EE\u6807";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7AD9\u5185\u514D\u8D39\u63A8\u5E7F"] = 18] = "\u7AD9\u5185\u514D\u8D39\u63A8\u5E7F";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7AD9\u5185\u4ED8\u8D39\u63A8\u5E7F"] = 19] = "\u7AD9\u5185\u4ED8\u8D39\u63A8\u5E7F";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7AD9\u5916\u514D\u8D39\u63A8\u5E7F"] = 20] = "\u7AD9\u5916\u514D\u8D39\u63A8\u5E7F";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7AD9\u5916\u4ED8\u8D39\u63A8\u5E7F"] = 21] = "\u7AD9\u5916\u4ED8\u8D39\u63A8\u5E7F";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7AD9\u5185\u5916\u4ED8\u8D39\u63A8\u5E7F\u6295\u5165\u9884\u7B97\u548C"] = 22] = "\u7AD9\u5185\u5916\u4ED8\u8D39\u63A8\u5E7F\u6295\u5165\u9884\u7B97\u548C";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u6CD5\u5F8B\u6CD5\u89C4\u4FDD\u969C"] = 23] = "\u6CD5\u5F8B\u6CD5\u89C4\u4FDD\u969C";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u91C7\u8D2D\u9884\u7B97\u5177\u4F53\u8D39\u7528\u9879\u76EE\u9884\u7B97\u4E4B\u548C"] = 24] = "\u91C7\u8D2D\u9884\u7B97\u5177\u4F53\u8D39\u7528\u9879\u76EE\u9884\u7B97\u4E4B\u548C";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u7F51\u5E97\u9884\u7B97\u5177\u4F53\u8D39\u7528\u9879\u76EE\u9884\u7B97\u4E4B\u548C"] = 25] = "\u7F51\u5E97\u9884\u7B97\u5177\u4F53\u8D39\u7528\u9879\u76EE\u9884\u7B97\u4E4B\u548C";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u63A8\u5E7F\u9884\u7B97\u5177\u4F53\u8D39\u7528\u9879\u76EE\u9884\u7B97\u4E4B\u548C"] = 26] = "\u63A8\u5E7F\u9884\u7B97\u5177\u4F53\u8D39\u7528\u9879\u76EE\u9884\u7B97\u4E4B\u548C";
                StorePlanSubFunctionName[StorePlanSubFunctionName["\u6DFB\u52A0\u5176\u4ED6\u9879\u76EE\u8D39\u7528\u9884\u7B97"] = 27] = "\u6DFB\u52A0\u5176\u4ED6\u9879\u76EE\u8D39\u7528\u9884\u7B97";
                StorePlanSubFunctionName[StorePlanSubFunctionName["PPT\u683C\u5F0F"] = 28] = "PPT\u683C\u5F0F";
                StorePlanSubFunctionName[StorePlanSubFunctionName["PPT\u547D\u540D"] = 29] = "PPT\u547D\u540D";
            })(StorePlanSubFunctionName = commonenum.StorePlanSubFunctionName || (commonenum.StorePlanSubFunctionName = {}));
            /**
             * 功能
             */
            var VideoPlanFunctionName;
            (function (VideoPlanFunctionName) {
                VideoPlanFunctionName[VideoPlanFunctionName["\u5185\u5BB9\u7B56\u5212"] = 1] = "\u5185\u5BB9\u7B56\u5212";
                VideoPlanFunctionName[VideoPlanFunctionName["\u77ED\u89C6\u9891\u5236\u4F5C"] = 2] = "\u77ED\u89C6\u9891\u5236\u4F5C";
                VideoPlanFunctionName[VideoPlanFunctionName["\u77ED\u89C6\u9891\u53D1\u5E03"] = 3] = "\u77ED\u89C6\u9891\u53D1\u5E03";
                VideoPlanFunctionName[VideoPlanFunctionName["\u6548\u679C\u5206\u6790"] = 4] = "\u6548\u679C\u5206\u6790";
            })(VideoPlanFunctionName = commonenum.VideoPlanFunctionName || (commonenum.VideoPlanFunctionName = {}));
            /**
             * 子功能
             */
            var VideoPlanSubFunctionName;
            (function (VideoPlanSubFunctionName) {
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u62CD\u6444\u5BF9\u8C61"] = 1] = "\u62CD\u6444\u5BF9\u8C61";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u89C6\u9891\u9053\u5177"] = 2] = "\u89C6\u9891\u9053\u5177";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u4EBA\u7269\u5206\u5DE5"] = 3] = "\u4EBA\u7269\u5206\u5DE5";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u811A\u672C\u5927\u7EB2\u6570\u91CF"] = 4] = "\u811A\u672C\u5927\u7EB2\u6570\u91CF";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u811A\u672C\u5927\u7EB2\u5185\u5BB9\u4E3B\u9898"] = 5] = "\u811A\u672C\u5927\u7EB2\u5185\u5BB9\u4E3B\u9898";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u811A\u672C\u5927\u7EB2\u8BE6\u7EC6\u5185\u5BB9"] = 6] = "\u811A\u672C\u5927\u7EB2\u8BE6\u7EC6\u5185\u5BB9";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u4F5C\u54C1\u63CF\u8FF0"] = 7] = "\u4F5C\u54C1\u63CF\u8FF0";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u6587\u6848\u5185\u5BB9"] = 8] = "\u6587\u6848\u5185\u5BB9";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u53D1\u5E03\u65F6\u95F4"] = 9] = "\u53D1\u5E03\u65F6\u95F4";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u53D1\u5E03\u5E73\u53F0"] = 10] = "\u53D1\u5E03\u5E73\u53F0";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u64AD\u653E\u6570\u636E"] = 11] = "\u64AD\u653E\u6570\u636E";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u6D41\u91CF\u6570\u636E"] = 12] = "\u6D41\u91CF\u6570\u636E";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u4E92\u52A8\u6570\u636E"] = 13] = "\u4E92\u52A8\u6570\u636E";
                VideoPlanSubFunctionName[VideoPlanSubFunctionName["\u8F6C\u5316\u6570\u636E"] = 14] = "\u8F6C\u5316\u6570\u636E";
            })(VideoPlanSubFunctionName = commonenum.VideoPlanSubFunctionName || (commonenum.VideoPlanSubFunctionName = {}));
            /**
           * 功能
           */
            var RuralFunctionName;
            (function (RuralFunctionName) {
                RuralFunctionName[RuralFunctionName["\u519C\u4EA7\u54C1\u9009\u54C1"] = 1] = "\u519C\u4EA7\u54C1\u9009\u54C1";
                RuralFunctionName[RuralFunctionName["\u519C\u4EA7\u54C1\u5E97\u94FA\u8FD0\u8425"] = 2] = "\u519C\u4EA7\u54C1\u5E97\u94FA\u8FD0\u8425";
                RuralFunctionName[RuralFunctionName["\u519C\u4EA7\u54C1\u65B0\u5A92\u4F53\u8FD0\u8425"] = 3] = "\u519C\u4EA7\u54C1\u65B0\u5A92\u4F53\u8FD0\u8425";
            })(RuralFunctionName = commonenum.RuralFunctionName || (commonenum.RuralFunctionName = {}));
            /**
             * 子功能
             */
            var RuralSubFunctionName;
            (function (RuralSubFunctionName) {
                RuralSubFunctionName[RuralSubFunctionName["\u519C\u4EA7\u54C1\u9009\u54C1"] = 1] = "\u519C\u4EA7\u54C1\u9009\u54C1";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u8425\u7C7B\u76EE"] = 2] = "\u4E3B\u8425\u7C7B\u76EE";
                RuralSubFunctionName[RuralSubFunctionName["\u5E97\u94FAlogo"] = 3] = "\u5E97\u94FAlogo";
                RuralSubFunctionName[RuralSubFunctionName["\u5E97\u94FA\u80CC\u666F\u56FE"] = 4] = "\u5E97\u94FA\u80CC\u666F\u56FE";
                RuralSubFunctionName[RuralSubFunctionName["\u5934\u90E8\u7EC4\u4EF6"] = 5] = "\u5934\u90E8\u7EC4\u4EF6";
                RuralSubFunctionName[RuralSubFunctionName["\u5E97\u94FA\u6D77\u62A5"] = 6] = "\u5E97\u94FA\u6D77\u62A5";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1"] = 7] = "\u4E3B\u63A8\u5546\u54C1";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1\u6D77\u62A5"] = 8] = "\u4E3B\u63A8\u5546\u54C1\u6D77\u62A5";
                RuralSubFunctionName[RuralSubFunctionName["\u6D3B\u52A8\u6D77\u62A5"] = 9] = "\u6D3B\u52A8\u6D77\u62A5";
                RuralSubFunctionName[RuralSubFunctionName["\u70ED\u5356\u5546\u54C1"] = 10] = "\u70ED\u5356\u5546\u54C1";
                RuralSubFunctionName[RuralSubFunctionName["\u5356\u5BB6\u627F\u8BFA"] = 11] = "\u5356\u5BB6\u627F\u8BFA";
                RuralSubFunctionName[RuralSubFunctionName["\u5206\u7C7B\u6570"] = 12] = "\u5206\u7C7B\u6570";
                RuralSubFunctionName[RuralSubFunctionName["\u5B50\u5206\u7C7B\u6570"] = 13] = "\u5B50\u5206\u7C7B\u6570";
                RuralSubFunctionName[RuralSubFunctionName["\u53D1\u5E03\u5546\u54C1\u6570\u91CF"] = 14] = "\u53D1\u5E03\u5546\u54C1\u6570\u91CF";
                RuralSubFunctionName[RuralSubFunctionName["\u4E0A\u67B6\u72B6\u6001\u7684\u5546\u54C1\u6570\u91CF"] = 15] = "\u4E0A\u67B6\u72B6\u6001\u7684\u5546\u54C1\u6570\u91CF";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1\u6807\u9898"] = 16] = "\u4E3B\u63A8\u5546\u54C1\u6807\u9898";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1\u5546\u54C1\u8BE6\u60C5\u56FE\u6570\u91CF"] = 17] = "\u4E3B\u63A8\u5546\u54C1\u5546\u54C1\u8BE6\u60C5\u56FE\u6570\u91CF";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1\u5546\u54C1\u8BE6\u60C5\u56FE\u5C3A\u5BF8"] = 18] = "\u4E3B\u63A8\u5546\u54C1\u5546\u54C1\u8BE6\u60C5\u56FE\u5C3A\u5BF8";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1\u89C4\u683C"] = 19] = "\u4E3B\u63A8\u5546\u54C1\u89C4\u683C";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1\u6EAF\u6E90\u4FE1\u606F"] = 20] = "\u4E3B\u63A8\u5546\u54C1\u6EAF\u6E90\u4FE1\u606F";
                RuralSubFunctionName[RuralSubFunctionName["\u4E3B\u63A8\u5546\u54C1\u627F\u8BFA\u9001\u8FBE\u65F6\u95F4"] = 21] = "\u4E3B\u63A8\u5546\u54C1\u627F\u8BFA\u9001\u8FBE\u65F6\u95F4";
                RuralSubFunctionName[RuralSubFunctionName["\u57FA\u7840\u4FC3\u9500\u79CD\u7C7B"] = 22] = "\u57FA\u7840\u4FC3\u9500\u79CD\u7C7B";
                RuralSubFunctionName[RuralSubFunctionName["\u521B\u610F\u8425\u9500"] = 23] = "\u521B\u610F\u8425\u9500";
                RuralSubFunctionName[RuralSubFunctionName["\u76F4\u64AD\u6570\u91CF"] = 24] = "\u76F4\u64AD\u6570\u91CF";
                RuralSubFunctionName[RuralSubFunctionName["\u53D1\u8D27\u8BA2\u5355\u6570\u91CF"] = 25] = "\u53D1\u8D27\u8BA2\u5355\u6570\u91CF";
                RuralSubFunctionName[RuralSubFunctionName["\u9644\u8FD1\u4ED3\u5E93\u67E5\u8BE2"] = 26] = "\u9644\u8FD1\u4ED3\u5E93\u67E5\u8BE2";
                RuralSubFunctionName[RuralSubFunctionName["\u53D1\u8D27\u4ED3\u9009\u62E9"] = 27] = "\u53D1\u8D27\u4ED3\u9009\u62E9";
                RuralSubFunctionName[RuralSubFunctionName["\u7269\u6D41\u8BBE\u7F6E"] = 28] = "\u7269\u6D41\u8BBE\u7F6E";
                RuralSubFunctionName[RuralSubFunctionName["\u7279\u6B8A\u8981\u6C42"] = 29] = "\u7279\u6B8A\u8981\u6C42";
                RuralSubFunctionName[RuralSubFunctionName["\u552E\u540E\u8BA2\u5355\u6570\u91CF"] = 30] = "\u552E\u540E\u8BA2\u5355\u6570\u91CF";
                RuralSubFunctionName[RuralSubFunctionName["\u7533\u8BF7\u5BA1\u6838"] = 31] = "\u7533\u8BF7\u5BA1\u6838";
                RuralSubFunctionName[RuralSubFunctionName["\u5904\u7406\u7ED3\u679C"] = 32] = "\u5904\u7406\u7ED3\u679C";
                RuralSubFunctionName[RuralSubFunctionName["\u552E\u540E\u7559\u8A00"] = 33] = "\u552E\u540E\u7559\u8A00";
                RuralSubFunctionName[RuralSubFunctionName["\u4FE1\u606F\u5F15\u7528"] = 34] = "\u4FE1\u606F\u5F15\u7528";
                RuralSubFunctionName[RuralSubFunctionName["\u6570\u636E\u4E2D\u5FC3"] = 35] = "\u6570\u636E\u4E2D\u5FC3";
                RuralSubFunctionName[RuralSubFunctionName["\u6570\u91CF"] = 36] = "\u6570\u91CF";
            })(RuralSubFunctionName = commonenum.RuralSubFunctionName || (commonenum.RuralSubFunctionName = {}));
            /**
            * 功能
            */
            var CrossStoreFunctionName;
            (function (CrossStoreFunctionName) {
                CrossStoreFunctionName[CrossStoreFunctionName["\u5E97\u94FA\u9009\u54C1"] = 1] = "\u5E97\u94FA\u9009\u54C1";
                CrossStoreFunctionName[CrossStoreFunctionName["\u5E97\u94FA\u8BBE\u7F6E"] = 2] = "\u5E97\u94FA\u8BBE\u7F6E";
                CrossStoreFunctionName[CrossStoreFunctionName["\u5546\u54C1\u53D1\u5E03"] = 3] = "\u5546\u54C1\u53D1\u5E03";
                CrossStoreFunctionName[CrossStoreFunctionName["\u5546\u54C1\u7EF4\u62A4"] = 4] = "\u5546\u54C1\u7EF4\u62A4";
                CrossStoreFunctionName[CrossStoreFunctionName["\u8425\u9500\u7BA1\u7406"] = 5] = "\u8425\u9500\u7BA1\u7406";
                CrossStoreFunctionName[CrossStoreFunctionName["\u8BA2\u5355\u7BA1\u7406"] = 6] = "\u8BA2\u5355\u7BA1\u7406";
                CrossStoreFunctionName[CrossStoreFunctionName["\u8BC4\u4EF7\u7BA1\u7406"] = 7] = "\u8BC4\u4EF7\u7BA1\u7406";
            })(CrossStoreFunctionName = commonenum.CrossStoreFunctionName || (commonenum.CrossStoreFunctionName = {}));
            /**
             * 子功能
             */
            var CrossStoreSubFunctionName;
            (function (CrossStoreSubFunctionName) {
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u641C\u7D22\u70ED\u5EA6\u5206\u6790"] = 1] = "\u641C\u7D22\u70ED\u5EA6\u5206\u6790";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u9500\u552E\u5E02\u573A\u5206\u6790"] = 2] = "\u9500\u552E\u5E02\u573A\u5206\u6790";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u9009\u54C1\u7ED3\u679C"] = 3] = "\u9009\u54C1\u7ED3\u679C";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5E97\u94FA\u540D\u79F0"] = 4] = "\u5E97\u94FA\u540D\u79F0";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5E97\u94FAlogo"] = 5] = "\u5E97\u94FAlogo";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5E97\u94FA\u7C7B\u76EE"] = 6] = "\u5E97\u94FA\u7C7B\u76EE";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5E97\u62DB"] = 7] = "\u5E97\u62DB";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5BFC\u822A"] = 8] = "\u5BFC\u822A";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u6A21\u5757"] = 9] = "\u6A21\u5757";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5546\u54C1\u7C7B\u76EE"] = 10] = "\u5546\u54C1\u7C7B\u76EE";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5546\u54C1\u6807\u9898"] = 11] = "\u5546\u54C1\u6807\u9898";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u4E3B\u56FE\u89C6\u9891"] = 12] = "\u4E3B\u56FE\u89C6\u9891";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5546\u54C1\u4E3B\u56FE"] = 13] = "\u5546\u54C1\u4E3B\u56FE";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5546\u54C1\u5C5E\u6027"] = 14] = "\u5546\u54C1\u5C5E\u6027";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5546\u54C1\u89C4\u683C"] = 15] = "\u5546\u54C1\u89C4\u683C";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u4EF7\u683C\u53CA\u5E93\u5B58"] = 16] = "\u4EF7\u683C\u53CA\u5E93\u5B58";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u53D1\u8D27\u65B9\u5F0F"] = 17] = "\u53D1\u8D27\u65B9\u5F0F";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u8FD0\u8F93\u65B9\u5F0F"] = 18] = "\u8FD0\u8F93\u65B9\u5F0F";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u90AE\u8D39"] = 19] = "\u90AE\u8D39";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5220\u9664"] = 20] = "\u5220\u9664";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u4FEE\u6539\u4EF7\u683C"] = 21] = "\u4FEE\u6539\u4EF7\u683C";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u4FEE\u6539\u5E93\u5B58"] = 22] = "\u4FEE\u6539\u5E93\u5B58";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u4E0A\u67B6"] = 23] = "\u4E0A\u67B6";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5E73\u53F0\u6D3B\u52A8"] = 24] = "\u5E73\u53F0\u6D3B\u52A8";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5E97\u94FA\u6D3B\u52A8\u6570\u91CF"] = 25] = "\u5E97\u94FA\u6D3B\u52A8\u6570\u91CF";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5E97\u94FA\u6D3B\u52A8\u79CD\u7C7B"] = 26] = "\u5E97\u94FA\u6D3B\u52A8\u79CD\u7C7B";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u4ED8\u8D39\u5E7F\u544A\u8425\u9500"] = 27] = "\u4ED8\u8D39\u5E7F\u544A\u8425\u9500";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u7535\u5B50\u90AE\u4EF6\u8425\u9500"] = 28] = "\u7535\u5B50\u90AE\u4EF6\u8425\u9500";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u641C\u7D22\u5F15\u64CE\u8425\u9500"] = 29] = "\u641C\u7D22\u5F15\u64CE\u8425\u9500";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u793E\u4EA4\u5A92\u4F53\u8425\u9500"] = 30] = "\u793E\u4EA4\u5A92\u4F53\u8425\u9500";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u8BA2\u5355\u7BA1\u7406"] = 31] = "\u8BA2\u5355\u7BA1\u7406";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["Feedback\u56DE\u590D"] = 32] = "Feedback\u56DE\u590D";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u597D\u8BC4\u6700\u591A\u7684\u5546\u54C1"] = 33] = "\u597D\u8BC4\u6700\u591A\u7684\u5546\u54C1";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u597D\u8BC4\u539F\u56E0"] = 34] = "\u597D\u8BC4\u539F\u56E0";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5DEE\u8BC4\u6700\u591A\u7684\u5546\u54C1"] = 35] = "\u5DEE\u8BC4\u6700\u591A\u7684\u5546\u54C1";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5DEE\u8BC4\u539F\u56E0"] = 36] = "\u5DEE\u8BC4\u539F\u56E0";
                CrossStoreSubFunctionName[CrossStoreSubFunctionName["\u5546\u54C1\u672A\u6765\u6539\u8FDB\u5EFA\u8BAE"] = 37] = "\u5546\u54C1\u672A\u6765\u6539\u8FDB\u5EFA\u8BAE";
            })(CrossStoreSubFunctionName = commonenum.CrossStoreSubFunctionName || (commonenum.CrossStoreSubFunctionName = {}));
            /**
            * 功能
            */
            var LogisticFunctionName;
            (function (LogisticFunctionName) {
                LogisticFunctionName[LogisticFunctionName["\u4ED3\u5E93\u7BA1\u7406\u7CFB\u7EDF"] = 1] = "\u4ED3\u5E93\u7BA1\u7406\u7CFB\u7EDF";
                LogisticFunctionName[LogisticFunctionName["\u8BA2\u5355\u7BA1\u7406\u7CFB\u7EDF"] = 2] = "\u8BA2\u5355\u7BA1\u7406\u7CFB\u7EDF";
                LogisticFunctionName[LogisticFunctionName["\u5FEB\u9012\u7BA1\u7406\u7CFB\u7EDF"] = 3] = "\u5FEB\u9012\u7BA1\u7406\u7CFB\u7EDF";
            })(LogisticFunctionName = commonenum.LogisticFunctionName || (commonenum.LogisticFunctionName = {}));
            /**
             * 子功能
             */
            var LogisticSubFunctionName;
            (function (LogisticSubFunctionName) {
                LogisticSubFunctionName[LogisticSubFunctionName["\u8BBE\u5907\u7BA1\u7406"] = 1] = "\u8BBE\u5907\u7BA1\u7406";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5165\u5E93\u5355\u5BA1\u6838"] = 2] = "\u5165\u5E93\u5355\u5BA1\u6838";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5E93\u5B58\u89C4\u5212"] = 3] = "\u5E93\u5B58\u89C4\u5212";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5E93\u5B58\u5546\u54C1\u5206\u7C7B"] = 4] = "\u5E93\u5B58\u5546\u54C1\u5206\u7C7B";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5E93\u4F4D\u89C4\u5212"] = 5] = "\u5E93\u4F4D\u89C4\u5212";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5E93\u5B58\u9884\u8B66"] = 6] = "\u5E93\u5B58\u9884\u8B66";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5408\u4F5C\u7269\u6D41\u7BA1\u7406"] = 7] = "\u5408\u4F5C\u7269\u6D41\u7BA1\u7406";
                LogisticSubFunctionName[LogisticSubFunctionName["\u53D1\u8D27\u7269\u6D41\u7BA1\u7406"] = 8] = "\u53D1\u8D27\u7269\u6D41\u7BA1\u7406";
                LogisticSubFunctionName[LogisticSubFunctionName["\u9006\u5411\u7269\u6D41\u7BA1\u7406"] = 9] = "\u9006\u5411\u7269\u6D41\u7BA1\u7406";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5FEB\u9012\u53D6\u4EF6"] = 10] = "\u5FEB\u9012\u53D6\u4EF6";
                LogisticSubFunctionName[LogisticSubFunctionName["\u5FEB\u9012\u96C6\u6563"] = 11] = "\u5FEB\u9012\u96C6\u6563";
                LogisticSubFunctionName[LogisticSubFunctionName["\u8FD0\u8F93\u89C4\u5212"] = 12] = "\u8FD0\u8F93\u89C4\u5212";
            })(LogisticSubFunctionName = commonenum.LogisticSubFunctionName || (commonenum.LogisticSubFunctionName = {}));
            /// <summary>
            /// 功能
            /// </summary>
            var SalesFunctionName;
            (function (SalesFunctionName) {
                SalesFunctionName[SalesFunctionName["\u76F4\u64AD\u8425\u9500\u65B9\u6848"] = 1] = "\u76F4\u64AD\u8425\u9500\u65B9\u6848";
                SalesFunctionName[SalesFunctionName["\u8425\u9500\u6D3B\u52A8\u7B56\u5212"] = 2] = "\u8425\u9500\u6D3B\u52A8\u7B56\u5212";
                SalesFunctionName[SalesFunctionName["\u76F4\u64AD\u5F55\u5236\u6267\u884C"] = 3] = "\u76F4\u64AD\u5F55\u5236\u6267\u884C";
            })(SalesFunctionName = commonenum.SalesFunctionName || (commonenum.SalesFunctionName = {}));
            /// <summary>
            /// 子功能
            /// </summary>
            var SalesSubFunctionName;
            (function (SalesSubFunctionName) {
                SalesSubFunctionName[SalesSubFunctionName["\u76F4\u64AD\u5F00\u573A\u7B56\u5212"] = 1] = "\u76F4\u64AD\u5F00\u573A\u7B56\u5212";
                SalesSubFunctionName[SalesSubFunctionName["\u5546\u54C1\u8BB2\u89E3\u6A21\u5757"] = 2] = "\u5546\u54C1\u8BB2\u89E3\u6A21\u5757";
                SalesSubFunctionName[SalesSubFunctionName["\u5546\u54C1\u8BB2\u89E3\u5173\u952E\u8BCD"] = 3] = "\u5546\u54C1\u8BB2\u89E3\u5173\u952E\u8BCD";
                SalesSubFunctionName[SalesSubFunctionName["\u76F4\u64AD\u7ED3\u5C3E\u7B56\u5212"] = 4] = "\u76F4\u64AD\u7ED3\u5C3E\u7B56\u5212";
                SalesSubFunctionName[SalesSubFunctionName["\u8425\u9500\u6D3B\u52A8"] = 5] = "\u8425\u9500\u6D3B\u52A8";
                SalesSubFunctionName[SalesSubFunctionName["\u5546\u54C1\u63A8\u9001"] = 6] = "\u5546\u54C1\u63A8\u9001";
                SalesSubFunctionName[SalesSubFunctionName["\u6D3B\u52A8\u63A8\u9001"] = 7] = "\u6D3B\u52A8\u63A8\u9001";
                SalesSubFunctionName[SalesSubFunctionName["\u5F39\u5E55\u56DE\u7B54"] = 8] = "\u5F39\u5E55\u56DE\u7B54";
                SalesSubFunctionName[SalesSubFunctionName["\u8BA2\u5355\u5904\u7406"] = 9] = "\u8BA2\u5355\u5904\u7406";
            })(SalesSubFunctionName = commonenum.SalesSubFunctionName || (commonenum.SalesSubFunctionName = {}));
            /**
             * 文件类型
             */
            var FileType;
            (function (FileType) {
                FileType[FileType["pdf"] = 1] = "pdf";
                FileType[FileType["ppt"] = 2] = "ppt";
                FileType[FileType["pptx"] = 3] = "pptx";
                FileType[FileType["doc"] = 4] = "doc";
                FileType[FileType["docx"] = 5] = "docx";
                FileType[FileType["rar"] = 6] = "rar";
                FileType[FileType["zip"] = 7] = "zip";
                FileType[FileType["xls"] = 8] = "xls";
                FileType[FileType["xlsx"] = 9] = "xlsx";
            })(FileType = commonenum.FileType || (commonenum.FileType = {}));
            /**
             * 促销活动类别
             */
            var PromotionType;
            (function (PromotionType) {
                PromotionType[PromotionType["\u4F18\u60E0\u5238"] = 1] = "\u4F18\u60E0\u5238";
                PromotionType[PromotionType["\u9650\u65F6\u6298\u6263"] = 2] = "\u9650\u65F6\u6298\u6263";
                PromotionType[PromotionType["\u6EE1\u51CF"] = 3] = "\u6EE1\u51CF";
            })(PromotionType = commonenum.PromotionType || (commonenum.PromotionType = {}));
            /**
             * 展示策略
             */
            var ShowStrategy;
            (function (ShowStrategy) {
                ShowStrategy[ShowStrategy["\u4E3B\u8981\u5356\u70B9"] = 1] = "\u4E3B\u8981\u5356\u70B9";
                ShowStrategy[ShowStrategy["\u5546\u54C1\u7EC6\u8282"] = 2] = "\u5546\u54C1\u7EC6\u8282";
                ShowStrategy[ShowStrategy["\u4F7F\u7528\u573A\u666F"] = 3] = "\u4F7F\u7528\u573A\u666F";
                ShowStrategy[ShowStrategy["\u4F18\u52A3\u5BF9\u6BD4"] = 4] = "\u4F18\u52A3\u5BF9\u6BD4";
                ShowStrategy[ShowStrategy["\u54C1\u724C\u6545\u4E8B"] = 5] = "\u54C1\u724C\u6545\u4E8B";
                ShowStrategy[ShowStrategy["\u7528\u6237\u53E3\u7891"] = 6] = "\u7528\u6237\u53E3\u7891";
                ShowStrategy[ShowStrategy["\u89C4\u683C\u5C3A\u5BF8"] = 7] = "\u89C4\u683C\u5C3A\u5BF8";
            })(ShowStrategy = commonenum.ShowStrategy || (commonenum.ShowStrategy = {}));
            /**
             * 辅助内容
             */
            var AuxiliaryContent;
            (function (AuxiliaryContent) {
                AuxiliaryContent[AuxiliaryContent["\u552E\u540E\u670D\u52A1"] = 10] = "\u552E\u540E\u670D\u52A1";
                AuxiliaryContent[AuxiliaryContent["\u5546\u54C1\u4EA7\u5730"] = 11] = "\u5546\u54C1\u4EA7\u5730";
                AuxiliaryContent[AuxiliaryContent["\u8D2D\u7269\u6D41\u7A0B"] = 12] = "\u8D2D\u7269\u6D41\u7A0B";
                AuxiliaryContent[AuxiliaryContent["\u90AE\u8D44\u8BF4\u660E"] = 13] = "\u90AE\u8D44\u8BF4\u660E";
                AuxiliaryContent[AuxiliaryContent["\u4E70\u5BB6\u5FC5\u8BFB"] = 14] = "\u4E70\u5BB6\u5FC5\u8BFB";
                AuxiliaryContent[AuxiliaryContent["\u9000\u8D27\u6D41\u7A0B"] = 15] = "\u9000\u8D27\u6D41\u7A0B";
                AuxiliaryContent[AuxiliaryContent["\u6362\u8D27\u6D41\u7A0B"] = 16] = "\u6362\u8D27\u6D41\u7A0B";
                AuxiliaryContent[AuxiliaryContent["\u8054\u7CFB\u65B9\u5F0F"] = 17] = "\u8054\u7CFB\u65B9\u5F0F";
                AuxiliaryContent[AuxiliaryContent["\u652F\u4ED8\u65B9\u5F0F"] = 18] = "\u652F\u4ED8\u65B9\u5F0F";
                AuxiliaryContent[AuxiliaryContent["\u5546\u54C1\u8BC4\u4EF7"] = 19] = "\u5546\u54C1\u8BC4\u4EF7";
            })(AuxiliaryContent = commonenum.AuxiliaryContent || (commonenum.AuxiliaryContent = {}));
            /**
             * 折扣金额条件：1.打 2.满
             */
            var DiscountCondition;
            (function (DiscountCondition) {
                DiscountCondition[DiscountCondition["\u6253"] = 1] = "\u6253";
                DiscountCondition[DiscountCondition["\u6EE1"] = 2] = "\u6EE1";
            })(DiscountCondition = commonenum.DiscountCondition || (commonenum.DiscountCondition = {}));
            /**
             * 任务数据类型：1、随机，2、指定
             */
            var TaskDataType;
            (function (TaskDataType) {
                TaskDataType[TaskDataType["\u968F\u673A"] = 1] = "\u968F\u673A";
                TaskDataType[TaskDataType["\u6307\u5B9A"] = 2] = "\u6307\u5B9A";
            })(TaskDataType = commonenum.TaskDataType || (commonenum.TaskDataType = {}));
            /*文件类型微信推文和社群软文*/
            var ArticleType;
            (function (ArticleType) {
                ArticleType[ArticleType["\u63A8\u6587"] = 1] = "\u63A8\u6587";
                ArticleType[ArticleType["\u8F6F\u6587"] = 2] = "\u8F6F\u6587";
            })(ArticleType = commonenum.ArticleType || (commonenum.ArticleType = {}));
            /*素材类型*/
            var MaterialType;
            (function (MaterialType) {
                MaterialType[MaterialType["\u89C6\u9891"] = 1] = "\u89C6\u9891";
                MaterialType[MaterialType["\u97F3\u9891"] = 2] = "\u97F3\u9891";
                MaterialType[MaterialType["\u56FE\u7247"] = 3] = "\u56FE\u7247";
            })(MaterialType = commonenum.MaterialType || (commonenum.MaterialType = {}));
            /// <summary>
            /// 竞赛状态
            /// </summary>
            var PlanStatus;
            (function (PlanStatus) {
                PlanStatus[PlanStatus["\u672A\u5F00\u59CB"] = 1] = "\u672A\u5F00\u59CB";
                PlanStatus[PlanStatus["\u8FDB\u884C\u4E2D"] = 2] = "\u8FDB\u884C\u4E2D";
                PlanStatus[PlanStatus["\u5DF2\u7ED3\u675F"] = 3] = "\u5DF2\u7ED3\u675F";
            })(PlanStatus = commonenum.PlanStatus || (commonenum.PlanStatus = {}));
            /**
             * 是否有干扰项：1.是 2.否
             */
            var IsDistraction;
            (function (IsDistraction) {
                IsDistraction[IsDistraction["\u662F"] = 1] = "\u662F";
                IsDistraction[IsDistraction["\u5426"] = 2] = "\u5426";
            })(IsDistraction = commonenum.IsDistraction || (commonenum.IsDistraction = {}));
            /**
             * 自动回复类型
             */
            var AutoType;
            (function (AutoType) {
                AutoType[AutoType["\u573A\u666F\u81EA\u52A8\u56DE\u590D"] = 1] = "\u573A\u666F\u81EA\u52A8\u56DE\u590D";
                AutoType[AutoType["\u95EE\u9898\u81EA\u52A8\u56DE\u590D"] = 2] = "\u95EE\u9898\u81EA\u52A8\u56DE\u590D";
            })(AutoType = commonenum.AutoType || (commonenum.AutoType = {}));
            /**
             * 问题分类：1.客户维护 2.老客关怀 3.其他
             */
            var QuestionCategory;
            (function (QuestionCategory) {
                QuestionCategory[QuestionCategory["\u5BA2\u6237\u7EF4\u62A4"] = 1] = "\u5BA2\u6237\u7EF4\u62A4";
                QuestionCategory[QuestionCategory["\u8001\u5BA2\u5173\u6000"] = 2] = "\u8001\u5BA2\u5173\u6000";
                QuestionCategory[QuestionCategory["\u5176\u4ED6"] = 3] = "\u5176\u4ED6";
            })(QuestionCategory = commonenum.QuestionCategory || (commonenum.QuestionCategory = {}));
            /**
             * 订单待处理状态
             */
            var TobeProcessedStatus;
            (function (TobeProcessedStatus) {
                TobeProcessedStatus[TobeProcessedStatus["\u5F85\u4ED8\u6B3E"] = 1] = "\u5F85\u4ED8\u6B3E";
                TobeProcessedStatus[TobeProcessedStatus["\u5F85\u53D1\u8D27"] = 2] = "\u5F85\u53D1\u8D27";
                TobeProcessedStatus[TobeProcessedStatus["\u5F85\u6536\u8D27"] = 3] = "\u5F85\u6536\u8D27";
                TobeProcessedStatus[TobeProcessedStatus["\u5DF2\u8BC4\u4EF7"] = 4] = "\u5DF2\u8BC4\u4EF7";
            })(TobeProcessedStatus = commonenum.TobeProcessedStatus || (commonenum.TobeProcessedStatus = {}));
            /**
             * 订单应处理状态
             */
            var ShouldHandleStatus;
            (function (ShouldHandleStatus) {
                ShouldHandleStatus[ShouldHandleStatus["\u50AC\u4ED8\u6B3E"] = 1] = "\u50AC\u4ED8\u6B3E";
                ShouldHandleStatus[ShouldHandleStatus["\u6838\u5BF9\u8BA2\u5355"] = 2] = "\u6838\u5BF9\u8BA2\u5355";
                ShouldHandleStatus[ShouldHandleStatus["\u6DFB\u52A0\u5907\u6CE8"] = 3] = "\u6DFB\u52A0\u5907\u6CE8";
                ShouldHandleStatus[ShouldHandleStatus["\u53D6\u6D88\u8BA2\u5355\u5BA1\u6838"] = 4] = "\u53D6\u6D88\u8BA2\u5355\u5BA1\u6838";
                ShouldHandleStatus[ShouldHandleStatus["\u53D1\u8D27"] = 5] = "\u53D1\u8D27";
                ShouldHandleStatus[ShouldHandleStatus["\u4FEE\u6539\u5730\u5740"] = 6] = "\u4FEE\u6539\u5730\u5740";
                ShouldHandleStatus[ShouldHandleStatus["\u5F00\u5177\u53D1\u7968"] = 7] = "\u5F00\u5177\u53D1\u7968";
                ShouldHandleStatus[ShouldHandleStatus["\u5BA1\u6838\u7533\u8BF7"] = 8] = "\u5BA1\u6838\u7533\u8BF7";
                ShouldHandleStatus[ShouldHandleStatus["\u67E5\u8BE2\u7269\u6D41"] = 9] = "\u67E5\u8BE2\u7269\u6D41";
                ShouldHandleStatus[ShouldHandleStatus["\u5185\u90E8\u6838\u5B9E"] = 10] = "\u5185\u90E8\u6838\u5B9E";
                ShouldHandleStatus[ShouldHandleStatus["\u8BC4\u4EF7\u5F02\u5E38\u5904\u7406"] = 11] = "\u8BC4\u4EF7\u5F02\u5E38\u5904\u7406";
            })(ShouldHandleStatus = commonenum.ShouldHandleStatus || (commonenum.ShouldHandleStatus = {}));
            /**
             * 数据类型
             */
            var DataType;
            (function (DataType) {
                DataType[DataType["\u901A\u7528\u6570\u636E"] = 1] = "\u901A\u7528\u6570\u636E";
                DataType[DataType["\u4EFB\u52A1\u4E66\u6570\u636E"] = 2] = "\u4EFB\u52A1\u4E66\u6570\u636E";
            })(DataType = commonenum.DataType || (commonenum.DataType = {}));
            /**
             * 下拉框文本
             */
            var DropdownText;
            (function (DropdownText) {
                DropdownText[DropdownText["\u8BF7\u9009\u62E9"] = 1] = "\u8BF7\u9009\u62E9";
                DropdownText[DropdownText["\u5168\u90E8"] = 2] = "\u5168\u90E8";
            })(DropdownText = commonenum.DropdownText || (commonenum.DropdownText = {}));
            /**
             * 货物状态
             */
            var GoodsStatus;
            (function (GoodsStatus) {
                GoodsStatus[GoodsStatus["\u5DF2\u6536\u5230\u8D27"] = 1] = "\u5DF2\u6536\u5230\u8D27";
                GoodsStatus[GoodsStatus["\u672A\u6536\u5230\u8D27"] = 2] = "\u672A\u6536\u5230\u8D27";
            })(GoodsStatus = commonenum.GoodsStatus || (commonenum.GoodsStatus = {}));
            /**
             * 理由
             */
            var Reason;
            (function (Reason) {
                Reason[Reason["\u4E0D\u559C\u6B22/\u4E0D\u60F3\u8981"] = 1] = "\u4E0D\u559C\u6B22/\u4E0D\u60F3\u8981";
                Reason[Reason["\u62CD\u591A\u4E86"] = 2] = "\u62CD\u591A\u4E86";
                Reason[Reason["\u8BA2\u5355\u4FE1\u606F\u62CD\u9519"] = 3] = "\u8BA2\u5355\u4FE1\u606F\u62CD\u9519";
                Reason[Reason["\u7F3A\u8D27"] = 4] = "\u7F3A\u8D27";
                Reason[Reason["\u865A\u5047\u53D1\u8D27"] = 5] = "\u865A\u5047\u53D1\u8D27";
                Reason[Reason["\u5728\u522B\u5BB6\u8D2D\u4E70"] = 6] = "\u5728\u522B\u5BB6\u8D2D\u4E70";
                Reason[Reason["\u5176\u4ED6"] = 7] = "\u5176\u4ED6";
            })(Reason = commonenum.Reason || (commonenum.Reason = {}));
            /**
             * 取消理由
             */
            var CancelReason;
            (function (CancelReason) {
                CancelReason[CancelReason["\u4E0D\u559C\u6B22/\u4E0D\u60F3\u8981"] = 1] = "\u4E0D\u559C\u6B22/\u4E0D\u60F3\u8981";
                CancelReason[CancelReason["\u7A7A\u5305\u88F9"] = 2] = "\u7A7A\u5305\u88F9";
                CancelReason[CancelReason["\u5546\u54C1\u4E00\u76F4\u672A\u9001\u8FBE\u5230"] = 3] = "\u5546\u54C1\u4E00\u76F4\u672A\u9001\u8FBE\u5230";
                CancelReason[CancelReason["\u5546\u54C1\u7269\u6D41/\u5FEB\u9012\u65E0\u8DDF\u8E2A\u8BB0\u5F55"] = 4] = "\u5546\u54C1\u7269\u6D41/\u5FEB\u9012\u65E0\u8DDF\u8E2A\u8BB0\u5F55";
                CancelReason[CancelReason["\u8D27\u7269\u7834\u635F\u5DF2\u62D2\u7B7E"] = 5] = "\u8D27\u7269\u7834\u635F\u5DF2\u62D2\u7B7E";
            })(CancelReason = commonenum.CancelReason || (commonenum.CancelReason = {}));
            /**
             * 拒收理由
             */
            var RefuseReason;
            (function (RefuseReason) {
                RefuseReason[RefuseReason["\u4EA7\u54C1\u4E0E\u5B9E\u7269\u4E0D\u7B26"] = 1] = "\u4EA7\u54C1\u4E0E\u5B9E\u7269\u4E0D\u7B26";
                RefuseReason[RefuseReason["\u9000\u8FD0\u8D39"] = 2] = "\u9000\u8FD0\u8D39";
                RefuseReason[RefuseReason["\u4EA7\u54C1\u8D28\u91CF\u6709\u95EE\u9898"] = 3] = "\u4EA7\u54C1\u8D28\u91CF\u6709\u95EE\u9898";
                RefuseReason[RefuseReason["\u914D\u4EF6\u95EE\u9898"] = 4] = "\u914D\u4EF6\u95EE\u9898";
                RefuseReason[RefuseReason["\u8D27\u7269\u635F\u6BC1"] = 5] = "\u8D27\u7269\u635F\u6BC1";
                RefuseReason[RefuseReason["\u53D1\u7968\u95EE\u9898"] = 6] = "\u53D1\u7968\u95EE\u9898";
                RefuseReason[RefuseReason["\u5176\u4ED6"] = 7] = "\u5176\u4ED6";
            })(RefuseReason = commonenum.RefuseReason || (commonenum.RefuseReason = {}));
            /**
             * 阅卷模式：1、综合，2、独立
             */
            var MarkingMode;
            (function (MarkingMode) {
                MarkingMode[MarkingMode["\u7EFC\u5408\u9605\u5377\u6A21\u5F0F"] = 1] = "\u7EFC\u5408\u9605\u5377\u6A21\u5F0F";
                MarkingMode[MarkingMode["\u72EC\u7ACB\u9605\u5377\u6A21\u5F0F"] = 2] = "\u72EC\u7ACB\u9605\u5377\u6A21\u5F0F";
            })(MarkingMode = commonenum.MarkingMode || (commonenum.MarkingMode = {}));
            /**
             * 阅卷状态：1、未安排，2、未开始，3、进行中，4、已提交
             */
            var ExaminerStatus;
            (function (ExaminerStatus) {
                ExaminerStatus[ExaminerStatus["\u672A\u5B89\u6392"] = 1] = "\u672A\u5B89\u6392";
                ExaminerStatus[ExaminerStatus["\u672A\u5F00\u59CB"] = 2] = "\u672A\u5F00\u59CB";
                ExaminerStatus[ExaminerStatus["\u8FDB\u884C\u4E2D"] = 3] = "\u8FDB\u884C\u4E2D";
                ExaminerStatus[ExaminerStatus["\u5DF2\u63D0\u4EA4"] = 4] = "\u5DF2\u63D0\u4EA4";
            })(ExaminerStatus = commonenum.ExaminerStatus || (commonenum.ExaminerStatus = {}));
            /**
             * 字母
             */
            var Words;
            (function (Words) {
                Words[Words["A"] = 1] = "A";
                Words[Words["B"] = 2] = "B";
                Words[Words["C"] = 3] = "C";
                Words[Words["D"] = 4] = "D";
                Words[Words["E"] = 5] = "E";
                Words[Words["F"] = 6] = "F";
                Words[Words["G"] = 7] = "G";
                Words[Words["H"] = 8] = "H";
                Words[Words["I"] = 9] = "I";
                Words[Words["J"] = 10] = "J";
                Words[Words["K"] = 11] = "K";
                Words[Words["L"] = 12] = "L";
                Words[Words["M"] = 13] = "M";
                Words[Words["N"] = 14] = "N";
                Words[Words["O"] = 15] = "O";
                Words[Words["P"] = 16] = "P";
                Words[Words["Q"] = 17] = "Q";
                Words[Words["R"] = 18] = "R";
                Words[Words["S"] = 19] = "S";
                Words[Words["T"] = 20] = "T";
                Words[Words["U"] = 21] = "U";
                Words[Words["V"] = 22] = "V";
                Words[Words["W"] = 23] = "W";
                Words[Words["X"] = 24] = "X";
                Words[Words["Y"] = 25] = "Y";
                Words[Words["Z"] = 26] = "Z";
            })(Words = commonenum.Words || (commonenum.Words = {}));
            /**
             * 订单处理
             */
            var OrderHandle;
            (function (OrderHandle) {
                OrderHandle[OrderHandle["\u662F"] = 1] = "\u662F";
                OrderHandle[OrderHandle["\u5426"] = 2] = "\u5426";
            })(OrderHandle = commonenum.OrderHandle || (commonenum.OrderHandle = {}));
            /**
             * 待发货-备注
             */
            var ReMarkType;
            (function (ReMarkType) {
                ReMarkType[ReMarkType["\u5546\u54C1\u5C3A\u7801\u3001\u89C4\u683C\u4FEE\u6539\u5907\u6CE8"] = 1] = "\u5546\u54C1\u5C3A\u7801\u3001\u89C4\u683C\u4FEE\u6539\u5907\u6CE8";
                ReMarkType[ReMarkType["\u4E70\u5BB6\u5956\u54C1\u3001\u8D60\u54C1\u5907\u6CE8"] = 2] = "\u4E70\u5BB6\u5956\u54C1\u3001\u8D60\u54C1\u5907\u6CE8";
                ReMarkType[ReMarkType["\u7269\u6D41\u504F\u597D\u5907\u6CE8"] = 3] = "\u7269\u6D41\u504F\u597D\u5907\u6CE8";
                ReMarkType[ReMarkType["\u8BA2\u5355\u52A0\u6025\u5907\u6CE8"] = 4] = "\u8BA2\u5355\u52A0\u6025\u5907\u6CE8";
                ReMarkType[ReMarkType["\u5176\u4ED6"] = 5] = "\u5176\u4ED6";
            })(ReMarkType = commonenum.ReMarkType || (commonenum.ReMarkType = {}));
            /**
             * 申请处理结果
             */
            var SupplyResult;
            (function (SupplyResult) {
                SupplyResult[SupplyResult["\u8D27\u7269\u5F71\u54CD\u4E8C\u6B21\u9500\u552E"] = 1] = "\u8D27\u7269\u5F71\u54CD\u4E8C\u6B21\u9500\u552E";
                SupplyResult[SupplyResult["\u4E0D\u6EE1\u8DB3\u9000\u6B3E\u8981\u6C42"] = 2] = "\u4E0D\u6EE1\u8DB3\u9000\u6B3E\u8981\u6C42";
                SupplyResult[SupplyResult["\u7533\u8BF7\u7406\u7531\u9009\u62E9\u9519\u8BEF"] = 3] = "\u7533\u8BF7\u7406\u7531\u9009\u62E9\u9519\u8BEF";
                SupplyResult[SupplyResult["\u5176\u4ED6"] = 4] = "\u5176\u4ED6";
            })(SupplyResult = commonenum.SupplyResult || (commonenum.SupplyResult = {}));
            /**
             * 快递名称
             */
            var DeliveryName;
            (function (DeliveryName) {
                DeliveryName[DeliveryName["EMS"] = 1] = "EMS";
                DeliveryName[DeliveryName["\u97F5\u8FBE\u5FEB\u9012"] = 2] = "\u97F5\u8FBE\u5FEB\u9012";
                DeliveryName[DeliveryName["\u987A\u4E30\u5FEB\u9012"] = 3] = "\u987A\u4E30\u5FEB\u9012";
                DeliveryName[DeliveryName["\u7533\u901A\u5FEB\u9012"] = 4] = "\u7533\u901A\u5FEB\u9012";
                DeliveryName[DeliveryName["\u4E2D\u901A\u5FEB\u9012"] = 5] = "\u4E2D\u901A\u5FEB\u9012";
                DeliveryName[DeliveryName["\u5706\u901A\u5FEB\u9012"] = 6] = "\u5706\u901A\u5FEB\u9012";
                DeliveryName[DeliveryName["\u6781\u5154\u5FEB\u9012"] = 7] = "\u6781\u5154\u5FEB\u9012";
                DeliveryName[DeliveryName["\u5176\u4ED6"] = 8] = "\u5176\u4ED6";
            })(DeliveryName = commonenum.DeliveryName || (commonenum.DeliveryName = {}));
            /**
             * 快递名称
             */
            var DeliveryNameEx;
            (function (DeliveryNameEx) {
                DeliveryNameEx[DeliveryNameEx["EMS"] = 1] = "EMS";
                DeliveryNameEx[DeliveryNameEx["\u97F5\u8FBE\u5FEB\u9012"] = 2] = "\u97F5\u8FBE\u5FEB\u9012";
                DeliveryNameEx[DeliveryNameEx["\u987A\u4E30\u5FEB\u9012"] = 3] = "\u987A\u4E30\u5FEB\u9012";
                DeliveryNameEx[DeliveryNameEx["\u7533\u901A\u5FEB\u9012"] = 4] = "\u7533\u901A\u5FEB\u9012";
                DeliveryNameEx[DeliveryNameEx["\u4E2D\u901A\u5FEB\u9012"] = 5] = "\u4E2D\u901A\u5FEB\u9012";
                DeliveryNameEx[DeliveryNameEx["\u5706\u901A\u5FEB\u9012"] = 6] = "\u5706\u901A\u5FEB\u9012";
                DeliveryNameEx[DeliveryNameEx["\u6781\u5154\u5FEB\u9012"] = 7] = "\u6781\u5154\u5FEB\u9012";
            })(DeliveryNameEx = commonenum.DeliveryNameEx || (commonenum.DeliveryNameEx = {}));
            /**
             * 发票类型：1.个人发票 2.企业发票
             */
            var InvoiceType;
            (function (InvoiceType) {
                InvoiceType[InvoiceType["\u4E2A\u4EBA\u53D1\u7968"] = 1] = "\u4E2A\u4EBA\u53D1\u7968";
                InvoiceType[InvoiceType["\u4F01\u4E1A\u53D1\u7968"] = 2] = "\u4F01\u4E1A\u53D1\u7968";
            })(InvoiceType = commonenum.InvoiceType || (commonenum.InvoiceType = {}));
            /**
             *修改地址-处理方式
             */
            var DealWay;
            (function (DealWay) {
                DealWay[DealWay["\u8054\u7CFB\u4E70\u5BB6\u62D2\u6536\uFF0C\u91CD\u65B0\u4E0B\u5355"] = 1] = "\u8054\u7CFB\u4E70\u5BB6\u62D2\u6536\uFF0C\u91CD\u65B0\u4E0B\u5355";
                DealWay[DealWay["\u8054\u7CFB\u7269\u6D41\u516C\u53F8\u4FEE\u6539\u5730\u5740"] = 2] = "\u8054\u7CFB\u7269\u6D41\u516C\u53F8\u4FEE\u6539\u5730\u5740";
            })(DealWay = commonenum.DealWay || (commonenum.DealWay = {}));
            /**
             * 申请类型
             */
            var SupplyMode;
            (function (SupplyMode) {
                SupplyMode[SupplyMode["\u9000\u8D27\u9000\u6B3E\u7533\u8BF7"] = 1] = "\u9000\u8D27\u9000\u6B3E\u7533\u8BF7";
                SupplyMode[SupplyMode["\u4EC5\u9000\u6B3E\u7533\u8BF7"] = 2] = "\u4EC5\u9000\u6B3E\u7533\u8BF7";
                SupplyMode[SupplyMode["\u6362\u8D27\u7533\u8BF7"] = 3] = "\u6362\u8D27\u7533\u8BF7";
            })(SupplyMode = commonenum.SupplyMode || (commonenum.SupplyMode = {}));
            /**
             * 审核申请处理结果
             */
            var AuditProcessResult;
            (function (AuditProcessResult) {
                AuditProcessResult[AuditProcessResult["\u8D27\u7269\u5F71\u54CD\u4E8C\u6B21\u9500\u552E"] = 1] = "\u8D27\u7269\u5F71\u54CD\u4E8C\u6B21\u9500\u552E";
                AuditProcessResult[AuditProcessResult["\u4E0D\u6EE1\u8DB3\u9000\u6B3E\u8981\u6C42"] = 2] = "\u4E0D\u6EE1\u8DB3\u9000\u6B3E\u8981\u6C42";
                AuditProcessResult[AuditProcessResult["\u7533\u8BF7\u7406\u7531\u9009\u62E9\u9519\u8BEF"] = 3] = "\u7533\u8BF7\u7406\u7531\u9009\u62E9\u9519\u8BEF";
                AuditProcessResult[AuditProcessResult["\u5176\u4ED6"] = 4] = "\u5176\u4ED6";
            })(AuditProcessResult = commonenum.AuditProcessResult || (commonenum.AuditProcessResult = {}));
            /**
             * 异常类型
             */
            var ExceptionType;
            (function (ExceptionType) {
                ExceptionType[ExceptionType["\u4E2D\u5DEE\u8BC4"] = 1] = "\u4E2D\u5DEE\u8BC4";
                ExceptionType[ExceptionType["\u6295\u8BC9"] = 2] = "\u6295\u8BC9";
                ExceptionType[ExceptionType["\u6539\u8FDB\u5EFA\u8BAE"] = 3] = "\u6539\u8FDB\u5EFA\u8BAE";
            })(ExceptionType = commonenum.ExceptionType || (commonenum.ExceptionType = {}));
            /**
             * 异常对应处理
             */
            var AbnormalCoping;
            (function (AbnormalCoping) {
                AbnormalCoping[AbnormalCoping["\u8054\u7CFB\u5E76\u5B89\u629A\u5BA2\u6237-\u7ED9\u4E88\u4F18\u60E0\u6D88\u9664\u8BC4\u4EF7-\u5E76\u62A5\u544A\u4E0A\u7EA7"] = 1] = "\u8054\u7CFB\u5E76\u5B89\u629A\u5BA2\u6237-\u7ED9\u4E88\u4F18\u60E0\u6D88\u9664\u8BC4\u4EF7-\u5E76\u62A5\u544A\u4E0A\u7EA7";
                AbnormalCoping[AbnormalCoping["\u8054\u7CFB\u5E76\u5B89\u629A\u5BA2\u6237-\u89E3\u51B3\u5177\u4F53\u95EE\u9898\u6D88\u9664\u6295\u8BC9-\u5E76\u62A5\u544A\u4E0A\u7EA7"] = 2] = "\u8054\u7CFB\u5E76\u5B89\u629A\u5BA2\u6237-\u89E3\u51B3\u5177\u4F53\u95EE\u9898\u6D88\u9664\u6295\u8BC9-\u5E76\u62A5\u544A\u4E0A\u7EA7";
                AbnormalCoping[AbnormalCoping["\u8054\u7CFB\u5BA2\u6237-\u6536\u96C6\u76F8\u5173\u5EFA\u8BAE-\u5E76\u62A5\u544A\u4E0A\u7EA7"] = 3] = "\u8054\u7CFB\u5BA2\u6237-\u6536\u96C6\u76F8\u5173\u5EFA\u8BAE-\u5E76\u62A5\u544A\u4E0A\u7EA7";
            })(AbnormalCoping = commonenum.AbnormalCoping || (commonenum.AbnormalCoping = {}));
            /**
             * 核实内容
             */
            var VerifyContent;
            (function (VerifyContent) {
                VerifyContent[VerifyContent["\u4E70\u5BB6\u9000\u56DE\u8D27\u7269\u662F\u5426\u7B7E\u6536"] = 1] = "\u4E70\u5BB6\u9000\u56DE\u8D27\u7269\u662F\u5426\u7B7E\u6536";
                VerifyContent[VerifyContent["\u4E70\u5BB6\u9000\u56DE\u8D27\u7269\u662F\u5426\u7B26\u5408\u9000\u6362\u8D27\u8981\u6C42"] = 2] = "\u4E70\u5BB6\u9000\u56DE\u8D27\u7269\u662F\u5426\u7B26\u5408\u9000\u6362\u8D27\u8981\u6C42";
                VerifyContent[VerifyContent["\u5356\u5BB6\u662F\u5426\u5BC4\u51FA\u6362\u8D27\u5546\u54C1"] = 3] = "\u5356\u5BB6\u662F\u5426\u5BC4\u51FA\u6362\u8D27\u5546\u54C1";
                VerifyContent[VerifyContent["\u5356\u5BB6\u5BC4\u51FA\u6362\u8D27\u5546\u54C1\u5355\u53F7\u591A\u5C11"] = 4] = "\u5356\u5BB6\u5BC4\u51FA\u6362\u8D27\u5546\u54C1\u5355\u53F7\u591A\u5C11";
                VerifyContent[VerifyContent["\u5176\u4ED6"] = 5] = "\u5176\u4ED6";
            })(VerifyContent = commonenum.VerifyContent || (commonenum.VerifyContent = {}));
            /**
             * 物流问题
             */
            var LogisticQuestion;
            (function (LogisticQuestion) {
                LogisticQuestion[LogisticQuestion["\u7269\u6D41\u4FE1\u606F\u957F\u4E45\u672A\u66F4\u65B0"] = 1] = "\u7269\u6D41\u4FE1\u606F\u957F\u4E45\u672A\u66F4\u65B0";
                LogisticQuestion[LogisticQuestion["\u7269\u6D41\u4FE1\u606F\u663E\u793A\u7B7E\u6536\u4F46\u672A\u6536\u5230"] = 2] = "\u7269\u6D41\u4FE1\u606F\u663E\u793A\u7B7E\u6536\u4F46\u672A\u6536\u5230";
                LogisticQuestion[LogisticQuestion["\u7269\u6D41\u957F\u4E45\u672A\u63FD\u6536"] = 3] = "\u7269\u6D41\u957F\u4E45\u672A\u63FD\u6536";
            })(LogisticQuestion = commonenum.LogisticQuestion || (commonenum.LogisticQuestion = {}));
            /**
             * 策划流程
             */
            var ProcessType;
            (function (ProcessType) {
                ProcessType[ProcessType["\u76F4\u64AD\u5F00\u573A---\u8BF4\u5185\u5BB9"] = 1] = "\u76F4\u64AD\u5F00\u573A---\u8BF4\u5185\u5BB9";
                ProcessType[ProcessType["\u9884\u70ED\u6D3B\u52A8---\u6C47\u6D41\u91CF"] = 2] = "\u9884\u70ED\u6D3B\u52A8---\u6C47\u6D41\u91CF";
                ProcessType[ProcessType["\u4EA7\u54C1\u8BB2\u89E3---\u6293\u7279\u8272"] = 3] = "\u4EA7\u54C1\u8BB2\u89E3---\u6293\u7279\u8272";
                ProcessType[ProcessType["\u7C89\u4E1D\u4E92\u52A8---\u4FC3\u8F6C\u5316"] = 4] = "\u7C89\u4E1D\u4E92\u52A8---\u4FC3\u8F6C\u5316";
                ProcessType[ProcessType["\u4E92\u52A8\u6D3B\u52A8---\u589E\u4EBA\u6C14"] = 5] = "\u4E92\u52A8\u6D3B\u52A8---\u589E\u4EBA\u6C14";
                ProcessType[ProcessType["\u76F4\u64AD\u7ED3\u5C3E---\u805A\u6C89\u6DC0"] = 6] = "\u76F4\u64AD\u7ED3\u5C3E---\u805A\u6C89\u6DC0";
            })(ProcessType = commonenum.ProcessType || (commonenum.ProcessType = {}));
            /**
             * 脚本策划类型
             */
            var ScriptType;
            (function (ScriptType) {
                ScriptType[ScriptType["\u4EA7\u54C1\u5F15\u5165"] = 1] = "\u4EA7\u54C1\u5F15\u5165";
                ScriptType[ScriptType["\u5B9A\u4F4D\u4EBA\u7FA4"] = 2] = "\u5B9A\u4F4D\u4EBA\u7FA4";
                ScriptType[ScriptType["\u4F7F\u7528\u4F53\u9A8C"] = 3] = "\u4F7F\u7528\u4F53\u9A8C";
                ScriptType[ScriptType["\u5168\u573A\u8BA1\u5212"] = 4] = "\u5168\u573A\u8BA1\u5212";
                ScriptType[ScriptType["\u4EA7\u54C1\u8BB2\u89E3"] = 5] = "\u4EA7\u54C1\u8BB2\u89E3";
                ScriptType[ScriptType["\u5F15\u5BFC\u8F6C\u5316"] = 6] = "\u5F15\u5BFC\u8F6C\u5316";
                ScriptType[ScriptType["\u4E0B\u573A\u76F4\u64AD\u9884\u544A"] = 7] = "\u4E0B\u573A\u76F4\u64AD\u9884\u544A";
                ScriptType[ScriptType["\u5229\u76CA\u70B9"] = 8] = "\u5229\u76CA\u70B9";
            })(ScriptType = commonenum.ScriptType || (commonenum.ScriptType = {}));
            /**
             * 保存类型
             */
            var SaveType;
            (function (SaveType) {
                SaveType[SaveType["\u4FDD\u5B58"] = 1] = "\u4FDD\u5B58";
                SaveType[SaveType["\u4FDD\u5B58\u5E76\u4E0B\u4E00\u6B65"] = 2] = "\u4FDD\u5B58\u5E76\u4E0B\u4E00\u6B65";
            })(SaveType = commonenum.SaveType || (commonenum.SaveType = {}));
            /**
             * 直播执行模块
             */
            var LiveModuleName;
            (function (LiveModuleName) {
                LiveModuleName[LiveModuleName["\u5B9D\u8D1D\u63A8\u9001"] = 1] = "\u5B9D\u8D1D\u63A8\u9001";
                LiveModuleName[LiveModuleName["\u4F18\u60E0\u5238\u63A8\u9001"] = 2] = "\u4F18\u60E0\u5238\u63A8\u9001";
                LiveModuleName[LiveModuleName["\u62BD\u5956\u63A8\u9001"] = 3] = "\u62BD\u5956\u63A8\u9001";
                LiveModuleName[LiveModuleName["\u79D2\u6740\u63A8\u9001"] = 4] = "\u79D2\u6740\u63A8\u9001";
                LiveModuleName[LiveModuleName["\u5C4F\u853D\u7BA1\u7406"] = 5] = "\u5C4F\u853D\u7BA1\u7406";
                LiveModuleName[LiveModuleName["\u5F39\u5E55\u56DE\u7B54"] = 6] = "\u5F39\u5E55\u56DE\u7B54";
                LiveModuleName[LiveModuleName["\u60C5\u666F\u5904\u7406"] = 7] = "\u60C5\u666F\u5904\u7406";
            })(LiveModuleName = commonenum.LiveModuleName || (commonenum.LiveModuleName = {}));
            /**
             * 状态：1.已取消 2.已标记
             */
            var operateStatus;
            (function (operateStatus) {
                operateStatus[operateStatus["\u5DF2\u53D6\u6D88"] = 1] = "\u5DF2\u53D6\u6D88";
                operateStatus[operateStatus["\u5DF2\u6807\u8BB0"] = 2] = "\u5DF2\u6807\u8BB0";
            })(operateStatus = commonenum.operateStatus || (commonenum.operateStatus = {}));
            /**
             * 分类
             */
            var Classify;
            (function (Classify) {
                Classify[Classify["\u672A\u5206\u7C7B"] = 0] = "\u672A\u5206\u7C7B";
                Classify[Classify["\u6076\u610F\u8BC4\u8BBA"] = 1] = "\u6076\u610F\u8BC4\u8BBA";
                Classify[Classify["\u4EBA\u8EAB\u653B\u51FB"] = 2] = "\u4EBA\u8EAB\u653B\u51FB";
                Classify[Classify["\u5E7F\u544A\u5F15\u6D41"] = 3] = "\u5E7F\u544A\u5F15\u6D41";
            })(Classify = commonenum.Classify || (commonenum.Classify = {}));
            /**
             * 全分类
             */
            var ClassifyAll;
            (function (ClassifyAll) {
                ClassifyAll[ClassifyAll["\u6076\u610F\u8BC4\u8BBA"] = 1] = "\u6076\u610F\u8BC4\u8BBA";
                ClassifyAll[ClassifyAll["\u4EBA\u8EAB\u653B\u51FB"] = 2] = "\u4EBA\u8EAB\u653B\u51FB";
                ClassifyAll[ClassifyAll["\u5E7F\u544A\u5F15\u6D41"] = 3] = "\u5E7F\u544A\u5F15\u6D41";
                ClassifyAll[ClassifyAll["\u6B63\u5E38\u8BC4\u8BBA"] = 4] = "\u6B63\u5E38\u8BC4\u8BBA";
            })(ClassifyAll = commonenum.ClassifyAll || (commonenum.ClassifyAll = {}));
            /**
             * 分类
             */
            var ClassifyNew;
            (function (ClassifyNew) {
                ClassifyNew[ClassifyNew["\u6076\u610F\u8BC4\u8BBA"] = 1] = "\u6076\u610F\u8BC4\u8BBA";
                ClassifyNew[ClassifyNew["\u4EBA\u8EAB\u653B\u51FB"] = 2] = "\u4EBA\u8EAB\u653B\u51FB";
                ClassifyNew[ClassifyNew["\u5E7F\u544A\u5F15\u6D41"] = 3] = "\u5E7F\u544A\u5F15\u6D41";
            })(ClassifyNew = commonenum.ClassifyNew || (commonenum.ClassifyNew = {}));
            /**
             * 回复设置
             */
            var AnswerSetType;
            (function (AnswerSetType) {
                AnswerSetType[AnswerSetType["\u56DE\u590D"] = 1] = "\u56DE\u590D";
                AnswerSetType[AnswerSetType["\u62C9\u9ED1"] = 2] = "\u62C9\u9ED1";
            })(AnswerSetType = commonenum.AnswerSetType || (commonenum.AnswerSetType = {}));
            /**
             * 是否拉黑
             */
            var IsDefriend;
            (function (IsDefriend) {
                IsDefriend[IsDefriend["\u662F"] = 1] = "\u662F";
                IsDefriend[IsDefriend["\u5426"] = 2] = "\u5426";
            })(IsDefriend = commonenum.IsDefriend || (commonenum.IsDefriend = {}));
            /**
             * 订单状态
             */
            var OrderStatus;
            (function (OrderStatus) {
                OrderStatus[OrderStatus["\u67E5\u8BE2\u7269\u6D41\u72B6\u6001"] = 1] = "\u67E5\u8BE2\u7269\u6D41\u72B6\u6001";
                OrderStatus[OrderStatus["\u9000\u6B3E\u5BA1\u6838"] = 2] = "\u9000\u6B3E\u5BA1\u6838";
                OrderStatus[OrderStatus["\u53D1\u8D27"] = 3] = "\u53D1\u8D27";
                OrderStatus[OrderStatus["\u95EE\u9898\u7B54\u590D"] = 4] = "\u95EE\u9898\u7B54\u590D";
                OrderStatus[OrderStatus["\u50AC\u4ED8"] = 5] = "\u50AC\u4ED8";
                OrderStatus[OrderStatus["\u4FEE\u6539\u8BA2\u5355\u4FE1\u606F"] = 6] = "\u4FEE\u6539\u8BA2\u5355\u4FE1\u606F";
            })(OrderStatus = commonenum.OrderStatus || (commonenum.OrderStatus = {}));
            /**
             * 任务名称
             */
            var TaskName;
            (function (TaskName) {
                TaskName[TaskName["\u5546\u54C1\u63CF\u8FF0\u6A21\u677F\u8BBE\u8BA1"] = 1] = "\u5546\u54C1\u63CF\u8FF0\u6A21\u677F\u8BBE\u8BA1";
                TaskName[TaskName["\u8F6F\u6587\u8425\u9500"] = 2] = "\u8F6F\u6587\u8425\u9500";
                TaskName[TaskName["\u5546\u54C1\u6807\u9898\u4E0E\u56FE\u7247\u4F18\u5316"] = 3] = "\u5546\u54C1\u6807\u9898\u4E0E\u56FE\u7247\u4F18\u5316";
                TaskName[TaskName["\u63A8\u5E7F\u8BA1\u5212\u4E0E\u63A8\u5E7F\u5355\u5143\u8BBE\u7F6E"] = 4] = "\u63A8\u5E7F\u8BA1\u5212\u4E0E\u63A8\u5E7F\u5355\u5143\u8BBE\u7F6E";
                TaskName[TaskName["\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u7B56\u7565\u5236\u5B9A"] = 5] = "\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u7B56\u7565\u5236\u5B9A";
                TaskName[TaskName["\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D"] = 6] = "\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D";
                TaskName[TaskName["\u8BA2\u5355\u5904\u7406"] = 7] = "\u8BA2\u5355\u5904\u7406";
                TaskName[TaskName["\u65B0\u5A92\u4F53\u8425\u9500"] = 8] = "\u65B0\u5A92\u4F53\u8425\u9500";
                TaskName[TaskName["\u76F4\u64AD\u8425\u9500"] = 9] = "\u76F4\u64AD\u8425\u9500";
                TaskName[TaskName["\u7F51\u5E97\u8425\u9500\u7B56\u5212\u65B9\u6848"] = 10] = "\u7F51\u5E97\u8425\u9500\u7B56\u5212\u65B9\u6848";
            })(TaskName = commonenum.TaskName || (commonenum.TaskName = {}));
            /**
             * 商品描述模板设计任务
             */
            var CommoditydescribeTaskName;
            (function (CommoditydescribeTaskName) {
                CommoditydescribeTaskName[CommoditydescribeTaskName["\u5546\u54C1\u63CF\u8FF0\u6A21\u677F\u8BBE\u8BA1"] = 1] = "\u5546\u54C1\u63CF\u8FF0\u6A21\u677F\u8BBE\u8BA1";
            })(CommoditydescribeTaskName = commonenum.CommoditydescribeTaskName || (commonenum.CommoditydescribeTaskName = {}));
            /**
             * 软文销计任务
             */
            var SoftmarketTaskName;
            (function (SoftmarketTaskName) {
                SoftmarketTaskName[SoftmarketTaskName["\u8F6F\u6587\u8425\u9500"] = 1] = "\u8F6F\u6587\u8425\u9500";
            })(SoftmarketTaskName = commonenum.SoftmarketTaskName || (commonenum.SoftmarketTaskName = {}));
            /**
             * 网店推广任务
             */
            var OnlinepromotionTaskName;
            (function (OnlinepromotionTaskName) {
                OnlinepromotionTaskName[OnlinepromotionTaskName["\u5546\u54C1\u6807\u9898\u4E0E\u56FE\u7247\u4F18\u5316"] = 1] = "\u5546\u54C1\u6807\u9898\u4E0E\u56FE\u7247\u4F18\u5316";
                OnlinepromotionTaskName[OnlinepromotionTaskName["\u63A8\u5E7F\u8BA1\u5212\u4E0E\u63A8\u5E7F\u5355\u5143\u8BBE\u7F6E"] = 2] = "\u63A8\u5E7F\u8BA1\u5212\u4E0E\u63A8\u5E7F\u5355\u5143\u8BBE\u7F6E";
            })(OnlinepromotionTaskName = commonenum.OnlinepromotionTaskName || (commonenum.OnlinepromotionTaskName = {}));
            /**
             * 网店推广任务
             */
            var CustomerTaskName;
            (function (CustomerTaskName) {
                CustomerTaskName[CustomerTaskName["\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u7B56\u7565\u5236\u5B9A"] = 1] = "\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u7B56\u7565\u5236\u5B9A";
                CustomerTaskName[CustomerTaskName["\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D"] = 2] = "\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D";
                CustomerTaskName[CustomerTaskName["\u8BA2\u5355\u5904\u7406"] = 3] = "\u8BA2\u5355\u5904\u7406";
            })(CustomerTaskName = commonenum.CustomerTaskName || (commonenum.CustomerTaskName = {}));
            /**
             * 新媒体营销任务
             */
            var NewmediaTaskName;
            (function (NewmediaTaskName) {
                NewmediaTaskName[NewmediaTaskName["\u65B0\u5A92\u4F53\u8425\u9500"] = 1] = "\u65B0\u5A92\u4F53\u8425\u9500";
            })(NewmediaTaskName = commonenum.NewmediaTaskName || (commonenum.NewmediaTaskName = {}));
            /**
             * 网店推广基础属性人群
             */
            var OnlinepromotionSelectMuiltName;
            (function (OnlinepromotionSelectMuiltName) {
                OnlinepromotionSelectMuiltName[OnlinepromotionSelectMuiltName["\u7C7B\u76EE\u7B14\u5355\u4EF7"] = 1] = "\u7C7B\u76EE\u7B14\u5355\u4EF7";
                OnlinepromotionSelectMuiltName[OnlinepromotionSelectMuiltName["\u6027\u522B"] = 2] = "\u6027\u522B";
                OnlinepromotionSelectMuiltName[OnlinepromotionSelectMuiltName["\u5E74\u9F84"] = 3] = "\u5E74\u9F84";
                OnlinepromotionSelectMuiltName[OnlinepromotionSelectMuiltName["\u6708\u5747\u6D88\u8D39\u989D\u5EA6"] = 4] = "\u6708\u5747\u6D88\u8D39\u989D\u5EA6";
                OnlinepromotionSelectMuiltName[OnlinepromotionSelectMuiltName["\u7528\u6237\u5E38\u9A7B\u57CE\u5E02\u7EA7\u522B"] = 5] = "\u7528\u6237\u5E38\u9A7B\u57CE\u5E02\u7EA7\u522B";
                OnlinepromotionSelectMuiltName[OnlinepromotionSelectMuiltName["\u804C\u4E1A"] = 6] = "\u804C\u4E1A";
            })(OnlinepromotionSelectMuiltName = commonenum.OnlinepromotionSelectMuiltName || (commonenum.OnlinepromotionSelectMuiltName = {}));
            /**
             * 新媒体营销方向单选
             */
            var NewMediaSelLableName;
            (function (NewMediaSelLableName) {
                NewMediaSelLableName[NewMediaSelLableName["\u70ED\u70B9\u8BDD\u9898"] = 1] = "\u70ED\u70B9\u8BDD\u9898";
                NewMediaSelLableName[NewMediaSelLableName["\u884C\u4E1A\u6807\u7B7E"] = 2] = "\u884C\u4E1A\u6807\u7B7E";
                NewMediaSelLableName[NewMediaSelLableName["\u6027\u522B"] = 3] = "\u6027\u522B";
                NewMediaSelLableName[NewMediaSelLableName["\u5185\u5BB9\u5F62\u5F0F"] = 4] = "\u5185\u5BB9\u5F62\u5F0F";
            })(NewMediaSelLableName = commonenum.NewMediaSelLableName || (commonenum.NewMediaSelLableName = {}));
            /**
             * 新媒体用户定位多选
             */
            var NewMediaSelectMuiltName;
            (function (NewMediaSelectMuiltName) {
                NewMediaSelectMuiltName[NewMediaSelectMuiltName["\u5E74\u9F84"] = 1] = "\u5E74\u9F84";
                NewMediaSelectMuiltName[NewMediaSelectMuiltName["\u6D88\u8D39\u80FD\u529B"] = 2] = "\u6D88\u8D39\u80FD\u529B";
                NewMediaSelectMuiltName[NewMediaSelectMuiltName["\u5178\u578B\u7FA4\u4F53"] = 3] = "\u5178\u578B\u7FA4\u4F53";
                NewMediaSelectMuiltName[NewMediaSelectMuiltName["\u8425\u9500\u76EE\u6807"] = 4] = "\u8425\u9500\u76EE\u6807";
                NewMediaSelectMuiltName[NewMediaSelectMuiltName["\u514D\u8D39\u63A8\u5E7F\u6E20\u9053"] = 5] = "\u514D\u8D39\u63A8\u5E7F\u6E20\u9053";
                NewMediaSelectMuiltName[NewMediaSelectMuiltName["\u4ED8\u8D39\u63A8\u5E7F\u6E20\u9053"] = 6] = "\u4ED8\u8D39\u63A8\u5E7F\u6E20\u9053";
            })(NewMediaSelectMuiltName = commonenum.NewMediaSelectMuiltName || (commonenum.NewMediaSelectMuiltName = {}));
            /**
             * 网络营销策划方案编辑
             */
            var StorePlanSaveModuleName;
            (function (StorePlanSaveModuleName) {
                StorePlanSaveModuleName[StorePlanSaveModuleName["\u5E02\u573A\u73AF\u5883\u5206\u6790"] = 1] = "\u5E02\u573A\u73AF\u5883\u5206\u6790";
                StorePlanSaveModuleName[StorePlanSaveModuleName["\u7ADE\u4E89\u5BF9\u624B\u5206\u6790\u7F16\u8F91"] = 2] = "\u7ADE\u4E89\u5BF9\u624B\u5206\u6790\u7F16\u8F91";
                StorePlanSaveModuleName[StorePlanSaveModuleName["\u5546\u54C1\u5206\u6790"] = 3] = "\u5546\u54C1\u5206\u6790";
                StorePlanSaveModuleName[StorePlanSaveModuleName["\u76EE\u6807\u5E02\u573A\u5B9A\u4F4D\u5206\u6790\u4E0E\u5546\u54C1\u5B9A\u4F4D"] = 4] = "\u76EE\u6807\u5E02\u573A\u5B9A\u4F4D\u5206\u6790\u4E0E\u5546\u54C1\u5B9A\u4F4D";
                StorePlanSaveModuleName[StorePlanSaveModuleName["\u5546\u54C1\u5B9A\u4EF7"] = 5] = "\u5546\u54C1\u5B9A\u4EF7";
                StorePlanSaveModuleName[StorePlanSaveModuleName["\u4FC3\u9500\u4E0E\u63A8\u5E7F\u7B56\u5212"] = 6] = "\u4FC3\u9500\u4E0E\u63A8\u5E7F\u7B56\u5212";
            })(StorePlanSaveModuleName = commonenum.StorePlanSaveModuleName || (commonenum.StorePlanSaveModuleName = {}));
            /**
             * 目标市场定位分析
             */
            var StorePlanTargetMarketName;
            (function (StorePlanTargetMarketName) {
                StorePlanTargetMarketName[StorePlanTargetMarketName["\u5E74\u9F84"] = 1] = "\u5E74\u9F84";
                StorePlanTargetMarketName[StorePlanTargetMarketName["\u804C\u4E1A"] = 2] = "\u804C\u4E1A";
                StorePlanTargetMarketName[StorePlanTargetMarketName["\u8D2D\u4E70\u529B"] = 3] = "\u8D2D\u4E70\u529B";
                StorePlanTargetMarketName[StorePlanTargetMarketName["\u7528\u6237\u5174\u8DA3"] = 4] = "\u7528\u6237\u5174\u8DA3";
            })(StorePlanTargetMarketName = commonenum.StorePlanTargetMarketName || (commonenum.StorePlanTargetMarketName = {}));
            /**
             * 商品定位
             */
            var StorePlanProductposition;
            (function (StorePlanProductposition) {
                StorePlanProductposition[StorePlanProductposition["\u5F15\u6D41\u6B3E"] = 0] = "\u5F15\u6D41\u6B3E";
                StorePlanProductposition[StorePlanProductposition["\u5229\u6DA6\u6B3E"] = 1] = "\u5229\u6DA6\u6B3E";
                StorePlanProductposition[StorePlanProductposition["\u5F62\u8C61\u6B3E"] = 2] = "\u5F62\u8C61\u6B3E";
                StorePlanProductposition[StorePlanProductposition["\u6D3B\u52A8\u6B3E"] = 3] = "\u6D3B\u52A8\u6B3E";
            })(StorePlanProductposition = commonenum.StorePlanProductposition || (commonenum.StorePlanProductposition = {}));
            /**
             * 促销方式
             */
            var storeplanPRomoWays;
            (function (storeplanPRomoWays) {
                storeplanPRomoWays[storeplanPRomoWays["\u4F18\u60E0\u5238"] = 1] = "\u4F18\u60E0\u5238";
                storeplanPRomoWays[storeplanPRomoWays["\u6EE1\u51CF"] = 2] = "\u6EE1\u51CF";
                storeplanPRomoWays[storeplanPRomoWays["\u6EE1\u9001\u8D60\u54C1"] = 3] = "\u6EE1\u9001\u8D60\u54C1";
                storeplanPRomoWays[storeplanPRomoWays["\u9650\u65F6\u6298\u6263"] = 4] = "\u9650\u65F6\u6298\u6263";
                storeplanPRomoWays[storeplanPRomoWays["\u8FD4\u73B0"] = 5] = "\u8FD4\u73B0";
                storeplanPRomoWays[storeplanPRomoWays["\u4E70\u9001"] = 6] = "\u4E70\u9001";
            })(storeplanPRomoWays = commonenum.storeplanPRomoWays || (commonenum.storeplanPRomoWays = {}));
            /**
             *开场策划类型：1、自我介绍，2、直播计划，3、营销活动，4、暖场活动
             */
            var OpenPlannType;
            (function (OpenPlannType) {
                OpenPlannType[OpenPlannType["\u81EA\u6211\u4ECB\u7ECD"] = 1] = "\u81EA\u6211\u4ECB\u7ECD";
                OpenPlannType[OpenPlannType["\u76F4\u64AD\u8BA1\u5212"] = 2] = "\u76F4\u64AD\u8BA1\u5212";
                OpenPlannType[OpenPlannType["\u8425\u9500\u6D3B\u52A8"] = 3] = "\u8425\u9500\u6D3B\u52A8";
                OpenPlannType[OpenPlannType["\u6696\u573A\u6D3B\u52A8"] = 4] = "\u6696\u573A\u6D3B\u52A8";
            })(OpenPlannType = commonenum.OpenPlannType || (commonenum.OpenPlannType = {}));
            /**
             *商品讲解策划类型：1、商品引入，2、售后，3、使用体验，4、特点，5、功效，6、价格，7、物流，8、下场直播预告，9、引导转化
             */
            var ProductExpPlanExpType;
            (function (ProductExpPlanExpType) {
                ProductExpPlanExpType[ProductExpPlanExpType["\u5546\u54C1\u5F15\u5165"] = 1] = "\u5546\u54C1\u5F15\u5165";
                ProductExpPlanExpType[ProductExpPlanExpType["\u552E\u540E"] = 2] = "\u552E\u540E";
                ProductExpPlanExpType[ProductExpPlanExpType["\u4F7F\u7528\u4F53\u9A8C"] = 3] = "\u4F7F\u7528\u4F53\u9A8C";
                ProductExpPlanExpType[ProductExpPlanExpType["\u7279\u70B9"] = 4] = "\u7279\u70B9";
                ProductExpPlanExpType[ProductExpPlanExpType["\u529F\u6548"] = 5] = "\u529F\u6548";
                ProductExpPlanExpType[ProductExpPlanExpType["\u4EF7\u683C"] = 6] = "\u4EF7\u683C";
                ProductExpPlanExpType[ProductExpPlanExpType["\u7269\u6D41"] = 7] = "\u7269\u6D41";
                ProductExpPlanExpType[ProductExpPlanExpType["\u4E0B\u573A\u76F4\u64AD\u9884\u544A"] = 8] = "\u4E0B\u573A\u76F4\u64AD\u9884\u544A";
                ProductExpPlanExpType[ProductExpPlanExpType["\u5F15\u5BFC\u8F6C\u5316"] = 9] = "\u5F15\u5BFC\u8F6C\u5316";
            })(ProductExpPlanExpType = commonenum.ProductExpPlanExpType || (commonenum.ProductExpPlanExpType = {}));
            /**
         * 移动类型：1、上移，2、下移
         */
            var MoveType;
            (function (MoveType) {
                MoveType[MoveType["\u4E0A\u79FB"] = 1] = "\u4E0A\u79FB";
                MoveType[MoveType["\u4E0B\u79FB"] = 2] = "\u4E0B\u79FB";
            })(MoveType = commonenum.MoveType || (commonenum.MoveType = {}));
            /**
        * 活动类型：1、优惠券，2、抽奖，3、秒杀
        */
            var MarketingType;
            (function (MarketingType) {
                MarketingType[MarketingType["\u4F18\u60E0\u5238"] = 1] = "\u4F18\u60E0\u5238";
                MarketingType[MarketingType["\u62BD\u5956"] = 2] = "\u62BD\u5956";
                MarketingType[MarketingType["\u79D2\u6740"] = 3] = "\u79D2\u6740";
            })(MarketingType = commonenum.MarketingType || (commonenum.MarketingType = {}));
            /**
             * 直播营销任务
             */
            var LivebroadcastTaskName;
            (function (LivebroadcastTaskName) {
                LivebroadcastTaskName[LivebroadcastTaskName["\u76F4\u64AD\u8425\u9500"] = 1] = "\u76F4\u64AD\u8425\u9500";
            })(LivebroadcastTaskName = commonenum.LivebroadcastTaskName || (commonenum.LivebroadcastTaskName = {}));
            /**
              * 网店营销策划方案任务
              */
            var StoreplanTaskName;
            (function (StoreplanTaskName) {
                StoreplanTaskName[StoreplanTaskName["\u7F51\u5E97\u8425\u9500\u7B56\u5212\u65B9\u6848"] = 1] = "\u7F51\u5E97\u8425\u9500\u7B56\u5212\u65B9\u6848";
            })(StoreplanTaskName = commonenum.StoreplanTaskName || (commonenum.StoreplanTaskName = {}));
            /**
             * 短视频营销任务
             */
            var VideoPlanTaskName;
            (function (VideoPlanTaskName) {
                VideoPlanTaskName[VideoPlanTaskName["\u77ED\u89C6\u9891\u8425\u9500"] = 1] = "\u77ED\u89C6\u9891\u8425\u9500";
            })(VideoPlanTaskName = commonenum.VideoPlanTaskName || (commonenum.VideoPlanTaskName = {}));
            /**
             * 短视频营销任务
             */
            var RuralTaskName;
            (function (RuralTaskName) {
                RuralTaskName[RuralTaskName["\u519C\u4EA7\u54C1\u9009\u54C1"] = 1] = "\u519C\u4EA7\u54C1\u9009\u54C1";
                RuralTaskName[RuralTaskName["\u519C\u4EA7\u54C1\u5E97\u94FA\u8FD0\u8425"] = 2] = "\u519C\u4EA7\u54C1\u5E97\u94FA\u8FD0\u8425";
                RuralTaskName[RuralTaskName["\u519C\u4EA7\u54C1\u65B0\u5A92\u4F53\u8425\u9500"] = 3] = "\u519C\u4EA7\u54C1\u65B0\u5A92\u4F53\u8425\u9500";
            })(RuralTaskName = commonenum.RuralTaskName || (commonenum.RuralTaskName = {}));
            /**
            * 跨境店铺运营任务
            */
            var CrossStoreTaskName;
            (function (CrossStoreTaskName) {
                CrossStoreTaskName[CrossStoreTaskName["\u5E97\u94FA\u9009\u54C1"] = 1] = "\u5E97\u94FA\u9009\u54C1";
                CrossStoreTaskName[CrossStoreTaskName["\u5E97\u94FA\u8FD0\u8425"] = 2] = "\u5E97\u94FA\u8FD0\u8425";
            })(CrossStoreTaskName = commonenum.CrossStoreTaskName || (commonenum.CrossStoreTaskName = {}));
            /**
             * 电商物流运营任务
             */
            var LogisticsTaskName;
            (function (LogisticsTaskName) {
                LogisticsTaskName[LogisticsTaskName["\u7535\u5546\u7269\u6D41"] = 1] = "\u7535\u5546\u7269\u6D41";
            })(LogisticsTaskName = commonenum.LogisticsTaskName || (commonenum.LogisticsTaskName = {}));
            /**
             * 是否开始评分：1、是，2、否
             */
            var IsStartScore;
            (function (IsStartScore) {
                IsStartScore[IsStartScore["\u662F"] = 1] = "\u662F";
                IsStartScore[IsStartScore["\u5426"] = 2] = "\u5426";
            })(IsStartScore = commonenum.IsStartScore || (commonenum.IsStartScore = {}));
            /**
             * 是否登录进入系统，1、是，2、否
             */
            var IsEnter;
            (function (IsEnter) {
                IsEnter[IsEnter["\u662F"] = 1] = "\u662F";
                IsEnter[IsEnter["\u5426"] = 2] = "\u5426";
            })(IsEnter = commonenum.IsEnter || (commonenum.IsEnter = {}));
            /**
             * 是否评分，1、是，2、否
             */
            var IsScore;
            (function (IsScore) {
                IsScore[IsScore["\u662F"] = 1] = "\u662F";
                IsScore[IsScore["\u5426"] = 2] = "\u5426";
            })(IsScore = commonenum.IsScore || (commonenum.IsScore = {}));
            /**
             * 异常状态，1、异常，2、正常，3、不显示
             */
            var AbnormalStatus;
            (function (AbnormalStatus) {
                AbnormalStatus[AbnormalStatus["\u5F02\u5E38"] = 1] = "\u5F02\u5E38";
                AbnormalStatus[AbnormalStatus["\u6B63\u5E38"] = 2] = "\u6B63\u5E38";
                AbnormalStatus[AbnormalStatus["\u4E0D\u663E\u793A"] = 3] = "\u4E0D\u663E\u793A";
            })(AbnormalStatus = commonenum.AbnormalStatus || (commonenum.AbnormalStatus = {}));
            /**
             * 统计区域
             */
            var ExperimentDistribution;
            (function (ExperimentDistribution) {
                ExperimentDistribution[ExperimentDistribution["0-60\u5206"] = 1] = "0-60\u5206";
                ExperimentDistribution[ExperimentDistribution["60-70\u5206"] = 2] = "60-70\u5206";
                ExperimentDistribution[ExperimentDistribution["70-80\u5206"] = 3] = "70-80\u5206";
                ExperimentDistribution[ExperimentDistribution["80-90\u5206"] = 4] = "80-90\u5206";
                ExperimentDistribution[ExperimentDistribution["90-100\u5206"] = 5] = "90-100\u5206";
            })(ExperimentDistribution = commonenum.ExperimentDistribution || (commonenum.ExperimentDistribution = {}));
            /**
             * 转换阿拉伯数字
             */
            var FormatNumber;
            (function (FormatNumber) {
                FormatNumber[FormatNumber["\u4E00"] = 1] = "\u4E00";
                FormatNumber[FormatNumber["\u4E8C"] = 2] = "\u4E8C";
                FormatNumber[FormatNumber["\u4E09"] = 3] = "\u4E09";
            })(FormatNumber = commonenum.FormatNumber || (commonenum.FormatNumber = {}));
            /**
             * 操作模块-商品描述模板设计
             */
            var CommoditydescribeOperatePoint;
            (function (CommoditydescribeOperatePoint) {
                CommoditydescribeOperatePoint[CommoditydescribeOperatePoint["\u5546\u54C1\u6807\u9898"] = 1] = "\u5546\u54C1\u6807\u9898";
                CommoditydescribeOperatePoint[CommoditydescribeOperatePoint["\u5546\u54C1\u4FC3\u9500\u6A21\u5757"] = 2] = "\u5546\u54C1\u4FC3\u9500\u6A21\u5757";
                CommoditydescribeOperatePoint[CommoditydescribeOperatePoint["\u5546\u54C1\u8BE6\u60C5\u5C55\u793A\u6A21\u5757"] = 3] = "\u5546\u54C1\u8BE6\u60C5\u5C55\u793A\u6A21\u5757";
                CommoditydescribeOperatePoint[CommoditydescribeOperatePoint["\u5546\u54C1\u7EC6\u8282\u5C55\u793A\u6A21\u5757"] = 4] = "\u5546\u54C1\u7EC6\u8282\u5C55\u793A\u6A21\u5757";
                CommoditydescribeOperatePoint[CommoditydescribeOperatePoint["\u8D2D\u7269\u8F85\u52A9\u6A21\u5757"] = 5] = "\u8D2D\u7269\u8F85\u52A9\u6A21\u5757";
            })(CommoditydescribeOperatePoint = commonenum.CommoditydescribeOperatePoint || (commonenum.CommoditydescribeOperatePoint = {}));
            /**
             * 操作模块-软文营销
             */
            var SoftmarketOperatePoint;
            (function (SoftmarketOperatePoint) {
                SoftmarketOperatePoint[SoftmarketOperatePoint["\u76EE\u6807\u7528\u6237\u5206\u6790"] = 1] = "\u76EE\u6807\u7528\u6237\u5206\u6790";
                SoftmarketOperatePoint[SoftmarketOperatePoint["\u8F6F\u6587\u7B56\u5212"] = 2] = "\u8F6F\u6587\u7B56\u5212";
                SoftmarketOperatePoint[SoftmarketOperatePoint["\u8F6F\u6587\u521B\u4F5C\u4E0E\u53D1\u5E03"] = 3] = "\u8F6F\u6587\u521B\u4F5C\u4E0E\u53D1\u5E03";
            })(SoftmarketOperatePoint = commonenum.SoftmarketOperatePoint || (commonenum.SoftmarketOperatePoint = {}));
            /**
             * 操作模块-网店推广
             */
            var OnlinepromotionOperatePoint;
            (function (OnlinepromotionOperatePoint) {
                // 商品标题与图片优化 = 1,
                // 推广计划基础设置 = 2,
                // 推广单元调整 = 3,
                // 推广单元设置 = 4
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u5173\u952E\u8BCD\u5206\u7C7B"] = 1] = "\u5173\u952E\u8BCD\u5206\u7C7B";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u6807\u9898\u7EC4\u5408"] = 2] = "\u6807\u9898\u7EC4\u5408";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u65E5\u9650\u989D"] = 3] = "\u65E5\u9650\u989D";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u6295\u653E\u5E73\u53F0"] = 4] = "\u6295\u653E\u5E73\u53F0";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u6295\u653E\u5730\u57DF"] = 5] = "\u6295\u653E\u5730\u57DF";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u6295\u653E\u65F6\u95F4"] = 6] = "\u6295\u653E\u65F6\u95F4";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u5173\u952E\u8BCD\u8C03\u6574"] = 7] = "\u5173\u952E\u8BCD\u8C03\u6574";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u7CBE\u9009\u4EBA\u7FA4\u8C03\u6574"] = 8] = "\u7CBE\u9009\u4EBA\u7FA4\u8C03\u6574";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u521B\u610F\u8C03\u6574"] = 9] = "\u521B\u610F\u8C03\u6574";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u65B0\u5EFA\u5546\u54C1\u63A8\u5E7F\u5355\u5143"] = 10] = "\u65B0\u5EFA\u5546\u54C1\u63A8\u5E7F\u5355\u5143";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u5173\u952E\u8BCD"] = 11] = "\u5173\u952E\u8BCD";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u7CBE\u9009\u4EBA\u7FA4"] = 12] = "\u7CBE\u9009\u4EBA\u7FA4";
                OnlinepromotionOperatePoint[OnlinepromotionOperatePoint["\u521B\u610F"] = 13] = "\u521B\u610F";
            })(OnlinepromotionOperatePoint = commonenum.OnlinepromotionOperatePoint || (commonenum.OnlinepromotionOperatePoint = {}));
            /**
             *  操作模块-客户服务与管理
             */
            var CustomerOperatePoint;
            (function (CustomerOperatePoint) {
                // 场景自动回复 = 1,
                // 问题自动回复 = 2,
                // 客户咨询回复 = 3,
                // 订单处理 = 4
                CustomerOperatePoint[CustomerOperatePoint["\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u8BDD\u672F\u9009\u62E9"] = 1] = "\u5BA2\u6237\u5206\u7C7B\u4E0E\u6C9F\u901A\u8BDD\u672F\u9009\u62E9";
                CustomerOperatePoint[CustomerOperatePoint["\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D"] = 2] = "\u5BA2\u6237\u54A8\u8BE2\u56DE\u590D";
                CustomerOperatePoint[CustomerOperatePoint["\u8BA2\u5355\u5904\u7406"] = 3] = "\u8BA2\u5355\u5904\u7406";
            })(CustomerOperatePoint = commonenum.CustomerOperatePoint || (commonenum.CustomerOperatePoint = {}));
            /**
             * 操作模块-新媒体营销
             */
            var NewmediaOperatePoint;
            (function (NewmediaOperatePoint) {
                NewmediaOperatePoint[NewmediaOperatePoint["\u77ED\u89C6\u9891\u5236\u4F5C\u4E0E\u77ED\u89C6\u9891\u53D1\u5E03"] = 1] = "\u77ED\u89C6\u9891\u5236\u4F5C\u4E0E\u77ED\u89C6\u9891\u53D1\u5E03";
                NewmediaOperatePoint[NewmediaOperatePoint["\u8425\u9500\u65B9\u6848\u4E3B\u9898\u7B56\u5212\uFF0C\u7528\u6237\u5206\u6790\u4E0E\u8425\u9500\u63A8\u5E7F\u7B56\u5212"] = 2] = "\u8425\u9500\u65B9\u6848\u4E3B\u9898\u7B56\u5212\uFF0C\u7528\u6237\u5206\u6790\u4E0E\u8425\u9500\u63A8\u5E7F\u7B56\u5212";
                NewmediaOperatePoint[NewmediaOperatePoint["\u8425\u9500\u6D3B\u52A8\u65B9\u6848\u4E0A\u4F20"] = 3] = "\u8425\u9500\u6D3B\u52A8\u65B9\u6848\u4E0A\u4F20";
            })(NewmediaOperatePoint = commonenum.NewmediaOperatePoint || (commonenum.NewmediaOperatePoint = {}));
            /**
             * 操作模块-直播营销
             */
            var LivebroadcastOperatePoint;
            (function (LivebroadcastOperatePoint) {
                LivebroadcastOperatePoint[LivebroadcastOperatePoint["\u76F4\u64AD\u7B56\u5212"] = 1] = "\u76F4\u64AD\u7B56\u5212";
                LivebroadcastOperatePoint[LivebroadcastOperatePoint["\u76F4\u64AD\u6267\u884C"] = 2] = "\u76F4\u64AD\u6267\u884C";
                LivebroadcastOperatePoint[LivebroadcastOperatePoint["\u76F4\u64AD\u8FD0\u7EF4"] = 3] = "\u76F4\u64AD\u8FD0\u7EF4";
            })(LivebroadcastOperatePoint = commonenum.LivebroadcastOperatePoint || (commonenum.LivebroadcastOperatePoint = {}));
            /**
             * 操作模块-网店营销策划方案网店推广
             */
            var StoreplanOperatePoint;
            (function (StoreplanOperatePoint) {
                StoreplanOperatePoint[StoreplanOperatePoint["\u7F51\u5E97\u57FA\u672C\u60C5\u51B5\u63CF\u8FF0"] = 1] = "\u7F51\u5E97\u57FA\u672C\u60C5\u51B5\u63CF\u8FF0";
                StoreplanOperatePoint[StoreplanOperatePoint["\u8D44\u91D1\u57FA\u7840\u89C4\u5212"] = 2] = "\u8D44\u91D1\u57FA\u7840\u89C4\u5212";
                StoreplanOperatePoint[StoreplanOperatePoint["SWOT\u5206\u6790"] = 3] = "SWOT\u5206\u6790";
                StoreplanOperatePoint[StoreplanOperatePoint["\u7ADE\u54C1\u5206\u6790"] = 4] = "\u7ADE\u54C1\u5206\u6790";
                StoreplanOperatePoint[StoreplanOperatePoint["\u76EE\u6807\u4EBA\u7FA4\u5206\u6790"] = 5] = "\u76EE\u6807\u4EBA\u7FA4\u5206\u6790";
                StoreplanOperatePoint[StoreplanOperatePoint["\u5E02\u573A\u6F5C\u529B\u5206\u6790"] = 6] = "\u5E02\u573A\u6F5C\u529B\u5206\u6790";
                StoreplanOperatePoint[StoreplanOperatePoint["\u5546\u54C1\u5B9A\u4EF7"] = 7] = "\u5546\u54C1\u5B9A\u4EF7";
                StoreplanOperatePoint[StoreplanOperatePoint["\u4FC3\u9500\u5229\u76CA\u70B9\u8BBE\u8BA1"] = 8] = "\u4FC3\u9500\u5229\u76CA\u70B9\u8BBE\u8BA1";
                StoreplanOperatePoint[StoreplanOperatePoint["\u63A8\u5E7F\u7B56\u7565\u8BBE\u8BA1"] = 9] = "\u63A8\u5E7F\u7B56\u7565\u8BBE\u8BA1";
                StoreplanOperatePoint[StoreplanOperatePoint["\u6CD5\u5F8B\u6CD5\u89C4\u4FDD\u969C"] = 10] = "\u6CD5\u5F8B\u6CD5\u89C4\u4FDD\u969C";
                StoreplanOperatePoint[StoreplanOperatePoint["\u8D39\u7528\u9884\u7B97"] = 11] = "\u8D39\u7528\u9884\u7B97";
                StoreplanOperatePoint[StoreplanOperatePoint["PPT\u4E0A\u4F20"] = 12] = "PPT\u4E0A\u4F20";
            })(StoreplanOperatePoint = commonenum.StoreplanOperatePoint || (commonenum.StoreplanOperatePoint = {}));
            /**
             * 操作模块-短视频营销
             */
            var VideoPlanPoint;
            (function (VideoPlanPoint) {
                VideoPlanPoint[VideoPlanPoint["\u5185\u5BB9\u7B56\u5212"] = 1] = "\u5185\u5BB9\u7B56\u5212";
                VideoPlanPoint[VideoPlanPoint["\u77ED\u89C6\u9891\u5236\u4F5C"] = 2] = "\u77ED\u89C6\u9891\u5236\u4F5C";
                VideoPlanPoint[VideoPlanPoint["\u77ED\u89C6\u9891\u53D1\u5E03"] = 3] = "\u77ED\u89C6\u9891\u53D1\u5E03";
                VideoPlanPoint[VideoPlanPoint["\u6548\u679C\u5206\u6790"] = 4] = "\u6548\u679C\u5206\u6790";
            })(VideoPlanPoint = commonenum.VideoPlanPoint || (commonenum.VideoPlanPoint = {}));
            /**
             * 操作模块-农村电商
             */
            var RuralPoint;
            (function (RuralPoint) {
                RuralPoint[RuralPoint["\u519C\u4EA7\u54C1\u9009\u54C1"] = 1] = "\u519C\u4EA7\u54C1\u9009\u54C1";
                RuralPoint[RuralPoint["\u5E97\u94FA\u8BBE\u7F6E"] = 2] = "\u5E97\u94FA\u8BBE\u7F6E";
                RuralPoint[RuralPoint["\u5E97\u94FA\u88C5\u4FEE"] = 3] = "\u5E97\u94FA\u88C5\u4FEE";
                RuralPoint[RuralPoint["\u5546\u54C1\u7BA1\u7406"] = 4] = "\u5546\u54C1\u7BA1\u7406";
                RuralPoint[RuralPoint["\u57FA\u7840\u4FC3\u9500"] = 5] = "\u57FA\u7840\u4FC3\u9500";
                RuralPoint[RuralPoint["\u521B\u610F\u8425\u9500"] = 6] = "\u521B\u610F\u8425\u9500";
                RuralPoint[RuralPoint["\u76F4\u64AD\u63A8\u5E7F"] = 7] = "\u76F4\u64AD\u63A8\u5E7F";
                RuralPoint[RuralPoint["\u8BA2\u5355\u53D1\u8D27"] = 8] = "\u8BA2\u5355\u53D1\u8D27";
                RuralPoint[RuralPoint["\u552E\u540E\u8BA2\u5355"] = 9] = "\u552E\u540E\u8BA2\u5355";
                RuralPoint[RuralPoint["\u6570\u636E\u4E2D\u5FC3"] = 10] = "\u6570\u636E\u4E2D\u5FC3";
                RuralPoint[RuralPoint["\u519C\u4EA7\u54C1\u65B0\u5A92\u4F53\u8425\u9500"] = 11] = "\u519C\u4EA7\u54C1\u65B0\u5A92\u4F53\u8425\u9500";
            })(RuralPoint = commonenum.RuralPoint || (commonenum.RuralPoint = {}));
            /**
             * 操作模块-跨境店铺运营
             */
            var CrossStorePoint;
            (function (CrossStorePoint) {
                CrossStorePoint[CrossStorePoint["\u5E97\u94FA\u9009\u54C1"] = 1] = "\u5E97\u94FA\u9009\u54C1";
                CrossStorePoint[CrossStorePoint["\u5E97\u94FA\u8BBE\u7F6E"] = 2] = "\u5E97\u94FA\u8BBE\u7F6E";
                CrossStorePoint[CrossStorePoint["\u5546\u54C1\u53D1\u5E03"] = 3] = "\u5546\u54C1\u53D1\u5E03";
                CrossStorePoint[CrossStorePoint["\u5546\u54C1\u7EF4\u62A4"] = 4] = "\u5546\u54C1\u7EF4\u62A4";
                CrossStorePoint[CrossStorePoint["\u5E73\u53F0\u6D3B\u52A8"] = 5] = "\u5E73\u53F0\u6D3B\u52A8";
                CrossStorePoint[CrossStorePoint["\u5E97\u94FA\u6D3B\u52A8"] = 6] = "\u5E97\u94FA\u6D3B\u52A8";
                CrossStorePoint[CrossStorePoint["\u5E97\u94FA\u8425\u9500"] = 7] = "\u5E97\u94FA\u8425\u9500";
                CrossStorePoint[CrossStorePoint["\u8BA2\u5355\u7BA1\u7406"] = 8] = "\u8BA2\u5355\u7BA1\u7406";
                CrossStorePoint[CrossStorePoint["Feedback"] = 9] = "Feedback";
                CrossStorePoint[CrossStorePoint["Reviews"] = 10] = "Reviews";
            })(CrossStorePoint = commonenum.CrossStorePoint || (commonenum.CrossStorePoint = {}));
            /**
             * 操作模块-电商物流
             */
            var LogisticPoint;
            (function (LogisticPoint) {
                LogisticPoint[LogisticPoint["\u8BBE\u5907\u7BA1\u7406"] = 1] = "\u8BBE\u5907\u7BA1\u7406";
                LogisticPoint[LogisticPoint["\u5165\u5E93\u7BA1\u7406"] = 2] = "\u5165\u5E93\u7BA1\u7406";
                LogisticPoint[LogisticPoint["\u4ED3\u50A8\u89C4\u5212"] = 3] = "\u4ED3\u50A8\u89C4\u5212";
                LogisticPoint[LogisticPoint["\u5E93\u5B58\u9884\u8B66"] = 4] = "\u5E93\u5B58\u9884\u8B66";
                LogisticPoint[LogisticPoint["\u5408\u4F5C\u7269\u6D41\u7BA1\u7406"] = 5] = "\u5408\u4F5C\u7269\u6D41\u7BA1\u7406";
                LogisticPoint[LogisticPoint["\u53D1\u8D27\u7269\u6D41\u7BA1\u7406"] = 6] = "\u53D1\u8D27\u7269\u6D41\u7BA1\u7406";
                LogisticPoint[LogisticPoint["\u9006\u5411\u7269\u6D41\u7BA1\u7406"] = 7] = "\u9006\u5411\u7269\u6D41\u7BA1\u7406";
                LogisticPoint[LogisticPoint["\u5FEB\u9012\u53D6\u4EF6"] = 8] = "\u5FEB\u9012\u53D6\u4EF6";
                LogisticPoint[LogisticPoint["\u5FEB\u9012\u96C6\u6563"] = 9] = "\u5FEB\u9012\u96C6\u6563";
                LogisticPoint[LogisticPoint["\u8FD0\u8F93\u89C4\u5212"] = 10] = "\u8FD0\u8F93\u89C4\u5212";
            })(LogisticPoint = commonenum.LogisticPoint || (commonenum.LogisticPoint = {}));
            /**
             * 操作状态：1.已完成， 2.未完成
             */
            var OperateStatus;
            (function (OperateStatus) {
                OperateStatus[OperateStatus["\u5DF2\u5B8C\u6210"] = 1] = "\u5DF2\u5B8C\u6210";
                OperateStatus[OperateStatus["\u672A\u5B8C\u6210"] = 2] = "\u672A\u5B8C\u6210";
            })(OperateStatus = commonenum.OperateStatus || (commonenum.OperateStatus = {}));
            var DimensionKey1;
            (function (DimensionKey1) {
                DimensionKey1[DimensionKey1["\u4FE1\u606F\u6574\u7406"] = 1] = "\u4FE1\u606F\u6574\u7406";
                DimensionKey1[DimensionKey1["\u6587\u6848\u64B0\u5199"] = 2] = "\u6587\u6848\u64B0\u5199";
                DimensionKey1[DimensionKey1["\u56FE\u7247\u8BBE\u8BA1"] = 3] = "\u56FE\u7247\u8BBE\u8BA1";
            })(DimensionKey1 = commonenum.DimensionKey1 || (commonenum.DimensionKey1 = {}));
            var DimensionKey2;
            (function (DimensionKey2) {
                DimensionKey2[DimensionKey2["\u7528\u6237\u5206\u6790"] = 1] = "\u7528\u6237\u5206\u6790";
                DimensionKey2[DimensionKey2["\u8F6F\u6587\u7B56\u5212"] = 2] = "\u8F6F\u6587\u7B56\u5212";
                DimensionKey2[DimensionKey2["\u8F6F\u6587\u521B\u4F5C"] = 3] = "\u8F6F\u6587\u521B\u4F5C";
                DimensionKey2[DimensionKey2["\u8F6F\u6587\u53D1\u5E03"] = 4] = "\u8F6F\u6587\u53D1\u5E03";
            })(DimensionKey2 = commonenum.DimensionKey2 || (commonenum.DimensionKey2 = {}));
            var DimensionKey3;
            (function (DimensionKey3) {
                DimensionKey3[DimensionKey3["SEO\u4F18\u5316"] = 1] = "SEO\u4F18\u5316";
                DimensionKey3[DimensionKey3["\u5E7F\u544A\u6295\u653E"] = 2] = "\u5E7F\u544A\u6295\u653E";
                DimensionKey3[DimensionKey3["\u6570\u636E\u5206\u6790"] = 3] = "\u6570\u636E\u5206\u6790";
                DimensionKey3[DimensionKey3["\u521B\u610F\u7B56\u5212"] = 4] = "\u521B\u610F\u7B56\u5212";
            })(DimensionKey3 = commonenum.DimensionKey3 || (commonenum.DimensionKey3 = {}));
            var DimensionKey4;
            (function (DimensionKey4) {
                DimensionKey4[DimensionKey4["\u552E\u524D\u670D\u52A1"] = 1] = "\u552E\u524D\u670D\u52A1";
                DimensionKey4[DimensionKey4["\u552E\u4E2D\u670D\u52A1"] = 2] = "\u552E\u4E2D\u670D\u52A1";
                DimensionKey4[DimensionKey4["\u552E\u540E\u670D\u52A1"] = 3] = "\u552E\u540E\u670D\u52A1";
                DimensionKey4[DimensionKey4["\u5BA2\u6237\u5173\u7CFB\u7EF4\u62A4"] = 4] = "\u5BA2\u6237\u5173\u7CFB\u7EF4\u62A4";
            })(DimensionKey4 = commonenum.DimensionKey4 || (commonenum.DimensionKey4 = {}));
            var DimensionKey5;
            (function (DimensionKey5) {
                DimensionKey5[DimensionKey5["\u5E02\u573A\u8C03\u7814"] = 1] = "\u5E02\u573A\u8C03\u7814";
                DimensionKey5[DimensionKey5["\u8425\u9500\u7B56\u5212"] = 2] = "\u8425\u9500\u7B56\u5212";
                DimensionKey5[DimensionKey5["\u5185\u5BB9\u5236\u4F5C\u53D1\u5E03"] = 3] = "\u5185\u5BB9\u5236\u4F5C\u53D1\u5E03";
                DimensionKey5[DimensionKey5["\u65B0\u5A92\u4F53\u63A8\u5E7F"] = 4] = "\u65B0\u5A92\u4F53\u63A8\u5E7F";
            })(DimensionKey5 = commonenum.DimensionKey5 || (commonenum.DimensionKey5 = {}));
            var DimensionKey6;
            (function (DimensionKey6) {
                DimensionKey6[DimensionKey6["\u76F4\u64AD\u7B56\u5212"] = 1] = "\u76F4\u64AD\u7B56\u5212";
                DimensionKey6[DimensionKey6["\u76F4\u64AD\u6267\u884C"] = 2] = "\u76F4\u64AD\u6267\u884C";
                DimensionKey6[DimensionKey6["\u76F4\u64AD\u8FD0\u7EF4"] = 3] = "\u76F4\u64AD\u8FD0\u7EF4";
            })(DimensionKey6 = commonenum.DimensionKey6 || (commonenum.DimensionKey6 = {}));
            var DimensionKey7;
            (function (DimensionKey7) {
                DimensionKey7[DimensionKey7["\u5E02\u573A\u5206\u6790"] = 1] = "\u5E02\u573A\u5206\u6790";
                DimensionKey7[DimensionKey7["\u5546\u54C1\u5206\u6790\u4E0E\u5B9A\u4F4D"] = 2] = "\u5546\u54C1\u5206\u6790\u4E0E\u5B9A\u4F4D";
                DimensionKey7[DimensionKey7["\u4FC3\u9500\u4E0E\u63A8\u5E7F\u7B56\u5212"] = 3] = "\u4FC3\u9500\u4E0E\u63A8\u5E7F\u7B56\u5212";
                DimensionKey7[DimensionKey7["\u8425\u9500\u65B9\u6848\u7B56\u5212"] = 4] = "\u8425\u9500\u65B9\u6848\u7B56\u5212";
            })(DimensionKey7 = commonenum.DimensionKey7 || (commonenum.DimensionKey7 = {}));
            var WritepLan;
            (function (WritepLan) {
                WritepLan[WritepLan["\u7F51\u5E97\u57FA\u672C\u60C5\u51B5"] = 1] = "\u7F51\u5E97\u57FA\u672C\u60C5\u51B5";
                WritepLan[WritepLan["\u5E02\u573A\u6F5C\u529B\u5206\u6790"] = 2] = "\u5E02\u573A\u6F5C\u529B\u5206\u6790";
                WritepLan[WritepLan["\u5546\u54C1\u5E02\u573A\u5B9A\u4F4D"] = 3] = "\u5546\u54C1\u5E02\u573A\u5B9A\u4F4D";
                WritepLan[WritepLan["\u5546\u54C1\u5B9A\u4EF7"] = 4] = "\u5546\u54C1\u5B9A\u4EF7";
                WritepLan[WritepLan["\u7F51\u5E97\u63A8\u5E7F\u65B9\u5F0F"] = 5] = "\u7F51\u5E97\u63A8\u5E7F\u65B9\u5F0F";
                WritepLan[WritepLan["\u7F51\u5E97\u4FC3\u9500\u65B9\u5F0F"] = 6] = "\u7F51\u5E97\u4FC3\u9500\u65B9\u5F0F";
            })(WritepLan = commonenum.WritepLan || (commonenum.WritepLan = {}));
            /**
             * 视频类型：1.教程类 2.展示类 3.创意类 4.情怀类 5.其他
             */
            var VideoType;
            (function (VideoType) {
                VideoType[VideoType["\u6559\u7A0B\u7C7B"] = 1] = "\u6559\u7A0B\u7C7B";
                VideoType[VideoType["\u5C55\u793A\u7C7B"] = 2] = "\u5C55\u793A\u7C7B";
                VideoType[VideoType["\u521B\u610F\u7C7B"] = 3] = "\u521B\u610F\u7C7B";
                VideoType[VideoType["\u60C5\u6000\u7C7B"] = 4] = "\u60C5\u6000\u7C7B";
            })(VideoType = commonenum.VideoType || (commonenum.VideoType = {}));
            /**
             * 视频背景：1.实拍背景 2.虚拟背景
             */
            var BackGroud;
            (function (BackGroud) {
                BackGroud[BackGroud["\u5B9E\u62CD\u80CC\u666F"] = 1] = "\u5B9E\u62CD\u80CC\u666F";
                BackGroud[BackGroud["\u865A\u62DF\u80CC\u666F"] = 2] = "\u865A\u62DF\u80CC\u666F";
            })(BackGroud = commonenum.BackGroud || (commonenum.BackGroud = {}));
            /**
             * 视频人物类型：1.单人出境 2.多人出镜
             */
            var CharacterType;
            (function (CharacterType) {
                CharacterType[CharacterType["\u5355\u4EBA\u51FA\u5883"] = 1] = "\u5355\u4EBA\u51FA\u5883";
                CharacterType[CharacterType["\u591A\u4EBA\u51FA\u955C"] = 2] = "\u591A\u4EBA\u51FA\u955C";
            })(CharacterType = commonenum.CharacterType || (commonenum.CharacterType = {}));
            var Platform;
            (function (Platform) {
                Platform[Platform["\u6296\u97F3"] = 1] = "\u6296\u97F3";
                Platform[Platform["\u5FEB\u624B"] = 2] = "\u5FEB\u624B";
                Platform[Platform["\u5C0F\u7EA2\u4E66"] = 3] = "\u5C0F\u7EA2\u4E66";
                Platform[Platform["\u4ECA\u65E5\u5934\u6761"] = 4] = "\u4ECA\u65E5\u5934\u6761";
                Platform[Platform["\u5FAE\u89C6"] = 5] = "\u5FAE\u89C6";
                Platform[Platform["\u54D4\u54E9\u54D4\u54E9"] = 6] = "\u54D4\u54E9\u54D4\u54E9";
                Platform[Platform["\u897F\u74DC\u89C6\u9891"] = 7] = "\u897F\u74DC\u89C6\u9891";
            })(Platform = commonenum.Platform || (commonenum.Platform = {}));
            var PlatformLow;
            (function (PlatformLow) {
                PlatformLow[PlatformLow["\u6296\u97F3"] = 1] = "\u6296\u97F3";
                PlatformLow[PlatformLow["\u5FEB\u624B"] = 2] = "\u5FEB\u624B";
                PlatformLow[PlatformLow["\u5C0F\u7EA2\u4E66"] = 3] = "\u5C0F\u7EA2\u4E66";
                PlatformLow[PlatformLow["\u4ECA\u65E5\u5934\u6761"] = 4] = "\u4ECA\u65E5\u5934\u6761";
                PlatformLow[PlatformLow["\u5FAE\u89C6"] = 5] = "\u5FAE\u89C6";
                PlatformLow[PlatformLow["\u54D4\u54E9\u54D4\u54E9"] = 6] = "\u54D4\u54E9\u54D4\u54E9";
                PlatformLow[PlatformLow["\u897F\u74DC\u89C6\u9891"] = 7] = "\u897F\u74DC\u89C6\u9891";
                PlatformLow[PlatformLow["\u65E0"] = 8] = "\u65E0";
            })(PlatformLow = commonenum.PlatformLow || (commonenum.PlatformLow = {}));
            var PlatformLowReason;
            (function (PlatformLowReason) {
                PlatformLowReason[PlatformLowReason["\u6807\u9898\u3001\u5C01\u9762\u4E0D\u591F\u5438\u5F15\u4EBA"] = 1] = "\u6807\u9898\u3001\u5C01\u9762\u4E0D\u591F\u5438\u5F15\u4EBA";
                PlatformLowReason[PlatformLowReason["\u89C6\u9891\u4E3A\u539F\u521B"] = 2] = "\u89C6\u9891\u4E3A\u539F\u521B";
                PlatformLowReason[PlatformLowReason["\u89C6\u9891\u5185\u5BB9\u4E0D\u53D7\u7528\u6237\u6B22\u8FCE"] = 3] = "\u89C6\u9891\u5185\u5BB9\u4E0D\u53D7\u7528\u6237\u6B22\u8FCE";
                PlatformLowReason[PlatformLowReason["\u7528\u6237\u7FA4\u5B9A\u4F4D\u5C0F\u4F17"] = 4] = "\u7528\u6237\u7FA4\u5B9A\u4F4D\u5C0F\u4F17";
                PlatformLowReason[PlatformLowReason["\u65E0"] = 5] = "\u65E0";
            })(PlatformLowReason = commonenum.PlatformLowReason || (commonenum.PlatformLowReason = {}));
            /**
             * 流量来源占比最低：1.视频推荐 2.同城 3.粉丝 4.其他
             */
            var FlowRateLow;
            (function (FlowRateLow) {
                FlowRateLow[FlowRateLow["\u89C6\u9891\u63A8\u8350"] = 1] = "\u89C6\u9891\u63A8\u8350";
                FlowRateLow[FlowRateLow["\u540C\u57CE"] = 2] = "\u540C\u57CE";
                FlowRateLow[FlowRateLow["\u7C89\u4E1D"] = 3] = "\u7C89\u4E1D";
                FlowRateLow[FlowRateLow["\u5176\u4ED6"] = 4] = "\u5176\u4ED6";
            })(FlowRateLow = commonenum.FlowRateLow || (commonenum.FlowRateLow = {}));
            /**
            * 后台文件地址
            */
            var StaticFiles;
            (function (StaticFiles) {
                StaticFiles["coverImageUrl"] = "/staticfiles/video/";
                StaticFiles["audioUrl"] = "/staticfiles/audio/";
                StaticFiles["imageUrl"] = "/staticfiles/images/";
                StaticFiles["videoUrl"] = "/staticfiles/video/";
                StaticFiles["reversevideoUrl"] = "/staticfiles/reversevideo/";
                StaticFiles["completevideoUrl"] = "/staticfiles/complete/"; //最终视频地址
            })(StaticFiles = commonenum.StaticFiles || (commonenum.StaticFiles = {}));
            /**
             * 农产品种类
             */
            var RuralCategory;
            (function (RuralCategory) {
                RuralCategory[RuralCategory["\u6C34\u679C"] = 1] = "\u6C34\u679C";
                RuralCategory[RuralCategory["\u852C\u83DC"] = 2] = "\u852C\u83DC";
                RuralCategory[RuralCategory["\u79BD\u755C\u8089\u86CB"] = 3] = "\u79BD\u755C\u8089\u86CB";
                RuralCategory[RuralCategory["\u6C34\u4EA7"] = 4] = "\u6C34\u4EA7";
                RuralCategory[RuralCategory["\u519C\u526F\u52A0\u5DE5"] = 5] = "\u519C\u526F\u52A0\u5DE5";
                RuralCategory[RuralCategory["\u7CAE\u6CB9\u7C73\u9762"] = 6] = "\u7CAE\u6CB9\u7C73\u9762";
                RuralCategory[RuralCategory["\u79CD\u5B50\u79CD\u82D7"] = 7] = "\u79CD\u5B50\u79CD\u82D7";
                RuralCategory[RuralCategory["\u82D7\u6728\u82B1\u8349"] = 8] = "\u82D7\u6728\u82B1\u8349";
            })(RuralCategory = commonenum.RuralCategory || (commonenum.RuralCategory = {}));
            var PublishWeek;
            (function (PublishWeek) {
                PublishWeek[PublishWeek["\u5468\u4E00"] = 1] = "\u5468\u4E00";
                PublishWeek[PublishWeek["\u5468\u4E8C"] = 2] = "\u5468\u4E8C";
                PublishWeek[PublishWeek["\u5468\u4E09"] = 3] = "\u5468\u4E09";
                PublishWeek[PublishWeek["\u5468\u56DB"] = 4] = "\u5468\u56DB";
                PublishWeek[PublishWeek["\u5468\u4E94"] = 5] = "\u5468\u4E94";
                PublishWeek[PublishWeek["\u5468\u516D"] = 6] = "\u5468\u516D";
                PublishWeek[PublishWeek["\u5468\u65E5"] = 7] = "\u5468\u65E5";
            })(PublishWeek = commonenum.PublishWeek || (commonenum.PublishWeek = {}));
            var FlowRatePromotion;
            (function (FlowRatePromotion) {
                FlowRatePromotion[FlowRatePromotion["\u63D0\u5347\u89C6\u9891\u5C01\u9762\u3001\u6587\u6848"] = 1] = "\u63D0\u5347\u89C6\u9891\u5C01\u9762\u3001\u6587\u6848";
                FlowRatePromotion[FlowRatePromotion["\u6295\u653E\u4ED8\u8D39\u5E7F\u544A"] = 2] = "\u6295\u653E\u4ED8\u8D39\u5E7F\u544A";
                FlowRatePromotion[FlowRatePromotion["\u521B\u4F5C\u7C89\u4E1D\u559C\u6B22\u7684\u5185\u5BB9"] = 3] = "\u521B\u4F5C\u7C89\u4E1D\u559C\u6B22\u7684\u5185\u5BB9";
                FlowRatePromotion[FlowRatePromotion["\u589E\u52A0\u793E\u4EA4\u5A92\u4F53\u7B49\u7B2C\u4E09\u65B9\u5E73\u53F0\u6295\u653E\u6BD4\u4F8B\uFF0C\u591A\u5E73\u53F0\u5168\u9762\u63A8\u5E7F"] = 4] = "\u589E\u52A0\u793E\u4EA4\u5A92\u4F53\u7B49\u7B2C\u4E09\u65B9\u5E73\u53F0\u6295\u653E\u6BD4\u4F8B\uFF0C\u591A\u5E73\u53F0\u5168\u9762\u63A8\u5E7F";
            })(FlowRatePromotion = commonenum.FlowRatePromotion || (commonenum.FlowRatePromotion = {}));
            var TradeType;
            (function (TradeType) {
                TradeType[TradeType["\u4F4E\u4E8E"] = 1] = "\u4F4E\u4E8E";
                TradeType[TradeType["\u7B49\u4E8E"] = 2] = "\u7B49\u4E8E";
                TradeType[TradeType["\u9AD8\u4E8E"] = 3] = "\u9AD8\u4E8E";
            })(TradeType = commonenum.TradeType || (commonenum.TradeType = {}));
            var Satisfaction;
            (function (Satisfaction) {
                Satisfaction[Satisfaction["\u6EE1\u610F"] = 1] = "\u6EE1\u610F";
                Satisfaction[Satisfaction["\u4E00\u822C"] = 2] = "\u4E00\u822C";
                Satisfaction[Satisfaction["\u4E0D\u6EE1\u610F"] = 3] = "\u4E0D\u6EE1\u610F";
            })(Satisfaction = commonenum.Satisfaction || (commonenum.Satisfaction = {}));
            var ExchangePromotion;
            (function (ExchangePromotion) {
                ExchangePromotion[ExchangePromotion["\u63D0\u4F9B\u7B80\u5355\u4FBF\u6377\u7684\u8D2D\u4E70\u6E20\u9053"] = 1] = "\u63D0\u4F9B\u7B80\u5355\u4FBF\u6377\u7684\u8D2D\u4E70\u6E20\u9053";
                ExchangePromotion[ExchangePromotion["\u4FDD\u8BC1\u89C6\u9891\u7684\u8C03\u6027\u4E0E\u4EA7\u54C1\u76F8\u7B26"] = 2] = "\u4FDD\u8BC1\u89C6\u9891\u7684\u8C03\u6027\u4E0E\u4EA7\u54C1\u76F8\u7B26";
                ExchangePromotion[ExchangePromotion["\u5728\u89C6\u9891\u4E2D\u6559\u5BFC\u7C89\u4E1D\u5982\u4F55\u70B9\u51FB"] = 3] = "\u5728\u89C6\u9891\u4E2D\u6559\u5BFC\u7C89\u4E1D\u5982\u4F55\u70B9\u51FB";
                ExchangePromotion[ExchangePromotion["\u5C06\u4EA7\u54C1\u878D\u5165\u573A\u666F\u4E2D\u62CD\u6444"] = 4] = "\u5C06\u4EA7\u54C1\u878D\u5165\u573A\u666F\u4E2D\u62CD\u6444";
            })(ExchangePromotion = commonenum.ExchangePromotion || (commonenum.ExchangePromotion = {}));
            var HeadComponent;
            (function (HeadComponent) {
                HeadComponent[HeadComponent["\u89C6\u9891\u6A21\u5757"] = 1] = "\u89C6\u9891\u6A21\u5757";
                HeadComponent[HeadComponent["\u5E97\u94FA\u516C\u544A"] = 2] = "\u5E97\u94FA\u516C\u544A";
                HeadComponent[HeadComponent["\u4F18\u60E0\u4FE1\u606F"] = 3] = "\u4F18\u60E0\u4FE1\u606F";
            })(HeadComponent = commonenum.HeadComponent || (commonenum.HeadComponent = {}));
            /**
             *促销类型
             */
            var MarketType;
            (function (MarketType) {
                MarketType[MarketType["\u5E97\u94FA\u6EE1\u51CF"] = 1] = "\u5E97\u94FA\u6EE1\u51CF";
                MarketType[MarketType["\u4F18\u60E0\u5238"] = 2] = "\u4F18\u60E0\u5238";
                MarketType[MarketType["\u8DE8\u5E97\u6EE1\u8FD4"] = 3] = "\u8DE8\u5E97\u6EE1\u8FD4";
                MarketType[MarketType["\u9650\u65F6\u9650\u91CF\u8D2D"] = 4] = "\u9650\u65F6\u9650\u91CF\u8D2D";
            })(MarketType = commonenum.MarketType || (commonenum.MarketType = {}));
            /**
             * 优惠券类型：1.单品优惠券 2.店铺优惠券 3.裂变优惠券
             */
            var CouponType;
            (function (CouponType) {
                CouponType[CouponType["\u5355\u54C1\u4F18\u60E0\u5238"] = 1] = "\u5355\u54C1\u4F18\u60E0\u5238";
                CouponType[CouponType["\u5E97\u94FA\u4F18\u60E0\u5238"] = 2] = "\u5E97\u94FA\u4F18\u60E0\u5238";
                CouponType[CouponType["\u88C2\u53D8\u4F18\u60E0\u5238"] = 3] = "\u88C2\u53D8\u4F18\u60E0\u5238";
            })(CouponType = commonenum.CouponType || (commonenum.CouponType = {}));
            /**
             * 促销模式：1.拼团 2.预售 3.周期购 4.众筹
             */
            var InnovationType;
            (function (InnovationType) {
                InnovationType[InnovationType["\u62FC\u56E2"] = 1] = "\u62FC\u56E2";
                InnovationType[InnovationType["\u9884\u552E"] = 2] = "\u9884\u552E";
                InnovationType[InnovationType["\u5468\u671F\u8D2D"] = 3] = "\u5468\u671F\u8D2D";
                InnovationType[InnovationType["\u4F17\u7B79"] = 4] = "\u4F17\u7B79";
            })(InnovationType = commonenum.InnovationType || (commonenum.InnovationType = {}));
            /**
             * 拼团类型：1.普通团 2.新人团 3.会员团
             */
            var GroupType;
            (function (GroupType) {
                GroupType[GroupType["\u666E\u901A\u56E2"] = 1] = "\u666E\u901A\u56E2";
                GroupType[GroupType["\u65B0\u4EBA\u56E2"] = 2] = "\u65B0\u4EBA\u56E2";
                GroupType[GroupType["\u4F1A\u5458\u56E2"] = 3] = "\u4F1A\u5458\u56E2";
            })(GroupType = commonenum.GroupType || (commonenum.GroupType = {}));
            /**
             * 限制用户类型：1.无限制 2.新人用户 3.会员用户
             */
            var LimitUserType;
            (function (LimitUserType) {
                LimitUserType[LimitUserType["\u65E0\u9650\u5236"] = 1] = "\u65E0\u9650\u5236";
                LimitUserType[LimitUserType["\u65B0\u4EBA\u7528\u6237"] = 2] = "\u65B0\u4EBA\u7528\u6237";
                LimitUserType[LimitUserType["\u4F1A\u5458\u7528\u6237"] = 3] = "\u4F1A\u5458\u7528\u6237";
            })(LimitUserType = commonenum.LimitUserType || (commonenum.LimitUserType = {}));
            /**
             * 配送模式
             */
            var DeliveryMode;
            (function (DeliveryMode) {
                DeliveryMode[DeliveryMode["\u6BCF\u65E5\u914D\u9001"] = 1] = "\u6BCF\u65E5\u914D\u9001";
                DeliveryMode[DeliveryMode["\u5DE5\u4F5C\u65E5\u6BCF\u5929\u914D\u9001"] = 2] = "\u5DE5\u4F5C\u65E5\u6BCF\u5929\u914D\u9001";
                DeliveryMode[DeliveryMode["\u5468\u672B\u6BCF\u5929\u914D\u9001"] = 3] = "\u5468\u672B\u6BCF\u5929\u914D\u9001";
                DeliveryMode[DeliveryMode["\u9694\u5929\u914D\u9001"] = 4] = "\u9694\u5929\u914D\u9001";
            })(DeliveryMode = commonenum.DeliveryMode || (commonenum.DeliveryMode = {}));
            /**
             * 发货仓选择：1.前置仓 2.区域仓 3.产地仓
             */
            var Warehouse;
            (function (Warehouse) {
                Warehouse[Warehouse["\u524D\u7F6E\u4ED3"] = 1] = "\u524D\u7F6E\u4ED3";
                Warehouse[Warehouse["\u533A\u57DF\u4ED3"] = 2] = "\u533A\u57DF\u4ED3";
                Warehouse[Warehouse["\u4EA7\u5730\u4ED3"] = 3] = "\u4EA7\u5730\u4ED3";
            })(Warehouse = commonenum.Warehouse || (commonenum.Warehouse = {}));
            /**
             * 特殊要求
             */
            var SpecialRequire;
            (function (SpecialRequire) {
                SpecialRequire[SpecialRequire["\u6563\u88C5\u8FD0\u8F93"] = 1] = "\u6563\u88C5\u8FD0\u8F93";
                SpecialRequire[SpecialRequire["\u51B7\u51BB\u8FD0\u8F93"] = 2] = "\u51B7\u51BB\u8FD0\u8F93";
                SpecialRequire[SpecialRequire["\u51B7\u85CF\u8FD0\u8F93"] = 3] = "\u51B7\u85CF\u8FD0\u8F93";
                SpecialRequire[SpecialRequire["\u6052\u6E29\u8FD0\u8F93"] = 4] = "\u6052\u6E29\u8FD0\u8F93";
            })(SpecialRequire = commonenum.SpecialRequire || (commonenum.SpecialRequire = {}));
            /**
             * 承诺送达时间
             */
            var DeliveryTime;
            (function (DeliveryTime) {
                DeliveryTime[DeliveryTime["\u5F53\u5929"] = 1] = "\u5F53\u5929";
                DeliveryTime[DeliveryTime["24\u5C0F\u65F6"] = 2] = "24\u5C0F\u65F6";
                DeliveryTime[DeliveryTime["7\u5929"] = 3] = "7\u5929";
            })(DeliveryTime = commonenum.DeliveryTime || (commonenum.DeliveryTime = {}));
            /**
             * 物流设置
             */
            var Delivery;
            (function (Delivery) {
                Delivery[Delivery["\u987A\u4E30\u7279\u60E0"] = 1] = "\u987A\u4E30\u7279\u60E0";
                Delivery[Delivery["\u987A\u4E30\u6807\u5FEB"] = 2] = "\u987A\u4E30\u6807\u5FEB";
                Delivery[Delivery["\u987A\u4E30\u5373\u65E5"] = 3] = "\u987A\u4E30\u5373\u65E5";
            })(Delivery = commonenum.Delivery || (commonenum.Delivery = {}));
            /**
             * 处理结果：1.退换货 2.退款 3.退货退款 4.退差价 5.驳回
             */
            var HandlerResult;
            (function (HandlerResult) {
                HandlerResult[HandlerResult["\u9000\u6362\u8D27"] = 1] = "\u9000\u6362\u8D27";
                HandlerResult[HandlerResult["\u9000\u6B3E"] = 2] = "\u9000\u6B3E";
                HandlerResult[HandlerResult["\u9000\u8D27\u9000\u6B3E"] = 3] = "\u9000\u8D27\u9000\u6B3E";
                HandlerResult[HandlerResult["\u9000\u5DEE\u4EF7"] = 4] = "\u9000\u5DEE\u4EF7";
                HandlerResult[HandlerResult["\u9A73\u56DE"] = 5] = "\u9A73\u56DE";
            })(HandlerResult = commonenum.HandlerResult || (commonenum.HandlerResult = {}));
            /**
             * 售后留言：1.已同意本次售后服务申请 2.请按要求提供图片凭证 3.生鲜食品不支持7天无理由退货 4.轻微损伤不支持理赔 5.产品信息均经过认证，支持溯源 6.已超出售后服务范围
             */
            var AfterSaleMessage;
            (function (AfterSaleMessage) {
                AfterSaleMessage[AfterSaleMessage["\u5DF2\u540C\u610F\u672C\u6B21\u552E\u540E\u670D\u52A1\u7533\u8BF7"] = 1] = "\u5DF2\u540C\u610F\u672C\u6B21\u552E\u540E\u670D\u52A1\u7533\u8BF7";
                AfterSaleMessage[AfterSaleMessage["\u8BF7\u6309\u8981\u6C42\u63D0\u4F9B\u56FE\u7247\u51ED\u8BC1"] = 2] = "\u8BF7\u6309\u8981\u6C42\u63D0\u4F9B\u56FE\u7247\u51ED\u8BC1";
                AfterSaleMessage[AfterSaleMessage["\u751F\u9C9C\u98DF\u54C1\u4E0D\u652F\u63017\u5929\u65E0\u7406\u7531\u9000\u8D27"] = 3] = "\u751F\u9C9C\u98DF\u54C1\u4E0D\u652F\u63017\u5929\u65E0\u7406\u7531\u9000\u8D27";
                AfterSaleMessage[AfterSaleMessage["\u8F7B\u5FAE\u635F\u4F24\u4E0D\u652F\u6301\u7406\u8D54"] = 4] = "\u8F7B\u5FAE\u635F\u4F24\u4E0D\u652F\u6301\u7406\u8D54";
                AfterSaleMessage[AfterSaleMessage["\u4EA7\u54C1\u4FE1\u606F\u5747\u7ECF\u8FC7\u8BA4\u8BC1\uFF0C\u652F\u6301\u6EAF\u6E90"] = 5] = "\u4EA7\u54C1\u4FE1\u606F\u5747\u7ECF\u8FC7\u8BA4\u8BC1\uFF0C\u652F\u6301\u6EAF\u6E90";
                AfterSaleMessage[AfterSaleMessage["\u5DF2\u8D85\u51FA\u552E\u540E\u670D\u52A1\u8303\u56F4"] = 6] = "\u5DF2\u8D85\u51FA\u552E\u540E\u670D\u52A1\u8303\u56F4";
            })(AfterSaleMessage = commonenum.AfterSaleMessage || (commonenum.AfterSaleMessage = {}));
            /**
             * 信息引用
             */
            var Reference;
            (function (Reference) {
                Reference[Reference["\u552E\u540E\u670D\u52A1\u4E66"] = 1] = "\u552E\u540E\u670D\u52A1\u4E66";
                Reference[Reference["\u6EAF\u6E90\u4FE1\u606F"] = 2] = "\u6EAF\u6E90\u4FE1\u606F";
                Reference[Reference["\u5DF2\u540C\u610F\u7533\u8BF7\u65E0\u9700\u5F15\u7528"] = 3] = "\u5DF2\u540C\u610F\u7533\u8BF7\u65E0\u9700\u5F15\u7528";
            })(Reference = commonenum.Reference || (commonenum.Reference = {}));
            var ShipWay;
            (function (ShipWay) {
                ShipWay[ShipWay["\u90AE\u653F\u5C0F\u5305\uFF08e\u90AE\u5B9D\uFF0C\u4E2D\u56FD\u90AE\u653F\u5C0F\u5305\uFF0C\u65B0\u52A0\u5761\u90AE\u653F\u5C0F\u5305\u7B49\uFF09"] = 1] = "\u90AE\u653F\u5C0F\u5305\uFF08e\u90AE\u5B9D\uFF0C\u4E2D\u56FD\u90AE\u653F\u5C0F\u5305\uFF0C\u65B0\u52A0\u5761\u90AE\u653F\u5C0F\u5305\u7B49\uFF09";
                ShipWay[ShipWay["\u4E13\u7EBF\u7269\u6D41\uFF08\u5357\u7F8E\u4E13\u7EBF\u3001\u6B27\u7F8E\u4E13\u7EBF\u3001\u4FC4\u7F57\u65AF\u4E13\u7EBF\u7B49\uFF09"] = 2] = "\u4E13\u7EBF\u7269\u6D41\uFF08\u5357\u7F8E\u4E13\u7EBF\u3001\u6B27\u7F8E\u4E13\u7EBF\u3001\u4FC4\u7F57\u65AF\u4E13\u7EBF\u7B49\uFF09";
                ShipWay[ShipWay["\u56FD\u9645\u5FEB\u9012\uFF08\u987A\u4E30\u56FD\u9645\u3001\u56FD\u9645EMS\u3001UPS\u7B49\uFF09"] = 3] = "\u56FD\u9645\u5FEB\u9012\uFF08\u987A\u4E30\u56FD\u9645\u3001\u56FD\u9645EMS\u3001UPS\u7B49\uFF09";
            })(ShipWay = commonenum.ShipWay || (commonenum.ShipWay = {}));
            /**
             * 活动名称
             */
            var ActivityName;
            (function (ActivityName) {
                ActivityName[ActivityName["\u54C1\u724C\u95EA\u8D2D\u6D3B\u52A8"] = 1] = "\u54C1\u724C\u95EA\u8D2D\u6D3B\u52A8";
                ActivityName[ActivityName["\u9ED1\u8272\u661F\u671F\u4E94\u5927\u4FC3"] = 2] = "\u9ED1\u8272\u661F\u671F\u4E94\u5927\u4FC3";
                ActivityName[ActivityName["\u56E2\u8D2D\u6D3B\u52A8"] = 3] = "\u56E2\u8D2D\u6D3B\u52A8";
                ActivityName[ActivityName["\u8D85\u7EA7\u5E73\u53F0\u6298\u6263"] = 4] = "\u8D85\u7EA7\u5E73\u53F0\u6298\u6263";
            })(ActivityName = commonenum.ActivityName || (commonenum.ActivityName = {}));
            /**
             * 广告类型
             */
            var SloganType;
            (function (SloganType) {
                SloganType[SloganType["\u54C1\u724C\u63A8\u5E7F\uFF08\u94BB\u5C55\u5E7F\u544A\u4F4D\u7B49\uFF09"] = 1] = "\u54C1\u724C\u63A8\u5E7F\uFF08\u94BB\u5C55\u5E7F\u544A\u4F4D\u7B49\uFF09";
                SloganType[SloganType["\u5546\u54C1\u63A8\u5E7F\uFF08\u76F4\u901A\u8F66\u3001\u5173\u952E\u8BCD\u5E7F\u544A\u4F4D\u7B49\uFF09"] = 2] = "\u5546\u54C1\u63A8\u5E7F\uFF08\u76F4\u901A\u8F66\u3001\u5173\u952E\u8BCD\u5E7F\u544A\u4F4D\u7B49\uFF09";
                SloganType[SloganType["\u5C55\u793A\u63A8\u5E7F\uFF08\u5C55\u793A\u5E7F\u544A\u7B49\uFF09"] = 3] = "\u5C55\u793A\u63A8\u5E7F\uFF08\u5C55\u793A\u5E7F\u544A\u7B49\uFF09";
            })(SloganType = commonenum.SloganType || (commonenum.SloganType = {}));
            /**
             * 邮件标题
             */
            var EmailTitle;
            (function (EmailTitle) {
                EmailTitle[EmailTitle["\u5305\u542B\u65F6\u6548\u4FE1\u606F\uFF08\u4F8B\uFF1ADaily\u3001Weekly\u7B49\u8BCD\uFF09"] = 1] = "\u5305\u542B\u65F6\u6548\u4FE1\u606F\uFF08\u4F8B\uFF1ADaily\u3001Weekly\u7B49\u8BCD\uFF09";
                EmailTitle[EmailTitle["\u5305\u542B\u4E8B\u4EF6\u4FE1\u606F\uFF08\u4F8B\uFF1A50% Off\u3001Special Discount\u7B49\uFF09"] = 2] = "\u5305\u542B\u4E8B\u4EF6\u4FE1\u606F\uFF08\u4F8B\uFF1A50% Off\u3001Special Discount\u7B49\uFF09";
                EmailTitle[EmailTitle["\u5305\u542B\u63D0\u793A\uFF08\u4F8B\uFF1ADon't Miss\u7B49\u8BCD\uFF09"] = 3] = "\u5305\u542B\u63D0\u793A\uFF08\u4F8B\uFF1ADon't Miss\u7B49\u8BCD\uFF09";
                EmailTitle[EmailTitle["\u5305\u542B\u5185\u5BB9\u4FE1\u606F\uFF08\u4F8B\uFF1AOperation Video\u7B49\uFF09"] = 4] = "\u5305\u542B\u5185\u5BB9\u4FE1\u606F\uFF08\u4F8B\uFF1AOperation Video\u7B49\uFF09";
                EmailTitle[EmailTitle["\u5305\u542B\u95EE\u5019\u4FE1\u606F\uFF08\u4F8B\uFF1AHello\u7B49\uFF09"] = 5] = "\u5305\u542B\u95EE\u5019\u4FE1\u606F\uFF08\u4F8B\uFF1AHello\u7B49\uFF09";
                EmailTitle[EmailTitle["\u5305\u542B\u54C1\u724C\u4FE1\u606F\uFF08\u4F8B\uFF1AHuawei\u3001Xiaomi\u7B49\uFF09"] = 6] = "\u5305\u542B\u54C1\u724C\u4FE1\u606F\uFF08\u4F8B\uFF1AHuawei\u3001Xiaomi\u7B49\uFF09";
            })(EmailTitle = commonenum.EmailTitle || (commonenum.EmailTitle = {}));
            /**
             * 邮件内容
             */
            var EmailContent;
            (function (EmailContent) {
                EmailContent[EmailContent["\u4FC3\u9500\u4FE1\u606F"] = 1] = "\u4FC3\u9500\u4FE1\u606F";
                EmailContent[EmailContent["\u65B0\u54C1\u4E0A\u5E02"] = 2] = "\u65B0\u54C1\u4E0A\u5E02";
                EmailContent[EmailContent["\u4EA7\u54C1\u653B\u7565"] = 3] = "\u4EA7\u54C1\u653B\u7565";
                EmailContent[EmailContent["\u884C\u4E1A\u8D44\u8BAF"] = 4] = "\u884C\u4E1A\u8D44\u8BAF";
                EmailContent[EmailContent["\u7ECF\u6D4E\u5F62\u52BF"] = 5] = "\u7ECF\u6D4E\u5F62\u52BF";
                EmailContent[EmailContent["\u5E02\u573A\u4FE1\u606F"] = 6] = "\u5E02\u573A\u4FE1\u606F";
            })(EmailContent = commonenum.EmailContent || (commonenum.EmailContent = {}));
            /**
             * 辅助信息
             */
            var EmailAssit;
            (function (EmailAssit) {
                EmailAssit[EmailAssit["\u94FE\u63A5\uFF08\u4EA7\u54C1\u3001\u4F18\u60E0\u5238\u3001\u5E97\u94FA\u7B49\uFF09"] = 1] = "\u94FE\u63A5\uFF08\u4EA7\u54C1\u3001\u4F18\u60E0\u5238\u3001\u5E97\u94FA\u7B49\uFF09";
                EmailAssit[EmailAssit["\u76F8\u5173\u56FE\u7247"] = 2] = "\u76F8\u5173\u56FE\u7247";
                EmailAssit[EmailAssit["\u76F8\u5173\u89C6\u9891"] = 3] = "\u76F8\u5173\u89C6\u9891";
            })(EmailAssit = commonenum.EmailAssit || (commonenum.EmailAssit = {}));
            /**
             * 客户群体
             */
            var CustomerGroup;
            (function (CustomerGroup) {
                CustomerGroup[CustomerGroup["\u5728\u5E97\u94FA\u590D\u8D2D\u8FC7\u5546\u54C1\u7684\u5BA2\u6237"] = 1] = "\u5728\u5E97\u94FA\u590D\u8D2D\u8FC7\u5546\u54C1\u7684\u5BA2\u6237";
                CustomerGroup[CustomerGroup["\u5E97\u94FA\u4F1A\u5458"] = 2] = "\u5E97\u94FA\u4F1A\u5458";
                CustomerGroup[CustomerGroup["\u5E97\u94FA\u7C89\u4E1D"] = 3] = "\u5E97\u94FA\u7C89\u4E1D";
                CustomerGroup[CustomerGroup["\u9886\u53D6\u8FC7\u5E97\u94FA\u4F18\u60E0\u5238\u4F46\u672A\u6D88\u8D39\u7684\u7528\u6237"] = 4] = "\u9886\u53D6\u8FC7\u5E97\u94FA\u4F18\u60E0\u5238\u4F46\u672A\u6D88\u8D39\u7684\u7528\u6237";
                CustomerGroup[CustomerGroup["\u5546\u54C1\u52A0\u8D2D\u4F46\u672A\u4E0B\u5355\u7684\u5BA2\u6237"] = 5] = "\u5546\u54C1\u52A0\u8D2D\u4F46\u672A\u4E0B\u5355\u7684\u5BA2\u6237";
                CustomerGroup[CustomerGroup["\u8D2D\u4E70\u5E97\u94FA\u5546\u54C1\u8D85\u8FC73\u4E2A\u6708\u7684\u5BA2\u6237"] = 6] = "\u8D2D\u4E70\u5E97\u94FA\u5546\u54C1\u8D85\u8FC73\u4E2A\u6708\u7684\u5BA2\u6237";
                CustomerGroup[CustomerGroup["\u6536\u85CF\u8FC7\u5E97\u94FA\u5546\u54C1\u8FD8\u672A\u4E0B\u5355\u7684\u7528\u6237"] = 7] = "\u6536\u85CF\u8FC7\u5E97\u94FA\u5546\u54C1\u8FD8\u672A\u4E0B\u5355\u7684\u7528\u6237";
                CustomerGroup[CustomerGroup["\u8BA2\u9605\u8FC7\u5E97\u94FA\u7684\u7528\u6237"] = 8] = "\u8BA2\u9605\u8FC7\u5E97\u94FA\u7684\u7528\u6237";
                CustomerGroup[CustomerGroup["\u6700\u8FD1\u4E00\u4E2A\u6708\u4E0B\u5355\u4F46\u672A\u652F\u4ED8\u7684\u7528\u6237"] = 9] = "\u6700\u8FD1\u4E00\u4E2A\u6708\u4E0B\u5355\u4F46\u672A\u652F\u4ED8\u7684\u7528\u6237";
            })(CustomerGroup = commonenum.CustomerGroup || (commonenum.CustomerGroup = {}));
            /**
             * 地域
             */
            var Area;
            (function (Area) {
                Area[Area["\u7F8E\u56FD"] = 1] = "\u7F8E\u56FD";
                Area[Area["\u4FC4\u7F57\u65AF"] = 2] = "\u4FC4\u7F57\u65AF";
                Area[Area["\u6FB3\u5927\u5229\u4E9A"] = 3] = "\u6FB3\u5927\u5229\u4E9A";
                Area[Area["\u82F1\u56FD"] = 4] = "\u82F1\u56FD";
                Area[Area["\u65E5\u672C"] = 5] = "\u65E5\u672C";
                Area[Area["\u5DF4\u897F"] = 6] = "\u5DF4\u897F";
                Area[Area["\u6CD5\u56FD"] = 7] = "\u6CD5\u56FD";
            })(Area = commonenum.Area || (commonenum.Area = {}));
            /**
             * 性别
             */
            var Gender;
            (function (Gender) {
                Gender[Gender["\u7537\u6027"] = 1] = "\u7537\u6027";
                Gender[Gender["\u5973\u6027"] = 2] = "\u5973\u6027";
            })(Gender = commonenum.Gender || (commonenum.Gender = {}));
            /**
             * 年龄
             */
            var Ages;
            (function (Ages) {
                Ages[Ages["18-24\u5C81"] = 1] = "18-24\u5C81";
                Ages[Ages["25-34\u5C81"] = 2] = "25-34\u5C81";
                Ages[Ages["35-44\u5C81"] = 3] = "35-44\u5C81";
                Ages[Ages["45-54\u5C81"] = 4] = "45-54\u5C81";
                Ages[Ages["55-64\u5C81"] = 5] = "55-64\u5C81";
                Ages[Ages["65\u5C81\u53CA\u4EE5\u4E0A"] = 6] = "65\u5C81\u53CA\u4EE5\u4E0A";
            })(Ages = commonenum.Ages || (commonenum.Ages = {}));
            /**
             * 兴趣标签
             */
            var Interests;
            (function (Interests) {
                Interests[Interests["\u7F8E\u98DF"] = 11] = "\u7F8E\u98DF";
                Interests[Interests["\u97F3\u4E50"] = 12] = "\u97F3\u4E50";
                Interests[Interests["\u65C5\u6E38"] = 13] = "\u65C5\u6E38";
                Interests[Interests["\u79D1\u6280"] = 14] = "\u79D1\u6280";
                Interests[Interests["\u6BCD\u5A74"] = 15] = "\u6BCD\u5A74";
                Interests[Interests["\u52A8\u6F2B"] = 16] = "\u52A8\u6F2B";
                Interests[Interests["\u65F6\u5C1A"] = 17] = "\u65F6\u5C1A";
                Interests[Interests["\u6C7D\u8F66"] = 18] = "\u6C7D\u8F66";
                Interests[Interests["\u6444\u5F71"] = 19] = "\u6444\u5F71";
                Interests[Interests["\u4F53\u80B2"] = 20] = "\u4F53\u80B2";
                Interests[Interests["\u5A31\u4E50"] = 21] = "\u5A31\u4E50";
                Interests[Interests["\u7F8E\u5986"] = 22] = "\u7F8E\u5986";
                Interests[Interests["\u7535\u7ADE"] = 23] = "\u7535\u7ADE";
                Interests[Interests["\u7ECF\u6D4E"] = 24] = "\u7ECF\u6D4E";
            })(Interests = commonenum.Interests || (commonenum.Interests = {}));
            /**
            * 活动类型
            */
            var ActivityType;
            (function (ActivityType) {
                ActivityType[ActivityType["\u5E97\u94FA\u6D3B\u52A8"] = 1] = "\u5E97\u94FA\u6D3B\u52A8";
                ActivityType[ActivityType["\u5E73\u53F0\u6D3B\u52A8"] = 2] = "\u5E73\u53F0\u6D3B\u52A8";
            })(ActivityType = commonenum.ActivityType || (commonenum.ActivityType = {}));
            /**
            * 推广目标
            */
            var PromotionTarget;
            (function (PromotionTarget) {
                PromotionTarget[PromotionTarget["\u63D0\u9AD8\u7F51\u5E97\u8BBF\u5BA2\u91CF"] = 11] = "\u63D0\u9AD8\u7F51\u5E97\u8BBF\u5BA2\u91CF";
                PromotionTarget[PromotionTarget["\u63D0\u9AD8\u7F51\u5E97\u77E5\u540D\u5EA6"] = 12] = "\u63D0\u9AD8\u7F51\u5E97\u77E5\u540D\u5EA6";
                PromotionTarget[PromotionTarget["\u589E\u52A0\u7F51\u5E97\u7C89\u4E1D\u6570"] = 13] = "\u589E\u52A0\u7F51\u5E97\u7C89\u4E1D\u6570";
                PromotionTarget[PromotionTarget["\u63D0\u9AD8\u7F51\u5E97\u5FE0\u8BDA\u5EA6"] = 14] = "\u63D0\u9AD8\u7F51\u5E97\u5FE0\u8BDA\u5EA6";
                PromotionTarget[PromotionTarget["\u964D\u4F4E\u7F51\u5E97\u5E93\u5B58\u6210\u672C"] = 15] = "\u964D\u4F4E\u7F51\u5E97\u5E93\u5B58\u6210\u672C";
                PromotionTarget[PromotionTarget["\u964D\u4F4E\u7F51\u5E97\u83B7\u5BA2\u6210\u672C"] = 16] = "\u964D\u4F4E\u7F51\u5E97\u83B7\u5BA2\u6210\u672C";
                PromotionTarget[PromotionTarget["\u63D0\u9AD8\u7F51\u5E97\u8BA2\u5355\u8F6C\u5316\u91CF"] = 17] = "\u63D0\u9AD8\u7F51\u5E97\u8BA2\u5355\u8F6C\u5316\u91CF";
                PromotionTarget[PromotionTarget["\u589E\u52A0\u7F51\u5E97\u9500\u552E\u4EA4\u6613\u989D"] = 18] = "\u589E\u52A0\u7F51\u5E97\u9500\u552E\u4EA4\u6613\u989D";
                PromotionTarget[PromotionTarget["\u63D0\u9AD8\u7F51\u5E97\u5BA2\u5355\u4EF7"] = 19] = "\u63D0\u9AD8\u7F51\u5E97\u5BA2\u5355\u4EF7";
                PromotionTarget[PromotionTarget["\u63D0\u9AD8\u7F51\u5E97\u5546\u54C1\u590D\u8D2D\u7387"] = 20] = "\u63D0\u9AD8\u7F51\u5E97\u5546\u54C1\u590D\u8D2D\u7387";
            })(PromotionTarget = commonenum.PromotionTarget || (commonenum.PromotionTarget = {}));
            /**
             *推广方式-站内推广-免费
             */
            var FreeInPromotionWay;
            (function (FreeInPromotionWay) {
                FreeInPromotionWay[FreeInPromotionWay["\u7535\u5546\u8BBA\u575B"] = 1] = "\u7535\u5546\u8BBA\u575B";
                FreeInPromotionWay[FreeInPromotionWay["\u7535\u5546\u5E73\u53F0\u8F6F\u6587"] = 2] = "\u7535\u5546\u5E73\u53F0\u8F6F\u6587";
                FreeInPromotionWay[FreeInPromotionWay["\u7535\u5546\u793E\u533A"] = 3] = "\u7535\u5546\u793E\u533A";
                FreeInPromotionWay[FreeInPromotionWay["\u7535\u5546\u5E73\u53F0\u514D\u8D39\u6D3B\u52A8"] = 4] = "\u7535\u5546\u5E73\u53F0\u514D\u8D39\u6D3B\u52A8";
            })(FreeInPromotionWay = commonenum.FreeInPromotionWay || (commonenum.FreeInPromotionWay = {}));
            /**
             * 推广方式-站内推广-付费
             */
            var PayInPromotionWay;
            (function (PayInPromotionWay) {
                PayInPromotionWay[PayInPromotionWay["\u76F4\u901A\u8F66"] = 1] = "\u76F4\u901A\u8F66";
                PayInPromotionWay[PayInPromotionWay["\u8D85\u7EA7\u94BB\u5C55"] = 2] = "\u8D85\u7EA7\u94BB\u5C55";
                PayInPromotionWay[PayInPromotionWay["\u8D85\u7EA7\u5356\u9738"] = 3] = "\u8D85\u7EA7\u5356\u9738";
                PayInPromotionWay[PayInPromotionWay["\u63A8\u5E7F\u63AE\u5BA2"] = 4] = "\u63A8\u5E7F\u63AE\u5BA2";
                PayInPromotionWay[PayInPromotionWay["\u8D85\u7EA7\u63A8\u8350"] = 5] = "\u8D85\u7EA7\u63A8\u8350";
            })(PayInPromotionWay = commonenum.PayInPromotionWay || (commonenum.PayInPromotionWay = {}));
            /**
             * 推广方式-站外推广-免费
             */
            var FreeOutPromotionWay;
            (function (FreeOutPromotionWay) {
                FreeOutPromotionWay[FreeOutPromotionWay["\u8F6F\u6587\u8425\u9500"] = 1] = "\u8F6F\u6587\u8425\u9500";
                FreeOutPromotionWay[FreeOutPromotionWay["\u77ED\u89C6\u9891\u8425\u9500"] = 2] = "\u77ED\u89C6\u9891\u8425\u9500";
                FreeOutPromotionWay[FreeOutPromotionWay["\u79CD\u8349\u7B14\u8BB0\u8425\u9500"] = 3] = "\u79CD\u8349\u7B14\u8BB0\u8425\u9500";
                FreeOutPromotionWay[FreeOutPromotionWay["\u81EA\u5EFA\u7F51\u7AD9\u8425\u9500"] = 4] = "\u81EA\u5EFA\u7F51\u7AD9\u8425\u9500";
            })(FreeOutPromotionWay = commonenum.FreeOutPromotionWay || (commonenum.FreeOutPromotionWay = {}));
            /**
             * 推广方式-站外推广-付费
             */
            var PayOutPromotionWay;
            (function (PayOutPromotionWay) {
                PayOutPromotionWay[PayOutPromotionWay["\u767E\u5EA6\u641C\u7D22\u63A8\u5E7F"] = 1] = "\u767E\u5EA6\u641C\u7D22\u63A8\u5E7F";
                PayOutPromotionWay[PayOutPromotionWay["\u5934\u6761\u5E7F\u544A\u6295\u653E"] = 2] = "\u5934\u6761\u5E7F\u544A\u6295\u653E";
                PayOutPromotionWay[PayOutPromotionWay["\u5FAE\u535A\u5E7F\u544A\u6295\u653E"] = 3] = "\u5FAE\u535A\u5E7F\u544A\u6295\u653E";
                PayOutPromotionWay[PayOutPromotionWay["\u5C0F\u7EA2\u4E66\u5E7F\u544A\u6295\u653E"] = 4] = "\u5C0F\u7EA2\u4E66\u5E7F\u544A\u6295\u653E";
                PayOutPromotionWay[PayOutPromotionWay["\u6296\u97F3\u5E7F\u544A\u6295\u653E"] = 5] = "\u6296\u97F3\u5E7F\u544A\u6295\u653E";
            })(PayOutPromotionWay = commonenum.PayOutPromotionWay || (commonenum.PayOutPromotionWay = {}));
            /**
             * 匹配方式
             */
            var MatchMode;
            (function (MatchMode) {
                MatchMode[MatchMode["\u5E7F\u6CDB\u5339\u914D"] = 1] = "\u5E7F\u6CDB\u5339\u914D";
                MatchMode[MatchMode["\u8BCD\u7EC4\u5339\u914D"] = 2] = "\u8BCD\u7EC4\u5339\u914D";
                MatchMode[MatchMode["\u5B8C\u5168\u5339\u914D"] = 3] = "\u5B8C\u5168\u5339\u914D";
            })(MatchMode = commonenum.MatchMode || (commonenum.MatchMode = {}));
            /**
             * 营销形式
             */
            var MaketForm;
            (function (MaketForm) {
                MaketForm[MaketForm["\u7EAF\u6587\u672C"] = 1] = "\u7EAF\u6587\u672C";
                MaketForm[MaketForm["\u56FE\u6587\u5F62\u5F0F"] = 2] = "\u56FE\u6587\u5F62\u5F0F";
                MaketForm[MaketForm["\u7EAF\u56FE\u7247"] = 3] = "\u7EAF\u56FE\u7247";
                MaketForm[MaketForm["\u77ED\u89C6\u9891"] = 4] = "\u77ED\u89C6\u9891";
            })(MaketForm = commonenum.MaketForm || (commonenum.MaketForm = {}));
            /**
             * 营销平台
             */
            var MaketPlat;
            (function (MaketPlat) {
                MaketPlat[MaketPlat["Facebook"] = 1] = "Facebook";
                MaketPlat[MaketPlat["Twitter"] = 2] = "Twitter";
                MaketPlat[MaketPlat["Pinterest"] = 3] = "Pinterest";
                MaketPlat[MaketPlat["Youtube"] = 4] = "Youtube";
                MaketPlat[MaketPlat["Tiktok"] = 5] = "Tiktok";
            })(MaketPlat = commonenum.MaketPlat || (commonenum.MaketPlat = {}));
            /**
             * 内容定位
             */
            var ContentLocation;
            (function (ContentLocation) {
                ContentLocation[ContentLocation["\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD"] = 1] = "\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD";
                ContentLocation[ContentLocation["\u9886\u57DF\u76F8\u5173\u5E72\u8D27+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD"] = 2] = "\u9886\u57DF\u76F8\u5173\u5E72\u8D27+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD";
                ContentLocation[ContentLocation["\u54C1\u724C\u6545\u4E8B+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD"] = 3] = "\u54C1\u724C\u6545\u4E8B+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD";
                ContentLocation[ContentLocation["\u4E0E\u4F01\u4E1A\u76F8\u5173\u7684\u6709\u8DA3\u5185\u5BB9+\u9886\u57DF\u76F8\u5173\u5185\u5BB9+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD"] = 4] = "\u4E0E\u4F01\u4E1A\u76F8\u5173\u7684\u6709\u8DA3\u5185\u5BB9+\u9886\u57DF\u76F8\u5173\u5185\u5BB9+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD";
                ContentLocation[ContentLocation["\u9886\u57DF\u76F8\u5173\u5E72\u8D27+\u54C1\u724C\u6545\u4E8B+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD"] = 5] = "\u9886\u57DF\u76F8\u5173\u5E72\u8D27+\u54C1\u724C\u6545\u4E8B+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD";
                ContentLocation[ContentLocation["\u5404\u79CD\u9886\u57DF\u7684\u6709\u8DA3\u5185\u5BB9+\u5404\u79CD\u9886\u57DF\u5E72\u8D27+\u54C1\u724C\u6545\u4E8B+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD"] = 6] = "\u5404\u79CD\u9886\u57DF\u7684\u6709\u8DA3\u5185\u5BB9+\u5404\u79CD\u9886\u57DF\u5E72\u8D27+\u54C1\u724C\u6545\u4E8B+\u81EA\u5BB6\u4EA7\u54C1\u4ECB\u7ECD";
                ContentLocation[ContentLocation["\u9886\u57DF\u76F8\u5173\u5E72\u8D27"] = 7] = "\u9886\u57DF\u76F8\u5173\u5E72\u8D27";
            })(ContentLocation = commonenum.ContentLocation || (commonenum.ContentLocation = {}));
            /**
             * 发布时间
             */
            var PublishDate;
            (function (PublishDate) {
                PublishDate[PublishDate["0:00-02:00"] = 11] = "0:00-02:00";
                PublishDate[PublishDate["02:00-04:00"] = 12] = "02:00-04:00";
                PublishDate[PublishDate["04:00-06:00"] = 13] = "04:00-06:00";
                PublishDate[PublishDate["06:00-08:00"] = 14] = "06:00-08:00";
                PublishDate[PublishDate["08:00-10:00"] = 15] = "08:00-10:00";
                PublishDate[PublishDate["10:00-12:00"] = 16] = "10:00-12:00";
                PublishDate[PublishDate["12:00-14:00"] = 17] = "12:00-14:00";
                PublishDate[PublishDate["14:00-16:00"] = 18] = "14:00-16:00";
                PublishDate[PublishDate["16:00-18:00"] = 19] = "16:00-18:00";
                PublishDate[PublishDate["18:00-20:00"] = 20] = "18:00-20:00";
                PublishDate[PublishDate["20:00-22:00"] = 21] = "20:00-22:00";
                PublishDate[PublishDate["22:00-24:00"] = 22] = "22:00-24:00";
            })(PublishDate = commonenum.PublishDate || (commonenum.PublishDate = {}));
            /**
             * 发布频率
             */
            var ReleaseFrequency;
            (function (ReleaseFrequency) {
                ReleaseFrequency[ReleaseFrequency["\u4E00\u59293\u6B21\u53CA\u4EE5\u4E0A"] = 1] = "\u4E00\u59293\u6B21\u53CA\u4EE5\u4E0A";
                ReleaseFrequency[ReleaseFrequency["\u4E00\u546810\u6B21"] = 2] = "\u4E00\u546810\u6B21";
                ReleaseFrequency[ReleaseFrequency["\u4E00\u59291\u6B21"] = 3] = "\u4E00\u59291\u6B21";
                ReleaseFrequency[ReleaseFrequency["\u4E00\u54685\u6B21"] = 4] = "\u4E00\u54685\u6B21";
                ReleaseFrequency[ReleaseFrequency["\u4E00\u54683\u6B21\u53CA\u4EE5\u4E0B"] = 5] = "\u4E00\u54683\u6B21\u53CA\u4EE5\u4E0B";
            })(ReleaseFrequency = commonenum.ReleaseFrequency || (commonenum.ReleaseFrequency = {}));
            var CorssStoreOrderStatus;
            (function (CorssStoreOrderStatus) {
                CorssStoreOrderStatus[CorssStoreOrderStatus["\u53D1\u8D27"] = 1] = "\u53D1\u8D27";
                CorssStoreOrderStatus[CorssStoreOrderStatus["\u53D6\u6D88\u8BA2\u5355"] = 2] = "\u53D6\u6D88\u8BA2\u5355";
                CorssStoreOrderStatus[CorssStoreOrderStatus["\u8054\u7CFB\u4E70\u5BB6\u4E0E\u7EA0\u7EB7\u5904\u7406"] = 3] = "\u8054\u7CFB\u4E70\u5BB6\u4E0E\u7EA0\u7EB7\u5904\u7406";
            })(CorssStoreOrderStatus = commonenum.CorssStoreOrderStatus || (commonenum.CorssStoreOrderStatus = {}));
            /**
            * 使用条件：1、不限制，2、满或单人限购
            */
            var ConditionType;
            (function (ConditionType) {
                ConditionType[ConditionType["\u4E0D\u9650\u5236"] = 1] = "\u4E0D\u9650\u5236";
                ConditionType[ConditionType["\u6EE1\u6216\u5355\u4EBA\u9650\u8D2D"] = 2] = "\u6EE1\u6216\u5355\u4EBA\u9650\u8D2D";
            })(ConditionType = commonenum.ConditionType || (commonenum.ConditionType = {}));
            /**
              * 操作模块-直播营销新
              */
            var LBOperatePoint;
            (function (LBOperatePoint) {
                LBOperatePoint[LBOperatePoint["\u76F4\u64AD\u8425\u9500\u65B9\u6848"] = 1] = "\u76F4\u64AD\u8425\u9500\u65B9\u6848";
                LBOperatePoint[LBOperatePoint["\u8425\u9500\u6D3B\u52A8\u7B56\u5212"] = 2] = "\u8425\u9500\u6D3B\u52A8\u7B56\u5212";
                LBOperatePoint[LBOperatePoint["\u76F4\u64AD\u5F55\u5236\u6267\u884C"] = 3] = "\u76F4\u64AD\u5F55\u5236\u6267\u884C";
            })(LBOperatePoint = commonenum.LBOperatePoint || (commonenum.LBOperatePoint = {}));
            /**
             * 操作模块-直播营销新
             */
            var LBOperatePointDetail;
            (function (LBOperatePointDetail) {
                LBOperatePointDetail["\u76F4\u64AD\u5F00\u573A\u7B56\u5212"] = "\u76F4\u64AD\u5F00\u573A\u7B56\u5212";
                LBOperatePointDetail["\u5546\u54C1\u8BB2\u89E3\u6A21\u5757"] = "\u5546\u54C1\u8BB2\u89E3\u6A21\u5757";
                LBOperatePointDetail["\u76F4\u64AD\u7ED3\u5C3E\u7B56\u5212"] = "\u76F4\u64AD\u7ED3\u5C3E\u7B56\u5212";
                LBOperatePointDetail["\u8425\u9500\u6D3B\u52A8"] = "\u8425\u9500\u6D3B\u52A8";
                LBOperatePointDetail["\u89C6\u9891\u4E0A\u4F20"] = "\u89C6\u9891\u4E0A\u4F20";
            })(LBOperatePointDetail = commonenum.LBOperatePointDetail || (commonenum.LBOperatePointDetail = {}));
            /**
             * 操作模块-直播营销
             */
            var LiveOperatePoint;
            (function (LiveOperatePoint) {
                LiveOperatePoint[LiveOperatePoint["\u76F4\u64AD\u5F00\u573A\u7B56\u5212"] = 1] = "\u76F4\u64AD\u5F00\u573A\u7B56\u5212";
                LiveOperatePoint[LiveOperatePoint["\u5546\u54C1\u8BB2\u89E3\u6A21\u5757"] = 2] = "\u5546\u54C1\u8BB2\u89E3\u6A21\u5757";
                LiveOperatePoint[LiveOperatePoint["\u76F4\u64AD\u7ED3\u5C3E\u7B56\u5212"] = 3] = "\u76F4\u64AD\u7ED3\u5C3E\u7B56\u5212";
                LiveOperatePoint[LiveOperatePoint["\u8425\u9500\u6D3B\u52A8"] = 4] = "\u8425\u9500\u6D3B\u52A8";
                LiveOperatePoint[LiveOperatePoint["\u89C6\u9891\u4E0A\u4F20"] = 5] = "\u89C6\u9891\u4E0A\u4F20";
            })(LiveOperatePoint = commonenum.LiveOperatePoint || (commonenum.LiveOperatePoint = {}));
        })(commonenum = common.commonenum || (common.commonenum = {}));
    })(common = ap.common || (ap.common = {}));
})(ap || (ap = {}));
