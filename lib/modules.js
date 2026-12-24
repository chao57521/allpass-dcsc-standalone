/**
 * Skill-module data layer: supplies realistic per-experiment business data for
 * the original student pages whose upstream APIs returned empty results, and
 * handles the corresponding save / edit / delete / shelf operations so that
 * operations performed in the pages persist and are visible after reload.
 */
const { uuid } = require("./db");
const M2 = require("./modules2");

const now19 = () => new Date().toISOString().slice(0, 19).replace("T", " ");
const J = (v) => JSON.stringify(v);

const STORE_VER = "v4:";
function store(db, key, factory) {
    db.data.moduleData = db.data.moduleData || {};
    const k = STORE_VER + key;
    if (!(k in db.data.moduleData)) {
        db.data.moduleData[k] = factory();
        db.save();
    }
    return db.data.moduleData[k];
}
function expId(params) {
    const inner = params.saveEntity || params.seachEntity || params.searchEntity || {};
    return String(params.experimentID || params.ExperimentID || inner.ExperimentID || inner.experimentID || "default");
}
function wrap(data) {
    return { AccessToken: null, RefreshToken: null, Data: data === undefined ? null : data };
}
function list(value) {
    if (Array.isArray(value)) return value;
    if (value && Array.isArray(value.Items)) return value.Items;
    return [];
}
function spec(rows) {
    // rows: [[name, price, stock], ...] -> specification JSON text expected by rural pages
    return JSON.stringify([{
        specName: "规格",
        parameters: rows.map((r) => ({ name: r[0], price: String(r[1]), inventory: String(r[2] || 100) }))
    }]);
}

/* ------------------------------------------------------------------ */
/* Rural commerce (农产品电商运营)                                      */
/* ------------------------------------------------------------------ */
const RC_PRODUCTS = [
    { ProductTitle: "赣南脐橙 新鲜现摘 5斤装 甜橙赣南产区直发", CateGory: 1, SubCateGory: 2, ProductClassfyName: "时令水果", ProductSubClassfyName: "柑橘橙柚", img: "fruit_orange.svg", prices: [["5斤装", 29.9, 200], ["10斤装", 54.9, 150]], SaleNum: 326 },
    { ProductTitle: "烟台红富士苹果 脆甜多汁 8斤装 当季新鲜水果", CateGory: 1, SubCateGory: 5, ProductClassfyName: "时令水果", ProductSubClassfyName: "苹果梨", img: "fruit_apple.svg", prices: [["8斤装", 39.9, 180], ["12斤装", 56.8, 120]], SaleNum: 274 },
    { ProductTitle: "海南金煌芒 树上熟 5斤装 香甜细腻 产地直供", CateGory: 1, SubCateGory: 1, ProductClassfyName: "时令水果", ProductSubClassfyName: "热带水果", img: "fruit_mango.svg", prices: [["5斤装", 34.8, 150], ["9斤装", 59.9, 90]], SaleNum: 198 },
    { ProductTitle: "陕西徐香猕猴桃 绿心奇异果 24枚 新鲜采摘", CateGory: 1, SubCateGory: 3, ProductClassfyName: "时令水果", ProductSubClassfyName: "浆果猕猴桃", img: "fruit_kiwi.svg", prices: [["24枚", 32.5, 160], ["36枚", 46.9, 110]], SaleNum: 143 },
    { ProductTitle: "新疆库尔勒香梨 酥脆多汁 5斤装 产地直发", CateGory: 1, SubCateGory: 5, ProductClassfyName: "时令水果", ProductSubClassfyName: "苹果梨", img: "fruit_pear.svg", prices: [["5斤装", 33.9, 140], ["10斤装", 62.9, 80]], SaleNum: 97 },
    { ProductTitle: "福建平和红心蜜柚 2枚装 果肉红润 清甜爽口", CateGory: 1, SubCateGory: 2, ProductClassfyName: "精品礼盒", ProductSubClassfyName: "水果礼盒", img: "fruit_pomelo.svg", prices: [["2枚装", 36.8, 130], ["4枚礼盒", 68.0, 60]], SaleNum: 210 }
];

