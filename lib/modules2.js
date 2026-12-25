/**
 * Extra module data providers (part 2): fills the remaining dialog / sub pages of
 * the skill modules so that every second / third level page renders complete data
 * and its save operations persist in the local database.
 */
const { uuid } = require("./db");
const M3 = require("./modules3");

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
    const inner = params.saveEntity || params.seachEntity || params.searchEntity || params.saveCompetGoodsEntity || params.saveCompetionProductEntity || {};
    return String(params.experimentID || params.ExperimentID || inner.ExperimentID || inner.experimentID || "default");
}
function wrap(data) {
    return { AccessToken: null, RefreshToken: null, Data: data === undefined ? null : data };
}
function pickEntity(params, key) {
    return (params && (params[key] || params[key.charAt(0).toLowerCase() + key.slice(1)])) || params.saveEntity || params.saveSearchEntity || params.seachEntity || params.searchEntity || params;
}
function upsert(arr, entity, idField, defaults) {
    const e = Object.assign({}, defaults || {}, entity || {});
    const id = e[idField];
    if (id && id !== EMPTY) {
        const i = arr.findIndex((x) => x[idField] === id);
        if (i >= 0) { Object.assign(arr[i], e); return arr[i]; }
    }
    if (!e[idField] || e[idField] === EMPTY) e[idField] = uuid();
    arr.push(e);
    return e;
}

