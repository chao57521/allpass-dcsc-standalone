/** Extra module providers (part 3): marketing plan, online promotion, soft article,
 *  new media, short-video modules, commodity description and the video library. */
const { uuid } = require("./db");
const C = require("./canonical");

const now19 = () => new Date().toISOString().slice(0, 19).replace("T", " ");
const J = (v) => JSON.stringify(v);
const EMPTY = "00000000-0000-0000-0000-000000000000";

const STORE_VER = "v4:";
function store(db, key, factory) {
    db.data.moduleData = db.data.moduleData || {};
    const k = STORE_VER + key;
    if (!(k in db.data.moduleData) || !db.data.moduleData[k]) {
        db.data.moduleData[k] = factory();
        db.save();
    }
    return db.data.moduleData[k];
}
function expId(params) {
    const inner = params.saveEntity || params.seachEntity || params.searchEntity || {};
    return String(params.experimentID || params.ExperimentID || inner.ExperimentID || inner.experimentID || "default");
}
function wrap(data) { return { AccessToken: null, RefreshToken: null, Data: data === undefined ? null : data }; }
function innerParams(params) { return params.seachEntity || params.searchEntity || params.saveEntity || params; }

/* ================================================================== */
/* Market plan (网店营销策划)                                           */
/* ================================================================== */
function mpState(db, params) {
    return store(db, "marketplan:" + expId(params), () => {
        const competGoods = [
            { CompetGoodsID: uuid(), GoodsName: "鲜果优品旗舰店 赣南脐橙", PriceRange: "25-35元", MarketHotMap: "高", MarketCompetionStatus: "激烈", AvgPriceOption: J(["25元以下", "25-35元", "35-50元", "50元以上"]), ShopInfo: J([{ Key: "店铺名称", KeyValue: "鲜果优品旗舰店" }, { Key: "月销量", KeyValue: "3200+" }, { Key: "好评率", KeyValue: "98.6%" }, { Key: "客单价", KeyValue: "32元" }]) },
            { CompetGoodsID: uuid(), GoodsName: "农夫果园 赣南脐橙礼盒", PriceRange: "50-70元", MarketHotMap: "中", MarketCompetionStatus: "中等", AvgPriceOption: J(["35元以下", "35-50元", "50-70元", "70元以上"]), ShopInfo: J([{ Key: "店铺名称", KeyValue: "农夫果园官方店" }, { Key: "月销量", KeyValue: "1800+" }, { Key: "好评率", KeyValue: "97.2%" }, { Key: "客单价", KeyValue: "58元" }]) },
            { CompetGoodsID: uuid(), GoodsName: "橙意满满 产地直发脐橙", PriceRange: "35-50元", MarketHotMap: "中", MarketCompetionStatus: "中等", AvgPriceOption: J(["30元以下", "30-40元", "40-50元", "50元以上"]), ShopInfo: J([{ Key: "店铺名称", KeyValue: "橙意满满专营店" }, { Key: "月销量", KeyValue: "960+" }, { Key: "好评率", KeyValue: "96.1%" }, { Key: "客单价", KeyValue: "39元" }]) }
        ];
        const marketGoods = [
            { MarketGoodsID: uuid(), GoodsName: "赣南脐橙", MarketHotMap: "高", MarketCompetionStatus: "激烈", SearchIndex: "32800", ExchangeIndex: "18600", OnlineCnt: "3200", ImgUrl: "orange.svg" },
            { MarketGoodsID: uuid(), GoodsName: "烟台红富士苹果", MarketHotMap: "中", MarketCompetionStatus: "中等", SearchIndex: "24100", ExchangeIndex: "13200", OnlineCnt: "4500", ImgUrl: "apple.svg" },
            { MarketGoodsID: uuid(), GoodsName: "海南金煌芒", MarketHotMap: "中", MarketCompetionStatus: "中等", SearchIndex: "15200", ExchangeIndex: "7400", OnlineCnt: "2100", ImgUrl: "mango.svg" }
        ];
        const products = [
            { ProductID: uuid(), ProductName: "赣南脐橙", ProductTitle: "赣南脐橙 新鲜现摘 5斤装", ProductSellPoint: "产地直发 现摘现发 坏果包赔", CostEstimation: "12.50", Pricing: "29.9", PriceFloor: "25", PriceCeiling: "35", BasicPriceRange: J([{ Key: "25元以下", KeyValue: 12 }, { Key: "25-35元", KeyValue: 38 }, { Key: "35-50元", KeyValue: 32 }, { Key: "50-70元", KeyValue: 12 }, { Key: "70元以上", KeyValue: 6 }]), PriceRemarks: "成本加成定价：成本12.5元，参考竞品25-35元区间，定价29.9元兼顾毛利与转化", PromotionBenefit: "", PromotionBenefitInfo: "" },
            { ProductID: uuid(), ProductName: "烟台红富士苹果", ProductTitle: "烟台红富士苹果 脆甜多汁 8斤装", ProductSellPoint: "脆甜多汁 当季新鲜 产地直供", CostEstimation: "18.20", Pricing: "39.9", PriceFloor: "35", PriceCeiling: "45", BasicPriceRange: J([{ Key: "30元以下", KeyValue: 14 }, { Key: "30-40元", KeyValue: 36 }, { Key: "40-50元", KeyValue: 28 }, { Key: "50-70元", KeyValue: 16 }, { Key: "70元以上", KeyValue: 6 }]), PriceRemarks: "竞品均价约40元，定价39.9元略低于均价提升竞争力", PromotionBenefit: "", PromotionBenefitInfo: "" },
            { ProductID: uuid(), ProductName: "海南金煌芒", ProductTitle: "海南金煌芒 树上熟 5斤装", ProductSellPoint: "树上熟 香甜细腻 产地直供", CostEstimation: "16.80", Pricing: "34.8", PriceFloor: "30", PriceCeiling: "40", BasicPriceRange: J([{ Key: "25元以下", KeyValue: 10 }, { Key: "25-35元", KeyValue: 30 }, { Key: "35-45元", KeyValue: 34 }, { Key: "45-60元", KeyValue: 18 }, { Key: "60元以上", KeyValue: 8 }]), PriceRemarks: "参考竞品价格带30-40元，定价34.8元居中", PromotionBenefit: "", PromotionBenefitInfo: "" }
        ];
        const benefits = [
            { BenefitID: uuid(), ProductID: products[0].ProductID, PromotionBenefit: J({ ActivityType: "店铺活动", ActivityWay: "满减", FullReduceType: "满额减", ReduceCondition: "99", Couponamount: "10", ActivityName: "店铺满减" }), PromotionBenefitInfo: "【店铺活动】满减 满99元减10元" },
            { BenefitID: uuid(), ProductID: products[1].ProductID, PromotionBenefit: J({ ActivityType: "店铺活动", ActivityWay: "优惠券", CouponType: "代金券", UserCondition: "满额", Couponamount: "39", ConponInfo: "5", ActivityName: "店铺优惠券" }), PromotionBenefitInfo: "【店铺活动】优惠券 满39元减5元" },
            { BenefitID: uuid(), ProductID: products[2].ProductID, PromotionBenefit: J({ ActivityType: "店铺活动", ActivityWay: "限时折扣", Eventdiscounts: "8.5", ActivityName: "限时折扣" }), PromotionBenefitInfo: "【店铺活动】限时折扣 8.5折" }
        ];
        const crowd = [{ Sex: "女", Age: "18-25,26-30", Occupation: "学生,白领", Purchase: "50-100,100-300", Interest: "水果生鲜,健康饮食", MediaPreference: "短视频,社交媒体" }];
        const userCrowd = [{
            AgeInfo: J([{ name: "18-25岁", value: 32 }, { name: "26-30岁", value: 28 }, { name: "31-40岁", value: 22 }, { name: "41岁以上", value: 18 }]),
            SexInfo: J([{ name: "女", value: 68 }, { name: "男", value: 32 }]),
            PurchaseInfo: J([{ name: "0-50元", value: 20 }, { name: "50-100元", value: 38 }, { name: "100-300元", value: 28 }, { name: "300元以上", value: 14 }]),
            OccupationInfo: J([{ name: "在校学生", value: 18 }, { name: "企业白领", value: 42 }, { name: "自由职业", value: 20 }, { name: "其他", value: 20 }]),
            InterestInfo: J([{ name: "水果生鲜", value: 86 }, { name: "健康养生", value: 64 }, { name: "美食小吃", value: 58 }, { name: "亲子家庭", value: 46 }, { name: "礼品电商", value: 32 }]),
            MediaPreference: J([{ name: "短视频", value: 72 }, { name: "社交媒体", value: 54 }, { name: "电商直播", value: 48 }, { name: "图文资讯", value: 26 }])
        }];
        const budgetList = [
            { BudgetName: "平台推广预算", TotalBudget: "6.00", SubInfo: [{ SubBudgetName: "短视频投流", SubFeeBudget: "3.00" }, { SubBudgetName: "直播推广", SubFeeBudget: "2.00" }, { SubBudgetName: "搜索竞价", SubFeeBudget: "1.00" }] },
            { BudgetName: "内容制作预算", TotalBudget: "2.50", SubInfo: [{ SubBudgetName: "短视频拍摄", SubFeeBudget: "1.50" }, { SubBudgetName: "图文设计", SubFeeBudget: "1.00" }] },
            { BudgetName: "活动策划预算", TotalBudget: "1.50", SubInfo: [{ SubBudgetName: "优惠券补贴", SubFeeBudget: "1.00" }, { SubBudgetName: "赠品采购", SubFeeBudget: "0.50" }] },
            { BudgetName: "其他预算", TotalBudget: "0.80", SubInfo: [{ SubBudgetName: "备用金", SubFeeBudget: "0.80" }] }
        ];
        const strategy = { PromotionStrategyID: uuid(), PromotionTarget: "1,2", OnsiteBuget: 3.0, OnsiteFree: "1,2", OnsitePay: "1", OutsiteBuget: 2.0, OutsiteFree: "2", OutsitePay: "3" };
        const shop = {
            ShopName: "果园直发·优选旗舰店", BusinessCategory: "生鲜水果", ShopCategory: "农产品电商", MainCommodity: "脐橙,苹果,芒果,猕猴桃",
            Age: "18-25,26-30,31-40", Occupation: "学生,白领,自由职业", Purchase: "50-100,100-300", Interest: "水果生鲜,健康饮食", Sex: "女,男", MediaPreference: "短视频,社交媒体",
            BudgetInfo: J(budgetList), SwotInfo: J([{ name: "优势", data: ["产地直发，供应链短", "坏果包赔，口碑好", "自有冷链合作仓"] }, { name: "劣势", data: ["品牌知名度较低", "包装设计待提升"] }, { name: "机会", data: ["生鲜电商需求持续增长", "短视频带货流量红利"] }, { name: "威胁", data: ["同类商家价格竞争激烈", "物流时效受天气影响"] }])
        };
        return { competGoods, marketGoods, products, benefits, crowd, userCrowd, budgetList, strategy, shop, swot: JSON.parse(shop.SwotInfo) };
    });
}
function mpHandler(method, params, db) {
    const st = mpState(db, params);
    const inner = innerParams(params);
    const pid = params.productID || params.ProductID || inner.productID || inner.ProductID || params.benefitID || inner.benefitID;
    switch (method) {
        case "GetCapacityList":
            return wrap({ Table: st.competGoods, Table1: st.marketGoods, Table2: st.crowd });
        case "GetProductPricingList": {
            const table1 = st.competGoods.map((c) => Object.assign({}, c, { CompetPriceRange: c.PriceRange }));
            return wrap({ Table: st.products, Table1: table1, Table2: st.benefits, Table3: st.marketGoods });
        }
        case "GetBenefitPointInfo": {
            const b = st.benefits.find((x) => x.BenefitID === (params.benefitID || inner.benefitID)) || st.benefits.find((x) => x.ProductID === pid) || st.benefits[0];
            return wrap(b || {});
        }
        case "GetBenefitList": {
            const pid = params.productID || params.ProductID || inner.productID || inner.ProductID || (st.products[0] && st.products[0].ProductID);
            return wrap(st.benefits.filter((x) => x.ProductID === pid));
        }
        case "GetMarketProductList": {
            return wrap([
                { GoodsName: "脐橙", SearchIndex: "32800", SimilarSearchCompare: "1.12", ExchangeIndex: "18600", OnlineCnt: "3200", SimilarAvgCompare: "1.35" },
                { GoodsName: "红富士苹果", SearchIndex: "24100", SimilarSearchCompare: "1.08", ExchangeIndex: "13200", OnlineCnt: "4500", SimilarAvgCompare: "1.22" },
                { GoodsName: "金煌芒", SearchIndex: "15200", SimilarSearchCompare: "0.96", ExchangeIndex: "7400", OnlineCnt: "2100", SimilarAvgCompare: "1.05" },
                { GoodsName: "猕猴桃", SearchIndex: "11800", SimilarSearchCompare: "1.04", ExchangeIndex: "5600", OnlineCnt: "1800", SimilarAvgCompare: "0.98" }
            ]);
        }
        case "GetMarketProductInfo": {
            const spid = params.productID || params.ProductID || inner.productID || inner.ProductID || "";
            const prod = st.products.find((x) => x.ProductID === spid) || st.products[0] || {};
            const market = st.marketGoods.find((g) => g.GoodsName === prod.ProductName) || st.marketGoods[0] || {};
            return wrap(Object.assign({}, market, prod));
        }
        case "GetUserCrowdList": return wrap(st.userCrowd);
        case "GetPromotionStrategyInfo":
            return wrap({
                Table: [st.strategy], Table1: [],
                Table2: [{
                    OnsiteInfo: J([
                        { Channel: "搜索推广", Feature: "关键词精准触达，搜索意图明确", DrainageIndex: "42.6%", DrainageAccuracy: 4.5, DrainageEffect: 4 },
                        { Channel: "信息流推广", Feature: "按兴趣标签推荐，曝光量大", DrainageIndex: "35.2%", DrainageAccuracy: 4, DrainageEffect: 3.5 },
                        { Channel: "站内活动", Feature: "活动会场集中引流，转化率高", DrainageIndex: "25.8%", DrainageAccuracy: 3.5, DrainageEffect: 4 }
                    ]),
                    OnsiteInfoFree: J([
                        { Channel: "店铺直播", Feature: "实时互动讲解，信任感强", DrainageIndex: "50.4%", DrainageAccuracy: 4.5, DrainageEffect: 4.5 },
                        { Channel: "社群分享", Feature: "老客裂变传播，成本低", DrainageIndex: "30.1%", DrainageAccuracy: 4, DrainageEffect: 3.5 },
                        { Channel: "评价裂变", Feature: "晒单带动复购，口碑沉淀", DrainageIndex: "20.5%", DrainageAccuracy: 3.5, DrainageEffect: 3 }
                    ]),
                    OutSiteInfo: J([
                        { Channel: "短视频投放", Feature: "内容种草，覆盖年轻消费群体", DrainageIndex: "45.3%", DrainageAccuracy: 4.5, DrainageEffect: 4 },
                        { Channel: "社交平台广告", Feature: "精准定向，裂变分享", DrainageIndex: "35.6%", DrainageAccuracy: 4, DrainageEffect: 3.5 },
                        { Channel: "达人合作", Feature: "垂直领域KOL背书，提升信任", DrainageIndex: "20.9%", DrainageAccuracy: 3.5, DrainageEffect: 4 }
                    ]),
                    OutSiteInfoFree: J([
                        { Channel: "内容社区种草", Feature: "图文笔记长期沉淀，搜索长尾流量", DrainageIndex: "55.2%", DrainageAccuracy: 4.5, DrainageEffect: 4 },
                        { Channel: "朋友圈分享", Feature: "熟人社交传播，转化链条短", DrainageIndex: "44.8%", DrainageAccuracy: 4, DrainageEffect: 3.5 }
                    ])
                }]
            });
        case "GetProposalWrite": {
            const budgetInfo = st.proposalBudget || (st.proposalBudget = J(st.budgetList));
            let total = 0; st.budgetList.forEach((b) => { total += parseFloat(b.TotalBudget || 0); });
            return wrap({ Table: [{ ProposalWriteID: st.proposalId || (st.proposalId = uuid()), BudgetInfo: budgetInfo }], Table1: [], SubInfo: [], TotalBudget: total.toFixed(2) });
        }
        case "GetProposalWriteEntity": return wrap({ PdfPath: (st.proposalId ? "" : ""), ProposalWriteID: st.proposalId || uuid() });
        case "GetExportImagesInfo": {
            let total = 0; st.budgetList.forEach((b) => { total += parseFloat(b.TotalBudget || 0); });
            return wrap({
                Table: [st.shop], Table1: st.competGoods, Table2: st.marketGoods, Table3: st.products, Table4: [st.strategy],
                Table5: [{ BudgetInfo: J(st.budgetList) }], Table6: st.benefits, Total: total.toFixed(2)
            });
        }
        case "UpdateProductPricingInfo": {
            const e = params.saveEntity || params;
            const list = e.productPricingEntities || (Array.isArray(e) ? e : [e]);
            list.forEach((row) => {
                const p = st.products.find((x) => x.ProductID === (row.ProductID || params.productID));
                if (p) Object.assign(p, row);
            });
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "UpdateCompetionProductInfo": {
            const e = params.saveEntity || params;
            const c = st.competGoods.find((x) => x.CompetGoodsID === e.CompetGoodsID) || st.competGoods[0];
            if (c) Object.assign(c, e);
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "UpdateMarketProductInfo": {
            const e = params.saveEntity || params;
            const m = st.marketGoods.find((x) => x.MarketGoodsID === e.MarketGoodsID) || st.marketGoods[0];
            if (m) Object.assign(m, e);
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "UpdateTargetCrowdInfo": {
            const e = params.saveEntity || params;
            st.crowd[0] = Object.assign({}, st.crowd[0], e);
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "UpdatePromotionInfo": {
            const e = params.saveEntity || params;
            st.strategy = Object.assign({}, st.strategy, e);
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "UpdateBudgetInfo": {
            const e = params.saveEntity || params;
            if (e.BudgetInfo) { try { st.budgetList = typeof e.BudgetInfo === "string" ? JSON.parse(e.BudgetInfo) : e.BudgetInfo; st.proposalBudget = J(st.budgetList); st.shop.BudgetInfo = J(st.budgetList); } catch (x) { } }
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "UpdateSwotInfo": { const e = params.saveEntity || params; if (e.SwotInfo) { try { st.swot = typeof e.SwotInfo === "string" ? JSON.parse(e.SwotInfo) : e.SwotInfo; st.shop.SwotInfo = J(st.swot); } catch (x) { } } db.save(); return { flag: 1, message: "保存成功" }; }
        case "UpdateBenefitPointInfo": {
            const e = params.saveEntity || params;
            let b = st.benefits.find((x) => x.BenefitID === e.BenefitID) || st.benefits.find((x) => x.ProductID === e.ProductID);
            if (b) Object.assign(b, e);
            else { b = Object.assign({ BenefitID: e.BenefitID && e.BenefitID !== EMPTY ? e.BenefitID : uuid() }, e); st.benefits.push(b); }
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "DelBenefitPointInfo": { db.save(); return { flag: 1 }; }
        case "UpdateProposalWrite": {
            const e = params.saveEntity || params;
            if (e.BudgetInfo) { try { st.budgetList = typeof e.BudgetInfo === "string" ? JSON.parse(e.BudgetInfo) : e.BudgetInfo; } catch (x) { } }
            st.proposalId = e.ProposalWriteID || st.proposalId || uuid();
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "UpdateGuaranteLawsInfo": case "UpdateMarketPlaceInfo": case "UpdateBenefitDesign": {
            db.save(); return { flag: 1, message: "保存成功" };
        }
        default: return null;
    }
}

/* ================================================================== */
/* Online promotion extra (网店推广)                                    */
/* ================================================================== */
function oprState(db, params) {
    return store(db, "onlinepromotion:" + expId(params), () => {
        const canonBasic = (C.basicOnlinePromotionInfo || {}).basic || null;
        const canonCombo = (C.basicOnlinePromotionInfo || {}).combo || null;
        const canonPlan = C.onlinePlanInfo || null;
        const canonSetup = C.onlinePlanSetUpBasicInfo || null;
        const plan = {
            PlanID: uuid(), PlanName: "王小卤网店推广计划", LimitType: 1, LimitQuota: 500, CheckedAll: 0,
            PlamtScore: 86, TimeScore: 78, RegionalScore: 72,
            RegionForm: J([
                { name: "华东地区", isActive: true, children: [{ name: "上海", isActive: true }, { name: "浙江", isActive: true }, { name: "江苏", isActive: false }, { name: "福建", isActive: false }, { name: "山东", isActive: false }] },
                { name: "华北地区", isActive: false, children: [{ name: "北京", isActive: false }, { name: "天津", isActive: false }, { name: "河北", isActive: false }, { name: "山西", isActive: false }, { name: "内蒙古", isActive: false }] }
            ]),
            TimeForm: J([]), MbInside: 1, MbOutside: 1, PcOutside: 1, PcInside: 1
        };
        const units = canonPlan && canonPlan.units && canonPlan.units.length ? JSON.parse(JSON.stringify(canonPlan.units)) : [
            { PromotionUnitsID: uuid(), ProductID: uuid(), Title: "王小卤卤味鸡爪肉类卤味解馋小零食即食鸡脚休闲小吃", Price: 59.6, Sales: null, Inventory: null, PublishDate: null, Image: "onlinepromotion/onlinepromosetup/built/shipin1.jpg", IsChecked: true, ZxIndex: "2239181", ClickRate: "7.32", InvertRate: "2.59", Spend: "84572", Amount: "253015.02", Output: "2.99", Status: "2", Type: 1, AddDate: "2026-12-20T19:48:14.86" }
        ];
        const crowds = [
            { SelectedCrowdsID: uuid(), PromotionUnitsID: "", CrowdName: "卤味零食偏好人群", CrowdType: 1, Premium: 15, UnitPrice: "2,3", Sex: "1", Age: "2", MonthlyQuota: "2", ResidentCityLevel: "1,2", Occupation: "2,3", Impressions: "12800", ClickRate: "5.2%", InvertRate: "3.1%", Output: "1.92" },
            { SelectedCrowdsID: uuid(), PromotionUnitsID: "", CrowdName: "休闲食品复购人群", CrowdType: 2, Premium: 20, UnitPrice: "3", Sex: "1", Age: "2,3", MonthlyQuota: "3", ResidentCityLevel: "1", Occupation: "2", Impressions: "8600", ClickRate: "4.4%", InvertRate: "2.6%", Output: "1.64" }
        ];
        const kw = (name, match, pc, mb, qs, rel, bid) => ({
            KeyWordsID: uuid(), PromotionUnitsID: "", KeyName: name, KeyMatch: match, PcOffer: pc, MbOffer: mb,
            QualityScore: qs, Relevan: rel, AverageBid: bid, JzIndex: "-", ZxIndex: "-",
            Impressions: null, InvertRate: null, ClickRate: null, Output: null, isActive: false,
            PcHome: 0, PcFour: 0, PcFive: 0, PcAfter: 0, MbHome: 0, MbSeven: 0, MbTen: 0, MbSixteen: 0, Qua: 8, QualityScorePC: qs
        });
        let canonKeywords = [];
        try { canonKeywords = canonBasic && canonBasic.KeyWordsList ? JSON.parse(canonBasic.KeyWordsList) : []; } catch (e) { }
        const keywords = canonKeywords.length
            ? canonKeywords.map((x, i) => kw(x.tag, 1, 1.2 - (i % 5) * 0.1, 0.8 - (i % 4) * 0.08, 9 - (i % 4), i % 3 === 0 ? "高" : "中", 1.5 - (i % 5) * 0.1))
            : [
                kw("王小卤", 1, 1.2, 0.8, 9, "高", 1.5), kw("虎皮凤爪", 1, 1.1, 0.75, 8, "高", 1.4),
                kw("凤爪", 2, 0.9, 0.6, 8, "中", 1.2), kw("青花椒", 1, 1.0, 0.7, 7, "高", 1.3)
            ];
        const creatives = [
            { CreativeID: uuid(), PromotionUnitsID: "", Title: "王小卤虎皮凤爪 肉厚弹嫩 一嗦脱骨 开袋即食", Image: "onlinepromotion/onlinestorepromo/shipinginfo1.jpg", Platform: "1,2", DataType: 1, Impressions: "32600", ClickRate: "4.8%", InvertRate: "2.9%", Output: "1.88" },
            { CreativeID: uuid(), PromotionUnitsID: "", Title: "虎皮工艺先炸后卤 王小卤卤味鸡爪解馋小零食", Image: "onlinepromotion/onlinestorepromo/shiping1/1.jpg", Platform: "2", DataType: 2, Impressions: "18400", ClickRate: "4.1%", InvertRate: "2.3%", Output: "1.56" }
        ];
        const basic = canonBasic ? JSON.parse(JSON.stringify(canonBasic)) : {
            KeyWordsClassify: J([
                { id: 1, tag: "王小卤", isActive: false }, { id: 2, tag: "百草味", isActive: false }
            ]),
            GoodsInfo: J([
                { key: "名称", value: "虎皮凤爪" }, { key: "品牌", value: "王小卤" }, { key: "价格", value: "59.6元" }
            ]),
            ImageTitle: "onlinepromotion/onlinestorepromo/shipinginfo1.jpg",
            MaterialList: "onlinepromotion/onlinestorepromo/shiping1/1.jpg,onlinepromotion/onlinestorepromo/shiping1/2.jpg",
            KeyWordsList: canonKeywords.length ? J(canonKeywords) : "[]"
        };
        const combo = (id, tag) => ({ id: id, tag: tag, isActive: false });
        const titleCombo = canonCombo ? JSON.parse(JSON.stringify(canonCombo)) : {
            TitleID: uuid(), BrandWordDesc: "", CoreWordDesc: "", AttributeWordDesc: "", MarketingWordDesc: "", OtherWordDesc: "",
            BrandWord: J([combo(1, "王小卤")]),
            CoreWord: J([combo(6, "凤爪")]),
            AttributeWord: "[]", MarketingWord: "[]", OtherWord: "[]", picList: ""
        };
        const provs = [["广东", 30000], ["江苏", 26800], ["浙江", 24500], ["山东", 21800], ["上海", 19600], ["北京", 18400], ["河南", 16200], ["四川", 14800], ["湖北", 13600], ["湖南", 12400], ["河北", 11200], ["福建", 10400], ["安徽", 9400], ["江西", 8800], ["辽宁", 7900], ["陕西", 7200], ["广西", 6500], ["云南", 5800], ["重庆", 5100], ["山西", 4400]];
        const days = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"].map((n) => {
            const base = 80 + Math.floor(Math.random() * 40);
            const value = [];
            for (let i = 0; i < 24; i++) {
                let v = Math.round(base * (0.35 + 0.65 * Math.exp(-Math.pow(i - 14, 2) / 38) + 0.35 * Math.exp(-Math.pow(i - 21, 2) / 14)));
                value.push(v);
            }
            return { name: n, value: value };
        });
        const setup = canonSetup ? JSON.parse(JSON.stringify(canonSetup)) : {
            PlatformTraffic: J([{ value: 10, name: "淘宝站内计算机端" }, { value: 0, name: "淘宝站外计算机端" }, { value: 85, name: "淘宝站内移动端" }, { value: 5, name: "淘宝站外移动端" }]),
            DeliverieTraffic: J(provs.map((p) => ({ name: p[0], value: p[1] }))),
            DeliveryDate: J(days),
            CreativeList: J(["onlinepromotion/onlinestorepromo/shipinginfo1.jpg"]),
            SellingPoints: "肉厚,满嘴留香,爽感嗦爪,虎皮工艺,现做口感,鲜香",
            CreativeCore: "虎皮凤爪",
            UnitPrice: "8.93,29.20,27.49,18.63,15.75", Sex: "64.43,35.57", Age: "11.43,9.53,12.63,15.55,23.50,27.36",
            MonthlyQuota: "16.64,26.34,28.23,10.39,8.96,9.44", ResidentCityLevel: "20.29,3.44,9.49,24.21,4.40,3.21,22.42,10.01,2.53",
            Occupation: "16.55,12.64,12.64,4.62,28.23,25.32", SpecialCrowds: "5.64,8.02,4.60,5.43,6.45"
        };
        const builtCrowds = [
            { SelectedCrowdsID: uuid(), CrowdName: "卤味零食偏好人群", CrowdType: 1, Premium: 15, Sex: "1", Age: "2", UnitPrice: "2,3", MonthlyQuota: "2", ResidentCityLevel: "1,2", Occupation: "2,3" },
            { SelectedCrowdsID: uuid(), CrowdName: "休闲食品复购人群", CrowdType: 2, Premium: 20, Sex: "1", Age: "2,3", UnitPrice: "3", MonthlyQuota: "3", ResidentCityLevel: "1", Occupation: "2" },
            { SelectedCrowdsID: uuid(), CrowdName: "年轻上班族人群", CrowdType: 1, Premium: 12, Sex: "1", Age: "2,3", UnitPrice: "1,2", MonthlyQuota: "2", ResidentCityLevel: "1,2,3", Occupation: "2,3" },
            { SelectedCrowdsID: uuid(), CrowdName: "高消费白领人群", CrowdType: 2, Premium: 25, Sex: "1,2", Age: "2,3", UnitPrice: "4,5", MonthlyQuota: "3,4", ResidentCityLevel: "1", Occupation: "2,3,8" },
            { SelectedCrowdsID: uuid(), CrowdName: "节日送礼人群", CrowdType: 2, Premium: 18, Sex: "1,2", Age: "3,4", UnitPrice: "4", MonthlyQuota: "3", ResidentCityLevel: "1,2", Occupation: "1,3" }
        ];
        return { plan, units, crowds, keywords, creatives, creativeType: 1, basic, combo: titleCombo, setup, builtCrowds };
    });
}
function oprExtra(method, params, db) {
    const st = oprState(db, params);
    const inner = innerParams(params);
    const jsonify = (v) => (typeof v === "string" ? v : J(v));
    switch (method) {
        case "GetBasicOnlinePromotionInfo": return wrap({ Table: [st.basic], Table1: [st.combo] });
        case "UpdatetOnlinePromotionInfo": case "UpdateOnlinePromotionKeyWords": case "UpdateOnlinePromotionTitleCombo": {
            const e = params.saveEntity || params;
            if (e && typeof e === "object") {
                ["BrandWordDesc", "CoreWordDesc", "AttributeWordDesc", "MarketingWordDesc", "OtherWordDesc", "BrandWord", "CoreWord", "AttributeWord", "MarketingWord", "OtherWord", "picList"].forEach((k) => {
                    if (e[k] !== undefined) st.combo[k] = typeof e[k] === "string" ? e[k] : J(e[k]);
                });
            }
            db.save(); return wrap({ flag: 1, message: "保存成功" });
        }
        case "GetOnlinePlanDBInfo": return wrap(st.plan);
        case "GetOnlinePlanInfo": return wrap({ Table: [st.plan], Table1: st.units });
        case "GetOnlinePlanSetUpBasicInfo": {
            const s = Object.assign({}, st.setup);
            s.CreativeList = typeof st.setup.CreativeList === "string" ? st.setup.CreativeList : J(st.setup.CreativeList);
            return wrap([s]);
        }
        case "UpdateOnlinePlanBasic": {
            const e = params.MarketDescribeRequest || params.saveEntity || params;
            if (e && typeof e === "object") {
                Object.keys(e).forEach((k) => {
                    if (k === "RegionForm" || k === "TimeForm") st.plan[k] = jsonify(e[k]);
                    else if (k === "DeliveryDate" || k === "PlatformTraffic" || k === "DeliverieTraffic") st.setup[k] = jsonify(e[k]);
                    else if (["PcOutside", "MbInside", "MbOutside", "PcOutside", "PcInside", "LimitType", "LimitQuota", "CheckedAll", "PlanName"].indexOf(k) >= 0) st.plan[k] = e[k];
                    else if (k !== "ExperimentID" && k !== "TaskDataID" && k !== "UserID") st.plan[k] = e[k];
                });
            }
            db.save(); return wrap({ flag: 1, message: "保存成功" });
        }
        case "GetPromotionUnits": return wrap(st.units);
        case "InsertPromotionUnits": {
            const e = params.MarketDescribeRequest || params.saveEntity || params;
            if (e && Array.isArray(e.PromotionUnitsIDs)) {
                st.units.forEach((u) => { if (e.PromotionUnitsIDs.indexOf(u.PromotionUnitsID) >= 0) u.IsChecked = true; });
            } else if (e && e.PromotionUnitsID) {
                st.units.forEach((u) => { if (u.PromotionUnitsID === e.PromotionUnitsID) u.IsChecked = true; });
            } else if (e && e.ProductID) {
                st.units.forEach((u) => { if (u.ProductID === e.ProductID) u.IsChecked = true; });
            }
            db.save(); return wrap({ flag: 1, message: "添加成功" });
        }
        case "DeleletPromotionUnits": {
            const ids = String(params.promotionUnitsID || params.PromotionUnitsID || params.promotionUnitsIDs || params.PromotionUnitsIDs || inner.promotionUnitsID || "").split(",").filter(Boolean);
            if (ids.length) st.units = st.units.filter((u) => ids.indexOf(u.PromotionUnitsID) < 0);
            db.save(); return wrap({ flag: 1, message: "删除成功" });
        }
        case "GetPromotionKeyWords": {
            const kw = String(inner.search || params.search || "").trim();
            const type = Number(inner.type || params.type || 0);
            let list = st.keywords.slice();
            if (kw) list = list.filter((x) => x.KeyName.indexOf(kw) >= 0);
            if (type === 1) list = list.filter((x) => String(x.KeyMatch) === String(inner.keyMatch || params.keyMatch || ""));
            return wrap({ dt1: { Items: list, TotalPageCount: 1, CurrentPage: 1, TotalNum: list.length }, dt2: [] });
        }
        case "InsertPromotionKeyWords": case "UpdatePromotionKeyWords": case "BatchUpdatePromotionKeyWordsOffer": {
            const e = params.saveEntity || params;
            if (e && e.KeyWordsID) {
                const k = st.keywords.find((x) => x.KeyWordsID === e.KeyWordsID);
                if (k) Object.assign(k, e);
            } else if (e && Array.isArray(e.KeyWords)) {
                e.KeyWords.forEach((n) => {
                    if (!n) return;
                    st.keywords.push({ KeyWordsID: uuid(), PromotionUnitsID: e.PromotionUnitsID || e.promoUnitsID || "", KeyName: n, KeyMatch: 1, PcOffer: 1.0, MbOffer: 0.7, QualityScore: 8, Relevan: "中", AverageBid: 1.2, JzIndex: "-", ZxIndex: "-", Impressions: null, InvertRate: null, ClickRate: null, Output: null, isActive: false });
                });
            } else if (e && typeof e.KeyWords === "string" && e.KeyWords) {
                e.KeyWords.split(/[,，;；]/).map((s) => s.trim()).filter(Boolean).forEach((n) => {
                    st.keywords.push({ KeyWordsID: uuid(), PromotionUnitsID: e.PromotionUnitsID || e.promoUnitsID || "", KeyName: n, KeyMatch: 1, PcOffer: 1.0, MbOffer: 0.7, QualityScore: 8, Relevan: "中", AverageBid: 1.2, JzIndex: "-", ZxIndex: "-", Impressions: null, InvertRate: null, ClickRate: null, Output: null, isActive: false });
                });
            }
            db.save(); return wrap({ flag: 1, message: "保存成功" });
        }
        case "GetPromotionKeyWordsInfo": {
            const id = params.keyWordsID || params.KeyWordsID || inner.keyWordsID || inner.KeyWordsID;
            return wrap(st.keywords.find((x) => x.KeyWordsID === id) || st.keywords[0]);
        }
        case "DeletePromotionKeyWords": {
            const ids = String(params.keyWordsIDs || params.KeyWordsIDs || params.keyWordsID || params.KeyWordsID || inner.keyWordsIDs || "").split(",").filter(Boolean);
            if (ids.length) st.keywords = st.keywords.filter((x) => ids.indexOf(x.KeyWordsID) < 0);
            db.save(); return wrap({ flag: 1, message: "删除成功" });
        }
        case "ResetDeletePromotionKeyWords": return wrap({ flag: 1, message: "恢复成功" });
        case "GetBuiltSelectedCrowds": return wrap({ Table: st.builtCrowds, Table1: st.crowds.map((c) => ({ BasicSelectedCrowdsID: c.SelectedCrowdsID, Premium: c.Premium })) });
        case "GetPromotionSelectedCrowds": return wrap({ Items: st.crowds, TotalPageCount: 1, CurrentPage: 1, TotalNum: st.crowds.length });
        case "GetSelectedCrowdsEntity": {
            const id = params.selectedCrowdsID || inner.SelectedCrowdsID || inner.selectedCrowdsID || params.CrowdID || params.CrowdName;
            const c = st.crowds.find((x) => x.SelectedCrowdsID === id) || st.crowds[0];
            return wrap(c);
        }
        case "UpdateSelectedCrowds": {
            const e = params.saveEntity || params;
            const c = st.crowds.find((x) => x.SelectedCrowdsID === e.SelectedCrowdsID);
            if (c) Object.assign(c, e); else st.crowds.push(Object.assign({ SelectedCrowdsID: uuid(), PromotionUnitsID: e.PromotionUnitsID || "" }, e));
            db.save(); return wrap({ flag: 1, message: "保存成功" });
        }
        case "InsertPromotionSelectedCrowds": case "InsertPromotionSpecialSelectedCrowds": {
            const ids = String(params.selectedCrowdsIDs || params.SelectedCrowdsIDs || params.selectedCrowdsID || params.SelectedCrowdsID || "").split(",").filter(Boolean);
            if (ids.length && method === "InsertPromotionSelectedCrowds") {
                ids.forEach((id) => {
                    const b = st.builtCrowds.find((x) => x.SelectedCrowdsID === id);
                    if (b && !st.crowds.some((c) => c.CrowdName === b.CrowdName)) st.crowds.push(Object.assign({}, b, { SelectedCrowdsID: uuid(), PromotionUnitsID: params.PromotionUnitsID || "" }));
                });
            } else if (params.saveEntity && params.saveEntity.CrowdName) {
                st.crowds.push(Object.assign({ SelectedCrowdsID: uuid(), PromotionUnitsID: params.saveEntity.PromotionUnitsID || "", CrowdType: 2 }, params.saveEntity));
            }
            db.save(); return wrap({ flag: 1, message: "添加成功" });
        }
        case "UpdatePromotionSelectedCrowds": {
            const ids = String(params.selectedCrowdsIDs || params.SelectedCrowdsIDs || params.selectedCrowdsID || params.SelectedCrowdsID || params.promoSelectedCrowdsID || "").split(",").filter(Boolean);
            const premium = params.premium || params.Premium || params.premiumValue || (params.saveEntity && (params.saveEntity.Premium || params.saveEntity.premium));
            if (ids.length && premium !== undefined) st.crowds.forEach((c) => { if (ids.indexOf(c.SelectedCrowdsID) >= 0) c.Premium = Number(premium); });
            db.save(); return wrap({ flag: 1, message: "保存成功" });
        }
        case "DeletePromotionSelectedCrowds": {
            const ids = String(params.selectedCrowdsIDs || params.SelectedCrowdsIDs || params.selectedCrowdsID || params.SelectedCrowdsID || params.delCrowdsEntity || "").split(",").filter(Boolean);
            if (ids.length) st.crowds = st.crowds.filter((c) => ids.indexOf(c.SelectedCrowdsID) < 0);
            db.save(); return wrap({ flag: 1, message: "删除成功" });
        }
        case "ResetDeletePromotionSelectedCrowds": return wrap({ flag: 1, message: "恢复成功" });
        case "GetPromotionCreatives": return wrap({ Items: st.creatives, TotalPageCount: 1, CurrentPage: 1, TotalNum: st.creatives.length });
        case "GetPromotionCreativesType": return wrap(st.creativeType);
        case "InsertPromotionCreatives": {
            const e = params.saveEntity || params;
            if (e && typeof e === "object" && (e.Title || e.CreativeTitle)) {
                st.creatives.push({ CreativeID: uuid(), PromotionUnitsID: e.PromotionUnitsID || e.promoUnitsID || "", Title: e.Title || e.CreativeTitle, Image: e.Image || "fruit_orange.svg", Platform: e.Platform || "1,2", DataType: 2, Impressions: "0", ClickRate: "-", InvertRate: "-", Output: "-" });
            }
            db.save(); return wrap({ flag: 1, message: "添加成功" });
        }
        case "DeletePromotionCreatives": {
            const id = params.CreativeID || params.creativeID;
            if (id) st.creatives = st.creatives.filter((c) => c.CreativeID !== id);
            db.save(); return wrap({ flag: 1, message: "删除成功" });
        }
        case "UpdatePromotionCreativeType": {
            const e = params.saveEntity || params;
            const t = e.CreativeType !== undefined ? e.CreativeType : e.type;
            if (t !== undefined) st.creativeType = Number(t);
            db.save(); return wrap({ flag: 1, message: "保存成功" });
        }
        default: return null;
    }
}

/* ================================================================== */
/* Soft article (软文营销)                                              */
/* ================================================================== */
function smState(db, params) {
    return store(db, "softmarket:" + expId(params), () => {
        const content = {
            SoftMarketID: uuid(), TitleContent: "一口脱骨的爽感：王小卤虎皮凤爪为什么让人停不下来",
            ArticleImage: "", ArticleImageSize: "", ArticleImageKb: 0,
            ArticleWorkContent: "<p>追剧、加班、朋友小聚，一袋王小卤虎皮凤爪总能第一时间被分光。肉厚筋多、满嘴留香，更有爽感的嗦爪体验。</p><p>坚持先炸后卤的虎皮工艺，让鸡爪接近现做口感，更鲜香弹嫩；人工去甲、一嗦脱骨，入口安心。小袋包装开袋即食，干净方便。</p><p>卤香、香辣、青花椒、麻辣多种风味可选，无论宅家还是出行，都是解馋好搭档。</p>",
            ArticleWorkImage: "[]", PublishDate: "2026-12-24", PublishPlatform: "1,2",
            SearchScope: "1,2,3", AgeDivision1: 2, AgeDivision2: 3, Sex: 1, province1: "江苏省", province2: "浙江省", province3: "上海市",
            AgeList: J([{ value: 29.68, name: "≤19" }, { value: 11.95, name: "20-29" }, { value: 21.53, name: "30-39" }, { value: 23.30, name: "40-49" }, { value: 13.54, name: "≥50" }]),
            SexList: J([{ value: 56.94, name: "男性" }, { value: 43.06, name: "女性" }]),
            AreaList: J([{ value: 15.66, name: "华东" }, { value: 15.03, name: "华中" }, { value: 15.19, name: "华南" }, { value: 13.98, name: "东北" }, { value: 11.96, name: "华北" }]),
            ContentElements: "1,2,3", GoodsTitle: "王小卤虎皮凤爪 210g 卤香/香辣/青花椒", GoodsPriceType: 1, GoodsPrice: 59.6,
            GoodsImageUrl: "onlinepromotion/onlinestorepromo/shipinginfo1.jpg", GoodsImageSize: "", GoodsImageKb: 0,
            StoreName: "王小卤旗舰店", Purchase: "1,2,3", LinkLocation: "1",
            TweetsCoverImg: "", TweetsContent: "", IsPublish: 0
        };
        return { content, tweets: content };
    });
}
function smHandler(method, params, db) {
    const st = smState(db, params);
    switch (method) {
        case "GetSoftMarketInfoByUser": return wrap(st.content);
        case "GetSoftMarketContent": return wrap([st.content]);
        case "GetBasicTweetsContent": return wrap([st.content]);
        case "GetMarketContent": return wrap([st.content]);
        case "UpdateSoftMarketContent": case "UpdateSoftMarketInfo": case "SavePublish": case "SavePublishByID":
        case "editTweetsInfo": case "editTweetsInfoContent": case "UpdateArticleImage": case "updateUpSet": case "UploadFileToOss": {
            const e = params.saveEntity || params.softMarketEntity || params;
            if (e && typeof e === "object") Object.assign(st.content, e);
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetSoftWorkBasicData": {
            // Exact reference-site baseline data (with Capitals, answer flags, chart labels)
            if (C.softWorkBasicData) return wrap([C.softWorkBasicData]);
            const c = st.content;
            let age = [], sex = [], region = [];
            try { age = JSON.parse(c.AgeList || "[]"); } catch (e) { }
            try { sex = JSON.parse(c.SexList || "[]"); } catch (e) { }
            try { region = JSON.parse(c.AreaList || "[]"); } catch (e) { }
            return wrap([{
                SoftMarketID: c.SoftMarketID,
                AgeProfile: J(age.map((x) => ({ value: x.value, text: x.name, name: x.name }))),
                SexProfile: J(sex.map((x) => ({ value: x.value, text: x.name, name: x.name }))),
                Region: J(region.map((x) => ({ name: x.name, value: x.value }))),
                AgeList: c.AgeList, SexList: c.SexList, AreaList: c.AreaList,
                PublishTime: J([{ text: "9:00-11:00", value: 22 }, { text: "11:00-13:00", value: 18 }, { text: "13:00-15:00", value: 12 }, { text: "15:00-18:00", value: 20 }, { text: "18:00-21:00", value: 18 }, { text: "21:00-24:00", value: 10 }]),
                PublishType: J([{ text: "图文软文", value: 1 }, { text: "短视频脚本", value: 2 }, { text: "长图文", value: 3 }, { text: "其他", value: 4 }])
            }]);
        }
        default: return null;
    }
}

/* ================================================================== */
/* New media (新媒体营销)                                               */
/* ================================================================== */
function nmState(db, params) {
    return store(db, "newmedia:" + expId(params), () => {
        const entity = {
            NewMediaID: uuid(),
            Topic: "1,2", Label: "1,2", Sex: "1,2", ContentForm: "1",
            MarketThemes: "1,2", MarketObjectives: "1,2", ExecuteProcess: "1,2,3", FreeChannel: "1,2",
            Age: "1,2,3", SpendingPower: "1,2", Colony: "1,2",
            PaymentChannel: J([{ channelName: "抖音", budget: "20000" }, { channelName: "小红书", budget: "15000" }, { channelName: "微信视频号", budget: "10000" }]),
            ChartInfo: J([
                { AnalysisType: 1, DataIndex: 1, ChartName: "用户性别画像", DataContent: "女性用户占68%，是水果生鲜类目的核心消费人群。" },
                { AnalysisType: 2, DataIndex: 1, ChartName: "用户年龄画像", DataContent: "26-30岁用户占比最高，其次为18-25岁。" }
            ]),
            PlatformSelected: "抖音,小红书,微信视频号", VideoTag: "水果,生鲜,产地直发",
            ReleaseTitle: "赣南脐橙新季上市｜产地直发48小时到家",
            VideoIntroduction: "现摘现发，甜度14度以上的赣南脐橙，48小时从枝头到餐桌。",
            PublishDate: "2026-12-25 19:00:00",
            VideoUrl: "", VideoImgUrl: "shop_banner.svg", VideoDuration: "00:45", VideoFormat: "mp4", VideoRatio: "9:16", VideoResolution: "1080*1920", VideoSize: "18.6MB",
            CoverImage: "", CommodityFeature: "产地直发、现摘现发、坏果包赔",
            CommoditySpecification: "5斤装/10斤装", PictureScale: "1,2",
            ElementContent: J([{ ElementName: "开场", Content: "展示果园清晨采摘场景" }, { ElementName: "卖点", Content: "切开试吃，展示果肉多汁" }, { ElementName: "行动号召", Content: "引导点击下方链接下单" }]),
            FileName: "", NewFileName: "", PdfPath: ""
        };
        return { entity };
    });
}
function nmHandler(method, params, db) {
    const st = nmState(db, params);
    const inner = innerParams(params);
    switch (method) {
        case "GetNewMediaInfoByUser": return wrap(st.entity);
        case "GetNewMediaOptionByUser": return wrap({
            FileName: st.entity.FileName || "新媒体营销策划方案模板.pptx",
            NewFileName: "xmtppt.pptx",
            PdfPath: st.entity.PdfPath || "template/xmtppt.pptx"
        });
        case "GetCheckedPlatform": return wrap([{ PlatformName: "抖音" }, { PlatformName: "小红书" }, { PlatformName: "微信视频号" }]);
        case "GetNewMediaPopularize": return wrap({ PlayNum: 128600, LikeNum: 9800, CommentNum: 420, ShareNum: 680, FansAdd: 1260 });
        case "UpdateMarketingPlanning": case "UpdateMediaOption": case "UpdateMediaPromotionRhythm": case "UploadFileToOss": {
            const e = params.saveEntity || params.marketingPlanningEntity || params;
            if (e && typeof e === "object") Object.assign(st.entity, e);
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "ExportImgScore": case "DownLoadScore": case "DeleteMediaPromotion": return { flag: 1, message: "操作成功" };
        default: return null;
    }
}

/* ================================================================== */
/* Short video plan (videoproduct prefix)                               */
/* ================================================================== */
function vpState(db, params) {
    return store(db, "videoproduct:" + expId(params), () => {
        const content = {
            ContentPlanID: uuid(), VideoType: 1, VideoOther: "", Direction: 1, DirectionOhter: "",
            BackGroud: 1, ShootSubject: "赣南脐橙", Prop: "果篮、榨汁杯、切果刀", CharacterType: 1,
            CharacterContent: "主播出镜介绍产地与口感，现场切开试吃。",
            ObjectCharact: J(["产地直发", "现摘现发", "坏果包赔", "甜度14度以上"]),
            ScenInfo: J([
                { ContentTopic: "产地开场", DetailContent: "航拍果园全景切入，展示清晨采摘的忙碌场景，字幕打出产地名称。", duration: 8 },
                { ContentTopic: "卖点讲解", DetailContent: "特写切开脐橙，展示果肉饱满多汁，主播试吃并描述口感。", duration: 12 },
                { ContentTopic: "规格与价格", DetailContent: "展示5斤装与10斤装礼盒，说明坏果包赔服务与价格优势。", duration: 10 },
                { ContentTopic: "引导下单", DetailContent: "口播引导点击下方链接下单，提醒限时优惠。", duration: 6 }
            ])
        };
        const production = {
            ProductionID: uuid(), VideoID: EMPTY, Category: 1, VideoUrl: "", CoverUrl: "shop_banner.svg",
            DescriptionWork: "赣南脐橙产地直发短视频作品，时长45秒，突出新鲜与产地直供。", VideoPeriod: "00:45", Size: 18.6
        };
        const publish = {
            PublishID: uuid(), Content: "赣南脐橙新季上市｜现摘现发48小时到家 #水果 #产地直发 #脐橙", CoverImage: "shop_banner.svg",
            PublishWeek: "2", PublishTime: "2026-12-25 19:00:00", PublishPlatform: "1,2", Category: 1, IsRest: 1, EffectanalysisID: uuid()
        };
        const effect = {
            Table: [{ PublishPlatform: "抖音,小红书,微信视频号", PublishID: publish.PublishID }],
            Table1: [{
                EffectanalysisID: publish.EffectanalysisID,
                EffectInfo: J([{ PlatName: "抖音", PlayNum: 128600, RecomendNum: 8620 }, { PlatName: "小红书", PlayNum: 32600, RecomendNum: 2140 }, { PlatName: "微信视频号", PlayNum: 18400, RecomendNum: 980 }]),
                FlowData: J([{ name: "抖音", value: 68 }, { name: "小红书", value: 20 }, { name: "微信视频号", value: 12 }]),
                InteractData: J([{ name: "点赞", value: 9800 }, { name: "评论", value: 420 }, { name: "转发", value: 680 }, { name: "收藏", value: 1560 }]),
                CommentData: J([{ comment: "看着就很新鲜，已下单！", alikenum: 128 }, { comment: "产地直发太香了，坐等发货", alikenum: 96 }, { comment: "包装很用心，果子很甜", alikenum: 63 }, { comment: "性价比很高，回购了", alikenum: 41 }, { comment: "什么时候发货呀", alikenum: 18 }]),
                KeyWordData: J([{ name: "脐橙", value: 42 }, { name: "产地直发", value: 28 }, { name: "新鲜水果", value: 18 }, { name: "礼盒", value: 12 }]),
                ExchangeData: J([{ name: "点赞转化", value: 6.2 }, { name: "评论转化", value: 2.8 }, { name: "转发转化", value: 4.1 }])
            }],
            Table2: [{ EffectanalysisID: publish.EffectanalysisID, PlayHigh: "抖音", RecommendHigh: "抖音", PlatformLow: "", PlatformLowReason: "", FlowRateLow: "一般", FlowRatePromotion: "加大投流", Alike: "高", CommentNum: "中", Foward: "中", AlikeRate: "7.62%", CommentRate: "0.33%", FowardRate: "0.53%", Satisfaction: "满意", ExchangeRate: "4.85%", ExchangePromotion: "优化落地页" }]
        };
        return { content, production, publish, effect };
    });
}
function vpHandler(method, params, db) {
    const st = vpState(db, params);
    switch (method) {
        case "GetVideoContent": return wrap(st.content);
        case "UpdateContentPlan": { Object.assign(st.content, params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetVideoProduction": return wrap(st.production);
        case "UpdateProduction": { Object.assign(st.production, params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetVideoPublish": return wrap(st.publish);
        case "UpdatePublish": { Object.assign(st.publish, params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetVideoData": return wrap(st.effect);
        case "GetVideoEffectanalysis": return wrap(st.effect.Table2[0]);
        case "UpdateEffectanalysis": { Object.assign(st.effect.Table2[0], params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetVideoBasicInfo": return wrap({ VideoID: EMPTY, VideoName: "", VideoImageUrl: "", VideoUrl: "", VideoWidth: 1080, VideoHeight: 1920 });
        case "GetBlogInfo": case "GetRedBookInfo": case "GetTokitInfo": case "GetWechatInfo": case "GetHeadlineInfo": case "GetDiretionInfo": return wrap({});
        default: return null;
    }
}

/* ================================================================== */
/* Video library (video prefix)                                         */
/* ================================================================== */
function vdState(db, params) {
    return store(db, "video:" + expId(params), () => ({
        classify: [
            { ClassifyID: uuid(), ClassifyName: "产品展示" },
            { ClassifyID: uuid(), ClassifyName: "产地溯源" },
            { ClassifyID: uuid(), ClassifyName: "活动宣传" }
        ],
        videos: [
            { EntityID: uuid(), VideoID: uuid(), VideoName: "赣南脐橙产地溯源", VideoState: 3, VideoTimeLengthLabel: "00:45", VideoWidth: 1080, VideoHeight: 1920, VideoImageUrl: "shop_banner.svg", VideoSize: "18.6MB", UpdateDate: "2026-12-24 10:20:00", AddDate: "2026-12-24 10:20:00" },
            { EntityID: uuid(), VideoID: uuid(), VideoName: "脐橙开箱试吃", VideoState: 2, VideoTimeLengthLabel: "00:36", VideoWidth: 1080, VideoHeight: 1920, VideoImageUrl: "fruit_orange.svg", VideoSize: "14.2MB", UpdateDate: "2026-12-24 09:05:00", AddDate: "2026-12-24 09:05:00" },
            { EntityID: uuid(), VideoID: uuid(), VideoName: "礼盒装产品展示", VideoState: 1, VideoTimeLengthLabel: "00:28", VideoWidth: 720, VideoHeight: 1280, VideoImageUrl: "shop_logo.svg", VideoSize: "9.8MB", UpdateDate: "2026-12-23 16:40:00", AddDate: "2026-12-23 16:40:00" }
        ],
        materialClassify: [
            { ClassifyID: uuid(), ClassifyName: "图片素材" },
            { ClassifyID: uuid(), ClassifyName: "音频素材" },
            { ClassifyID: uuid(), ClassifyName: "视频素材" }
        ],
        materials: [
            { MaterialID: uuid(), MaterialName: "果园航拍素材", MaterialUrl: "shop_banner.svg", MaterialType: 3, MaterialClassifyID: "", MaterialSize: "8.2MB", CreateTime: "2026-12-24 10:00:00", UserID: "" },
            { MaterialID: uuid(), MaterialName: "轻快背景音乐", MaterialUrl: "bgm_light.mp3", MaterialType: 2, MaterialClassifyID: "", MaterialSize: "2.1MB", CreateTime: "2026-12-24 09:30:00", UserID: "" },
            { MaterialID: uuid(), MaterialName: "脐橙特写图片", MaterialUrl: "fruit_orange.svg", MaterialType: 1, MaterialClassifyID: "", MaterialSize: "1.4MB", CreateTime: "2026-12-23 18:20:00", UserID: "" }
        ],
        videoDetailMap: {}
    }));
}
function vdHandler(method, params, db) {
    const st = vdState(db, params);
    switch (method) {
        case "GetVideoState": return wrap({ VideoState: 1 });
        case "GetAllVideoClassifyList": return wrap(st.classify);
        case "GetPageVideoList": {
            const pageIndex = Math.max(1, parseInt(params.pageIndex || params.currentPage || 1, 10) || 1);
            const pageSize = Math.max(1, parseInt(params.pageSize || 10, 10) || 10);
            let rows = st.videos.slice();
            const kw = String(params.videoName || "").trim();
            if (kw) rows = rows.filter((x) => x.VideoName.indexOf(kw) >= 0);
            const st2 = params.videoState || params.state;
            if (st2 != null && st2 !== "" && Number(st2) > 0) rows = rows.filter((x) => Number(x.VideoState) === Number(st2));
            const cid = params.classifyID || params.classifyId;
            if (cid && cid !== EMPTY) rows = rows.filter((x) => x.ClassifyID === cid);
            return wrap({ Items: rows.slice((pageIndex - 1) * pageSize, pageIndex * pageSize), TotalNum: rows.length, CurrentPage: pageIndex, TotalPageCount: Math.max(1, Math.ceil(rows.length / pageSize)) });
        }
        case "UpdateVideoListVideoState": {
            const e = params.saveEntity || params;
            const v = st.videos.find((x) => x.EntityID === e.EntityID);
            if (v) v.VideoState = Number(e.VideoState) || 1;
            db.save(); return { flag: 1, message: "修改成功" };
        }
        case "UpdateVideoListName": {
            const e = params.saveEntity || params;
            const v = st.videos.find((x) => x.EntityID === e.EntityID);
            if (v) v.VideoName = e.VideoName || v.VideoName;
            db.save(); return { flag: 1, message: "修改成功" };
        }
        case "DeleteVideoList": {
            const id = params.entityID || params.EntityID;
            st.videos = st.videos.filter((x) => x.EntityID !== id);
            db.save(); return { flag: 1, message: "删除成功" };
        }
        case "ClassifySearchAPI": {
            const pageIndex = Math.max(1, parseInt(params.pageIndex || 1, 10) || 1);
            const pageSize = Math.max(1, parseInt(params.pageSize || 6, 10) || 6);
            let rows = st.classify.slice();
            const kw = String(params.ClassifyName || params.classifyName || "").trim();
            if (kw) rows = rows.filter((x) => x.ClassifyName.indexOf(kw) >= 0);
            return wrap({ Items: rows.slice((pageIndex - 1) * pageSize, pageIndex * pageSize), TotalNum: rows.length, CurrentPage: pageIndex, TotalPageCount: Math.max(1, Math.ceil(rows.length / pageSize)) });
        }
        case "ClassifySaveAPI": {
            const e = params.classifyEntity || params.classifyEditEntity || params;
            const name = String(e.ClassifyName || "").trim();
            if (!name) return { flag: -1, message: "分类名称不能为空" };
            if (e.EntityID || e.ClassifyID) {
                const id = e.EntityID || e.ClassifyID;
                const c = st.classify.find((x) => x.ClassifyID === id);
                if (c) c.ClassifyName = name;
                db.save(); return { flag: 1, message: "修改成功", result: id };
            }
            if (st.classify.some((x) => x.ClassifyName === name)) return { flag: -1, message: "分类名称已存在" };
            const nid = uuid();
            st.classify.push({ ClassifyID: nid, ClassifyName: name });
            db.save(); return { flag: 1, message: "添加成功", result: nid };
        }
        case "ClassifyDeleteAPI": {
            const id = params.ClassifyID || params.classifyID || params;
            st.classify = st.classify.filter((x) => x.ClassifyID !== id);
            db.save(); return { flag: 1, message: "删除成功" };
        }
        case "UpdateVideoListClassifyID": {
            const e = params.saveEntity || params;
            const v = st.videos.find((x) => x.EntityID === e.EntityID || x.VideoID === e.VideoID);
            if (v) v.ClassifyID = e.ClassifyID;
            db.save(); return { flag: 1, message: "修改成功" };
        }
        case "AddVideoList": {
            const e = params.saveEntity || params;
            const name = String(e.VideoName || "").trim();
            if (!name) return { flag: -1, message: "作品名称不能为空" };
            if (st.videos.some((x) => x.VideoName === name)) return { flag: -1, message: "作品名称已存在" };
            const vid = uuid();
            st.videos.unshift({
                EntityID: uuid(), VideoID: vid, VideoName: name, VideoState: 1, VideoTimeLengthLabel: "00:00",
                VideoWidth: Number(e.VideoWidth) || 1080, VideoHeight: Number(e.VideoHeight) || 1920,
                VideoImageUrl: "shop_banner.svg", VideoSize: e.VideoSize || "", ClassifyID: e.ClassifyID || "",
                UpdateDate: now19(), AddDate: now19()
            });
            db.save(); return { flag: 1, message: "添加成功", result: vid };
        }
        case "GetAllMaterialClassifyList": return wrap(st.materialClassify);
        case "MaterialSearchAPI": case "MaterialSearchUserIDAPI": {
            const pageIndex = Math.max(1, parseInt(params.pageIndex || 1, 10) || 1);
            const pageSize = Math.max(1, parseInt(params.pageSize || 10, 10) || 10);
            let rows = st.materials.slice();
            const uid = params.userID || params.UserID;
            if (method === "MaterialSearchUserIDAPI") rows = rows.filter((x) => (x.UserID || "") === uid);
            const mt = params.materialType;
            if (mt != null && mt !== "") rows = rows.filter((x) => Number(x.MaterialType) === Number(mt));
            return wrap({ Items: rows.slice((pageIndex - 1) * pageSize, pageIndex * pageSize), TotalNum: rows.length, CurrentPage: pageIndex, TotalPageCount: Math.max(1, Math.ceil(rows.length / pageSize)) });
        }
        case "MaterialSaveAPI": {
            const e = params.materialInfo || params;
            st.materials.unshift({ MaterialID: uuid(), MaterialName: e.MaterialName || "", MaterialUrl: e.MaterialUrl || "", MaterialType: Number(e.MaterialType) || 1, MaterialClassifyID: e.MaterialClassifyID || "", MaterialSize: e.MaterialSize || "", CreateTime: now19(), UserID: e.UserID || e.userID || "" });
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "DeleteMaterialList": {
            const id = params.MaterialID || params.materialID || params;
            st.materials = st.materials.filter((x) => x.MaterialID !== id);
            db.save(); return { flag: 1, message: "删除成功" };
        }
        case "GetVideoInfoAPI": {
            const id = params.id || params.ID || params.videoID || params.VideoID;
            let v = st.videos.find((x) => x.VideoID === id || x.EntityID === id);
            if (!v) v = st.videos[0];
            const videoInfo = {
                VideoID: v.VideoID, UserID: params.UserID || params.userID || "", ExperimentID: params.ExperimentID || params.experimentID || "",
                VideoName: v.VideoName, VideoWidth: v.VideoWidth, VideoHeight: v.VideoHeight
            };
            const key = v.VideoID;
            if (!st.videoDetailMap[key]) {
                st.videoDetailMap[key] = [{
                    VideoDetailID: uuid(), VideoID: key, VideoDetailName: "场景一",
                    TextContent: J([]), SubtitleContent: J([]), ImageContent: J([]), FilterContent: J([]),
                    MaterialID: "", MaterialUrl: "", StartTime: 0, Duration: v.VideoTimeLengthLabel === "00:00" ? 5 : 10,
                    CutContent: J({ Left: 0, Top: 0, Width: 100, Height: 100 })
                }];
            }
            return wrap({ videoInfo: J(videoInfo), videoDetail: J(st.videoDetailMap[key]) });
        }
        case "GetVideoDetail": {
            const id = params.id || params.ID || params.videoDetailID || params.VideoDetailID;
            let v = st.videos.find((x) => x.VideoID === id || x.EntityID === id);
            if (!v) v = st.videos[0];
            const key = v.VideoID;
            const detail = (st.videoDetailMap[key] && st.videoDetailMap[key][0]) || {};
            return wrap({
                IsRemoveAudio: detail.IsRemoveAudio || 2, StartTime: detail.StartTime || 0, Duration: detail.Duration || 10,
                CutContent: detail.CutContent || J({ Left: 0, Top: 0, Width: 100, Height: 100 })
            });
        }
        case "AddVideoDetailAPI": {
            const e = params.videoEntity || params;
            const vid = e.VideoID || (st.videos[0] && st.videos[0].VideoID);
            const key = vid;
            if (!st.videoDetailMap[key]) st.videoDetailMap[key] = [];
            const nd = {
                VideoDetailID: uuid(), VideoID: key, VideoDetailName: "场景" + (st.videoDetailMap[key].length + 1),
                TextContent: J([]), SubtitleContent: J([]), ImageContent: J([]), FilterContent: J([]),
                MaterialID: e.MaterialID || "", MaterialUrl: e.MaterialUrl || "", StartTime: 0, Duration: 10,
                CutContent: J({ Left: 0, Top: 0, Width: 100, Height: 100 })
            };
            st.videoDetailMap[key].push(nd);
            db.save(); return nd;
        }
        case "AddVideoDetailSourceAPI": case "UpdateVideoDetailSourceAPI": {
            const e = params.saveEntity || params;
            const vid = e.VideoID;
            if (vid && st.videoDetailMap[vid]) {
                const d = st.videoDetailMap[vid].find((x) => x.VideoDetailID === e.VideoDetailID);
                if (d) { Object.assign(d, e); db.save(); }
            }
            return { flag: 1, message: "保存成功" };
        }
        case "ContentSaveAPI": {
            const e = params.videoEditInfoEditSave || params;
            const vid = e.VideoID;
            if (vid && st.videoDetailMap[vid]) {
                const d = st.videoDetailMap[vid].find((x) => x.VideoDetailID === e.VideoDetailID);
                if (d) { Object.assign(d, e); db.save(); }
                else return -2;
            } else return -1;
            return 1;
        }
        case "ContentDeleteAPI": {
            const e = params.videoEditInfoEditSave || params;
            const vid = e.VideoID;
            if (vid && st.videoDetailMap[vid]) {
                st.videoDetailMap[vid] = st.videoDetailMap[vid].filter((x) => x.VideoDetailID !== e.VideoDetailID);
                db.save();
            }
            return 1;
        }
        case "DeleteVideoAudio": {
            const vid = params.VideoID || params.videoID || params;
            if (vid && st.videoDetailMap[vid]) { st.videoDetailMap[vid].forEach((d) => { d.MaterialID = ""; d.MaterialUrl = ""; }); db.save(); }
            return { flag: 1, message: "删除成功" };
        }
        case "DeleteVideoDeleteAPI": {
            const e = params.deleteVideoDeleteAPIEntity || params;
            const vid = e.VideoID;
            if (vid && st.videoDetailMap[vid]) delete st.videoDetailMap[vid];
            const id = e.VideoID;
            st.videos = st.videos.filter((x) => x.VideoID !== id);
            db.save(); return { flag: 1, message: "删除成功" };
        }
        case "UpdateVideoListShowWidthAPI": case "UpdateVideoSpeedAPI": {
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "VideoSubmitAPI": {
            const e = params.videoEntity || params;
            const vid = e.VideoID;
            const v = st.videos.find((x) => x.VideoID === vid);
            if (!v) return -1;
            if (!st.videoDetailMap[vid] || st.videoDetailMap[vid].length === 0) return -2;
            v.VideoState = 3;
            db.save(); return 1;
        }
        default: return null;
    }
}

/* ================================================================== */
/* Commodity description (商品描述模板)                                  */
/* ================================================================== */
function cdState(db, params) {
    return store(db, "commoditydescribe:" + expId(params), () => ({
        GoodsName: "黄金蜜桃", GoodsTitle: "黄金蜜桃 蒙阴蜜桃 5斤装", BrandName: "甘福园",
        Desc: C.commodityDescription ? JSON.parse(JSON.stringify(C.commodityDescription)) : null,
        PromotionType: 1, SizeType: "1",
        AuxiliaryContent: "10,11,13",
        AuxiliaryImageInfo: J({ FileName: "commoditydescribe/1.jpg", Width: 750 }),
        DetailImageInfo: J({ FileName: "commoditydescribe/1.jpg", Width: 750 }),
        CouponInfo: J({ FileName: "commoditydescribe/1.jpg", Width: 750, CouponStyle: 1, CouponAmount: 10, CouponUseType: "2", FullReduceAmout: 99, CouponBeginTime: "2026-12-24", CouponEndTime: "2026-12-31" }),
        DigitalShowInfo: J([
            { StyleType: 1, DisplayStrategy: 1, ShowContent: "当天采摘当天发货，果面光洁无损伤", DigitalShowImageInfo: J({ FileName: "commoditydescribe/1.jpg" }), DigitalShowImage: "commoditydescribe/1.jpg" },
            { StyleType: 2, DisplayStrategy: 2, ShowContent: "果肉饱满多汁，甜度14度以上", DigitalShowImageInfo: J({ FileName: "commoditydescribe/1.jpg" }), DigitalShowImage: "commoditydescribe/1.jpg" }
        ]),
        DiscountInfo: J({ FileName: "commoditydescribe/1.jpg", Width: 750, DiscountAmountType: 1, DiscountAmount: 8.5, CouponUseType: "1", PurchasAmount: 2, CouponBeginTime: "2026-12-24", CouponEndTime: "2026-12-31" }),
        FullRedureInfo: J({ FileName: "commoditydescribe/1.jpg", Width: 750, CouponUseType: "2", FullAmount: 99, ReduceDiscount: 10, CouponBeginTime: "2026-12-24", CouponEndTime: "2026-12-31" }),
        ImageUrl: "1.jpg"
    }));
}
function cdHandler(method, params, db) {
    const st = cdState(db, params);
    switch (method) {
        case "GetDescriptionTemplateInfoByUser": return wrap(st);
        case "GetCommodityDescription": return wrap(st.Desc || {
            CommodityDescriptionID: uuid(),
            CommodityDescription: J([
                { Key: "品牌", KeyValue: "甘福园" }, { Key: "名称", KeyValue: "黄金蜜桃" },
                { Key: "包装种类", KeyValue: "箱装" }, { Key: "价格", KeyValue: "26.8 元" },
                { Key: "单果重", KeyValue: "180g" }, { Key: "净含量", KeyValue: "5 斤" },
                { Key: "储存方法", KeyValue: "低温保鲜" }, { Key: "保质期", KeyValue: "7 天" },
                { Key: "产地", KeyValue: "山东省临沂市" }, { Key: "水果种类", KeyValue: "蒙阴蜜桃" }
            ]),
            ShortDescription: J([
                { Key: "价格", KeyValue: "26.8元" }, { Key: "单果重", KeyValue: "180g" }, { Key: "净含量", KeyValue: "5斤" }
            ]),
            ImageUrl: "1.jpg",
            TaskDataID: EMPTY, TaskMainID: EMPTY
        });
        case "UpdateDescriptionTemplateInfo": case "SaveDescriptionTemplateInfo": {
            Object.assign(st, params.saveEntity || params);
            db.save(); return { flag: 1, message: "保存成功" };
        }
        case "DelScriptionTemplateInfo": case "delScriptionTemplateInfo": { db.save(); return { flag: 1, message: "删除成功" }; }
        default: return null;
    }
}

const EXTRA3_METHODS = new Set([
    "GetCapacityList", "GetProductPricingList", "GetBenefitPointInfo", "GetBenefitList", "GetMarketProductList", "GetMarketProductInfo", "GetUserCrowdList",
    "GetPromotionStrategyInfo", "GetProposalWrite", "GetProposalWriteEntity", "GetExportImagesInfo", "UpdateProductPricingInfo",
    "UpdateCompetionProductInfo", "UpdateMarketProductInfo", "UpdateTargetCrowdInfo", "UpdatePromotionInfo", "UpdateBudgetInfo",
    "UpdateSwotInfo", "UpdateBenefitPointInfo", "DelBenefitPointInfo", "UpdateProposalWrite", "UpdateGuaranteLawsInfo", "UpdateMarketPlaceInfo", "UpdateBenefitDesign",
    "GetBasicOnlinePromotionInfo", "UpdatetOnlinePromotionInfo", "UpdateOnlinePromotionKeyWords", "UpdateOnlinePromotionTitleCombo",
    "GetOnlinePlanDBInfo", "GetOnlinePlanInfo", "GetOnlinePlanSetUpBasicInfo", "UpdateOnlinePlanBasic", "GetPromotionUnits", "InsertPromotionUnits", "DeleletPromotionUnits",
    "GetPromotionKeyWords", "InsertPromotionKeyWords", "GetPromotionKeyWordsInfo", "UpdatePromotionKeyWords", "BatchUpdatePromotionKeyWordsOffer", "DeletePromotionKeyWords", "ResetDeletePromotionKeyWords",
    "GetBuiltSelectedCrowds", "GetPromotionSelectedCrowds", "GetSelectedCrowdsEntity", "UpdateSelectedCrowds", "InsertPromotionSelectedCrowds", "InsertPromotionSpecialSelectedCrowds",
    "UpdatePromotionSelectedCrowds", "DeletePromotionSelectedCrowds", "ResetDeletePromotionSelectedCrowds",
    "GetPromotionCreatives", "GetPromotionCreativesType", "InsertPromotionCreatives", "DeletePromotionCreatives", "UpdatePromotionCreativeType",
    "GetSoftMarketInfoByUser", "GetSoftMarketContent", "GetBasicTweetsContent", "GetMarketContent", "UpdateSoftMarketContent",
    "UpdateSoftMarketInfo", "SavePublish", "SavePublishByID", "editTweetsInfo", "editTweetsInfoContent", "UpdateArticleImage", "updateUpSet", "UploadFileToOss", "GetSoftWorkBasicData",
    "GetNewMediaInfoByUser", "GetNewMediaOptionByUser", "GetCheckedPlatform", "GetNewMediaPopularize", "UpdateMarketingPlanning",
    "UpdateMediaOption", "UpdateMediaPromotionRhythm", "ExportImgScore", "DownLoadScore", "DeleteMediaPromotion",
    "GetVideoContent", "UpdateContentPlan", "GetVideoProduction", "UpdateProduction", "GetVideoPublish", "UpdatePublish",
    "GetVideoData", "GetVideoEffectanalysis", "UpdateEffectanalysis", "GetVideoBasicInfo",
    "GetVideoState", "GetAllVideoClassifyList", "GetPageVideoList", "UpdateVideoListVideoState", "UpdateVideoListName", "DeleteVideoList",
    "GetDescriptionTemplateInfoByUser", "GetCommodityDescription", "UpdateDescriptionTemplateInfo", "SaveDescriptionTemplateInfo", "DelScriptionTemplateInfo"
]);

function handle(method, params, db, prefix) {
    const p = (prefix || "").toLowerCase();
    if (p === "marketplan") return mpHandler(method, params, db);
    if (p === "onlinepromotion") return oprExtra(method, params, db);
    if (p === "softmarket") return smHandler(method, params, db);
    if (p === "newmedia") return nmHandler(method, params, db);
    if (p === "videoproduct" || p === "videoplan") return vpHandler(method, params, db);
    if (p === "video") return vdHandler(method, params, db);
    if (p === "commoditydescribe" || p === "commoditysescribe") return cdHandler(method, params, db);
    return null;
}

module.exports = { handle, isHandled: (m) => EXTRA3_METHODS.has(m) };