function rcSeed(db) {
    const products = RC_PRODUCTS.map((p, i) => ({
        ProductID: uuid(),
        ProductNum: 1001 + i,
        ProductTitle: p.ProductTitle,
        ProductImg: p.img,
        CateGory: p.CateGory,
        SubCateGory: p.SubCateGory,
        ProductClassfyName: p.ProductClassfyName,
        ProductSubClassfyName: p.ProductSubClassfyName,
        Specification: spec(p.prices),
        Price: p.prices[0][1],
        SaleNum: p.SaleNum,
        IsShelf: i === 0 ? 2 : 1,
        IsDelete: 2,
        CreateTime: now19()
    }));
    const cid1 = uuid(), cid2 = uuid();
    const categories = [
        { ProductClassfyID: cid1, ProductClassfyName: "时令水果", ClassfyName: "时令水果", Sort: 1, productSubClassfiys: [
            { ProductSubClassfyID: uuid(), ProductClassfyID: cid1, SubClassfyName: "柑橘橙柚" },
            { ProductSubClassfyID: uuid(), ProductClassfyID: cid1, SubClassfyName: "苹果梨" },
            { ProductSubClassfyID: uuid(), ProductClassfyID: cid1, SubClassfyName: "热带水果" },
            { ProductSubClassfyID: uuid(), ProductClassfyID: cid1, SubClassfyName: "浆果猕猴桃" }
        ] },
        { ProductClassfyID: cid2, ProductClassfyName: "精品礼盒", ClassfyName: "精品礼盒", Sort: 2, productSubClassfiys: [
            { ProductSubClassfyID: uuid(), ProductClassfyID: cid2, SubClassfyName: "水果礼盒" },
            { ProductSubClassfyID: uuid(), ProductClassfyID: cid2, SubClassfyName: "企业团购" }
        ] }
    ];
    const mkOrder = (prod, num, iso, oid, addr, receiver, send) => ({
        OrderID: uuid(), OrderCode: "20261224" + String(oid).padStart(4, "0"),
        ProductID: prod.ProductID, ProductTitle: prod.ProductTitle, ProductImg: prod.ProductImg,
        Specification: prod.Specification, OrderNum: num, Price: prod.Price, TotalPrice: Number((prod.Price * num).toFixed(2)),
        DeliveryTime: oid % 2 === 0 ? 2 : 1, ReceiveAddress: addr, ReceiveUser: receiver, ReceivePhone: "138****" + (1024 + oid * 137 % 9000),
        IsSend: send, OrderStatus: send === 1 ? 2 : 1, OrderTime: iso
    });
    const orders = [
        mkOrder(products[1], 2, "2026-12-20 10:12:33", 1, "江苏省南京市栖霞区文苑路9号", "王晓燕", 1),
        mkOrder(products[0], 1, "2026-12-21 14:05:08", 2, "山东省济南市历下区经十路17923号", "李国强", 2),
        mkOrder(products[2], 2, "2026-12-22 09:40:21", 3, "广东省广州市天河区中山大道西55号", "陈思远", 1),
        mkOrder(products[4], 3, "2026-12-23 16:22:47", 4, "陕西省西安市雁塔区长安南路563号", "赵雅琪", 2),
        mkOrder(products[5], 1, "2026-12-23 19:08:15", 5, "福建省福州市鼓楼区五四路282号", "林志明", 2)
    ];
    const aterSales = [
        { OrderAfterSaleID: uuid(), OrderID: orders[2].OrderID, ProductID: products[2].ProductID, ProductTitle: products[2].ProductTitle, ProductImg: products[2].ProductImg, Specification: products[2].Specification, OrderNum: 1,
            AterSaleStatus: 1, ApplyReason: "收到商品有2个芒果表皮破损，申请换货", AfterSaleMessage: "", ApplyTime: "2026-12-23 09:12:00" },
        { OrderAfterSaleID: uuid(), OrderID: orders[0].OrderID, ProductID: products[1].ProductID, ProductTitle: products[1].ProductTitle, ProductImg: products[1].ProductImg, Specification: products[1].Specification, OrderNum: 1,
            AterSaleStatus: 2, ApplyReason: "苹果个头偏小，与描述不符，申请退货退款", AfterSaleMessage: "已与买家协商，补偿优惠券5元并补发1斤", ApplyTime: "2026-12-22 15:31:00" }
    ];
    return {
        shop: {
            ShopID: uuid(), ShopType: "2,21", ShopName: "果园直发·优选旗舰店",
            Introduction: "专注产地直发的新鲜水果，现摘现发，坏果包赔，48小时内发货，冷链直达。",
            MainCategory: "1", BusinessLicense: "", ProductionLicense: "",
            Logo: '["shop_logo.svg"]', BackGroudImg: '["shop_banner.svg"]',
            ExperimentID: "", TaskDataID: ""
        },
        products, categories, orders, aterSales,
        datacenter: { DataCenterID: uuid(), BrowsRate: 68.5, PayRate: 38.6, PayPrice: 15680.5, RetureRate: 2.1, PlatformRate: 5.0 },
        livePromotions: [
            { LivePromotionID: uuid(), LiveTitle: "赣南脐橙产地溯源直播", Anchor: "橙小妹", LiveBeginDate: "2026-12-20 19:00:00", LiveEndDate: "2026-12-20 21:00:00", LookNum: 3860, SaleNum: 168, Status: 2 },
            { LivePromotionID: uuid(), LiveTitle: "平安夜水果礼盒专场", Anchor: "果小二", LiveBeginDate: "2026-12-24 20:00:00", LiveEndDate: "2026-12-24 22:00:00", LookNum: 0, SaleNum: 0, Status: 1 }
        ],
        selection: {
            SelectionID: uuid(), Category: "水果", PriceAnalysis: "25元以下,25-35元,35-50元",
            TimeAnalysis: "11月至次年1月", Temperature: "0-8℃冷藏", Storagetime: "冷藏7天，常温3天",
            HotSearchAnalysis: "近30天脐橙搜索热度持续上升，产地直发词条热度较高", Dimension: "供应价格,销售时间,常温储存,耐储存",
            SelectionResult: "赣南脐橙 5斤装",
            SelectionName: "赣南脐橙产地直发专题", SelectionTitle: "赣南脐橙 · 现摘现发",
            SelectionImg: "shop_banner.svg", SelectionDesc: "精选赣南核心产区脐橙，现摘现发，坏果包赔。",
            ProductIDs: products.slice(0, 3).map((p) => p.ProductID).join(","),
            IsShelf: 1, Sort: 1
        },
        decoration: {
            DecorationID: uuid(),
            Logo: J({ ImgUrl: "shop_logo.svg", Width: 200, Height: 60 }),
            BackGroudImg: J({ ImgUrl: "shop_banner.svg", Width: 1200, Height: 200 }),
            HeadComponent: "1,2",
            VideoCoverUrl: "shop_banner.svg",
            VideoUrl: "shop_banner.svg",
            Notice: "新店开业！全场满99减10，产地直发，坏果包赔，48小时内发货。",
            CouponInfo: J({ CouponTitle: "店铺满99减10优惠券", CouponMoney: 10, CouponCondition: 99 }),
            ShopPosterInfo: J([{ ImgUrl: "shop_banner.svg", Width: 1200, Height: 400, Title: "赣南脐橙产地直发" }]),
            ProductPosterInfo: J([{ ImgUrl: "fruit_orange.svg", Width: 750, Height: 400, Title: "现摘现发 新鲜脐橙" }]),
            AtivePosterInfo: J([{ ImgUrl: "fruit_apple.svg", Width: 750, Height: 400, Title: "满99减10 限时优惠" }]),
            ProductID: products[0].ProductID,
            HotProduct: 1,
            Promise: 1,
            ModuleName: 1,
            IndustryName: "农产品电商",
            DecorationInfo: J({ head: "店铺封面", module: "商品推荐" })
        },
        marketing: {
            blog: { BlogID: "", BlogContent: "<p>【果园直发】赣南脐橙新鲜上市！现摘现发，甜度14度以上，5斤装仅需29.9元，点击店铺首页即可下单，坏果包赔。</p>", BlogImg: "[]" },
            red: { CoverImg: "[]", RedTitle: "脐橙自由！产地直发太香了", RedContent: "今年第一批赣南脐橙到货啦，果皮薄、汁水足，切开满满果香。", RedTopic: "[]" },
            tokit: { CoverUrl: "", VideoUrl: "", TokitTitle: "一颗脐橙的产地之旅", TokitTopic: "[]" },
            wechat: {
                WechatContent: "<h3 style=\"text-align:center;\">赣南脐橙新季上市</h3><p>今年第一批赣南脐橙已经采摘上市啦！果园现摘现发，从枝头到餐桌只需48小时，果皮薄、汁水足，甜度普遍达到14度以上。</p><p>5斤装仅需29.9元，10斤装54.9元，下单即享坏果包赔服务。点击公众号菜单栏“立即下单”即可购买，前100名下单还赠送削果器一个。</p><p>这个冬天，让一颗新鲜的脐橙温暖你的味蕾。</p>",
                CoverImg: "shop_banner.svg",
                WechatInfo: "赣南脐橙产地直发，现摘现发，甜度14度以上，5斤装29.9元，坏果包赔，欢迎点击菜单栏下单。",
                WechatKeyWords: "赣南脐橙,现摘现发,产地直发"
            }
        }
    };
}
function rcStore(db, params) {
    const st = store(db, "ruralcommerce:" + expId(params), () => rcSeed(db));
    if (!st.categories || !st.products || !st.shop || !st.marketing || !st.marketing.wechat) {
        const seed = rcSeed(db);
        Object.keys(seed).forEach((k) => {
            if (st[k] == null || (Array.isArray(st[k]) && st[k].length === 0)) st[k] = seed[k];
        });
        if (!st.marketing || !st.marketing.wechat) st.marketing = seed.marketing;
        db.save();
    }
    return st;
}