/* ================================================================== */
/* Rural commerce extra                                                */
/* ================================================================== */
function rcExtraState(st) {
    if (!st.coupons) {
        const ids = (st.products || []).map((p) => p.ProductID).join(",");
        const p1 = (st.products || []).slice(0, 2).map((p) => p.ProductID).join(",");
        st.coupons = [
            { BasicMarketingID: uuid(), CouponType: 0, MarketType: 1, MarketInfo: J({ FullreduceInfo: J([{ fullNum: 99, reduceNum: 10 }, { fullNum: 199, reduceNum: 25 }, { fullNum: 299, reduceNum: 40 }]), ProductIDs: ids, BeginDate: "2026-12-24", EndDate: "2026-12-31" }) },
            { BasicMarketingID: uuid(), CouponType: 0, MarketType: 1, MarketInfo: J({ FullreduceInfo: J([{ fullNum: 59, reduceNum: 5 }, { fullNum: 129, reduceNum: 15 }]), ProductIDs: p1, BeginDate: "2026-12-20", EndDate: "2026-12-31" }) },
            { BasicMarketingID: uuid(), CouponType: 2, MarketType: 2, MarketInfo: J({ CouponTitle: "店铺满99减10优惠券", CouponMoney: 10, CouponNum: 500, CouponCondition: 99, BeginDate: "2026-12-20", EndDate: "2026-12-31" }) },
            { BasicMarketingID: uuid(), CouponType: 1, MarketType: 2, MarketInfo: J({ CouponTitle: "单品无门槛5元券", CouponMoney: 5, CouponNum: 300, CouponCondition: 0, BeginDate: "2026-12-20", EndDate: "2027-01-10" }) },
            { BasicMarketingID: uuid(), CouponType: 3, MarketType: 2, MarketInfo: J({ CouponTitle: "分享得15元裂变券", CouponMoney: 15, CouponNum: 200, CouponCondition: 129, BeginDate: "2026-12-24", EndDate: "2026-12-30" }) },
            { BasicMarketingID: uuid(), CouponType: 0, MarketType: 3, MarketInfo: J({ FullreduceInfo: J([{ fullNum: 99, reduceNum: 8 }, { fullNum: 199, reduceNum: 20 }]), ProductIDs: ids, BeginDate: "2026-12-24", EndDate: "2026-12-31" }) },
            { BasicMarketingID: uuid(), CouponType: 0, MarketType: 4, MarketInfo: J({ FullreduceInfo: J([{ fullNum: 0, reduceNum: 0 }]), LimitInfo: J([{ ProductID: (st.products || [])[0] ? st.products[0].ProductID : "", ProductTitle: (st.products || [])[0] ? st.products[0].ProductTitle : "", ProductImg: (st.products || [])[0] ? st.products[0].ProductImg : "", Specification: (st.products || [])[0] ? st.products[0].Specification : "[]", LimitNum: 2 }]), ProductIDs: p1, BeginDate: "2026-12-24", EndDate: "2026-12-31" }) }
        ];
    }
    if (!st.headline) st.headline = { HeadlineID: uuid(), HeadlineTitle: "赣南脐橙新季上市 产地直发受热捧", HeadlineContent: "<p>近日，赣南脐橙迎来新一季采摘，产地直发的销售模式让消费者能够更快尝到新鲜果实。果园采用现摘现发的方式，从枝头到餐桌只需48小时。</p><p>据了解，今年脐橙甜度普遍达到14度以上，果农通过分级分选、冷链运输等方式保障品质，线上订单量较去年同期增长明显。</p>" };
    if (!st.creative) {
        const p = (st.products || [])[0] || {};
        st.creative = {
            crowdFund: { CrowdFundID: uuid(), ProductID: p.ProductID || "", CrowdPrice: 25.9, Introduce: "支持赣南脐橙产地直发众筹，达到目标金额后统一采摘发货，助农增收。", LimitType: 1, LimitNum: 5, ActiveBeginDate: "2026-12-24", ActiveEndDate: "2026-12-31", ProductReturn: EMPTY, ProductReturnInfo: "", DeliveryType: 1, DeliveryFee: 0, DeliveryDate: "2027-01-05" },
            cycle: { CyclePurchaseID: uuid(), ProductID: p.ProductID || "", DeliveryCycle: 1, Cycle: "", DeliveryMode: "1,2", PayDay: 1, PayTime: 1, DeferredDay: 0, DeferredType: 1, DeferredNum: 1, LimitNum: 10, FreighType: 1, FreighPrice: 0, FreighPost: 0 },
            group: {
                GroupID: uuid(), ProductID: p.ProductID || "", ActivityName: "脐橙3人成团特惠", DayType: 1, GroupDuration: 24, GroupNum: 3, GroupType: 1,
                ActivityInfo: J([{ ProductID: p.ProductID || "", ProductTitle: p.ProductTitle || "赣南脐橙 新鲜现摘 5斤装", ProductImg: p.ProductImg || "fruit_orange.svg",
                    PriceList: [{ OrginPrice: "29.9", AtivePrice: "25.9", LimitNum: "3" }, { OrginPrice: "54.9", AtivePrice: "48.9", LimitNum: "2" }] }]),
                LimitUserType: 1, OpenGroupNum: 2, JoinGroupNum: 1
            },
            preSale: { PreSaleID: uuid(), ProductID: p.ProductID || "", DepositWay: 1, DepositPrice: 10, DepositBeginDate: "2026-12-24", DepositEndDate: "2026-12-27", BalanceBeginDate: "2026-12-28", BalanceEndDate: "2026-12-30", DeliveryType: 1, DeliveryDate: "2027-01-06", DeliveryDay: 0, LimitNum: 5, LimitUserType: 1 }
        };
    }
    if (!st.creativeSetting) st.creativeSetting = {};
    if (!st.livePromoInfo) {
        const lp = (st.livePromotions || [])[0] || {};
        st.livePromoInfo = { RuralLivePromotionEntity: { LivePromotionID: lp.LivePromotionID || uuid(), Direction: 1, CoverImg: "shop_banner.svg", LiveTitle: lp.LiveTitle || "赣南脐橙产地溯源直播", Anchor: lp.Anchor || "橙小妹", LiveBeginDate: lp.LiveBeginDate || "2026-12-24 19:00:00", LiveEndDate: lp.LiveEndDate || "2026-12-24 21:00:00", LiveTag: J(["产地直发", "现摘现发", "坏果包赔"]), ProductIDs: (st.products || []).map((x) => x.ProductID).join(",") } };
    }
    return st;
}
function rcExtra(method, params, db) {
    const st = rcExtraState(store(db, "ruralcommerce:" + expId(params), () => {
        try { const M = require("./modules"); if (M.rcSeed) return M.rcSeed(db); } catch (e) { }
        return { products: [], coupons: [], orders: [], aterSales: [] };
    }));
    const inner = params.seachEntity || params.searchEntity || params.saveEntity || params;
    switch (method) {
        case "GetBasicMarketingList": {
            let rows = st.coupons.slice();
            const mt = params.marketType || inner.marketType;
            if (mt != null && mt !== "" && Number(mt) > 0) rows = rows.filter((x) => Number(x.MarketType) === Number(mt));
            const ct = params.couponType || inner.couponType;
            if (ct != null && ct !== "" && Number(ct) > 0) rows = rows.filter((x) => Number(x.CouponType) === Number(ct));
            if (inner.basicMarketingID && inner.basicMarketingID !== EMPTY) rows = rows.filter((x) => x.BasicMarketingID === inner.basicMarketingID);
            return wrap(rows);
        }
        case "GetCreativeProductList": {
            const rows = (st.products || []).filter((p) => p.IsDelete !== 1).map((p) => Object.assign({}, p, { CreativeID: st.creativeSetting[p.ProductID] || EMPTY }));
            return wrap(rows);
        }
        case "GetCreativeFundProductList": {
            const rows = (st.products || []).filter((p) => p.IsDelete !== 1).map((p) => ({ value: p.ProductID, text: p.ProductTitle }));
            rows.push({ value: EMPTY, text: "不选择商品回报" });
            return wrap(rows);
        }
        case "GetCreativeCrowdFund": { st.creative.crowdFund.ProductID = inner.productId || inner.ProductID || st.creative.crowdFund.ProductID; return wrap(st.creative.crowdFund); }
        case "UpdateCreativeCrowdFundInfo": {
            const e = Object.assign({}, params.saveEntity || params);
            if (e.ProductReturn === EMPTY) e.ProductReturn = "";
            st.creative.crowdFund = Object.assign({}, st.creative.crowdFund, e, { CrowdFundID: st.creative.crowdFund.CrowdFundID || uuid() });
            if (e.ProductID) st.creativeSetting[e.ProductID] = st.creative.crowdFund.CrowdFundID;
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetCreativeCyclePurchase": { st.creative.cycle.ProductID = inner.productId || inner.ProductID || st.creative.cycle.ProductID; return wrap(st.creative.cycle); }
        case "UpdateCreativeCyclePurchaseInfo": {
            const e = Object.assign({}, params.saveEntity || params);
            e.DeliveryMode = String(e.DeliveryMode || "").replace(/,$/, "");
            st.creative.cycle = Object.assign({}, st.creative.cycle, e, { CyclePurchaseID: st.creative.cycle.CyclePurchaseID || uuid() });
            if (e.ProductID) st.creativeSetting[e.ProductID] = st.creative.cycle.CyclePurchaseID;
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetCreativeGroup": case "GetCreativeGroupInfo": {
            const pid = (params.productID || inner.productID || (params.saveEntity || {}).ProductID || st.creative.group.ProductID);
            const prod = (st.products || []).find((p) => p.ProductID === pid) || (st.products || [])[0] || null;
            return wrap({ ProductInfo: prod, GroupInfo: st.creative.group, GroupProductInfo: prod });
        }
        case "UpdateCreativeGroupInfo": {
            const e = Object.assign({}, params.saveEntity || params);
            st.creative.group = Object.assign({}, st.creative.group, e, { GroupID: st.creative.group.GroupID || uuid() });
            if (e.ProductID) st.creativeSetting[e.ProductID] = st.creative.group.GroupID;
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetCreativePreSale": { st.creative.preSale.ProductID = inner.productId || inner.ProductID || st.creative.preSale.ProductID; return wrap(st.creative.preSale); }
        case "UpdateCreativePreSaleInfo": {
            const e = Object.assign({}, params.saveEntity || params);
            st.creative.preSale = Object.assign({}, st.creative.preSale, e, { PreSaleID: st.creative.preSale.PreSaleID || uuid() });
            if (e.ProductID) st.creativeSetting[e.ProductID] = st.creative.preSale.PreSaleID;
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetCreativeInnovationType": return wrap([]);
        case "GetHeadlineInfo": return wrap(st.headline);
        case "UpdateHeadlineInfo": {
            const e = params.saveEntity || params;
            st.headline = Object.assign({}, st.headline, e, { HeadlineID: st.headline.HeadlineID || uuid() });
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetRuralLivePromotionInfo": {
            const id = params.livePromotionID || params.LivePromotionID || inner.LivePromotionID;
            const lp = (st.livePromotions || []).find((x) => x.LivePromotionID === id);
            if (lp && st.livePromoInfo.RuralLivePromotionEntity.LivePromotionID !== lp.LivePromotionID) {
                st.livePromoInfo = { RuralLivePromotionEntity: Object.assign({ Direction: 1, CoverImg: "shop_banner.svg", LiveTag: J(["产地直发", "现摘现发", "坏果包赔"]), ProductIDs: (st.products || []).map((x) => x.ProductID).join(",") }, lp) };
            }
            return wrap(st.livePromoInfo);
        }
        case "GetWaitMaketingProduct": return wrap((st.products || []).filter((p) => p.IsDelete !== 1));
        case "GetOrderSaleAterInfo": {
            const id = params.orderAfterSaleID || params.OrderAfterSaleID || inner.id;
            const a = (st.aterSales || []).find((x) => x.OrderAfterSaleID === id) || (st.aterSales || [])[0] || {};
            const full = Object.assign({ ApplyReviewType: "审核通过", ApplyReviewReason: "", HandlerResult: "退款", AfterSaleMessage: "", Reference: "", OrderAfterSaleID: a.OrderAfterSaleID, OrderID: a.OrderID, ApplyReason: a.ApplyReason || "收到商品有破损，申请售后" }, a);
            return wrap(full);
        }
        case "UpdateTweetsInfo": return { flag: 1, message: "保存成功" };
        case "GetTweetsInfo": return wrap({ TweetsID: uuid(), TweetsContent: "<p>【果园直发】赣南脐橙新鲜上市，现摘现发，甜度14度以上，5斤装仅需29.9元。</p>", TweetsCoverImg: "", GoodsTitle: "赣南脐橙 5斤装", GoodsPrice: 29.9, GoodsImageUrl: "fruit_orange.svg", StoreName: "果园直发·优选旗舰店" });
        default: return null;
    }
}

/* ================================================================== */
/* Cross-border extra                                                  */
/* ================================================================== */
const CS_PRODUCTS = [
    { ProductTitle: "Women Floral Print Midi Dress Summer Casual", CateGory: 1, SubCateGory: 1, prices: [["S", 25.9, 120], ["M", 25.9, 150], ["L", 27.9, 90]], img: "fruit_orange.svg", SaleNum: 268 },
    { ProductTitle: "Men Cotton Linen Casual Shirt Long Sleeve", CateGory: 2, SubCateGory: 3, prices: [["M", 22.5, 100], ["L", 22.5, 80], ["XL", 23.5, 60]], img: "fruit_apple.svg", SaleNum: 195 },
    { ProductTitle: "Women Knitted Cardigan Autumn Loose Sweater", CateGory: 2, SubCateGory: 4, prices: [["均码", 28.8, 140]], img: "fruit_mango.svg", SaleNum: 132 },
    { ProductTitle: "Leather Crossbody Bag Vintage Shoulder Purse", CateGory: 3, SubCateGory: 5, prices: [["Standard", 32.0, 75]], img: "fruit_kiwi.svg", SaleNum: 88 },
    { ProductTitle: "Stainless Steel Insulated Water Bottle 500ml", CateGory: 4, SubCateGory: 6, prices: [["500ml", 12.9, 200]], img: "fruit_pear.svg", SaleNum: 240 },
    { ProductTitle: "Wireless Bluetooth Headphones Sport Earphone", CateGory: 4, SubCateGory: 7, prices: [["Black", 19.9, 160], ["White", 19.9, 110]], img: "fruit_pomelo.svg", SaleNum: 310 }
];
function csExtraState(st) {
    if (!st.platformActivities || !st.platformActivities.length || !st.shopActivities || !st.shopActivities.length) {
        try {
            const M = require("./modules");
            if (M.csSeed) {
                const seed = M.csSeed();
                if (!st.platformActivities || !st.platformActivities.length) st.platformActivities = seed.platformActivities;
                if (!st.shopActivities || !st.shopActivities.length) st.shopActivities = seed.shopActivities;
            }
        } catch (e) { }
    }
    if (!st.products) {
        let canon = null;
        try { canon = require("./canonical").crossstoreProductList; } catch (e) { }
        if (Array.isArray(canon) && canon.length) {
            st.products = JSON.parse(JSON.stringify(canon));
        } else {
            st.products = CS_PRODUCTS.map((p, i) => {
                const specs = p.prices.map((r) => ({ name: r[0], price: String(r[1]), inventory: String(r[2]) }));
                const stock = p.prices.reduce((s, r) => s + r[2], 0);
                return {
                    ProductID: uuid(), ProductNum: 3001 + i, ProductTitle: p.ProductTitle, ProductImg: p.img,
                    CateGory: p.CateGory, SubCateGory: p.SubCateGory,
                    ProductClassfyName: ["女装", "男装", "箱包", "数码配件"][p.CateGory - 1] || "其他",
                    ProductSubClassfyName: "跨境热销",
                    Specification: J(specs), Price: p.prices[0][1], StockNum: stock, SaleNum: p.SaleNum,
                    IsShelf: i < 4 ? 1 : 2, IsDelete: 2, CreateTime: now19()
                };
            });
        }
    }
    if (!st.shopset) {
        st.shopset = {
            ShopID: uuid(), ShopType: "1,2", ShopName: "SunnyCross 跨境优选店",
            ShopCateGory: "1",
            ShopLogo: J({ ImgUrl: "shop_logo.svg", Width: 200, Height: 60 }), Signage: J({ ImgUrl: "shop_banner.svg", Width: 1200, Height: 200 }),
            Navigation: J(["Home", "All Products", "Top Selling", "Sales Items", "The Product Category", "Feedback"]),
            ShopModules: J([
                { ModuleName: "轮播图", ImgUrl: "lunbo.jpg" },
                { ModuleName: "热销榜单", ImgUrl: "hotarea.jpg" },
                { ModuleName: "新品推荐", ImgUrl: "newrecommend.jpg" },
                { ModuleName: "商品列表", ImgUrl: "productlist.jpg" }
            ])
        };
    }
    if (!st.marketingEmails) {
        st.marketingEmails = {
            email: { EmailID: uuid(), EmailTitle: "Black Friday Big Sale - Up to 50% Off", EmailContent: 0, EmailAssit: "2026 黑五促销邮件", CustomerGroup: "1,2" },
            slogan: { PaySloganID: uuid(), SloganType: "品牌词", Budget: "500" },
            search: { SearchEngineID: uuid(), Budget: "1000", SingleBid: "2.5", Area: "United States,Britain", Gender: "不限", Ages: "18-24,25-34", Interests: "女装,箱包", KeyWords: J(["women midi dress", "summer floral dress", "ladies cardigan", "crossbody bag"]), MatchMode: 1 },
            social: { SocailMediaID: uuid(), MaketForm: "短视频", MaketPlat: "TikTok", ContentLocation: "United States", PublishDate: "2026-12-25", ReleaseFrequency: "每周3条" }
        };
    }
    if (!st.orders) {
        st.orders = [
            { OrderManageID: uuid(), OrderNum: "CB2026122400001", BuyerName: "Emily Johnson", ProductTitle: CS_PRODUCTS[0].ProductTitle, OrderStatus: 2, TotalPrice: 25.9, OrderTime: "2026-12-22 10:20:00" },
            { OrderManageID: uuid(), OrderNum: "CB2026122400002", BuyerName: "Michael Brown", ProductTitle: CS_PRODUCTS[1].ProductTitle, OrderStatus: 3, TotalPrice: 22.5, OrderTime: "2026-12-23 15:42:00" }
        ];
    }
    return st;
}
function csExtra(method, params, db) {
    const st = csExtraState(store(db, "crossstore:" + expId(params), () => ({ platformActivities: [], shopActivities: [] })));
    const inner = params.seachEntity || params.searchEntity || params.saveEntity || params;
    switch (method) {
        case "GetProductList": {
            let rows = st.products.filter((p) => p.IsDelete !== 1);
            const kw = String(params.keyWord || params.searchContent || inner.searchContent || inner.keyWord || "").trim();
            if (kw) rows = rows.filter((p) => p.ProductTitle.toLowerCase().indexOf(kw.toLowerCase()) >= 0);
            return wrap(rows);
        }
        case "GetProductInfo": {
            const p = st.products.find((x) => x.ProductID === (params.productID || params.ProductID || inner.ProductID)) || st.products[0];
            return wrap(p);
        }
        case "UpdateProductInfo": {
            const e = Object.assign({}, params.saveEntity || params);
            upsert(st.products, e, "ProductID", { ProductNum: 3000 + st.products.length + 1, IsShelf: 2, IsDelete: 2, SaleNum: 0, CreateTime: now19(), ProductImg: "fruit_orange.svg" });
            db.save();
            return { flag: 1, result: e.ProductID, ProductID: e.ProductID };
        }
        case "ProductShelf": {
            const e = params.saveEntity || params;
            const p = st.products.find((x) => x.ProductID === (e.ProductID || params.productID || params.ProductID));
            if (p) p.IsShelf = Number(e.IsShelf != null ? e.IsShelf : params.IsShelf) || 1;
            db.save();
            return { flag: 1, message: "操作成功" };
        }
        case "DeleteProductInfo": {
            const id = params.productID || params.ProductID || inner.ProductID;
            const p = st.products.find((x) => x.ProductID === id);
            if (p) p.IsDelete = 1;
            db.save();
            return { flag: 1, message: "删除成功" };
        }
        case "GetPlatformActivityProductList": return wrap(st.products.filter((p) => p.IsDelete !== 1));
        case "GetShopSetInfo": return wrap(st.shopset);
        case "UpdateShopSet": {
            const e = params.saveEntity || params;
            st.shopset = Object.assign({}, st.shopset, e);
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetMarketingEmailInfo": return wrap(st.marketingEmails.email);
        case "UpdateEmailInfo": { st.marketingEmails.email = Object.assign({}, st.marketingEmails.email, params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetMarketingPaySloganInfo": return wrap(st.marketingEmails.slogan);
        case "UpdatePaySloganInfo": { st.marketingEmails.slogan = Object.assign({}, st.marketingEmails.slogan, params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetMarketingSearchEngineInfo": return wrap(st.marketingEmails.search);
        case "UpdateSearchEngineInfo": { st.marketingEmails.search = Object.assign({}, st.marketingEmails.search, params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetMarketingSocailMediaInfo": return wrap(st.marketingEmails.social);
        case "UpdateSocailMediaInfo": { st.marketingEmails.social = Object.assign({}, st.marketingEmails.social, params.saveEntity || params); db.save(); return { flag: 1, message: "保存成功" }; }
        case "GetDicCrossOrder": {
            const o = st.orders.find((x) => x.OrderManageID === (params.orderManageID || params.OrderManageID || inner.OrderManageID)) || st.orders[0] || {};
            return wrap({
                BasicOrderInfo: {
                    OrderID: o.OrderManageID || uuid(), OrderNum: o.OrderNum || "CB2026122400001", BuyerName: o.BuyerName || "Emily Johnson",
                    OrderStatus: o.OrderStatus || 2, TotalPrice: o.TotalPrice || 25.9, OrderTime: o.OrderTime || now19(),
                    ResendInfo: J({ CompanyName: "DHL", TrackingNo: "DHL8823410987", SendTime: "2026-12-23 09:30:00", Status: "运输中" }),
                    ContactBuyer: J({
                        Chinese: "您好，关于您的订单，我们已安排加急处理，预计3-5个工作日送达，请耐心等待。",
                        English: "Hello, your order has been prioritized and will be delivered within 3-5 business days.",
                        Options: [
                            { Chinese: "您好，已收到您的留言，我们会尽快为您处理，请耐心等待。", English: "Hello, we have received your message and will handle it as soon as possible. Please wait patiently." },
                            { Chinese: "非常抱歉给您带来不便，我们已为您安排优先处理，预计3-5个工作日送达。", English: "We apologize for the inconvenience. Your order has been prioritized and will arrive within 3-5 business days." },
                            { Chinese: "您好，关于您反馈的问题，我们已与仓库核实，稍后将同步处理结果给您。", English: "Hello, we have verified the issue with our warehouse and will update you with the result shortly." },
                            { Chinese: "感谢您的理解与支持，如有其他问题欢迎随时联系我们。", English: "Thank you for your understanding and support. Feel free to contact us if you have any other questions." }
                        ]
                    }),
                    Dispute: J({ DisputeType: "仅退款", DisputeReason: "商品与描述不符，尺码偏小，申请部分退款", DisputePrice: "10.00", RefundAmount: 10, BuyerReplay: "买家确认收到处理方案，同意部分退款并继续保留订单。" }),
                    OrderDetail: [{ ProductTitle: o.ProductTitle || CS_PRODUCTS[0].ProductTitle, Num: 1, Price: 25.9 }]
                },
                CrossStoreOrderInfo: { OrderManageID: o.OrderManageID || uuid(), HandleInfo: J({ ApplyType: "同意", ApplyReason: "与买家协商一致，同意部分退款", ReplayContent: "", Disbute: J({ ApplyType: "同意", ApplyReason: "与买家协商一致，同意部分退款，退款金额10美元" }) }) }
            });
        }
        case "GetFeedbackView": {
            return wrap({
                BasicFeedbackEntity: { FeedbackID: uuid(), FeedbackTitle: "商品包装破损，希望加强包装", OptionA: "感谢您的反馈，我们会加强包装", OptionB: "非常抱歉，为您补发赠品一份", OptionC: "已记录，后续改进包装方式", FeedbackContent: "收到商品时外箱有挤压变形，内部商品完好，建议加强外包装防护。" },
                FeedBackEntity: null
            });
        }
        case "GetFeedbackInfo": {
            const b = { BasicFeedbackEntity: { FeedbackID: uuid(), FeedbackTitle: "商品包装破损，希望加强包装", OptionA: "感谢您的反馈，我们会加强包装", OptionB: "非常抱歉，为您补发赠品一份", OptionC: "已记录，后续改进包装方式", FeedbackContent: "收到商品时外箱有挤压变形，内部商品完好，建议加强外包装防护。" }, FeedBackEntity: null };
            return wrap(b);
        }
        case "UpdateFeedbackInfo": return { flag: 1, message: "回复成功" };
        case "UpdateOrderInfo": {
            const e = Object.assign({}, params.saveEntity || params);
            const o = st.orders.find((x) => x.OrderManageID === (e.OrderManageID || params.OrderManageID));
            if (o) Object.assign(o, e, { OrderStatus: e.OrderStatus != null ? Number(e.OrderStatus) : o.OrderStatus });
            db.save();
            return { flag: 1, message: "操作成功" };
        }
        default: return null;
    }
}

/* ================================================================== */
/* Logistics extra                                                     */
/* ================================================================== */
function lgExtraState(st) {
    if (!st.deliver) {
        st.deliver = {
            BasicDeliverOrderEntity: (() => { const PICK_ROWS = [{ ShelfCode: "A-01-02", ProductName: "赣南脐橙 5斤装", Specification: "5斤装", Num: 2, TotalNum: 2 }, { ShelfCode: "B-03-01", ProductName: "烟台红富士苹果 8斤装", Specification: "8斤装", Num: 1, TotalNum: 1 }, { ShelfCode: "C-02-05", ProductName: "海南金煌芒 5斤装", Specification: "5斤装", Num: 1, TotalNum: 1 }]; return {
                DeliverOrderID: uuid(), OrderNum: "202612240001", Buyer: "王晓燕",
                OrderTime: "2026-12-23 10:12:33", PayTime: "2026-12-23 10:13:05",
                ShipWay: "在线支付", ReceivdMessage: "收件人：李国强，电话139****3391，地址：山东省济南市历下区经十路17923号",
                SendMessage: "寄件人：果园直发·优选旗舰店，电话138****1024，地址：江苏省南京市栖霞区文苑路9号",
                FreightInfo: J({ ChargeType: 1, Weight: 2.5, VolumeWeight: 1.8, FirstWeight: 1, FirstFee: 10, ContinueWeight: 0.5, ContinueFee: 2, Freight: 18, TotalFee: 18 }),
                LocationMapData: J([
                    { ShelfCode: "A-01-02", LocationName: "A区1排2号货位", ProductName: "赣南脐橙 5斤装", Num: 2 },
                    { ShelfCode: "B-03-01", LocationName: "B区3排1号货位", ProductName: "烟台红富士苹果 8斤装", Num: 1 },
                    { ShelfCode: "C-02-05", LocationName: "C区2排5号货位", ProductName: "海南金煌芒 5斤装", Num: 1 }
                ]),
                PickList: J({ PickJobNum: "PK20261224001", PickJobTime: "2026-12-24 10:00:00", WareHouseNum: "WH-NJ-01", Picker: "张师傅",
                    PickingList: PICK_ROWS, PickList: PICK_ROWS }),
                CheckInfo: J([{ ItemName: "商品外观是否完好", Result: "是" }, { ItemName: "数量是否一致", Result: "是" }, { ItemName: "是否影响二次销售", Result: "是" }])
            }; })(),
            LogisticsDeliverEntity: null
        };
    }
    if (st.stock && st.stock.reverseView && st.stock.reverseView.BasicOrder) {
        try {
            const ci = JSON.parse(st.stock.reverseView.BasicOrder.CheckInfo || "[]");
            if (ci.length && ci[0].CheckItem !== undefined) {
                st.stock.reverseView.BasicOrder.CheckInfo = J(ci.map((x) => ({ ItemName: x.CheckItem, Result: x.CheckResult })));
            }
        } catch (e) { }
    }
    if (!st.stock) {
        st.stock = {
            BasicStockEntity: {
                StockWarrant: J([
                    { ProductName: "赣南脐橙 5斤装", Specification: "5斤装/箱", UnitName: "箱", Price: 29.9, Cnt: 60, TotalNum: 1794 },
                    { ProductName: "烟台红富士苹果 8斤装", Specification: "8斤装/箱", UnitName: "箱", Price: 39.9, Cnt: 45, TotalNum: 1795.5 },
                    { ProductName: "海南金煌芒 5斤装", Specification: "5斤装/箱", UnitName: "箱", Price: 34.8, Cnt: 30, TotalNum: 1044 }
                ]),
                WarrantTotal: 4633.5, ScanData: "2026-12-24", Supplier: "南京栖霞农产品合作社", StockTime: "2026-12-24 09:00:00"
            },
            StudentStockEntity: null,
            package: { Package: "纸箱,气泡袋,胶带,冰袋,泡沫纸箱" },
            translateInfo: { TransportRouteOption: "陆运,空运,陆运-空运,同城配送", TransMode: "陆运", TransRout: "南京-济南" },
            reverseView: { BasicOrder: { OrderPrice: "39.90", ShipWay: "顺丰速运", ReceivdMessage: "收件人：李国强，电话139****3391，地址：山东省济南市历下区经十路17923号", SendMessage: "寄件人：果园直发·优选旗舰店，电话138****1024，地址：江苏省南京市栖霞区文苑路9号", GoodsInfo: "烟台红富士苹果 8斤装 ×1", CheckInfo: J([{ ItemName: "商品是否完好", Result: "是" }, { ItemName: "是否符合退货要求", Result: "是" }, { ItemName: "赠品是否齐全", Result: "否" }]), ImageUrl: "taskmain/shipin.jpg" }, ReverseEntity: { ReverseID: uuid(), IsMatchReturn: "是", ApplyWay: "", HandlerWay: "", HanlderInfo: "" } },
            waring: { WarningID: uuid(), WarningGoodID: uuid(), GoodsNum: 20, PromotionWay: "", GoodStatus: "", PresellDay: 0, ExpectedDay: 5, GoodsName: "赣南脐橙 5斤装", StockNum: 8, WarningNum: 20 },
            couriers: [
                { CourierID: uuid(), Courier: "张师傅", ResponsibleArea: "栖霞区", CourierStatus: "在线", Phone: "138****1024" },
                { CourierID: uuid(), Courier: "李师傅", ResponsibleArea: "玄武区", CourierStatus: "在线", Phone: "139****3391" },
                { CourierID: uuid(), Courier: "王师傅", ResponsibleArea: "鼓楼区", CourierStatus: "休息", Phone: "137****7752" }
            ],
            collectSort: ["揽收", "分拣", "包装", "称重", "贴单", "装车", "运输", "到达", "派送", "签收"]
        };
    }
    return st;
}
function lgExtra(method, params, db) {
    const st = lgExtraState(store(db, "logistics:" + expId(params), () => {
        try { const M = require("./modules"); if (M.lgSeed) return M.lgSeed(db); } catch (e) { }
        return { pickups: [], translatePlans: [] };
    }));
    const inner = params.seachEntity || params.searchEntity || params.saveEntity || params;
    switch (method) {
        case "GetDicDeliver": return wrap(st.deliver);
        case "UpdateDeliverInfo": {
            const e = params.saveEntity || params;
            if (e.DeliverInfo) st.deliver.LogisticsDeliverEntity = Object.assign({}, st.deliver.LogisticsDeliverEntity || {}, { DeliverInfo: typeof e.DeliverInfo === "string" ? e.DeliverInfo : J(e.DeliverInfo) });
            if (e.PickList) st.deliver.LogisticsDeliverEntity = Object.assign({}, st.deliver.LogisticsDeliverEntity || {}, { PickList: typeof e.PickList === "string" ? e.PickList : J(e.PickList) });
            if (e.FreightInfo) st.deliver.LogisticsDeliverEntity = Object.assign({}, st.deliver.LogisticsDeliverEntity || {}, { FreightInfo: typeof e.FreightInfo === "string" ? e.FreightInfo : J(e.FreightInfo) });
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetStockInfo": return wrap(st.stock);
        case "UpdateStock": {
            const e = params.saveEntity || params;
            st.stock.StudentStockEntity = Object.assign({ StockManageID: uuid(), IsStock: "是", NotStock: "", ScanTool: "", DetailInfo: "" }, e);
            db.save();
            return { flag: 1, message: "提交成功" };
        }
        case "GetDeliverInfo": return wrap(st.stock.package);
        case "UpdateDeliverInfoPackage": {
            st.stock.package.Package = (params.saveEntity || params).Package || st.stock.package.Package;
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetTranslatePlanInfo": {
            const t = (st.translatePlans || []).find((x) => x.PickUpID === (params.pickUpID || params.PickUpID || params.expressCode || "")) || null;
            const info = Object.assign({}, st.stock.translateInfo);
            if (t) { info.TransportRouteOption = st.stock.translateInfo.TransportRouteOption; info.TransMode = t.ShipType || info.TransMode; info.TransRout = (t.StartAddress || "南京") + "-" + (t.ReceiveAddress || "济南"); info.ExpressCode = t.ExpressCode; }
            return wrap(info);
        }
        case "UpdateTranslatePlanInfo": {
            const e = params.saveEntity || params;
            const t = (st.translatePlans || []).find((x) => x.PickUpID === (e.PickUpID || params.PickUpID));
            if (t) { Object.assign(t, e, { ShipType: e.TransMode || t.ShipType, DeliveryTime: t.DeliveryTime || now19() }); }
            db.save();
            return { flag: 1, message: "路径规划成功" };
        }
        case "GetPickUpPickUpCourierList": {
            const p = (st.pickups || []).find((x) => x.PickUpID === (params.pickUpID || params.PickUpID)) || null;
            return wrap({ CourierList: st.stock.couriers, PickUpEntity: p });
        }
        case "GetReverseViewInfo": {
            const id = params.reverseID || params.ReverseID || params.orderID || inner.ReverseID;
            const rv = Object.assign({}, st.stock.reverseView, { ReverseEntity: Object.assign({}, st.stock.reverseView.ReverseEntity, { ReverseID: id || st.stock.reverseView.ReverseEntity.ReverseID }) });
            return wrap(rv);
        }
        case "UpdateReverseInfo": {
            const e = params.saveEntity || params;
            st.stock.reverseView.ReverseEntity = Object.assign({}, st.stock.reverseView.ReverseEntity, e, { ReverseID: st.stock.reverseView.ReverseEntity.ReverseID || uuid() });
            db.save();
            return { flag: 1, message: "处理成功" };
        }
        case "GetWaringInfo": {
            const id = params.warningGoodID || params.WarningGoodID || inner.WarningGoodID;
            return wrap(Object.assign({}, st.stock.waring, id ? { WarningGoodID: id, WarningID: uuid() } : {}));
        }
        case "UpdateWaringInfo": {
            const e = params.saveEntity || params;
            st.stock.waring = Object.assign({}, st.stock.waring, e, { WarningID: st.stock.waring.WarningID || uuid() });
            db.save();
            return { flag: 1, message: "处理成功" };
        }
        case "GetCollectDistributeInfo": {
            const names = (((params.basicData || {}).CollectionInfo || "").split(",").filter(Boolean));
            const list = (st.stock.collectSort || names).slice(0, 10);
            while (list.length < 10 && names[list.length]) list.push(names[list.length]);
            const arr = list.map((name, i) => ({ sortNum: i + 1, sortName: name }));
            return wrap({ ExpressSort: J(arr) });
        }
        case "UpdateCollectDistributeInfo": {
            const e = params.saveEntity || params;
            if (e.ExpressSort) st.stock.collectSort = (typeof e.ExpressSort === "string" ? JSON.parse(e.ExpressSort) : e.ExpressSort).map((x) => x.sortName);
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        default: return null;
    }
}

/* ================================================================== */
/* Live broadcast (livebroadcast prefix) extra                         */
/* ================================================================== */
function lbcExtra(method, params, db) {
    switch (method) {
        case "GetLiveDesignList": return wrap([
            { LiveDesignID: uuid(), DesignTitle: "开场欢迎话术设计", DesignContent: "各位家人晚上好，欢迎来到直播间！", Duration: "00:30", Sort: 1 },
            { LiveDesignID: uuid(), DesignTitle: "产品卖点讲解设计", DesignContent: "介绍产地、口感、规格与价格优势。", Duration: "05:00", Sort: 2 },
            { LiveDesignID: uuid(), DesignTitle: "互动抽奖环节设计", DesignContent: "整点抽奖，关注+评论参与。", Duration: "03:00", Sort: 3 }
        ]);
        case "GetLiveOperation": {
            const d = { OrderList: [{ OrderID: uuid(), OrderNum: "LV202612240001", ProductTitle: "赣南脐橙 5斤装", Num: 2, Price: 29.9, TotalPrice: 59.8, BuyerName: "王晓燕", OrderStatus: 2 }], AnalysisInfo: [], FansList: [{ CoupleInfo: "[]", BarrageTypeInfo: "[]", CloudWordInfo: "[]", ProductNeedInfo: "[]" }] };
            return wrap(d);
        }
        default: return null;
    }
}

const EXTRA_METHODS = new Set([
    "GetBasicMarketingList", "GetCreativeProductList", "GetCreativeFundProductList", "GetCreativeCrowdFund", "UpdateCreativeCrowdFundInfo",
    "GetCreativeCyclePurchase", "UpdateCreativeCyclePurchaseInfo", "GetCreativeGroup", "GetCreativeGroupInfo", "UpdateCreativeGroupInfo",
    "GetCreativePreSale", "UpdateCreativePreSaleInfo", "GetCreativeInnovationType", "GetHeadlineInfo", "UpdateHeadlineInfo",
    "GetRuralLivePromotionInfo", "GetWaitMaketingProduct", "GetOrderSaleAterInfo", "UpdateTweetsInfo", "GetTweetsInfo",
    "GetProductList", "GetProductInfo", "UpdateProductInfo", "ProductShelf", "DeleteProductInfo", "GetPlatformActivityProductList",
    "GetShopSetInfo", "UpdateShopSet", "GetMarketingEmailInfo", "UpdateEmailInfo", "GetMarketingPaySloganInfo", "UpdatePaySloganInfo",
    "GetMarketingSearchEngineInfo", "UpdateSearchEngineInfo", "GetMarketingSocailMediaInfo", "UpdateSocailMediaInfo",
    "GetDicCrossOrder", "GetFeedbackView", "GetFeedbackInfo", "UpdateFeedbackInfo", "UpdateOrderInfo",
    "GetDicDeliver", "UpdateDeliverInfo", "GetStockInfo", "UpdateStock", "GetDeliverInfo", "GetTranslatePlanInfo", "UpdateTranslatePlanInfo",
    "GetPickUpPickUpCourierList", "GetReverseViewInfo", "UpdateReverseInfo", "GetWaringInfo", "UpdateWaringInfo",
    "GetCollectDistributeInfo", "UpdateCollectDistributeInfo", "GetLiveDesignList", "GetLiveOperation"
]);

function handle(method, params, db, prefix) {
    const p = (prefix || "").toLowerCase();
    let r = null;
    if (p === "ruralcommerce") r = rcExtra(method, params, db);
    else if (p === "crossstore") r = csExtra(method, params, db);
    else if (p === "logistics") r = lgExtra(method, params, db);
    else if (p === "livebroadcast" || p === "lb") r = lbcExtra(method, params, db);
    else if (p === "base" && method === "GetExamTime") r = wrap({ ExperimentTime: "2026-12-24 00:00:00 ~ 2026-12-31 23:59:59", ExamTime: "2026-12-24 00:00:00 ~ 2026-12-31 23:59:59" });
    if (r !== null) return r;
    return M3.handle(method, params, db, p);
}

module.exports = { handle, isHandled: (m) => EXTRA_METHODS.has(m) || M3.isHandled(m) };
