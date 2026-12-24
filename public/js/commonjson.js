/*****************************************************************
** Copyright (c) 南京奥派（AllPass）信息产业股份公司产品中心
** 创建人: 杜梦婕
** 创建日期: 2018年4月27日 10时23分
** 描 述: 公共json数组
**-----------------------------------------------------------------
******************************************************************/
var ap;
(function (ap) {
    var common;
    (function (common) {
        var commonjson = /** @class */ (function () {
            function commonjson() {
                this.projectDefalutOption = [
                    { value: '', text: "请选择" }
                ];
                this.projectOption = [
                    { value: '', text: "全部" }
                ];
                //角色：1、学生 2、教师 3、管理员
                this.userTypeArray = [
                    { value: '1', text: "学生" },
                    // { value: '2', text: "教师" },
                    { value: '2', text: "阅卷人" },
                    { value: '3', text: "管理员" }
                ];
                //性别：1、男 2、女
                this.userSexArray = [
                    { value: '1', text: "男" },
                    { value: '2', text: "女" }
                ];
                //反馈类型
                this.feedType = [
                    { value: '1', text: "功能设计" },
                    { value: '2', text: "交互体验" },
                    { value: '3', text: "内容体系" },
                    { value: '4', text: "建议意见" },
                    { value: '5', text: "其他不足" }
                ];
                //调查问卷-常见问题
                this.familiarQuestionArray = [
                    { QuestionID: "00000000-0000-0000-0000-00000000000", QuestionTitle: "您的性别", QuestionType: 1, QuestionOptions: [{ OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "男", OptionSort: 1, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "女", OptionSort: 2, IsEdit: 0, IsSel: 0 }], IsEdit: 0 },
                    { QuestionID: "00000000-0000-0000-0000-00000000000", QuestionTitle: "您的年龄", QuestionType: 1, QuestionOptions: [{ OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "20岁以下", OptionSort: 1, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "21-35岁", OptionSort: 2, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "36-45岁", OptionSort: 3, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "46-60岁", OptionSort: 4, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "60岁以上", OptionSort: 5, IsEdit: 0, IsSel: 0 }], IsEdit: 0 },
                    { QuestionID: "00000000-0000-0000-0000-00000000000", QuestionTitle: "您的收入", QuestionType: 1, QuestionOptions: [{ OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "1500元以下", OptionSort: 1, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "1500元-3000元", OptionSort: 2, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "3000元-6000元", OptionSort: 3, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "6000元-10000元", OptionSort: 4, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "10000元以上", OptionSort: 5, IsEdit: 0, IsSel: 0 }], IsEdit: 0 },
                    { QuestionID: "00000000-0000-0000-0000-00000000000", QuestionTitle: "婚姻状况", QuestionType: 1, QuestionOptions: [{ OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "已婚", OptionSort: 1, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "未婚", OptionSort: 2, IsEdit: 0, IsSel: 0 }, { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "保密", OptionSort: 3, IsEdit: 0, IsSel: 0 }], IsEdit: 0 }
                ];
                //调查问卷-新建问题、选项
                this.questionTemplate = { QuestionID: "00000000-0000-0000-0000-00000000000", QuestionTitle: "", QuestionType: 0, QuestionOptions: [], IsEdit: 0 };
                this.optionTemplate = { OptionID: "00000000-0000-0000-0000-00000000000", OptionContent: "", OptionSort: 0, IsEdit: 0, IsSel: 0 };
                //自定义菜单：1、关键词 2、链接跳转 3、小程序
                this.menuTypeArray = [
                    { value: '1', text: "关键词" },
                    { value: '2', text: "链接跳转" },
                    { value: '3', text: "小程序" }
                ];
                //微信菜单状态
                this.wechatMenu = [
                    { value: "授权管理", isshow: true },
                    { value: "基础设置", isshow: true },
                    { value: "网站建设", isshow: true },
                    { value: "营销推广", isshow: true },
                    { value: "客户服务", isshow: true },
                    { value: "数据分析", isshow: true },
                ];
                //表情
                this.faceList = [
                    { "text": "微笑", "name": "weixiao" },
                    { "text": "撇嘴", "name": "pizui" },
                    { "text": "色", "name": "se" },
                    { "text": "发呆", "name": "fadai" },
                    { "text": "得意", "name": "deyi" },
                    { "text": "流泪", "name": "liulei" },
                    { "text": "害羞", "name": "haixiu" },
                    { "text": "闭嘴", "name": "bizui" },
                    { "text": "睡觉", "name": "shuijiao" },
                    { "text": "大哭", "name": "daku" },
                    { "text": "尴尬", "name": "gangga" },
                    { "text": "发怒", "name": "danu" },
                    { "text": "调皮", "name": "tiaopi" },
                    { "text": "呲牙", "name": "ciya" },
                    { "text": "惊讶", "name": "jingya" },
                    { "text": "难过", "name": "nanguo" },
                    { "text": "酷", "name": "ku" },
                    { "text": "冷汗", "name": "lenghan" },
                    { "text": "抓狂", "name": "zhuakuang" },
                    { "text": "吐", "name": "tu" },
                    { "text": "偷笑", "name": "touxiao" },
                    { "text": "可爱", "name": "keai" },
                    { "text": "白眼", "name": "baiyan" },
                    { "text": "傲慢", "name": "aoman" },
                    { "text": "饥饿", "name": "er" },
                    { "text": "困", "name": "kun" },
                    { "text": "惊恐", "name": "jingkong" },
                    { "text": "流汗", "name": "liuhan" },
                    { "text": "憨笑", "name": "haha" },
                    { "text": "大兵", "name": "dabing" },
                    { "text": "奋斗", "name": "fendou" },
                    { "text": "咒骂", "name": "ma" },
                    { "text": "疑问", "name": "wen" },
                    { "text": "嘘", "name": "xu" },
                    { "text": "晕", "name": "yun" },
                    { "text": "折磨", "name": "zhemo" },
                    { "text": "衰", "name": "shuai" },
                    { "text": "骷髅", "name": "kulou" },
                    { "text": "敲打", "name": "da" },
                    { "text": "再见", "name": "zaijian" },
                    { "text": "擦汗", "name": "cahan" },
                    { "text": "抠鼻", "name": "wabi" },
                    { "text": "鼓掌", "name": "guzhang" },
                    { "text": "糗大了", "name": "qioudale" },
                    { "text": "坏笑", "name": "huaixiao" },
                    { "text": "左哼哼", "name": "zuohengheng" },
                    { "text": "右哼哼", "name": "youhengheng" },
                    { "text": "哈欠", "name": "haqian" },
                    { "text": "鄙视", "name": "bishi" },
                    { "text": "委屈", "name": "weiqu" },
                    { "text": "哭了", "name": "ku" },
                    { "text": "快哭了", "name": "kuaikule" },
                    { "text": "阴险", "name": "yinxian" },
                    { "text": "亲亲", "name": "qinqin" },
                    { "text": "示爱", "name": "kiss" },
                    { "text": "吓", "name": "xia" },
                    { "text": "可怜", "name": "kelian" },
                    { "text": "菜刀", "name": "caidao" },
                    { "text": "西瓜", "name": "xigua" },
                    { "text": "啤酒", "name": "pijiu" },
                    { "text": "篮球", "name": "lanqiu" },
                    { "text": "乒乓", "name": "pingpang" },
                    { "text": "咖啡", "name": "kafei" },
                    { "text": "饭", "name": "fan" },
                    { "text": "猪头", "name": "zhutou" },
                    { "text": "玫瑰", "name": "hua" },
                    { "text": "凋谢", "name": "diaoxie" },
                    { "text": "爱心", "name": "love" },
                    { "text": "心碎", "name": "xinsui" },
                    { "text": "蛋糕", "name": "dangao" },
                    { "text": "闪电", "name": "shandian" },
                    { "text": "炸弹", "name": "zhadan" },
                    { "text": "刀", "name": "dao" },
                    { "text": "足球", "name": "qiu" },
                    { "text": "瓢虫", "name": "chong" },
                    { "text": "便便", "name": "dabian" },
                    { "text": "月亮", "name": "yueliang" },
                    { "text": "太阳", "name": "taiyang" },
                    { "text": "礼物", "name": "liwu" },
                    { "text": "拥抱", "name": "yongbao" },
                    { "text": "强", "name": "qiang" },
                    { "text": "弱", "name": "ruo" },
                    { "text": "握手", "name": "woshou" },
                    { "text": "胜利", "name": "shengli" },
                    { "text": "佩服", "name": "peifu" },
                    { "text": "勾引", "name": "gouyin" },
                    { "text": "拳头", "name": "quantou" },
                    { "text": "差劲", "name": "chajin" },
                    { "text": "干杯", "name": "cheer" },
                    { "text": "NO", "name": "no" },
                    { "text": "OK", "name": "ok" },
                    { "text": "给力", "name": "geili" },
                    { "text": "飞吻", "name": "feiwen" },
                    { "text": "跳跳", "name": "tiao" },
                    { "text": "发抖", "name": "fadou" },
                    { "text": "怄火", "name": "dajiao" },
                    { "text": "转圈", "name": "zhuanquan" },
                    { "text": "磕头", "name": "ketou" },
                    { "text": "回头", "name": "huitou" },
                    { "text": "跳绳", "name": "tiaosheng" },
                    { "text": "挥手", "name": "huishou" },
                    { "text": "激动", "name": "jidong" },
                    { "text": "街舞", "name": "tiaowu" },
                    { "text": "献吻", "name": "xianwen" },
                    { "text": "左太极", "name": "zuotaiji" },
                    { "text": "右太极", "name": "youtaiji" }
                ];
                //魔方导航样式一默认数据
                this.magicOneDefaultData = [
                    { isEdit: 2, magicTitle: "菜单一", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#eeeeee", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单二", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单三", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单四", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#eeeeee", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 }
                ];
                //魔方导航样式二默认数据
                this.magicTwoDefaultData = [
                    { isEdit: 2, magicTitle: "菜单一", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#eeeeee", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单二", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单三", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单四", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单五", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#eeeeee", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 }
                ];
                //魔方导航样式三默认数据
                this.magicThreeDefaultData = [
                    { isEdit: 2, magicTitle: "菜单一", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#eeeeee", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单二", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单三", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#eeeeee", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单四", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单五", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#eeeeee", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 },
                    { isEdit: 2, magicTitle: "菜单六", magicLinkName: "", magicImgName: "d945f7ee20634455837080d0410053ff.png", magicBackColor: "#ffffff", magicLinkType: 1, magicID: "", magicContent: "", isdefault: 1 }
                ];
                this.calendarBaseData = [
                    { markdate: '1-1', markevent: [{ id: '', value: '元旦', type: 1 }] },
                    { markdate: '1-6', markevent: [{ id: '', value: '陆毅生日', type: 1 }] },
                    { markdate: '1-27', markevent: [{ id: '', value: '林心如生日', type: 1 }] },
                    { markdate: '2-4', markevent: [{ id: '', value: '陈坤生日', type: 1 }] },
                    { markdate: '2-9', markevent: [{ id: '', value: '韩庚生日', type: 1 }] },
                    { markdate: '2-13', markevent: [{ id: '', value: '林更新生日', type: 1 }] },
                    { markdate: '2-14', markevent: [{ id: '', value: '情人节', type: 1 }] },
                    { markdate: '2-22', markevent: [{ id: '', value: '袁姗姗生日', type: 1 }] },
                    { markdate: '3-8', markevent: [{ id: '', value: '妇女节', type: 1 }, { id: '', value: '天猫女王节', type: 1 }] },
                    { markdate: '3-12', markevent: [{ id: '', value: '植树节', type: 1 }, { id: '', value: '赵薇生日', type: 1 }] },
                    { markdate: '3-23', markevent: [{ id: '', value: '刘烨生日', type: 1 }] },
                    { markdate: '4-1', markevent: [{ id: '', value: '愚人节', type: 1 }, { id: '', value: '张国荣纪念日', type: 1 }] },
                    { markdate: '4-2', markevent: [{ id: '', value: '张艺谋生日', type: 1 }] },
                    { markdate: '4-22', markevent: [{ id: '', value: '地球日', type: 1 }] },
                    { markdate: '4-28', markevent: [{ id: '', value: '何炅生日', type: 1 }] },
                    { markdate: '5-1', markevent: [{ id: '', value: '劳动节', type: 1 }] },
                    { markdate: '5-4', markevent: [{ id: '', value: '青年节', type: 1 }] },
                    { markdate: '5-6', markevent: [{ id: '', value: '谢娜生日', type: 1 }] },
                    { markdate: '5-8', markevent: [{ id: '', value: '李小冉生日', type: 1 }] },
                    { markdate: '6-1', markevent: [{ id: '', value: '儿童节', type: 1 }] },
                    { markdate: '6-5', markevent: [{ id: '', value: '环境日', type: 1 }] },
                    { markdate: '6-14', markevent: [{ id: '', value: '朗朗生日', type: 1 }] },
                    { markdate: '6-18', markevent: [{ id: '', value: '京东“6.18”', type: 1 }] },
                    { markdate: '6-23', markevent: [{ id: '', value: '奥林匹克日', type: 1 }] },
                    { markdate: '6-27', markevent: [{ id: '', value: '梁朝伟生日', type: 1 }] },
                    { markdate: '7.1', markevent: [{ id: '', value: '建党节', type: 1 }] },
                    { markdate: '7-17', markevent: [{ id: '', value: '薛之谦生日', type: 1 }] },
                    { markdate: '7-25', markevent: [{ id: '', value: '王晓晨生日', type: 1 }] },
                    { markdate: '8-1', markevent: [{ id: '', value: '建军节', type: 1 }] },
                    { markdate: '8-8', markevent: [{ id: '', value: '佟丽娅生日', type: 1 }] },
                    { markdate: '8-16', markevent: [{ id: '', value: '孙红雷生日', type: 1 }] },
                    { markdate: '8-18', markevent: [{ id: '', value: '苏宁“8.18”', type: 1 }] },
                    { markdate: '9-3', markevent: [{ id: '', value: '抗战胜利日', type: 1 }] },
                    { markdate: '9-4', markevent: [{ id: '', value: '袁咏仪生日', type: 1 }, { id: '', value: '张钧甯生日', type: 1 }] },
                    { markdate: '9-10', markevent: [{ id: '', value: '教师节', type: 1 }] },
                    { markdate: '9-12', markevent: [{ id: '', value: '杨幂生日', type: 1 }] },
                    { markdate: '10-1', markevent: [{ id: '', value: '国庆节', type: 1 }] },
                    { markdate: '10-5', markevent: [{ id: '', value: '姚晨生日', type: 1 }, { id: '', value: '高圆圆生日', type: 1 }] },
                    { markdate: '10-25', markevent: [{ id: '', value: '朱茵生日', type: 1 }] },
                    { markdate: '11-6', markevent: [{ id: '', value: '杨紫生日', type: 1 }] },
                    { markdate: '11-11', markevent: [{ id: '', value: '天猫“11.11”', type: 1 }] },
                    { markdate: '11-15', markevent: [{ id: '', value: '赵雅芝生日', type: 1 }] },
                    { markdate: '11-17', markevent: [{ id: '', value: '董卿生日', type: 1 }] },
                    { markdate: '12-6', markevent: [{ id: '', value: '黄磊生日', type: 1 }] },
                    { markdate: '12-8', markevent: [{ id: '', value: '刘嘉玲生日', type: 1 }] },
                    { markdate: '12-12', markevent: [{ id: '', value: '淘宝“12.12”', type: 1 }] },
                    { markdate: '12.25', markevent: [{ id: '', value: '圣诞节', type: 1 }] }
                ];
                this.time = [
                    { value: '1', text: "00:00" },
                    { value: '2', text: "00:30" },
                    { value: '3', text: "01:00" },
                    { value: '4', text: "01:30" },
                    { value: '5', text: "02:00" },
                    { value: '6', text: "02:30" },
                    { value: '7', text: "03:00" },
                    { value: '8', text: "03:30" },
                    { value: '9', text: "04:00" },
                    { value: '10', text: "04:30" },
                    { value: '11', text: "05:00" },
                    { value: '12', text: "05:30" },
                    { value: '13', text: "06:00" },
                    { value: '14', text: "06:30" },
                    { value: '15', text: "07:00" },
                    { value: '16', text: "07:30" },
                    { value: '17', text: "08:00" },
                    { value: '18', text: "08:30" },
                    { value: '19', text: "09:00" },
                    { value: '20', text: "09:30" },
                    { value: '21', text: "10:00" },
                    { value: '22', text: "10:30" },
                    { value: '23', text: "11:00" },
                    { value: '24', text: "11:30" },
                    { value: '25', text: "12:00" },
                    { value: '26', text: "12:30" },
                    { value: '27', text: "13:00" },
                    { value: '28', text: "13:30" },
                    { value: '29', text: "14:00" },
                    { value: '30', text: "14:30" },
                    { value: '31', text: "15:00" },
                    { value: '32', text: "15:30" },
                    { value: '33', text: "16:00" },
                    { value: '34', text: "16:30" },
                    { value: '35', text: "17:00" },
                    { value: '36', text: "17:30" },
                    { value: '37', text: "18:00" },
                    { value: '38', text: "18:30" },
                    { value: '39', text: "19:00" },
                    { value: '40', text: "19:30" },
                    { value: '41', text: "20:00" },
                    { value: '42', text: "20:30" },
                    { value: '43', text: "21:00" },
                    { value: '44', text: "21:30" },
                    { value: '45', text: "22:00" },
                    { value: '46', text: "22:30" },
                    { value: '47', text: "23:00" },
                    { value: '48', text: "23:30" }
                ];
                /**
                 * 考试计划状态
                 */
                this.planStatusAll = [
                    { value: 0, text: "选择实验状态" },
                    { value: 1, text: "未开始" },
                    { value: 2, text: "进行中" },
                    { value: 3, text: "已结束" }
                ];
                /**
                 * 推广实施保障下拉框分类
                 */
                this.planChannelsSec = [
                    { value: 0, text: "选择分类" },
                    { value: 1, text: "法律法规" },
                    { value: 2, text: "职业素养" },
                    { value: 3, text: "团队管理" },
                    { value: 4, text: "项目管理" },
                    { value: 5, text: "其他" }
                ];
                /**
                * 推广渠道分类
                */
                this.planChannels = [
                    { value: 1, text: "法律法规" },
                    { value: 2, text: "职业素养" },
                    { value: 3, text: "团队管理" },
                    { value: 4, text: "项目管理" },
                    { value: 5, text: "其他" }
                ];
                /**
                * 软文营销搜索范围
                */
                this.searchScope = [
                    { value: 1, text: "≤19" },
                    { value: 2, text: "20-29" },
                    { value: 3, text: "30-39" },
                    { value: 4, text: "40-49" },
                    { value: 5, text: "≥50" }
                ];
                /**
                 * 新媒体推广
                 */
                this.topicOptions = [
                    { value: "1", text: "#唯有美食不可辜负#" },
                    { value: "2", text: "#最强大的力量是母亲的爱#" },
                    { value: "3", text: "#出门不如宅家#" },
                    { value: "4", text: "#新时尚美妆#" },
                    { value: "5", text: "#科技改变生活#" },
                    { value: "6", text: "#时尚穿搭大赏#" },
                ];
                /**
                 * 经营类目
                 */
                this.storeplanSelType = [
                    { value: 1, text: "服装服饰" },
                    { value: 2, text: "鞋类箱包" },
                    { value: 3, text: "食品饮料" },
                    { value: 4, text: "母婴用品" },
                    { value: 5, text: "美妆护肤" },
                    { value: 6, text: "家装建材" },
                    { value: 7, text: "家居家纺" },
                    { value: 8, text: "汽车用品" },
                    { value: 9, text: "数码家电" },
                    { value: 10, text: "运动户外" },
                    { value: 11, text: "生活服务" },
                    { value: 12, text: "珠宝配饰" }
                ];
                /**
                 * 网店营销策划市场潜力分析需求热度
                 */
                this.needOption = [
                    { value: 0, text: "请选择" },
                    { value: 1, text: "市场需求旺盛" },
                    { value: 2, text: "市场需求一般" }
                ];
                /**
                 * 网店营销策划市场潜力分析竞争状态
                 */
                this.compeStatusOption = [
                    { value: 0, text: "请选择" },
                    { value: 1, text: "市场竞争激烈" },
                    { value: 2, text: "市场竞争一般" }
                ];
                /**
                * 商品与标题关键词下载
                */
                this.downTitleKeyWords = [
                    { TaskDataID: "3A46528D-EDA1-4685-87B4-7A293AB7D2F9", ExeclName: "扒鸡.xlsx" },
                    { TaskDataID: "12C9CF86-C961-4041-9717-2E199EBFA851", ExeclName: "樱桃.xlsx" },
                    { TaskDataID: "36FA8287-1557-4F06-B1ED-423A7ED89428", ExeclName: "煎饼.xlsx" },
                    { TaskDataID: "4DD3F7C0-5303-4F99-B2FB-C1EC15F771E4", ExeclName: "t恤.xlsx" },
                    { TaskDataID: "899D71F6-A348-44DC-AF68-8EEABE725DAB", ExeclName: "牛仔裤.xlsx" },
                    { TaskDataID: "A275F678-9A6C-400A-B713-29B85009FB2F", ExeclName: "衬衫.xlsx" },
                    { TaskDataID: "C4879A31-AD2B-4185-9FF9-F08B36C302E2", ExeclName: "奶瓶.xlsx" },
                    { TaskDataID: "C4735476-F588-4924-B7C1-2B4697629F7A", ExeclName: "睡袋.xlsx" },
                    { TaskDataID: "FF845FA0-AE62-45F8-B037-48D2ABF1AF55", ExeclName: "洗衣皂.xlsx" },
                    { TaskDataID: "A0A506A0-DAC7-4225-B094-41F8BF1A3E13", ExeclName: "四件套.xlsx" },
                    { TaskDataID: "D47E3A8D-AF4F-40B3-AD05-508C09670E1B", ExeclName: "被子.xlsx" },
                    { TaskDataID: "83072866-7B2C-4EEE-A07A-70723C6C3306", ExeclName: "凉席.xlsx" },
                    { TaskDataID: "DDA0AE88-E413-43D3-BD22-413409773689", ExeclName: "无线耳机.xlsx" },
                    { TaskDataID: "C88213CE-4A62-4A39-AEE0-D841998D4D57", ExeclName: "麦克风.xlsx" },
                    { TaskDataID: "29C59F41-861A-4E9C-9C89-77DBA38976FC", ExeclName: "U盘.xlsx" },
                    { TaskDataID: "0D388667-562A-473A-BB49-1C1476EF8891", ExeclName: "面霜.xlsx" },
                    { TaskDataID: "E4C777F9-4597-4585-BBF5-0A31E2F92DAF", ExeclName: "卸妆油.xlsx" },
                    { TaskDataID: "84163991-19BD-43D7-A900-772F9D5DC91F", ExeclName: "洗面奶.xlsx" }
                ];
                /**
                 * 关键词下载
                 */
                this.downKeyWords = [{ TaskMainID: "C784C959-7EBD-44AB-BDB2-23FC589D5FA3", ExeclName: "食品.xlsx" },
                    { TaskMainID: "BEEC5961-15A0-47B9-8352-4B850A246D63", ExeclName: "数码.xlsx" },
                    { TaskMainID: "1D2923FA-7868-478F-8961-4F1830FBAC06", ExeclName: "家居.xlsx" },
                    { TaskMainID: "59EBEF88-F62C-4896-B7B7-6A1E3FA4DDA3", ExeclName: "母婴.xlsx" },
                    { TaskMainID: "6472EA64-26C0-4BF0-BD2A-9E068E867877", ExeclName: "美妆.xlsx" },
                    { TaskMainID: "BDA9510B-8DB3-4690-A6AA-FBF8E2908EBB", ExeclName: "服饰.xlsx" }];
                /**
                * 网店营销策划网店类别
                */
                this.ShopType = [
                    { value: 1, text: "普通店铺" },
                    { value: 2, text: "专营店铺" },
                    { value: 3, text: "旗舰店铺" }
                ];
                /**
                * 商品规格
                */
                this.ProductSpecifications = [
                    { value: 0, text: "请选择" },
                    { value: 1, text: "净含量" },
                    { value: 2, text: "口味" },
                    { value: 3, text: "单果规格" },
                    { value: 4, text: "颜色" },
                    { value: 5, text: "尺寸" },
                    { value: 6, text: "容量" },
                    { value: 7, text: "版本" },
                    { value: 8, text: "款式" },
                    { value: 9, text: "套餐" },
                    { value: 10, text: "面料" },
                    { value: 11, text: "功效" },
                    { value: 12, text: "香味" }
                ];
                /**
                 * 年龄
                 */
                this.storeplanAge = [
                    { id: 1, value: "不限" },
                    { id: 2, value: "<18岁" },
                    { id: 3, value: "18-23岁" },
                    { id: 4, value: "24-30岁" },
                    { id: 5, value: "31-40岁" },
                    { id: 6, value: "41-50岁" },
                    { id: 7, value: "50岁以上" }
                ];
                /**
               * 职业
               */
                this.storeplanOccupationNew = [
                    { id: 1, value: "公务员" },
                    { id: 2, value: "医护人群" },
                    { id: 3, value: "普通白领" },
                    { id: 4, value: "教职工" },
                    { id: 5, value: "高校学生" },
                    { id: 6, value: "科研人员" },
                    { id: 7, value: "金融从业者" },
                    { id: 8, value: "其他" }
                ];
                /**
                 * 职业
                 */
                this.storeplanOccupation = [
                    { id: 1, value: "不限" },
                    { id: 2, value: "公司职员" },
                    { id: 3, value: "公司管理者" },
                    { id: 4, value: "机关/事业单位人员" },
                    { id: 5, value: "专业技术人员" },
                    { id: 6, value: "教师/科研人员" },
                    { id: 7, value: "服务业工作者" },
                    { id: 8, value: "农林牧渔劳动者" },
                    { id: 9, value: "自由职业者" },
                    { id: 10, value: "个体经营者" },
                    { id: 11, value: "高校学生" },
                    { id: 12, value: "其他" },
                ];
                /**
                * 消费能力
                */
                this.storeplanPurchasingPowerNew = [
                    { id: 1, value: "50元以下" },
                    { id: 2, value: "50-100元" },
                    { id: 3, value: "101-200元" },
                    { id: 4, value: "201-500元" },
                    { id: 5, value: "501-1000元" },
                    { id: 6, value: "1001元及以上" }
                ];
                /**
                 * 消费能力
                 */
                this.storeplanPurchasingPower = [
                    { id: 1, value: "50元以下" },
                    { id: 2, value: "50~100元" },
                    { id: 3, value: "101~200元" },
                    { id: 4, value: "201~500元" },
                    { id: 5, value: "501~1000元" },
                    { id: 6, value: "1001~2000元" }
                ];
                /**
               * 用户兴趣
               */
                this.storeplanUserInterestsNew = [
                    { id: 1, value: "生活" },
                    { id: 2, value: "科技" },
                    { id: 3, value: "美食" },
                    { id: 4, value: "健身" },
                    { id: 5, value: "数码" },
                    { id: 6, value: "育儿" },
                    { id: 7, value: "美妆" },
                    { id: 8, value: "艺术" },
                    { id: 9, value: "家电" },
                    { id: 10, value: "情感" },
                    { id: 11, value: "购物" },
                    { id: 12, value: "商务" }
                ];
                /**
                 * 用户兴趣
                 */
                this.storeplanUserInterests = [
                    { id: 1, value: "生活" },
                    { id: 2, value: "科技" },
                    { id: 3, value: "娱乐" },
                    { id: 4, value: "汽车" },
                    { id: 5, value: "财经" },
                    { id: 6, value: "数码" },
                    { id: 7, value: "服饰" },
                    { id: 8, value: "旅游" },
                    { id: 9, value: "育儿" },
                    { id: 10, value: "美食" },
                    { id: 11, value: "健身" },
                    { id: 12, value: "商务" },
                    { id: 13, value: "美妆" },
                    { id: 14, value: "动漫" },
                    { id: 15, value: "时尚" },
                    { id: 16, value: "电影" },
                    { id: 17, value: "健康" },
                    { id: 18, value: "家电" },
                    { id: 19, value: "理财" },
                    { id: 20, value: "购物" }
                ];
                /**
                 * 商品定价方法
                 */
                this.storeplanSelPricingMethods = [
                    { value: 1, text: "利润法" },
                    { value: 2, text: "市场定价法" },
                    { value: 3, text: "低价法" }
                ];
                /**
                 * 营销节点节日
                 */
                this.storeplanFestival = [
                    { id: 1, title: "情人节", isCur: false },
                    { id: 2, title: "青年节", isCur: false },
                    { id: 3, title: "七夕节", isCur: false },
                    { id: 4, title: "国庆节", isCur: false },
                    { id: 5, title: "元宵节", isCur: false },
                    { id: 6, title: "618购物节", isCur: false },
                    { id: 7, title: "教师节", isCur: false },
                    { id: 8, title: "双11购物节", isCur: false },
                    { id: 9, title: "妇女节", isCur: false },
                    { id: 10, title: "母亲节", isCur: false },
                    { id: 11, title: "中秋节", isCur: false },
                    { id: 12, title: "圣诞节", isCur: false }
                ];
                /**
                 * 营销节点节日
                 */
                this.storeplanPromoteChannels = [
                    { id: 1, title: "微淘软文", isCur: false },
                    { id: 2, title: "直通车", isCur: false },
                    { id: 3, title: "淘宝论坛", isCur: false },
                    { id: 4, title: "钻展", isCur: false },
                    { id: 5, title: "淘宝客", isCur: false },
                    { id: 6, title: "超级推荐", isCur: false },
                    { id: 7, title: "微信朋友圈", isCur: false },
                    { id: 8, title: "百度搜索推广", isCur: false },
                    { id: 9, title: "微博软文营销", isCur: false },
                    { id: 10, title: "腾讯广告投放", isCur: false },
                    { id: 11, title: "头条软文营销", isCur: false },
                    { id: 12, title: "头条广告推广", isCur: false }
                ];
                /**
                 * 促销方式
                 */
                this.storeplanPRomoWays = [
                    { value: 1, text: "优惠券" },
                    { value: 2, text: "满减" },
                    { value: 3, text: "满送赠品" },
                    { value: 4, text: "限时折扣" },
                    { value: 5, text: "返现" },
                    { value: 6, text: "买送" }
                ];
                /**
                 * 考试技能模块,客户服务、网络推广没有阅卷人评分
                 * 商品描述模板设计 = 1,
                 * 软文营销 = 2,
                 * 网店推广 = 3,
                 * 客户服务与管理 = 4,
                 * 新媒体营销 = 5,
                 * 直播营销 = 6,
                 * 网店营销策划方案 = 7,
                 * 短视频营销 = 8
                 * 农村电商运营 = 9
                 */
                this.skillsModuleArray = [
                    { value: 1, text: "商品描述模板设计", isExaminer: 1 },
                    { value: 2, text: "软文营销", isExaminer: 1 },
                    { value: 3, text: "网店推广", isExaminer: 2 },
                    { value: 4, text: "客户服务与管理", isExaminer: 2 },
                    { value: 5, text: "新媒体营销", isExaminer: 1 },
                    { value: 6, text: "直播营销", isExaminer: 1 },
                    { value: 7, text: "网店营销策划方案", isExaminer: 1 },
                    { value: 8, text: "短视频营销", isExaminer: 1 },
                    { value: 9, text: "农产品电商运营", isExaminer: 2 },
                    { value: 10, text: "跨境电商运营", isExaminer: 2 },
                    { value: 11, text: "电子商务物流", isExaminer: 2 },
                    { value: 12, text: "直播销售", isExaminer: 1 }
                ];
                /**
               *
               */
                this.marketSex = [
                    { value: 1, text: "男性" },
                    { value: 2, text: "女性" }
                ];
                this.mediaPreference = [
                    { value: 1, text: "头条" },
                    { value: 2, text: "微博" },
                    { value: 3, text: "微信" },
                    { value: 4, text: "小红书" },
                    { value: 5, text: "抖音" },
                    { value: 6, text: "百度" }
                ];
                /**
                *
                */
                this.MarketSex = [
                    { value: 1, text: "男性" },
                    { value: 2, text: "女性" }
                ];
                /**
                 * 阅卷状态：1、未按排，2、未开始，3、进行中，4、已提交
                 */
                this.examinerStatusAll = [
                    { value: 0, text: "请选择" },
                    { value: 1, text: "未安排" },
                    { value: 2, text: "未开始" },
                    { value: 3, text: "进行中" },
                    { value: 4, text: "已提交" }
                ];
                /**
                 * 核对订单-消息
                 */
                this.OrderMessageConfirmOrder = [
                    { key: "姓名", keyValue: "轻轻" },
                    { key: "电话", keyValue: "19029103818" },
                    { key: "地址", keyValue: "山东省威海市学则大道283号" }
                ];
                /**
                 * 添加备注-消息
                 */
                this.OrderCommonMessage = [
                    "亲，备注已经帮您添加好了~",
                    "亲，订单已经帮您取消了~",
                    "亲，很抱歉，您的申请不符合要求，请重新提交~",
                    "亲，已经帮您发货了~",
                    "亲，地址已经帮您修改好了~",
                    "亲，发票信息已经帮您填写好了，财务会在3个工作日内将发票发送到指定邮箱~",
                    "亲，您好，由于商品已发出，具体修改地址能不能成功我们也不太能保证，若您原地址实在无法接收快递，那麻烦您拒收本快递，重新下单寄到您的新地址。",
                    "亲，地址已经通知物流公司进行修改了，具体能不能修改成功需要取决于快递的目前状态，后续若还有问题您可以再联系我们~",
                    "亲，您的申请已经通过，您注意查看，有需要再联系我们~",
                    "亲，您的申请被驳回了，请您修改申请后重新提交，有问题您再联系我们~",
                    "已经在帮您核实了，请您稍作等待！",
                    "亲，很抱歉给您带来不好的购物体验，为了解决您的问题，近期我们会有售后专员与您联系，请您保持电话畅通，谢谢~",
                    "亲，物流信息已经帮您查询并更新了，请您注意查看"
                ];
                /**
                 * 客户服务与管理-订单处理-商品
                 */
                this.CustomerGoodsList = [
                    {
                        GoodsName: "圣福记高粱饴软糖500g拉丝水果旗舰店老式怀旧混合多口味山东特产",
                        GoodsImg: "1.jpg",
                        GoodsInfo: [
                            { "Number": 1, "Price": 23.9 },
                            { "Number": 1, "Price": 23.9 },
                            { "Number": 2, "Price": 47.8 },
                            { "Number": 1, "Price": 12.9 },
                            { "Number": 2, "Price": 47.8 },
                            { "Number": 1, "Price": 12.9 },
                            { "Number": 3, "Price": 66.7 },
                            { "Number": 3, "Price": 66.7 },
                            { "Number": 1, "Price": 23.9 },
                            { "Number": 3, "Price": 66.7 },
                            { "Number": 1, "Price": 23.9 },
                            { "Number": 1, "Price": 12.9 }
                        ]
                    },
                    {
                        GoodsName: "UR2022春夏新品女装气质小个子绑带印花连衣裙WG20S7EE2001",
                        GoodsImg: "2.jpg",
                        GoodsInfo: [
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 },
                            { "Number": 1, "Price": 199 }
                        ]
                    },
                    {
                        GoodsName: "十月结晶妈咪包双肩多功能外出大容量妈妈包母婴包2022新款时尚",
                        GoodsImg: "3.jpg",
                        GoodsInfo: [
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 2, "Price": 358 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 },
                            { "Number": 1, "Price": 179 }
                        ]
                    },
                    {
                        GoodsName: "水星家纺泰国进口天然乳胶枕芯家用抗菌呵护颈椎枕辅助睡眠枕头",
                        GoodsImg: "4.jpg",
                        GoodsInfo: [
                            { "Number": 2, "Price": 598 },
                            { "Number": 2, "Price": 598 },
                            { "Number": 1, "Price": 299 },
                            { "Number": 2, "Price": 598 },
                            { "Number": 2, "Price": 598 },
                            { "Number": 1, "Price": 299 },
                            { "Number": 2, "Price": 598 },
                            { "Number": 2, "Price": 598 },
                            { "Number": 1, "Price": 299 },
                            { "Number": 2, "Price": 598 },
                            { "Number": 2, "Price": 598 },
                            { "Number": 2, "Price": 598 }
                        ]
                    },
                    {
                        GoodsName: "小米充电宝移动电源10000毫安快充22.5W小巧便携迷你轻薄",
                        GoodsImg: "5.jpg",
                        GoodsInfo: [
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 },
                            { "Number": 1, "Price": 89 }
                        ]
                    },
                    {
                        GoodsName: "YSL圣罗兰全新红革典藏小金条口红哑光新色1966",
                        GoodsImg: "6.jpg",
                        GoodsInfo: [
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 380 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 380 },
                            { "Number": 1, "Price": 350 },
                            { "Number": 1, "Price": 350 }
                        ]
                    },
                ];
                /**
                 * 直播执行-模块列表
                 */
                this.liveModuleList = [
                    { key: 1, value: "宝贝推送 ", icon: "icon-shangpin" },
                    { key: 2, value: "优惠券推送", icon: "icon-youhuiquan" },
                    { key: 3, value: "抽奖推送 ", icon: "icon-choujiang" },
                    { key: 4, value: "秒杀推送 ", icon: "icon-miaosha" },
                    { key: 5, value: "屏蔽管理 ", icon: "icon-pingbi" },
                    { key: 6, value: "弹幕回答 ", icon: "icon-kehufuwu" },
                    { key: 7, value: "情景处理 ", icon: "icon-layer" }
                ];
                this.planWriteList = [
                    { MarketScenariosID: commonFunction.newGuid(), Title: "", ModuleName: "网店基本情况", ModuleContent: "", ExperimentID: "", SortNum: 1, Editor: "" },
                    { MarketScenariosID: commonFunction.newGuid(), Title: "", ModuleName: "市场潜力分析", ModuleContent: "", ExperimentID: "", SortNum: 2, Editor: "" },
                    { MarketScenariosID: commonFunction.newGuid(), Title: "", ModuleName: "商品市场定位", ModuleContent: "", ExperimentID: "", SortNum: 3, Editor: "" },
                    { MarketScenariosID: commonFunction.newGuid(), Title: "", ModuleName: "商品定价", ModuleContent: "", ExperimentID: "", SortNum: 4, Editor: "" },
                    { MarketScenariosID: commonFunction.newGuid(), Title: "", ModuleName: "网店推广方式", ModuleContent: "", ExperimentID: "", SortNum: 5, Editor: "" },
                    { MarketScenariosID: commonFunction.newGuid(), Title: "", ModuleName: "网店促销方式", ModuleContent: "", ExperimentID: "", SortNum: 6, Editor: "" },
                    { MarketScenariosID: commonFunction.newGuid(), Title: "", ModuleName: "费用预算", ModuleContent: "", ExperimentID: "", SortNum: 7, Editor: "" }
                ];
                /**
                 * 短视频后期剪辑-工具选择
                 */
                this.videoClipTool = [
                    { text: "第三方制作工具", value: 1 },
                    { text: "系统内置工具", value: 2 }
                ];
                /**
                 * 短视频拍摄-作品尺寸
                 */
                this.videoSize = [
                    { text: "1280px*720px", value: 1 },
                    { text: "960px*640px", value: 2 },
                    { text: "720px*1280px", value: 3 },
                    { text: "640px*960px", value: 4 },
                    { text: "800px*800px", value: 5 }
                ];
                /**
                * 账号设置_头像系统素材
                */
                this.headImage = [
                    { industry: 1, imageList: ["material/head1_1.jpg", "material/head1_2.jpg", "material/head1_3.jpg", "material/head1_4.jpg", "material/head1_5.jpg", "material/head1_6.jpg", "material/head1_7.jpg", "material/head1_8.jpg", "material/head1_9.jpg", "material/head1_10.jpg", "material/head1_11.jpg", "material/head1_12.jpg", "material/head1_13.jpg", "material/head1_14.jpg"] },
                    { industry: 2, imageList: ["material/head2_1.png", "material/head2_2.png", "material/head2_3.png", "material/head2_4.png", "material/head2_5.png", "material/head2_6.png", "material/head2_7.png", "material/head2_8.png", "material/head2_9.png", "material/head2_10.png", "material/head2_11.png", "material/head2_12.png", "material/head2_13.png", "material/head2_14.png"] },
                    { industry: 3, imageList: ["material/head3_1.jpg", "material/head3_2.jpg", "material/head3_3.jpg", "material/head3_4.jpg", "material/head3_5.jpg", "material/head3_6.jpg", "material/head3_7.jpg", "material/head3_8.jpg", "material/head3_9.jpg", "material/head3_10.jpg", "material/head3_11.jpg", "material/head3_12.jpg", "material/head3_13.jpg", "material/head3_14.jpg"] },
                ];
                /**
                 * 账号设置_背景系统素材
                 */
                this.backgroundImage = [
                    "material/background1.jpg", "material/background2.jpg", "material/background3.png", "material/background4.png", "material/background5.png", "material/background6.png", "material/background7.jpg", "material/background8.jpg", "material/background9.png", "material/background10.png"
                ];
                /**
                * 素材类型、内容
                */
                this.materialTypeArray = [
                    {
                        materialType: 1, text: "常规话题", materialContentList: [
                            { value: 1, text: "时尚穿搭" },
                            { value: 2, text: "护肤常识" },
                            { value: 3, text: "彩妆技巧" },
                            { value: 4, text: "运动健身" },
                            { value: 5, text: "数码推荐" },
                            { value: 6, text: "餐厅探店" },
                            { value: 7, text: "明星潮流" },
                            { value: 8, text: "美食测评" },
                            { value: 9, text: "情感共鸣" },
                            { value: 10, text: "健康养生" },
                            { value: 11, text: "美食展示" },
                            { value: 12, text: "科技应用" },
                        ]
                    },
                    {
                        materialType: 2, text: "热点话题", materialContentList: [
                            { value: 1, text: "传统佳节" },
                            { value: 2, text: "农历节气" },
                            { value: 3, text: "赛事活动" },
                            { value: 4, text: "名人动态" },
                            { value: 5, text: "民生新闻" },
                            { value: 6, text: "电视电影" },
                            { value: 7, text: "颁奖典礼" },
                            { value: 8, text: "会议展览" },
                            { value: 9, text: "自然灾害" },
                            { value: 10, text: "电商大促" },
                            { value: 11, text: "小众节日" },
                            { value: 12, text: "政策更新" },
                        ]
                    }
                ];
                /**
                 * 扩展素材关联人物
                 */
                this.associatedPersons = [
                    { ClassName: "center-top", InitialValue: "关联人物1", Value: "" },
                    { ClassName: "right-top1", InitialValue: "关联人物2", Value: "" },
                    { ClassName: "right-top2", InitialValue: "关联人物3", Value: "" },
                    { ClassName: "right-top3", InitialValue: "关联人物4", Value: "" },
                    { ClassName: "center-bottom", InitialValue: "关联人物5", Value: "" },
                    { ClassName: "left-top3", InitialValue: "关联人物6", Value: "" },
                    { ClassName: "left-top2", InitialValue: "关联人物7", Value: "" },
                    { ClassName: "left-top1", InitialValue: "关联人物8", Value: "" }
                ];
                /**
                 * 扩展素材关联场景
                 */
                this.relevanceScenes = [
                    { ClassName: "center-top", InitialValue: "关联场景1", Value: "" },
                    { ClassName: "right-top1", InitialValue: "关联场景2", Value: "" },
                    { ClassName: "right-top2", InitialValue: "关联场景3", Value: "" },
                    { ClassName: "right-top3", InitialValue: "关联场景4", Value: "" },
                    { ClassName: "center-bottom", InitialValue: "关联场景5", Value: "" },
                    { ClassName: "left-top3", InitialValue: "关联场景6", Value: "" },
                    { ClassName: "left-top2", InitialValue: "关联场景7", Value: "" },
                    { ClassName: "left-top1", InitialValue: "关联场景8", Value: "" }
                ];
                /**
                 * 素材
                 */
                this.materialList = [
                    { value: 1, text: "央视315晚会" },
                    { value: 2, text: "立夏为什么要称重" },
                    { value: 3, text: "夏天怎么能没有碎花裙" },
                    { value: 4, text: "被柳州的小吃馋哭了" },
                    { value: 5, text: "解锁口红新涂法" },
                    { value: 6, text: "跟刘耕宏跳操比上网课还认真" },
                    { value: 7, text: "孩子为什么要从小做家务" }
                ];
                /**
                 * 作品状态
                 */
                this.VideoStateArray = [
                    { value: '0', text: "全部" },
                    { value: '1', text: "编辑中" },
                    { value: '2', text: "制作中" },
                    { value: '3', text: "已完成" }
                ];
                /**
                 * 尺寸
                 */
                this.VideoSizeArray = [
                    { VideoSize: 1, VideoWidth: 1280, VideoHeight: 720 },
                    { VideoSize: 2, VideoWidth: 960, VideoHeight: 640 },
                    { VideoSize: 3, VideoWidth: 720, VideoHeight: 1280 },
                    { VideoSize: 4, VideoWidth: 640, VideoHeight: 960 },
                    { VideoSize: 5, VideoWidth: 800, VideoHeight: 800 }
                ];
                /**
                 * 字体
                 */
                this.Font = [
                    { value: '1', text: "微软雅黑" },
                    { value: '2', text: "华文彩云" },
                    { value: '3', text: "华文隶书" },
                    { value: '4', text: "华文行楷" },
                    { value: '5', text: "方正姚体" },
                    { value: '6', text: "方正舒体" },
                    { value: '7', text: "华文细黑" },
                    { value: '8', text: "演示悠然小楷" },
                    { value: '9', text: "优设标题黑" },
                    { value: '10', text: "杨任东竹石体" },
                    { value: '11', text: "叶根友微典" },
                    { value: '12', text: "钟齐志莽行书" },
                    { value: '13', text: "造字工房自在体" },
                    { value: '14', text: "沐瑶软笔手写体" },
                    { value: '15', text: "全字庫正楷体" },
                    { value: '16', text: "智勇手书体" },
                    { value: '17', text: "莫大毛笔字体" },
                    { value: '18', text: "资源圆体" }
                ];
                /**
                 * 字体css内容
                 */
                this.FontCSS = [
                    { value: '1', text: "微软雅黑" },
                    { value: '2', text: "华文彩云" },
                    { value: '3', text: "华文隶书" },
                    { value: '4', text: "华文行楷" },
                    { value: '5', text: "方正姚体" },
                    { value: '6', text: "方正舒体" },
                    { value: '7', text: "华文细黑" },
                    { value: '8', text: "font8" },
                    { value: '9', text: "font9" },
                    { value: '10', text: "font10" },
                    { value: '11', text: "font11" },
                    { value: '12', text: "font12" },
                    { value: '13', text: "font13" },
                    { value: '14', text: "font14" },
                    { value: '15', text: "font15" },
                    { value: '16', text: "font16" },
                    { value: '17', text: "font17" },
                    { value: '18', text: "font18" }
                ];
                /**
                 * 字体大小
                 */
                this.FontSize = [
                    { value: '1', text: "10" },
                    { value: '2', text: "12" },
                    { value: '3', text: "14" },
                    { value: '4', text: "16" },
                    { value: '5', text: "18" },
                    { value: '6', text: "20" },
                    { value: '7', text: "22" },
                    { value: '8', text: "24" },
                    { value: '9', text: "26" },
                    { value: '10', text: "28" },
                    { value: '11', text: "30" },
                    { value: '12', text: "32" },
                    { value: '13', text: "34" },
                    { value: '14', text: "36" },
                    { value: '15', text: "38" },
                    { value: '16', text: "40" },
                    { value: '17', text: "42" },
                    { value: '18', text: "44" },
                    { value: '19', text: "46" },
                    { value: '20', text: "48" },
                    { value: '21', text: "50" },
                    { value: '22', text: "52" },
                    { value: '23', text: "54" },
                    { value: '24', text: "56" },
                    { value: '25', text: "58" },
                    { value: '26', text: "60" }
                ];
                /**
                 * 字体颜色
                 */
                this.FontColor = [
                    { value: '1', text: "黑色" },
                    { value: '2', text: "红色" },
                    { value: '3', text: "绿色" }
                ];
                /**
                 * 滤镜内容
                 */
                this.FilterJSON = [
                    { text: "无滤镜", value: "1" },
                    { text: "变暗", value: "2" },
                    { text: "黑白", value: "3" },
                    { text: "高饱和", value: "4" },
                    { text: "高亮", value: "5" },
                    { text: "低对比", value: "6" },
                ];
                /**
                 * 系统贴图
                 */
                this.SystemImageMap = [
                    {
                        type: 1,
                        name: "文字",
                        imageList: [
                            {
                                subName: "",
                                list: [
                                    { imageurl: "wz_1.png", imagename: "wz_1.png", width: 80, heigth: 160 },
                                    { imageurl: "wz_2.png", imagename: "wz_2.png", width: 160, heigth: 95 },
                                    { imageurl: "wz_3.png", imagename: "wz_3.png", width: 160, heigth: 93 },
                                    { imageurl: "wz_4.png", imagename: "wz_4.png", width: 160, heigth: 87 },
                                    { imageurl: "wz_5.png", imagename: "wz_5.png", width: 160, heigth: 35 },
                                    { imageurl: "wz_6.png", imagename: "wz_6.png", width: 160, heigth: 116 },
                                    { imageurl: "wz_7.png", imagename: "wz_7.png", width: 160, heigth: 70 },
                                    { imageurl: "wz_8.png", imagename: "wz_8.png", width: 160, heigth: 88 },
                                    { imageurl: "wz_9.png", imagename: "wz_9.png", width: 160, heigth: 78 },
                                    { imageurl: "wz_10.png", imagename: "wz_10.png", width: 160, heigth: 146 },
                                    { imageurl: "wz_11.png", imagename: "wz_11.png", width: 160, heigth: 95 },
                                    { imageurl: "wz_12.png", imagename: "wz_12.png", width: 160, heigth: 81 },
                                    { imageurl: "wz_13.png", imagename: "wz_13.png", width: 160, heigth: 143 },
                                    { imageurl: "wz_14.png", imagename: "wz_14.png", width: 160, heigth: 143 },
                                    { imageurl: "wz_15.png", imagename: "wz_15.png", width: 160, heigth: 116 },
                                    { imageurl: "wz_16.png", imagename: "wz_16.png", width: 160, heigth: 110 },
                                    { imageurl: "wz_17.png", imagename: "wz_17.png", width: 160, heigth: 110 },
                                    { imageurl: "wz_18.png", imagename: "wz_18.png", width: 404, heigth: 338 },
                                    { imageurl: "wz_19.png", imagename: "wz_19.png", width: 160, heigth: 100 },
                                    { imageurl: "wz_20.png", imagename: "wz_20.png", width: 160, heigth: 135 },
                                    { imageurl: "wz_21.png", imagename: "wz_21.png", width: 434, heigth: 310 }
                                ]
                            }
                        ]
                    },
                    {
                        type: 2,
                        name: "商业",
                        imageList: [
                            {
                                subName: "",
                                list: [
                                    { imageurl: "sy_1.png", imagename: "sy_1.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_2.png", imagename: "sy_2.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_3.png", imagename: "sy_3.png", width: 160, heigth: 160 },
                                    { imageurl: "sy_4.png", imagename: "sy_4.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_5.png", imagename: "sy_5.png", width: 160, heigth: 145 },
                                    { imageurl: "sy_6.png", imagename: "sy_6.png", width: 160, heigth: 160 },
                                    { imageurl: "sy_7.png", imagename: "sy_7.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_8.png", imagename: "sy_8.png", width: 160, heigth: 160 },
                                    { imageurl: "sy_9.png", imagename: "sy_9.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_10.png", imagename: "sy_10.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_11.png", imagename: "sy_11.png", width: 64, heigth: 64 },
                                    { imageurl: "sy_12.png", imagename: "sy_12.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_13.png", imagename: "sy_13.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_14.png", imagename: "sy_14.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_15.png", imagename: "sy_15.png", width: 512, heigth: 512 },
                                    { imageurl: "sy_16.png", imagename: "sy_16.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_17.png", imagename: "sy_17.png", width: 128, heigth: 128 },
                                    { imageurl: "sy_18.png", imagename: "sy_18.png", width: 128, heigth: 128 }
                                ]
                            }
                        ]
                    },
                    {
                        type: 3,
                        name: "其他",
                        imageList: [
                            {
                                subName: "装饰",
                                list: [
                                    { imageurl: "qt_zs_1.png", imagename: "qt_zs_1.png", width: 144, heigth: 160 },
                                    { imageurl: "qt_zs_2.png", imagename: "qt_zs_2.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_zs_3.png", imagename: "qt_zs_3.png", width: 160, heigth: 96 },
                                    { imageurl: "qt_zs_4.png", imagename: "qt_zs_4.png", width: 159, heigth: 160 },
                                    { imageurl: "qt_zs_5.png", imagename: "qt_zs_5.png", width: 105, heigth: 160 },
                                    { imageurl: "qt_zs_6.png", imagename: "qt_zs_6.png", width: 160, heigth: 157 },
                                    { imageurl: "qt_zs_7.png", imagename: "qt_zs_7.png", width: 160, heigth: 138 },
                                    { imageurl: "qt_zs_8.png", imagename: "qt_zs_8.png", width: 160, heigth: 93 },
                                    { imageurl: "qt_zs_9.png", imagename: "qt_zs_9.png", width: 157, heigth: 160 },
                                    { imageurl: "qt_zs_10.png", imagename: "qt_zs_10.png", width: 160, heigth: 84 },
                                    { imageurl: "qt_zs_11.png", imagename: "qt_zs_11.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_zs_12.png", imagename: "qt_zs_12.png", width: 256, heigth: 256 }
                                ]
                            },
                            {
                                subName: "动物",
                                list: [
                                    { imageurl: "qt_dw_1.png", imagename: "qt_dw_1.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_dw_2.png", imagename: "qt_dw_1.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_dw_3.png", imagename: "qt_dw_1.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_dw_4.png", imagename: "qt_dw_1.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_dw_5.png", imagename: "qt_dw_1.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_dw_6.png", imagename: "qt_dw_1.png", width: 256, heigth: 256 },
                                    { imageurl: "qt_dw_7.png", imagename: "qt_dw_1.png", width: 512, heigth: 512 }
                                ]
                            },
                            {
                                subName: "人物",
                                list: [
                                    { imageurl: "qt_rw_1.png", imagename: "qt_rw_1.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_rw_2.png", imagename: "qt_rw_2.png", width: 128, heigth: 128 }
                                ]
                            },
                            {
                                subName: "食物",
                                list: [
                                    { imageurl: "qt_sw_1.png", imagename: "qt_sw_1.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_sw_2.png", imagename: "qt_sw_2.png", width: 128, heigth: 128 },
                                    { imageurl: "qt_sw_3.png", imagename: "qt_sw_3.png", width: 131, heigth: 160 },
                                    { imageurl: "qt_sw_4.png", imagename: "qt_sw_4.png", width: 140, heigth: 160 },
                                    { imageurl: "qt_sw_5.png", imagename: "qt_sw_5.png", width: 156, heigth: 160 },
                                    { imageurl: "qt_sw_6.png", imagename: "qt_sw_6.png", width: 123, heigth: 160 },
                                    { imageurl: "qt_sw_7.png", imagename: "qt_sw_7.png", width: 160, heigth: 125 },
                                    { imageurl: "qt_sw_8.png", imagename: "qt_sw_8.png", width: 121, heigth: 160 },
                                    { imageurl: "qt_sw_9.png", imagename: "qt_sw_9.png", width: 116, heigth: 160 },
                                    { imageurl: "qt_sw_10.png", imagename: "qt_sw_10.png", width: 160, heigth: 74 },
                                    { imageurl: "qt_sw_11.png", imagename: "qt_sw_11.png", width: 160, heigth: 114 },
                                    { imageurl: "qt_sw_12.png", imagename: "qt_sw_12.png", width: 148, heigth: 160 },
                                    { imageurl: "qt_sw_13.png", imagename: "qt_sw_13.png", width: 256, heigth: 256 }
                                ]
                            }
                        ]
                    }
                ];
                this.RuralCategoryList = [
                    {
                        name: "水果",
                        unitName: "元/公斤",
                        data: [
                            { "name": "巨峰葡萄", "price": "12.57", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: false }], "temperature": "-1-3", "storagetime": "1-4天" },
                            { "name": "苹果", "price": "4", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], "temperature": "-1-1", "storagetime": "2-70天" },
                            { "name": "鸭梨", "price": "6.76", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: false }], "temperature": "-1-1", "storagetime": "1-6天" },
                            { "name": "香蕉", "price": "5.86", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], "temperature": "12-15", "storagetime": "5-14天" },
                            { "name": "菠萝", "price": "5.54", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], "temperature": "4-12", "storagetime": "14-20天" },
                            { "name": "西瓜", "price": "3.21", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], "temperature": "0-4", "storagetime": "2-3周" }
                        ]
                    },
                    {
                        name: "蔬菜",
                        unitName: "元/斤",
                        data: [
                            { "name": "苦瓜", "price": "1.5", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], "temperature": "5-8", "storagetime": "3-4周" },
                            { "name": "香椿", "price": "28", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], "temperature": "-15", "storagetime": "12个月" },
                            { "name": "芦笋", "price": "5", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], "temperature": "1-3", "storagetime": "30-45天" },
                            { "name": "荠菜", "price": "7.85", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: false }], "temperature": "0-1", "storagetime": "10-14天" },
                            { "name": "韭菜", "price": "0.93", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], "temperature": "0", "storagetime": "1-3个月" },
                            { "name": "萝卜", "price": "0.45", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: true }], "temperature": "0-1", "storagetime": "4-5个月" },
                            { "name": "豌豆", "price": "1.4", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: false }], "temperature": "0-1", "storagetime": "1-3周" },
                            { "name": "青椒", "price": "1.8", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: false }], "temperature": "7-10", "storagetime": "10-20天" },
                            { "name": "黄瓜", "price": "1.1", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: true }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], "temperature": "7-10", "storagetime": "5-7天" },
                            { "name": "红番茄", "price": "3.58", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: false }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: true }], "temperature": "8-10", "storagetime": "1周" },
                            { "name": "冬瓜", "price": "2.51", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], "temperature": "10", "storagetime": "1-3周" }
                        ]
                    },
                    {
                        name: "禽畜肉蛋",
                        unitName: "元/公斤",
                        data: [
                            { "name": "牛肉", "price": "76.5", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], searchNum: "12430" },
                            { "name": "羊肉", "price": "69.25", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], searchNum: "11383" },
                            { "name": "猪肉", "price": "20.28", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], searchNum: "7270" },
                            { "name": "鸡肉", "price": "20.88", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], searchNum: "4798" },
                            { "name": "鸡蛋", "price": "9.15", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: true }], searchNum: "5590" }
                        ]
                    },
                    {
                        name: "水产",
                        unitName: "元/公斤",
                        data: [
                            { "name": "黄花鱼", "price": "45", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: true }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], searchNum: "3881" },
                            { "name": "鱿鱼", "price": "76", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: true }, { month: 8, monthSatus: true }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], searchNum: "16514" },
                            { "name": "扇贝", "price": "60", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: true }], searchNum: "6500" },
                            { "name": "生蚝", "price": "30", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: true }], searchNum: "4358" },
                            { "name": "对虾", "price": "240", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: false }], searchNum: "8776" },
                            { "name": "带鱼", "price": "75", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: true }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], searchNum: "3990" },
                            { "name": "蛤蜊", "price": "17", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: true }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: false }], searchNum: "10200" },
                            { "name": "梭子蟹", "price": "140", "marketday": [{ month: 1, monthSatus: false }, { month: 2, monthSatus: false }, { month: 3, monthSatus: false }, { month: 4, monthSatus: false }, { month: 5, monthSatus: false }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: true }, { month: 10, monthSatus: true }, { month: 11, monthSatus: true }, { month: 12, monthSatus: false }], searchNum: "14377" },
                            { "name": "蛏子", "price": "26", "marketday": [{ month: 1, monthSatus: true }, { month: 2, monthSatus: true }, { month: 3, monthSatus: true }, { month: 4, monthSatus: true }, { month: 5, monthSatus: true }, { month: 6, monthSatus: false }, { month: 7, monthSatus: false }, { month: 8, monthSatus: false }, { month: 9, monthSatus: false }, { month: 10, monthSatus: false }, { month: 11, monthSatus: false }, { month: 12, monthSatus: true }], searchNum: "7688" }
                        ]
                    },
                    {
                        name: "农副加工",
                        unitName: "元/斤",
                        data: [
                            { "name": "柿饼", "price": "21.82", searchNum: "230" },
                            { "name": "黑茶", "price": "148", searchNum: "188" },
                            { "name": "火腿", "price": "27", searchNum: "273" },
                            { "name": "蜂蜜", "price": "25", searchNum: "83" },
                            { "name": "葡萄干", "price": "15.12", searchNum: "116" },
                            { "name": "鱿鱼干", "price": "35", searchNum: "76" },
                            { "name": "榨菜", "price": "3", searchNum: "30" },
                            { "name": "酥油", "price": "70", searchNum: "46" }
                        ]
                    },
                    {
                        name: "粮油米面",
                        unitName: "元/斤",
                        data: [
                            { "name": "葵花籽油", "price": "7.75", searchNum: "2230" },
                            { "name": "花生油", "price": "10.25", searchNum: "164" },
                            { "name": "菜籽油", "price": "9", searchNum: "668" },
                            { "name": "玉米面", "price": "3.2", searchNum: "270" },
                            { "name": "大麦", "price": "1.7", searchNum: "98" },
                            { "name": "山茶油", "price": "57.5", searchNum: "122" },
                            { "name": "花生", "price": "7.25", searchNum: "67" },
                            { "name": "荞麦", "price": "5.15", searchNum: "55" }
                        ]
                    },
                    {
                        name: "种子种苗",
                        unitName: "元/斤",
                        data: [
                            { "name": "青稞种子", "price": "20", searchNum: "68" },
                            { "name": "黄豆种子", "price": "9", searchNum: "76" },
                            { "name": "小麦种子", "price": "4.34", searchNum: "30" },
                            { "name": "大麦种子", "price": "7.18", searchNum: "94" },
                            { "name": "黄豆种子", "price": "10.9", searchNum: "112" },
                            { "name": "高粱种子", "price": "28.73", searchNum: "58" },
                            { "name": "荠菜种子", "price": "60", searchNum: "137" },
                            { "name": "花生种子", "price": "12.88", searchNum: "105" },
                            { "name": "花椒种子", "price": "15", searchNum: "34" }
                        ]
                    },
                    {
                        name: "苗木花草",
                        unitName: "元/株",
                        data: [
                            { "name": "柳树", "price": "8", searchNum: "18" },
                            { "name": "竹子", "price": "3.5", searchNum: "19" },
                            { "name": "樱花", "price": "37.2", searchNum: "46" },
                            { "name": "紫藤", "price": "4.5", searchNum: "26" },
                            { "name": "芦荟", "price": "14", searchNum: "16" },
                            { "name": "仙人掌", "price": "8.8", searchNum: "16" },
                            { "name": "富贵竹", "price": "0.89", searchNum: "88" },
                            { "name": "玫瑰切花", "price": "1.75", searchNum: "33" },
                            { "name": "月季切花", "price": "0.5", searchNum: "70" }
                        ]
                    }
                ];
                this.RuralDataCenterList = [
                    {
                        name: "水果",
                        shopdata: [
                            { name: "店铺访客数", value: "10562" },
                            { name: "商品浏览量", value: "1800" },
                            { name: "商品成交件数", value: "730" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "880" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "8500" },
                            { name: "支付买家数", value: "1002" },
                            { name: "支付订单数", value: "720" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "3460" },
                            { name: "成功退款订单数", value: "86" },
                            { name: "平台介入订单数", value: "43" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    },
                    {
                        name: "蔬菜",
                        shopdata: [
                            { name: "店铺访客数", value: "7300" },
                            { name: "商品浏览量", value: "875" },
                            { name: "商品成交件数", value: "450" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "560" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "5860" },
                            { name: "支付买家数", value: "688" },
                            { name: "支付订单数", value: "352" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "600" },
                            { name: "成功退款订单数", value: "30" },
                            { name: "平台介入订单数", value: "16" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    },
                    {
                        name: "禽畜肉蛋",
                        shopdata: [
                            { name: "店铺访客数", value: "8672" },
                            { name: "商品浏览量", value: "1212" },
                            { name: "商品成交件数", value: "642" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "688" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "7882" },
                            { name: "支付买家数", value: "576" },
                            { name: "支付订单数", value: "115" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "780" },
                            { name: "成功退款订单数", value: "10" },
                            { name: "平台介入订单数", value: "7" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    },
                    {
                        name: "水产",
                        shopdata: [
                            { name: "店铺访客数", value: "5690" },
                            { name: "商品浏览量", value: "628" },
                            { name: "商品成交件数", value: "358" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "449" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "9920" },
                            { name: "支付买家数", value: "288" },
                            { name: "支付订单数", value: "190" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "570" },
                            { name: "成功退款订单数", value: "12" },
                            { name: "平台介入订单数", value: "6" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    },
                    {
                        name: "农副加工",
                        shopdata: [
                            { name: "店铺访客数", value: "12880" },
                            { name: "商品浏览量", value: "900" },
                            { name: "商品成交件数", value: "650" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "403" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "4003" },
                            { name: "支付买家数", value: "522" },
                            { name: "支付订单数", value: "398" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "340" },
                            { name: "成功退款订单数", value: "28" },
                            { name: "平台介入订单数", value: "5" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    },
                    {
                        name: "粮油米面",
                        shopdata: [
                            { name: "店铺访客数", value: "3500" },
                            { name: "商品浏览量", value: "120" },
                            { name: "商品成交件数", value: "122" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "100" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "1380" },
                            { name: "支付买家数", value: "108" },
                            { name: "支付订单数", value: "146" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "103" },
                            { name: "成功退款订单数", value: "8" },
                            { name: "平台介入订单数", value: "4" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    },
                    {
                        name: "种子种苗",
                        shopdata: [
                            { name: "店铺访客数", value: "2780" },
                            { name: "商品浏览量", value: "38" },
                            { name: "商品成交件数", value: "90" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "33" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "2900" },
                            { name: "支付买家数", value: "84" },
                            { name: "支付订单数", value: "160" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "112" },
                            { name: "成功退款订单数", value: "9" },
                            { name: "平台介入订单数", value: "5" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    },
                    {
                        name: "苗木花草",
                        shopdata: [
                            { name: "店铺访客数", value: "3400" },
                            { name: "商品浏览量", value: "75" },
                            { name: "商品成交件数", value: "100" },
                            { name: "店铺浏览率", value: "" },
                            { name: "商品收藏总数", value: "52" }
                        ],
                        exchangedata: [
                            { name: "支付金额", value: "900" },
                            { name: "支付买家数", value: "98" },
                            { name: "支付订单数", value: "38" },
                            { name: "支付转化率", value: "" },
                            { name: "支付客单价", value: "" }
                        ],
                        servicedata: [
                            { name: "成功退款金额", value: "230" },
                            { name: "成功退款订单数", value: "2" },
                            { name: "平台介入订单数", value: "1" },
                            { name: "成功退款率", value: "" },
                            { name: "平台介入率", value: "" }
                        ],
                    }
                ];
                /**
                 * 商品类目
                 */
                this.RuralProductCategoryList = [
                    {
                        name: "水果",
                        value: 1,
                        data: [
                            { name: "热带水果", value: 1 },
                            { name: "柑橘类", value: 2 },
                            { name: "浆果类", value: 3 },
                            { name: "瓜果类", value: 4 },
                            { name: "核果仁果类", value: 5 },
                            { name: "其他", value: 6 },
                        ]
                    },
                    {
                        name: "蔬菜",
                        value: 2,
                        data: [
                            { name: "新鲜蔬菜", value: 1 },
                            { name: "蔬菜制品", value: 2 },
                            { name: "腌制蔬菜", value: 3 },
                            { name: "脱水蔬菜", value: 4 },
                            { name: "其他", value: 5 },
                        ]
                    },
                    {
                        name: "禽畜肉蛋",
                        value: 3,
                        data: [
                            { name: "生肉", value: 1 },
                            { name: "肉制品", value: 2 },
                            { name: "蛋", value: 3 },
                            { name: "蛋制品", value: 4 },
                            { name: "其他", value: 5 },
                        ]
                    },
                    {
                        name: "水产",
                        value: 4,
                        data: [
                            { name: "海鲜", value: 1 },
                            { name: "水产品", value: 2 },
                            { name: "制品", value: 3 },
                            { name: "其他", value: 4 }
                        ]
                    },
                    {
                        name: "农副加工",
                        value: 5,
                        data: [
                            { name: "茶叶", value: 1 },
                            { name: "休闲速食", value: 2 },
                            { name: "营养滋补", value: 3 },
                            { name: "其他", value: 4 }
                        ]
                    },
                    {
                        name: "粮油米面",
                        value: 6,
                        data: [
                            { name: "食用油", value: 1 },
                            { name: "调味油", value: 2 },
                            { name: "米", value: 3 },
                            { name: "面粉", value: 4 },
                            { name: "杂粮", value: 5 },
                            { name: "其他", value: 6 },
                        ]
                    },
                    {
                        name: "种子种苗",
                        value: 7,
                        data: [
                            { name: "种子", value: 1 },
                            { name: "种苗", value: 2 },
                            { name: "其他", value: 3 },
                        ]
                    },
                    {
                        name: "苗木花草",
                        value: 8,
                        data: [
                            { name: "生活鲜花", value: 1 },
                            { name: "仿真花", value: 2 },
                            { name: "绿植", value: 3 },
                            { name: "商务用花", value: 4 },
                            { name: "干花", value: 5 },
                            { name: "行道树", value: 6 },
                            { name: "果树", value: 7 },
                            { name: "其他", value: 8 },
                        ]
                    }
                ];
                /**
                 * 物种信息：1、鸡，2、牛，3、猪，4、羊，5、鸭，6、鹅，7、海鲜，8、淡水产，9、其他种类
                 */
                this.SpeciesList = [
                    { text: "鸡", value: 1 },
                    { text: "牛", value: 2 },
                    { text: "猪", value: 3 },
                    { text: "羊", value: 4 },
                    { text: "鸭", value: 5 },
                    { text: "鹅", value: 6 },
                    { text: "海鲜", value: 7 },
                    { text: "淡水产", value: 8 },
                    { text: "其他种类", value: 9 }
                ];
                /**
                 * 促销模式：1、拼团，2、预售，3、周期购，4、众筹
                 */
                this.InnovationTypeData = [
                    { text: "拼团", value: 1 },
                    { text: "预售", value: 2 },
                    { text: "周期购", value: 3 },
                    { text: "众筹", value: 4 }
                ];
                /**
                 * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                 */
                this.TraceSourceInfo1 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '种植时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '采收时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 4, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 5, type: 2, name: '全生长期图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 6, type: 2, name: '肥料使用记录', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 7, type: 2, name: '农药使用记录', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 8, type: 2, name: '关键环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 9, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 10, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                 * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                 */
                this.TraceSourceInfo2 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '种植时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '采收时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 4, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 5, type: 2, name: '全生长期图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 6, type: 2, name: '肥料使用记录', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 7, type: 2, name: '农药使用记录', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 8, type: 2, name: '关键环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 9, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 10, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                */
                this.TraceSourceInfo3 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '养殖时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '生产时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 4, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 5, type: 2, name: '养殖期图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 6, type: 2, name: '喂养记录', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 7, type: 2, name: '饲养环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 8, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 9, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                 * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                 */
                this.TraceSourceInfo4 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '养殖时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '生产时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 4, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 5, type: 2, name: '养殖期图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 6, type: 2, name: '喂养记录', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 7, type: 2, name: '饲养环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 8, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 9, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                 * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                 */
                this.TraceSourceInfo5 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '生产时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 4, type: 2, name: '生产过程图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 5, type: 2, name: '生产工艺应用', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 6, type: 2, name: '生产环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 7, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 8, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                 * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                 */
                this.TraceSourceInfo6 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '生产时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 4, type: 2, name: '生产过程图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 5, type: 2, name: '生产工艺应用', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 6, type: 2, name: '生产环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 7, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 8, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                 * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                 */
                this.TraceSourceInfo7 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '生产时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 4, type: 2, name: '产品周期图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 5, type: 2, name: '关键环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 6, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 7, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                 * type：1、基本信息，2、生产档案，3、产品认证信息，controltype:1、输入框，2、日期，3、图片，4、视频
                 */
                this.TraceSourceInfo8 = [
                    { id: 1, type: 1, name: '产地', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 2, type: 1, name: '生产时间', controltype: 2, text: [], textStr: '', isChoose: 2 },
                    { id: 3, type: 1, name: '责任人', controltype: 1, text: '', isChoose: 2, maxLength: 10 },
                    { id: 4, type: 2, name: '产品周期图片', controltype: 3, maxLength: 5, text: [], textStr: '', isChoose: 2 },
                    { id: 5, type: 2, name: '关键环境数据', controltype: 1, text: '', isChoose: 2, maxLength: 30 },
                    { id: 6, type: 2, name: '实时高清视频', controltype: 4, text: '', textStr: '', isChoose: 2 },
                    { id: 7, type: 3, name: '证书报告', controltype: 3, maxLength: 3, text: [], textStr: '', isChoose: 2 }
                ];
                /**
                 * 跨境店铺运营-商品基本信息-商品类目/商品属性
                 */
                this.ProductCateGoryList = [
                    {
                        value: '服装时尚',
                        label: '服装时尚',
                        children: [
                            { value: '时尚女装', label: '时尚女装' },
                            { value: '时尚男装', label: '时尚男装' },
                            { value: '内衣打底', label: '内衣打底' },
                            { value: '服饰配件', label: '服饰配件' }
                        ],
                        props: [
                            { name: "品牌", value: "" },
                            { name: "适合人群", value: "" },
                            { name: "产地", value: "" },
                            { name: "面料", value: "" },
                            { name: "风格", value: "" },
                            { name: "版型", value: "" },
                        ]
                    },
                    {
                        value: '婴童用品',
                        label: '婴童用品',
                        children: [
                            { value: '童装服饰', label: '童装服饰' },
                            { value: '孕妇用品', label: '孕妇用品' },
                            { value: '婴儿专用', label: '婴儿专用' },
                            { value: '休闲玩具', label: '休闲玩具' }
                        ],
                        props: [
                            { name: "品牌", value: "" },
                            { name: "功能", value: "" },
                            { name: "产地", value: "" },
                            { name: "适用人群", value: "" },
                            { name: "材质", value: "" },
                            { name: "尺寸", value: "" },
                        ]
                    },
                    {
                        value: '鞋子箱包',
                        label: '鞋子箱包',
                        children: [
                            { value: '女士箱包', label: '女士箱包' },
                            { value: '男士箱包', label: '男士箱包' },
                            { value: '女士鞋子', label: '女士鞋子' },
                            { value: '男士鞋子', label: '男士鞋子' }
                        ],
                        props: [
                            { name: "品牌", value: "" },
                            { name: "适合人群", value: "" },
                            { name: "产地", value: "" },
                            { name: "材质", value: "" },
                            { name: "风格", value: "" },
                            { name: "款式", value: "" },
                        ]
                    },
                    {
                        value: '家居家电',
                        label: '家居家电',
                        children: [
                            { value: '家居家纺', label: '家居家纺' },
                            { value: '厨房用具', label: '厨房用具' },
                            { value: '家具家电', label: '家具家电' },
                            { value: '园艺宠物', label: '园艺宠物' }
                        ],
                        props: [
                            { name: "品牌", value: "" },
                            { name: "产地", value: "" },
                            { name: "材质", value: "" },
                            { name: "用途", value: "" },
                            { name: "参数", value: "" },
                            { name: "上市时间", value: "" }
                        ]
                    },
                    {
                        value: '美妆护肤',
                        label: '美妆护肤',
                        children: [
                            { value: '护肤用品', label: '护肤用品' },
                            { value: '化妆用品', label: '化妆用品' },
                            { value: '个人护理', label: '个人护理' },
                            { value: '发饰发辫', label: '发饰发辫' }
                        ],
                        props: [
                            { name: "品牌", value: "" },
                            { name: "产地", value: "" },
                            { name: "功效", value: "" },
                            { name: "适用人群", value: "" },
                            { name: "净含量", value: "" },
                            { name: "限用日期", value: "" }
                        ]
                    },
                    {
                        value: '数码电子',
                        label: '数码电子',
                        children: [
                            { value: '智能手机', label: '智能手机' },
                            { value: '电脑设备', label: '电脑设备' },
                            { value: '数码配件', label: '数码配件' },
                            { value: '办公设备', label: '办公设备' }
                        ],
                        props: [
                            { name: "品牌", value: "" },
                            { name: "产地", value: "" },
                            { name: "材质", value: "" },
                            { name: "功能", value: "" },
                            { name: "参数", value: "" },
                            { name: "上市时间", value: "" }
                        ]
                    }
                ];
                /**
                 * 跨境店铺运营-平台活动
                 */
                this.PlatActivityList = [
                    {
                        taskName: "服装时尚", platList: [
                            { Id: 1, Icon: "icon-icon-", ActivityName: '品牌闪购活动', ActivityTime: "11.10-11.20", Info: "头部品牌的营销阵地，潜力品牌的孵化。" },
                            { Id: 2, Icon: "icon-dacuyouxian", ActivityName: '黑色星期五大促', ActivityTime: "11.18-11.30", Info: "年度大促活动，平台客户流量高峰，助力店铺销量提升。" },
                            { Id: 3, Icon: "icon-tuangou", ActivityName: '团购活动', ActivityTime: "11.1-11.30", Info: "拼着买一起更便宜。" },
                            { Id: 4, Icon: "icon-zhekou", ActivityName: '超级平台折扣', ActivityTime: "11.1-11.10", Info: "平台爆款打造中心，主力卖家孵化爆品。" }
                        ]
                    },
                    {
                        taskName: "婴童用品", platList: [
                            { Id: 1, Icon: "icon-icon-", ActivityName: '儿童节品类活动', ActivityTime: "6.1-6.10", Info: "借助节日氛围，推进儿童品类产品促销。" },
                            { Id: 2, Icon: "icon-dacuyouxian", ActivityName: '品牌闪购活动', ActivityTime: "6.1-6.20", Info: "头部品牌的营销阵地，潜力品牌的孵化。" },
                            { Id: 3, Icon: "icon-tuangou", ActivityName: '超级平台折扣', ActivityTime: "6.1-6.10", Info: "平台爆款打造中心，主力卖家孵化爆品。" },
                            { Id: 4, Icon: "icon-zhekou", ActivityName: '团购活动', ActivityTime: "6.1-6.30", Info: "拼着买一起更便宜。" }
                        ]
                    },
                    {
                        taskName: "鞋子箱包", platList: [
                            { Id: 1, Icon: "icon-icon-", ActivityName: '品牌闪购活动', ActivityTime: "11.10-11.20", Info: "头部品牌的营销阵地，潜力品牌的孵化。" },
                            { Id: 2, Icon: "icon-dacuyouxian", ActivityName: '黑色星期五大促', ActivityTime: "11.18-11.30", Info: "年度大促活动，平台客户流量高峰，助力店铺销量提升。" },
                            { Id: 3, Icon: "icon-tuangou", ActivityName: '团购活动', ActivityTime: "11.1-11.30", Info: "拼着买一起更便宜。" },
                            { Id: 4, Icon: "icon-zhekou", ActivityName: '超级平台折扣', ActivityTime: "11.1-11.10", Info: "平台爆款打造中心，主力卖家孵化爆品。" }
                        ]
                    },
                    {
                        taskName: "家居家电", platList: [
                            { Id: 1, Icon: "icon-icon-", ActivityName: '家居家装家电节', ActivityTime: "4.1-4.10", Info: "春季上新，各大品牌相继推出新品。" },
                            { Id: 2, Icon: "icon-dacuyouxian", ActivityName: '团购活动', ActivityTime: "4.1-4.30", Info: "拼着买一起更便宜。" },
                            { Id: 3, Icon: "icon-tuangou", ActivityName: '品牌闪购活动', ActivityTime: "4.1-4.20", Info: "头部品牌的营销阵地，潜力品牌的孵化。" },
                            { Id: 4, Icon: "icon-zhekou", ActivityName: '超级平台折扣', ActivityTime: "4.1-4.10", Info: "平台爆款打造中心，主力卖家孵化爆品。" }
                        ]
                    }
                ];
                this.softmarketSearchScopeOptions = [{
                        value: 'meishi',
                        label: '食品饮料',
                        children: [
                            {
                                value: 'meishi1',
                                label: ' 生鲜蔬果'
                            }, {
                                value: 'meishi2',
                                label: '坚果'
                            }, {
                                value: 'meishi3',
                                label: '茶饮'
                            }, {
                                value: 'meishi4',
                                label: '方便食品'
                            }, {
                                value: 'meishi5',
                                label: '膨化食品'
                            }, {
                                value: 'meishi6',
                                label: '饼干糕点'
                            }
                        ]
                    }, {
                        value: 'meizhuang',
                        label: '美妆护肤',
                        children: [{
                                value: 'meizhuang1',
                                label: ' 基础护肤'
                            }, {
                                value: 'meizhuang2',
                                label: '精致妆容'
                            }, {
                                value: 'meizhuang3',
                                label: '气质香氛'
                            }, {
                                value: 'meizhuang4',
                                label: '美发护发'
                            }, {
                                value: 'meizhuang5',
                                label: '身体护理'
                            },
                            {
                                value: 'meizhuang6',
                                label: '男士护肤'
                            }
                        ]
                    }, {
                        value: 'shuma',
                        label: '数码家电',
                        children: [{
                                value: 'shuma1',
                                label: ' 电脑'
                            }, {
                                value: 'shuma2',
                                label: '相机'
                            }, {
                                value: 'shuma3',
                                label: '手机'
                            }, {
                                value: 'shuma4',
                                label: '耳机'
                            }, {
                                value: 'shuma5',
                                label: '家电'
                            }, {
                                value: 'shuma6',
                                label: '配件'
                            }]
                    }, {
                        value: 'fushi',
                        label: '服装服饰',
                        children: [{
                                value: 'fushi1',
                                label: ' 裙子'
                            }, {
                                value: 'fushi2',
                                label: '配饰'
                            }, {
                                value: 'fushi3',
                                label: '裤子'
                            }, {
                                value: 'fushi4',
                                label: '鞋子'
                            }, {
                                value: 'fushi5',
                                label: '上衣'
                            }, {
                                value: 'fushi6',
                                label: '包袋'
                            }]
                    }, {
                        value: 'muying',
                        label: '母婴用品',
                        children: [{
                                value: 'muying1',
                                label: '奶粉辅食'
                            }, {
                                value: 'muying2',
                                label: '益智玩具'
                            }, {
                                value: 'muying3',
                                label: '童装'
                            }, {
                                value: 'muying4',
                                label: '童鞋&配饰'
                            }, {
                                value: 'muying5',
                                label: '婴童用具'
                            }, {
                                value: 'muying6',
                                label: '孕产必备'
                            }]
                    }, {
                        value: 'jaju',
                        label: '家居家纺',
                        children: [{
                                value: 'jaju1',
                                label: ' 厨房用具'
                            }, {
                                value: 'jaju2',
                                label: '家具建材'
                            }, {
                                value: 'jaju3',
                                label: '整理收纳'
                            }, {
                                value: 'jaju4',
                                label: '居家日用'
                            }, {
                                value: 'jaju4',
                                label: '清洁洗护'
                            }, {
                                value: 'jaju6',
                                label: '家纺家饰'
                            }]
                    }];
                this.softmarketContentElements = [
                    { "id": 1, "value": "品牌介绍" },
                    { "id": 2, "value": "商品特色" },
                    { "id": 3, "value": "商品描述" },
                    { "id": 4, "value": "商品功能" },
                    { "id": 5, "value": "商品优势" },
                    { "id": 6, "value": "安全认证" },
                    { "id": 7, "value": "促销优惠" }
                ];
                this.softmarketPublishPlatforms = [
                    { "id": 2, "value": "微博" },
                    { "id": 3, "value": "百度" },
                    { "id": 4, "value": "知乎" },
                    { "id": 5, "value": "百度新闻" },
                    { "id": 6, "value": "网易新闻" },
                    { "id": 1, "value": "微信公众号" }
                ];
                this.ProductExpPlanExpTypeList = [
                    { ExpType: 1, title: '商品引入', isChoose: 1 },
                    { ExpType: 2, title: '售后', isChoose: 2 },
                    { ExpType: 3, title: '使用体验', ExpContent: '', isChoose: 2 },
                    { ExpType: 4, title: '特点', ExpContent: '', isChoose: 2 },
                    { ExpType: 5, title: '功效', ExpContent: '', isChoose: 2 },
                    { ExpType: 6, title: '价格', ExpContent: '', isChoose: 2 },
                    { ExpType: 7, title: '物流', ExpContent: '', isChoose: 2 },
                    { ExpType: 8, title: '下场直播预告', ExpContent: '', isChoose: 2 },
                    { ExpType: 9, title: '引导转化', ExpContent: '', isChoose: 2 },
                ];
            }
            return commonjson;
        }());
        common.commonjson = commonjson;
    })(common = ap.common || (ap.common = {}));
})(ap || (ap = {}));