function rcHandle(method, params, db) {
    const st = rcStore(db, params);
    switch (method) {
        case "GetShopInfo": return wrap(st.shop);
        case "UpdateShopInfo": {
            const e = params.saveEntity || params;
            st.shop = Object.assign({}, st.shop, e);
            if (!st.shop.ShopID || st.shop.ShopID === "00000000-0000-0000-0000-000000000000") st.shop.ShopID = uuid();
            db.save();
            return { flag: 1, result: st.shop.ShopID, ShopID: st.shop.ShopID };
        }
        case "GetProductList": {
            let rows = st.products.filter((p) => p.IsDelete !== 1);
            const kw = String(params.searchContent || "").trim();
            const type = Number(params.searchType || 0);
            if (kw) {
                if (type === 1 || type === 0) rows = rows.filter((p) => p.ProductTitle.indexOf(kw) >= 0);
                else if (type === 2) rows = rows.filter((p) => p.ProductClassfyName.indexOf(kw) >= 0 || p.ProductSubClassfyName.indexOf(kw) >= 0);
                else rows = rows.filter((p) => (p.ProductClassfyName + p.ProductSubClassfyName).indexOf(kw) >= 0);
            }
            return wrap(rows.slice().sort((a, b) => (b.SaleNum || 0) - (a.SaleNum || 0)));
        }
        case "GetProductInfo": {
            const p = st.products.find((x) => x.ProductID === (params.productID || params.ProductID));
            return wrap(p || {});
        }
        case "UpdateProductInfo": {
            const e = Object.assign({}, params.saveEntity || params);
            if (!e.ProductImg) e.ProductImg = "fruit_orange.svg";
            if (e.CateGory != null) e.CateGory = Number(e.CateGory);
            if (e.SubCateGory != null) e.SubCateGory = Number(e.SubCateGory);
            const idx = st.products.findIndex((x) => x.ProductID === e.ProductID);
            if (idx >= 0) {
                st.products[idx] = Object.assign({}, st.products[idx], e);
                if (!st.products[idx].IsShelf) st.products[idx].IsShelf = 1;
                if (!st.products[idx].IsDelete) st.products[idx].IsDelete = 2;
            } else {
                const np = Object.assign({ ProductNum: 1000 + st.products.length + 1, SaleNum: 0, IsShelf: 2, IsDelete: 2, CreateTime: now19() }, e);
                np.ProductID = e.ProductID || uuid();
                if (!np.Specification) np.Specification = spec([["默认规格", 19.9, 100]]);
                if (!np.Price) { try { np.Price = Number(JSON.parse(np.Specification)[0].parameters[0].price); } catch (err) { np.Price = 19.9; } }
                st.products.unshift(np);
                e.ProductID = np.ProductID;
                if (db.data.moduleData) { /* keep reference */ }
            }
            db.save();
            return { flag: 1, result: e.ProductID, message: "保存成功" };
        }
        case "ProductShelf": {
            const ids = String(params.productIDs || params.ProductIDs || "").split(",").filter(Boolean);
            st.products.forEach((p) => { if (ids.indexOf(p.ProductID) >= 0) p.IsShelf = Number(params.isShelf || params.IsShelf || 1); });
            db.save();
            return { flag: 1, message: "操作成功" };
        }
        case "DeleteProductInfo": {
            const ids = String(params.productIDs || params.ProductIDs || "").split(",").filter(Boolean);
            st.products.forEach((p) => { if (ids.indexOf(p.ProductID) >= 0) p.IsDelete = 1; });
            db.save();
            return { flag: 1, message: "操作成功" };
        }
        case "GetProductClassfiyList": return wrap(st.categories);
        case "UpdateClassfiyInfo": {
            const e = params.saveEntity || params;
            if (!e.ProductClassfyID || e.ProductClassfyID === "") {
                const c = { ProductClassfyID: uuid(), ClassfyName: e.ClassfyName, ProductClassfyName: e.ClassfyName, productSubClassfiys: [], Sort: st.categories.length + 1 };
                st.categories.push(c);
                e.ProductClassfyID = c.ProductClassfyID;
            } else {
                const c = st.categories.find((x) => x.ProductClassfyID === e.ProductClassfyID);
                if (c) { c.ClassfyName = e.ClassfyName; c.ProductClassfyName = e.ClassfyName; }
                else st.categories.push({ ProductClassfyID: e.ProductClassfyID, ClassfyName: e.ClassfyName, ProductClassfyName: e.ClassfyName, productSubClassfiys: [] });
            }
            db.save();
            return { flag: 1, result: e.ProductClassfyID };
        }
        case "UpdateSubClassfiyInfo": {
            const e = params.saveEntity || params;
            const pid = e.ProductClassfyID || e.productClassfyID;
            const c = st.categories.find((x) => x.ProductClassfyID === pid);
            if (c) {
                c.productSubClassfiys = c.productSubClassfiys || [];
                if (e.ProductSubClassfyID) {
                    const s = c.productSubClassfiys.find((x) => x.ProductSubClassfyID === e.ProductSubClassfyID);
                    if (s) s.SubClassfyName = e.SubClassfyName;
                } else {
                    const id = uuid();
                    c.productSubClassfiys.push({ ProductSubClassfyID: id, ProductClassfyID: pid, SubClassfyName: e.SubClassfyName });
                    e.ProductSubClassfyID = id;
                }
                db.save();
            }
            return { flag: 1, result: e.ProductSubClassfyID || "" };
        }
        case "DeleteClassfiy": {
            const ids = String(params.productClassfyIDs || params.ProductClassfyID || params.ids || "").split(",").filter(Boolean);
            st.categories = st.categories.filter((c) => ids.indexOf(c.ProductClassfyID) < 0);
            db.save();
            return { flag: 1 };
        }
        case "DeleteSubClassfiyInfo": {
            const id = params.productSubClassfyID || params.ProductSubClassfyID;
            st.categories.forEach((c) => { c.productSubClassfiys = (c.productSubClassfiys || []).filter((s) => s.ProductSubClassfyID !== id); });
            db.save();
            return { flag: 1 };
        }
        case "ClassfiyMove": {
            const id = params.productClassfyID || params.ProductClassfyID;
            const type = Number(params.moveType || params.type || 1);
            const i = st.categories.findIndex((c) => c.ProductClassfyID === id);
            const j = type === 1 ? i - 1 : i + 1;
            if (i >= 0 && j >= 0 && j < st.categories.length) {
                const t = st.categories[i]; st.categories[i] = st.categories[j]; st.categories[j] = t;
                db.save();
            }
            return { flag: 1 };
        }
        case "GetOrderList": return wrap(st.orders);
        case "UpdateOrderInfo": {
            const e = params.saveEntity || params;
            const o = st.orders.find((x) => x.OrderID === (e.OrderID || params.OrderID));
            if (o) {
                if (e.IsSend != null) o.IsSend = Number(e.IsSend);
                if (e.ExpressCompany) o.ExpressCompany = e.ExpressCompany;
                if (e.ExpressCode) o.ExpressCode = e.ExpressCode;
                if (e.SendTime) o.SendTime = e.SendTime;
                if (e.OrderStatus != null) o.OrderStatus = Number(e.OrderStatus);
            }
            db.save();
            return { flag: 1, message: "操作成功" };
        }
        case "GetOrderSaleAfterList": return wrap(st.aterSales);
        case "UpdateSaleAfterInfo": {
            const e = params.saveEntity || params;
            const a = st.aterSales.find((x) => x.OrderAfterSaleID === e.OrderAfterSaleID);
            if (a) Object.assign(a, e, { AterSaleStatus: e.AterSaleStatus != null ? Number(e.AterSaleStatus) : 3 });
            db.save();
            return { flag: 1, message: "处理成功" };
        }
        case "GetDataCenterInfo": return wrap(st.datacenter);
        case "UpdateDataCenterInfo": {
            const e = params.saveEntity || params;
            st.datacenter = Object.assign({}, st.datacenter, e, { DataCenterID: st.datacenter.DataCenterID || uuid() });
            db.save();
            return { flag: 1, DataCenterID: st.datacenter.DataCenterID };
        }
        case "GetLivePromotionList": return wrap(st.livePromotions);
        case "UpdateLivePromotionInfo": {
            const e = params.saveEntity || params;
            const i = st.livePromotions.findIndex((x) => x.LivePromotionID === e.LivePromotionID);
            if (i >= 0) Object.assign(st.livePromotions[i], e);
            else st.livePromotions.unshift(Object.assign({ LivePromotionID: uuid(), Status: 1, LookNum: 0, SaleNum: 0 }, e));
            db.save();
            return { flag: 1, result: e.LivePromotionID || st.livePromotions[0].LivePromotionID };
        }
        case "GetDecorationProduct": {
            const rows = st.products.filter((p) => p.IsDelete === 2);
            return wrap({ Table: rows, Table1: [] });
        }
        case "GetShopDecorationInfo": return wrap(st.decoration || {});
        case "UpdateDecorationInfo": {
            const e = params.saveEntity || params;
            st.decoration = Object.assign({}, st.decoration || {}, e, { DecorationID: (st.decoration && st.decoration.DecorationID) || uuid() });
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "GetSelectionInfo": return wrap(st.selection || {});
        case "GetMaketingProduct": {
            const se = params.seachEntity || params.searchEntity || params;
            const bid = se.basicMarketingID || params.basicMarketingID || params.BasicMarketingID;
            const rows = st.coupons || (st.coupons = []);
            let m = rows.find((x) => x.BasicMarketingID === bid);
            if (!m) {
                const t = Number(se.marketType || params.marketType || params.MarketType || 1) || 1;
                m = rows.find((x) => Number(x.MarketType) === t);
                if (!m) {
                    m = { BasicMarketingID: uuid(), CouponType: 0, MarketType: t,
                        MarketInfo: JSON.stringify({ CouponTitle: "店铺满99减10优惠券", CouponMoney: 10, CouponNum: 500, CouponCondition: 99, BeginDate: "2026-12-20", EndDate: "2026-12-31",
                            FullreduceInfo: JSON.stringify([{ fullNum: 99, reduceNum: 10 }, { fullNum: 199, reduceNum: 25 }]),
                            LimitInfo: JSON.stringify([]), ProductIDs: st.products.map((p) => p.ProductID).join(",") }) };
                    rows.push(m);
                }
            }
            let ids = [];
            try { ids = String((JSON.parse(m.MarketInfo || "{}") || {}).ProductIDs || "").split(",").filter(Boolean); } catch (e) { ids = []; }
            return wrap({ Table: [m], Table1: st.products.filter((p) => ids.indexOf(p.ProductID) >= 0) });
        }
        case "UpdateMaketingInfo":
        case "DelMaketingInfo":
        case "DelMaketing": {
            const e = params.saveEntity || params;
            if (method === "DelMaketing") {
                const id = params.basicMarketingID || params.BasicMarketingID || e.BasicMarketingID;
                st.coupons = (st.coupons || []).filter((x) => x.BasicMarketingID !== id);
                db.save();
                return { flag: 1, message: "删除成功" };
            }
            e.MarketInfo = typeof e.MarketInfo === "string" ? e.MarketInfo : JSON.stringify(e.MarketInfo || {});
            const rows = st.coupons || (st.coupons = []);
            if (e.BasicMarketingID && e.BasicMarketingID !== "00000000-0000-0000-0000-000000000000") {
                const i = rows.findIndex((x) => x.BasicMarketingID === e.BasicMarketingID);
                if (i >= 0) rows[i] = Object.assign({}, rows[i], e);
                else rows.unshift(e);
            } else {
                e.BasicMarketingID = uuid();
                rows.unshift(e);
            }
            st.marketing["mk" + Number(e.MarketType || 1)] = e;
            db.save();
            return { flag: 1, result: e.BasicMarketingID, BasicMarketingID: e.BasicMarketingID };
        }
        case "GetBlogInfo": return wrap(st.marketing.blog);
        case "UpdateBlogInfo": { st.marketing.blog = Object.assign({}, st.marketing.blog, params.saveEntity || params); db.save(); return { flag: 1 }; }
        case "GetRedBookInfo": return wrap(st.marketing.red);
        case "UpdateRedBookInfo": { st.marketing.red = Object.assign({}, st.marketing.red, params.saveEntity || params); db.save(); return { flag: 1 }; }
        case "GetTokitInfo": return wrap(st.marketing.tokit);
        case "UpdateTokitInfo": { st.marketing.tokit = Object.assign({}, st.marketing.tokit, params.saveEntity || params); db.save(); return { flag: 1 }; }
        case "GetWechatInfo": return wrap(st.marketing.wechat);
        case "UpdateWechatInfo": { st.marketing.wechat = Object.assign({}, st.marketing.wechat, params.saveEntity || params); db.save(); return { flag: 1 }; }
        case "GetOrderProductInfo": {
            const o = st.orders.find((x) => x.OrderID === (params.orderID || params.OrderID)) || st.orders[0];
            return wrap({ OrderInfo: o, ProductInfo: st.products.find((p) => p.ProductID === o.ProductID) || {}, ExpressList: [] });
        }
        default: return null;
    }
}

/* ------------------------------------------------------------------ */
/* Cross-border (跨境店铺运营)                                          */
/* ------------------------------------------------------------------ */
function csSeed() {
    return {
        platformActivities: [
            { PlatformActivityID: uuid(), ActivityName: 1, ActivityNameText: "品牌闪购活动", ActivityTime: "11.10-11.20", ProductIDs: "p1,p2,p3", ProductNum: 3, ActivityStatus: 1, RuleInfo: "报名商品享平台首页闪购资源位，限时折扣不低于8折" },
            { PlatformActivityID: uuid(), ActivityName: 2, ActivityNameText: "黑色星期五大促", ActivityTime: "11.18-11.30", ProductIDs: "p4,p5", ProductNum: 2, ActivityStatus: 2, RuleInfo: "跨店满$50减$10，平台补贴流量" },
            { PlatformActivityID: uuid(), ActivityName: 3, ActivityNameText: "团购活动", ActivityTime: "11.1-11.30", ProductIDs: "p6", ProductNum: 1, ActivityStatus: 1, RuleInfo: "2人成团享团购价，成团后48小时内发货" }
        ],
        shopActivities: [
            { ShopActivityID: uuid(), ActivityName: "店铺满减活动", DataTime: "2026-12-01~2026-12-31", RuleInfo: "满$35减$5，满$70减$12", ProductNum: 6 },
            { ShopActivityID: uuid(), ActivityName: "限时折扣活动", DataTime: "2026-12-20~2026-12-25", RuleInfo: "指定商品8.5折", ProductNum: 4 },
            { ShopActivityID: uuid(), ActivityName: "新客首单立减", DataTime: "长期有效", RuleInfo: "新用户首单立减$3", ProductNum: 5 }
        ]
    };
}
function csHandle(method, params, db) {
    const st = store(db, "crossstore:" + expId(params), csSeed);
    if (!st.platformActivities || !st.platformActivities.length || !st.shopActivities || !st.shopActivities.length) {
        const seed = csSeed();
        if (!st.platformActivities || !st.platformActivities.length) st.platformActivities = seed.platformActivities;
        if (!st.shopActivities || !st.shopActivities.length) st.shopActivities = seed.shopActivities;
        db.save();
    }
    switch (method) {
        case "GetPlatformActivityList": return wrap(st.platformActivities);
        case "UpdatePlatformActivityInfo": {
            const e = params.saveEntity || params;
            const i = st.platformActivities.findIndex((x) => x.PlatformActivityID === e.PlatformActivityID);
            if (i >= 0) Object.assign(st.platformActivities[i], e);
            else st.platformActivities.unshift(Object.assign({ PlatformActivityID: uuid(), ProductNum: 1, ActivityStatus: 1 }, e));
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "DelPlatformActivity": {
            const id = params.platformActivityID || params.PlatformActivityID || params.id;
            st.platformActivities = st.platformActivities.filter((x) => x.PlatformActivityID !== id);
            db.save();
            return { flag: 1 };
        }
        case "GetShopActivityList": return wrap(st.shopActivities);
        case "UpdateShopActivityInfo": {
            const e = params.saveEntity || params;
            const i = st.shopActivities.findIndex((x) => x.ShopActivityID === e.ShopActivityID);
            if (i >= 0) Object.assign(st.shopActivities[i], e);
            else st.shopActivities.unshift(Object.assign({ ShopActivityID: uuid(), ProductNum: 2 }, e));
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "DelShopActivity": {
            const id = params.shopActivityID || params.ShopActivityID || params.id;
            st.shopActivities = st.shopActivities.filter((x) => x.ShopActivityID !== id);
            db.save();
            return { flag: 1 };
        }
        default: return null;
    }
}

/* ------------------------------------------------------------------ */
/* Live sales (直播销售)                                                */
/* ------------------------------------------------------------------ */
function lbSeed() {
    return {
        marketingPlan: [
            { MarketingPlanID: uuid(), MarketingType: 1, MarketingName: "直播间专属优惠券", Amount: 10, ConditionType: 2, ConditionValue: 99, PeriodValidityStartDate: "2026-12-20", PeriodValidityEndDate: "2026-12-31", IsShow: 1, UseRange: "直播间全部商品" },
            { MarketingPlanID: uuid(), MarketingType: 2, MarketingName: "整点抽奖", FiveRedPackeCount: 10, TenRedPackeCount: 6, FifteenRedPackeCount: 4, TwentyRedPackeCount: 2, IsShow: 0 },
            { MarketingPlanID: uuid(), MarketingType: 3, MarketingName: "秒杀专场", Amount: 19.9, ConditionType: 2, ConditionValue: 2, IsShow: 1, SkuNames: "赣南脐橙5斤装" }
        ],
        productExpPlan: [
            { ProductExpPlanID: uuid(), ExpType: 1, ExpContent: "欢迎来到直播间，今天给大家带来产地直发的赣南脐橙，现摘现发，甜度可达14度以上。" },
            { ProductExpPlanID: uuid(), ExpType: 2, ExpContent: "收到货后如有坏果，请在24小时内拍照联系客服，我们承诺坏果包赔，无需退回。" },
            { ProductExpPlanID: uuid(), ExpType: 3, ExpContent: "切开一个橙子现场试吃，展示果肉饱满多汁、果皮薄、果香浓郁。" }
        ]
    };
}
function lbHandle(method, params, db) {
    const st = store(db, "lb:" + expId(params), lbSeed);
    if (!st.marketingPlan || !st.marketingPlan.length || !st.productExpPlan || !st.productExpPlan.length) {
        const seed = lbSeed();
        if (!st.marketingPlan || !st.marketingPlan.length) st.marketingPlan = seed.marketingPlan;
        if (!st.productExpPlan || !st.productExpPlan.length) st.productExpPlan = seed.productExpPlan;
        db.save();
    }
    switch (method) {
        case "GetMarketingPlan": return wrap(st.marketingPlan);
        case "SaveMarketingPlan": {
            const e = params.saveMarketingPlanEntity || params.saveEntity || params;
            const i = st.marketingPlan.findIndex((x) => Number(x.MarketingType) === Number(e.MarketingType || params.MarketingType));
            const patch = Object.assign({ IsShow: 1, MarketingPlanID: i >= 0 ? st.marketingPlan[i].MarketingPlanID : uuid() }, e);
            if (i >= 0) Object.assign(st.marketingPlan[i], patch);
            else st.marketingPlan.push(patch);
            db.save();
            return { flag: 1, message: "保存成功" };
        }
        case "ChooseMarketingPlan": {
            const t = Number(params.MarketingType || (params.chooseMarketingPlanEntity || {}).MarketingType);
            st.marketingPlan.forEach((x) => { if (Number(x.MarketingType) === t) x.IsShow = st.marketingPlan.some((y) => Number(y.MarketingType) === t && y.IsShow === 1) ? x.IsShow : 1; });
            db.save();
            return { flag: 1 };
        }
        case "GetProductExpPlan": return wrap(st.productExpPlan);
        case "SaveProductExpPlan":
        case "AddProductExpPlan": {
            const e = params.saveEntity || params;
            const arr = e.productExpPlanEntities || [e];
            arr.forEach((p) => {
                const i = st.productExpPlan.findIndex((x) => Number(x.ExpType) === Number(p.ExpType));
                if (i >= 0) st.productExpPlan[i] = Object.assign({}, st.productExpPlan[i], p);
                else st.productExpPlan.push(Object.assign({ ProductExpPlanID: uuid() }, p));
            });
            db.save();
            return { flag: 1, message: "保存成功", ProductExpPlanID: uuid() };
        }
        case "RemoveProductExpPlan": {
            const t = Number(params.ExpType || (params.saveEntity || {}).ExpType);
            st.productExpPlan = st.productExpPlan.filter((x) => Number(x.ExpType) !== t);
            db.save();
            return { flag: 1 };
        }
        case "MoveProductExpPlan": return { flag: 1 };
        case "GetOpenPlanInfoOne": {
            if (!st.openPlanOne) {
                st.openPlanOne = [
                    { BasicOpenPlanID: uuid(), ChooseBasicOpenPlanID: "", OptionContent: "各位家人晚上好，欢迎来到直播间！我是主播小橙，今天给大家带来产地直发的赣南脐橙。", Title: "欢迎语" },
                    { BasicOpenPlanID: uuid(), ChooseBasicOpenPlanID: "", OptionContent: "先给大家介绍一下今天的直播流程：开场福利、产品讲解、整点抽奖、限时秒杀。", Title: "直播流程介绍" },
                    { BasicOpenPlanID: uuid(), ChooseBasicOpenPlanID: "", OptionContent: "还没有点关注的家人记得点个关注，关注后可以第一时间收到开播提醒。", Title: "求关注" }
                ];
                db.save();
            }
            const arr = st.openPlanOne;
            arr.forEach((x) => { if (!x.ChooseBasicOpenPlanID) x.ChooseBasicOpenPlanID = x.BasicOpenPlanID; });
            return wrap(arr);
        }
        default: return null;
    }
}

/* ------------------------------------------------------------------ */
/* Logistics (电子商务物流)                                             */
/* ------------------------------------------------------------------ */
function lgSeed() {
    const pick = [
        { PickUpID: uuid(), ExpressCode: "SF1388256910", AppointmentTime: "2026-12-24 09:00:00", SendAddress: "南京市栖霞区文苑路9号菜鸟驿站", SendUser: "王晓燕", SendPhone: "138****1024", PickUpWay: "驿站自寄", Deliveryman: "张师傅", Weight: "2.5kg", Status: 1 },
        { PickUpID: uuid(), ExpressCode: "YT8823451092", AppointmentTime: "2026-12-24 10:30:00", SendAddress: "南京市玄武区珠江路88号", SendUser: "李国强", SendPhone: "139****3391", PickUpWay: "上门取件", Deliveryman: "", Weight: "1.2kg", Status: 1 },
        { PickUpID: uuid(), ExpressCode: "JD5590231187", AppointmentTime: "2026-12-24 13:00:00", SendAddress: "南京市鼓楼区中央路201号", SendUser: "陈思远", SendPhone: "137****7752", PickUpWay: "上门取件", Deliveryman: "", Weight: "3.0kg", Status: 1 }
    ];
    const trans = [
        { PickUpID: uuid(), ExpressCode: "SF1388256910", ShipType: "干线运输", ReceiveAddress: "济南市历下区经十路17923号", ReceiveUser: "李国强", ReceivePhone: "139****3391", DeliveryTime: "", StartAddress: "南京转运中心", Priority: "普通", Weight: "2.5kg", Volume: "0.02m³" },
        { PickUpID: uuid(), ExpressCode: "YT8823451092", ShipType: "支线运输", ReceiveAddress: "广州市天河区中山大道西55号", ReceiveUser: "陈思远", ReceivePhone: "137****7752", DeliveryTime: "", StartAddress: "南京分拨中心", Priority: "加急", Weight: "1.2kg", Volume: "0.01m³" },
        { PickUpID: uuid(), ExpressCode: "JD5590231187", ShipType: "同城配送", ReceiveAddress: "南京市玄武区长江路100号", ReceiveUser: "赵雅琪", ReceivePhone: "136****8820", DeliveryTime: "", StartAddress: "南京栖霞仓", Priority: "普通", Weight: "3.0kg", Volume: "0.03m³" }
    ];
    return { pickups: pick, translatePlans: trans };
}
function lgHandle(method, params, db) {
    const st = store(db, "logistics:" + expId(params), lgSeed);
    if (!st.pickups || !st.pickups.length || !st.translatePlans || !st.translatePlans.length) {
        const seed = lgSeed(db);
        st.pickups = seed.pickups; st.translatePlans = seed.translatePlans;
        db.save();
    }
    switch (method) {
        case "GetLogisticPlickUpList": return wrap(st.pickups);
        case "UpdatePickUpInfo": {
            const e = params.saveEntity || params;
            const p = st.pickups.find((x) => x.PickUpID === (e.PickUpID || params.PickUpID || params.pickUpID));
            if (p) Object.assign(p, e, { Deliveryman: e.Deliveryman || e.deliveryman || p.Deliveryman });
            db.save();
            return { flag: 1, message: "分配成功" };
        }
        case "GetTranslatePlanList": return wrap(st.translatePlans);
        case "UpdateTranslatePlanInfo": {
            const e = params.saveEntity || params;
            const t = st.translatePlans.find((x) => x.PickUpID === (e.PickUpID || params.PickUpID));
            if (t) {
                Object.assign(t, e);
                if (!t.DeliveryTime) t.DeliveryTime = now19();
            }
            db.save();
            return { flag: 1, message: "路径规划成功" };
        }
        default: return null;
    }
}

const RC_METHODS = ["GetShopInfo", "UpdateShopInfo", "GetProductList", "GetProductInfo", "UpdateProductInfo", "ProductShelf", "DeleteProductInfo",
    "GetProductClassfiyList", "UpdateClassfiyInfo", "UpdateSubClassfiyInfo", "DeleteClassfiy", "DeleteSubClassfiyInfo", "ClassfiyMove",
    "GetOrderList", "UpdateOrderInfo", "GetOrderSaleAfterList", "UpdateSaleAfterInfo", "GetDataCenterInfo", "UpdateDataCenterInfo",
    "GetLivePromotionList", "UpdateLivePromotionInfo", "GetDecorationProduct", "GetShopDecorationInfo", "UpdateDecorationInfo", "GetSelectionInfo", "GetMaketingProduct", "UpdateMaketingInfo", "DelMaketingInfo",
    "GetBlogInfo", "UpdateBlogInfo", "GetRedBookInfo", "UpdateRedBookInfo", "GetTokitInfo", "UpdateTokitInfo", "GetWechatInfo", "UpdateWechatInfo", "GetOrderProductInfo"];
const CS_METHODS = ["GetPlatformActivityList", "UpdatePlatformActivityInfo", "DelPlatformActivity", "GetShopActivityList", "UpdateShopActivityInfo", "DelShopActivity"];
const LB_METHODS = ["GetMarketingPlan", "SaveMarketingPlan", "ChooseMarketingPlan", "GetProductExpPlan", "SaveProductExpPlan", "AddProductExpPlan", "RemoveProductExpPlan", "MoveProductExpPlan", "GetOpenPlanInfoOne"];
const LG_METHODS = ["GetLogisticPlickUpList", "UpdatePickUpInfo", "GetTranslatePlanList", "UpdateTranslatePlanInfo"];

const LBC_METHODS = ["GetLivePerformList", "GetLiveOperation", "GetShieldList", "GetBarrageAnswerList", "GetScenList"];
function lbcHandle(method, params, db) {
    switch (method) {
        case "GetLivePerformList": {
            const st = store(db, "liveperform:" + expId(params), () => {
                const baby0 = { BabyPushID: uuid(), ProductImage: "product1.svg", ProductTitle: "赣南脐橙 5斤装 现摘现发", ProductPrice: "29.9", ProductID: "" };
                const baby1 = { BabyPushID: uuid(), ProductImage: "product2.svg", ProductTitle: "烟台红富士苹果 8斤装", ProductPrice: "39.9", ProductID: "" };
                const baby2 = { BabyPushID: uuid(), ProductImage: "product3.svg", ProductTitle: "海南金煌芒 树上熟 5斤装", ProductPrice: "34.8", ProductID: "" };
                const coupon0 = { CouponsID: uuid(), CouponsName: "店铺满99减10优惠券", CouponsImage: "coupon.svg", UseCondition: "满99元可用", CouponsPrice: "10" };
                const coupon1 = { CouponsID: uuid(), CouponsName: "单品无门槛5元券", CouponsImage: "coupon2.svg", UseCondition: "无门槛", CouponsPrice: "5" };
                const lottery0 = { LotteryPushID: uuid(), LotteryName: "直播间整点抽奖", FiveLottery: "5元券×10", TenLottery: "脐橙1箱", FiftenLottery: "20元券×5", TwentyLottery: "整箱礼盒" };
                const seckill0 = { SeckillID: uuid(), SeckillName: "赣南脐橙 5斤装秒杀", SeckillImage: "seckill.svg", LimitNumber: "100", SeckillPrice: "19.9", ProductID: "" };
                const seckill1 = { SeckillID: uuid(), SeckillName: "红富士苹果 8斤装秒杀", SeckillImage: "seckill2.svg", LimitNumber: "80", SeckillPrice: "29.9", ProductID: "" };
                return {
                    BabyPushList: [baby0, baby1, baby2], CouponsList: [coupon0, coupon1], LotteryPushList: [lottery0], SeckillList: [seckill0, seckill1],
                    PerformList: [
                        { OperateType: 1, OperateStatus: 2, OperateID: baby0.BabyPushID },
                        { OperateType: 2, OperateStatus: 2, OperateID: coupon0.CouponsID },
                        { OperateType: 3, OperateStatus: 1, OperateID: lottery0.LotteryPushID },
                        { OperateType: 4, OperateStatus: 1, OperateID: seckill0.SeckillID }
                    ],
                    BarrageList: [
                        { BarrageID: uuid(), BarrageContent: "欢迎来到#content#直播间，点个关注不迷路~", BarrageTime: "00:00" },
                        { BarrageID: uuid(), BarrageContent: "#content#今天的福利真的太多了！", BarrageTime: "00:05" },
                        { BarrageID: uuid(), BarrageContent: "已关注，坐等#content#上链接！", BarrageTime: "00:10" },
                        { BarrageID: uuid(), BarrageContent: "主播能介绍一下脐橙的甜度吗？", BarrageTime: "00:15" },
                        { BarrageID: uuid(), BarrageContent: "苹果还有货吗？想买两箱送人", BarrageTime: "00:21" }
                    ]
                };
            });
            const hit = (t) => params.livePerformID || params.LivePerformID || expId(params);
            return wrap({
                ErrorInfo: "", BabyPushList: st.BabyPushList, CouponsList: st.CouponsList, LotteryPushList: st.LotteryPushList, SeckillList: st.SeckillList,
                PerformList: st.PerformList, BarrageList: st.BarrageList, LivePerformID: hit()
            });
        }
        case "GetShieldList": {
            const mk = (Classify, words) => ({ Classify, ClassifyCount: words.length, SubBlockWordList: words.map((w) => ({ BlockWordID: uuid(), BlockWords: w })) });
            return wrap([
                mk(1, ["最便宜", "全网最低价", "跳楼价", "亏本清仓"]),
                mk(2, ["加微信", "私聊我", "留联系方式", "加我好友"]),
                mk(3, ["假货", "仿品", "山寨", "盗版"]),
                mk(4, ["刷单", "返现", "好评返现", "互刷"])
            ]);
        }
        case "GetBarrageAnswerList": {
            const st = store(db, "livebarrage:" + expId(params), () => ([
                { BarrageAnswerID: uuid(), FansName: "橙子控", BarrageContent: "脐橙什么时候发货？", AnswerContent: "现货48小时内发货，产地直发哦～", AnswerSetType: 1 },
                { BarrageAnswerID: uuid(), FansName: "果果粉", BarrageContent: "可以便宜点吗？", AnswerContent: "领取店铺优惠券下单更划算～", AnswerSetType: 1 },
                { BarrageAnswerID: uuid(), FansName: "匿名用户", BarrageContent: "加微信聊", AnswerContent: "", AnswerSetType: 2 },
                { BarrageAnswerID: uuid(), FansName: "吃货小王", BarrageContent: "甜度有多少？", AnswerContent: "", AnswerSetType: 0 },
                { BarrageAnswerID: uuid(), FansName: "礼盒采购", BarrageContent: "有礼盒装吗？", AnswerContent: "", AnswerSetType: 0 }
            ]));
            return wrap(st);
        }
        case "GetScenList": {
            const st = store(db, "livescen:" + expId(params), () => ([
                { SceneDealID: uuid(), Scene: "直播间冷场无人互动", MeasureA: "主动提问引导观众互动", MeasureB: "发起抽奖活跃气氛", MeasureC: "抛出限时福利提醒", MeasureD: "展示实物细节特写", DealContent: "主动提问并配合抽奖话术，引导观众在弹幕回复关键词" },
                { SceneDealID: uuid(), Scene: "观众质疑价格偏高", MeasureA: "对比同类商品品质", MeasureB: "强调产地与售后保障", MeasureC: "发放限时优惠券", MeasureD: "展示好评截图", DealContent: "" },
                { SceneDealID: uuid(), Scene: "弹幕出现负面评论", MeasureA: "正面回应并解释", MeasureB: "屏蔽恶意弹幕", MeasureC: "引导好评互动", MeasureD: "转移话题继续讲品", DealContent: "" },
                { SceneDealID: uuid(), Scene: "下单转化率低", MeasureA: "追单话术促单", MeasureB: "限时秒杀制造紧迫感", MeasureC: "展示库存紧张", MeasureD: "发放专属优惠券", DealContent: "" }
            ]));
            return wrap(st);
        }
        case "GetLiveOperation":
            return wrap({ OrderList: [], AnalysisInfo: [],
                FansList: [{ CoupleInfo: "[]", BarrageTypeInfo: "[]", CloudWordInfo: "[]", ProductNeedInfo: "[]" }] });
        default: return null;
    }
}

const OPR_METHODS = [];
function oprHandle(method, params, db) {
    const st = store(db, "onlinepromotion:" + expId(params), () => ({
        keywords: [
            { KeyWordsID: uuid(), KeyWords: "水果礼盒", KeyMatch: 1, PcOffer: 1.2, MbOffer: 1.5, Impressions: 1260, Clicks: 86, Cost: 120.5, Ctr: "6.83%", AvgClickCost: 1.4, Status: 1 },
            { KeyWordsID: uuid(), KeyWords: "赣南脐橙", KeyMatch: 2, PcOffer: 0.9, MbOffer: 1.1, Impressions: 980, Clicks: 74, Cost: 88.2, Ctr: "7.55%", AvgClickCost: 1.19, Status: 1 },
            { KeyWordsID: uuid(), KeyWords: "新鲜水果 现摘现发", KeyMatch: 2, PcOffer: 0.8, MbOffer: 1.0, Impressions: 640, Clicks: 39, Cost: 46.8, Ctr: "6.09%", AvgClickCost: 1.2, Status: 1 }
        ],
        crowds: [
            { SelectedCrowdsID: uuid(), CrowdsName: "近30天店铺访客", CrowdsNum: 3860, CrowdsType: 1, CrowdsDesc: "浏览过店铺或商品的用户" },
            { SelectedCrowdsID: uuid(), CrowdsName: "水果类目兴趣人群", CrowdsNum: 12800, CrowdsType: 2, CrowdsDesc: "近90天搜索或购买过水果的用户" },
            { SelectedCrowdsID: uuid(), CrowdsName: "已加购未下单人群", CrowdsNum: 420, CrowdsType: 3, CrowdsDesc: "将商品加入购物车但未付款的用户" }
        ]
    }));
    switch (method) {
        case "GetPromotionKeyWords": {
            const pageIndex = Math.max(1, parseInt(params.pageIndex || 1, 10) || 1);
            const pageSize = Math.max(1, parseInt(params.pageSize || 10, 10) || 10);
            const items = st.keywords.slice((pageIndex - 1) * pageSize, pageIndex * pageSize);
            return wrap({ dt1: { Items: items, TotalCount: st.keywords.length, TotalPageCount: Math.max(1, Math.ceil(st.keywords.length / pageSize)), CurrentPage: pageIndex, PageSize: pageSize }, dt2: { Items: [] } });
        }
        case "GetBuiltSelectedCrowds":
            return wrap({ Table: st.crowds, Table1: [] });
        default: return null;
    }
}

function handleModule(method, params, db, prefix) {
    const HANDLED = new Set([].concat(RC_METHODS, CS_METHODS, LB_METHODS, LG_METHODS, LBC_METHODS, OPR_METHODS));
    const p = (prefix || "").toLowerCase();
    if (HANDLED.has(method)) {
        let r = null;
        if (p === "ruralcommerce" && RC_METHODS.indexOf(method) >= 0) r = rcHandle(method, params, db);
        else if (p === "crossstore" && CS_METHODS.indexOf(method) >= 0) r = csHandle(method, params, db);
        else if (p === "lb" && LB_METHODS.indexOf(method) >= 0) r = lbHandle(method, params, db);
        else if (p === "logistics" && LG_METHODS.indexOf(method) >= 0) r = lgHandle(method, params, db);
        else if (p === "livebroadcast" && LBC_METHODS.indexOf(method) >= 0) r = lbcHandle(method, params, db);
        else if (p === "onlinepromotion" && OPR_METHODS.indexOf(method) >= 0) r = oprHandle(method, params, db);
        if (r !== null) return r;
    }
    return M2.handle(method, params, db, p);
}

function isHandled(m) {
    return [].concat(RC_METHODS, CS_METHODS, LB_METHODS, LG_METHODS, LBC_METHODS, OPR_METHODS).indexOf(m) >= 0 || M2.isHandled(m);
}
module.exports = { handleModule, isHandled, rcSeed, lgSeed, csSeed };
