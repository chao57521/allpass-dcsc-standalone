/**
 * Skill-module data layer: supplies realistic per-experiment business data for
 * the original student pages whose upstream APIs returned empty results, and
 * handles the corresponding save / edit / delete / shelf operations so that
 * operations performed in the pages persist and are visible after reload.
 */
const { uuid } = require("./db");

const now19 = () => new Date().toISOString().slice(0, 19).replace("T", " ");

function store(db, key, factory) {
    db.data.moduleData = db.data.moduleData || {};
    if (!(key in db.data.moduleData)) {
        db.data.moduleData[key] = factory();
        db.save();
    }
    return db.data.moduleData[key];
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
        selection: null,
        decoration: null,
        marketing: {
            blog: { BlogID: "", BlogContent: "<p>【果园直发】赣南脐橙新鲜上市！现摘现发，甜度14度以上，5斤装仅需29.9元，点击店铺首页即可下单，坏果包赔。</p>", BlogImg: "[]" },
            red: { CoverImg: "[]", RedTitle: "脐橙自由！产地直发太香了", RedContent: "今年第一批赣南脐橙到货啦，果皮薄、汁水足，切开满满果香。", RedTopic: "[]" },
            tokit: { CoverUrl: "", VideoUrl: "", TokitTitle: "一颗脐橙的产地之旅", TokitTopic: "[]" },
            wechat: { WechatContent: "", CoverImg: "", WechatInfo: "", WechatKeyWords: "" }
        }
    };
}
function rcStore(db, params) { return store(db, "ruralcommerce:" + expId(params), () => rcSeed(db)); }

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
            db.data.moduleData["ruralcommerce:" + expId(params)].categories = st.categories.filter((c) => ids.indexOf(c.ProductClassfyID) < 0);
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
        case "GetMaketingProduct": {
            const t = Number(params.marketType || params.MarketType || (params.seachEntity || {}).marketType || 1) || 1;
            const m = st.marketing["mk" + t] || { BasicMarketingID: uuid(), MarketType: t, CouponType: 1,
                MarketInfo: JSON.stringify({ CouponCondition: 99, CouponMoney: 10, CouponNum: 500, CouponTitle: "店铺满99减10优惠券", BeginDate: "2026-12-20", EndDate: "2026-12-31",
                    FullreduceInfo: JSON.stringify([{ FullMoney: 99, ReduceMoney: 10 }, { FullMoney: 199, ReduceMoney: 25 }]),
                    FullreturnInfo: JSON.stringify([{ FullMoney: 99, ReturnMoney: 8 }, { FullMoney: 199, ReturnMoney: 20 }]),
                    LimitBuyInfo: JSON.stringify([{ LimitNum: 2, LimitPrice: 19.9 }]) }) };
            return wrap({ Table: [m], Table1: [] });
        }
        case "UpdateMaketingInfo":
        case "DelMaketingInfo": {
            const e = params.saveEntity || params;
            e.MarketInfo = typeof e.MarketInfo === "string" ? e.MarketInfo : JSON.stringify(e.MarketInfo || {});
            if (!e.BasicMarketingID) e.BasicMarketingID = uuid();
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
            db.data.moduleData["crossstore:" + expId(params)].platformActivities = st.platformActivities.filter((x) => x.PlatformActivityID !== id);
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
            db.data.moduleData["crossstore:" + expId(params)].shopActivities = st.shopActivities.filter((x) => x.ShopActivityID !== id);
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
            db.data.moduleData["lb:" + expId(params)].productExpPlan = st.productExpPlan.filter((x) => Number(x.ExpType) !== t);
            db.save();
            return { flag: 1 };
        }
        case "MoveProductExpPlan": return { flag: 1 };
        case "GetOpenPlanInfoOne": {
            const arr = ((db.data.moduleData["lb:" + expId(params)] || {}).openPlanOne) || [
                { BasicOpenPlanID: uuid(), ChooseBasicOpenPlanID: "", OptionContent: "各位家人晚上好，欢迎来到直播间！我是主播小橙，今天给大家带来产地直发的赣南脐橙。", Title: "欢迎语" },
                { BasicOpenPlanID: uuid(), ChooseBasicOpenPlanID: "", OptionContent: "先给大家介绍一下今天的直播流程：开场福利、产品讲解、整点抽奖、限时秒杀。", Title: "直播流程介绍" },
                { BasicOpenPlanID: uuid(), ChooseBasicOpenPlanID: "", OptionContent: "还没有点关注的家人记得点个关注，关注后可以第一时间收到开播提醒。", Title: "求关注" }
            ];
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
    "GetLivePromotionList", "UpdateLivePromotionInfo", "GetDecorationProduct", "GetMaketingProduct", "UpdateMaketingInfo", "DelMaketingInfo",
    "GetBlogInfo", "UpdateBlogInfo", "GetRedBookInfo", "UpdateRedBookInfo", "GetTokitInfo", "UpdateTokitInfo", "GetWechatInfo", "UpdateWechatInfo", "GetOrderProductInfo"];
const CS_METHODS = ["GetPlatformActivityList", "UpdatePlatformActivityInfo", "DelPlatformActivity", "GetShopActivityList", "UpdateShopActivityInfo", "DelShopActivity"];
const LB_METHODS = ["GetMarketingPlan", "SaveMarketingPlan", "ChooseMarketingPlan", "GetProductExpPlan", "SaveProductExpPlan", "AddProductExpPlan", "RemoveProductExpPlan", "MoveProductExpPlan", "GetOpenPlanInfoOne"];
const LG_METHODS = ["GetLogisticPlickUpList", "UpdatePickUpInfo", "GetTranslatePlanList", "UpdateTranslatePlanInfo"];

const LBC_METHODS = ["GetLivePerformList", "GetLiveOperation"];
function lbcHandle(method, params, db) {
    switch (method) {
        case "GetLivePerformList":
            return wrap({
                ErrorInfo: "", BabyPushList: [], CouponsList: [], LotteryPushList: [], SeckillList: [], PerformList: [],
                BarrageList: [
                    { BarrageID: uuid(), BarrageContent: "欢迎来到#content#直播间，点个关注不迷路~", BarrageTime: "00:00" },
                    { BarrageID: uuid(), BarrageContent: "#content#今天的福利真的太多了！", BarrageTime: "00:05" },
                    { BarrageID: uuid(), BarrageContent: "已关注，坐等#content#上链接！", BarrageTime: "00:10" }
                ]
            });
        case "GetLiveOperation":
            return wrap({ OrderList: [], AnalysisInfo: [],
                FansList: [{ CoupleInfo: "[]", BarrageTypeInfo: "[]", CloudWordInfo: "[]", ProductNeedInfo: "[]" }] });
        default: return null;
    }
}

const OPR_METHODS = ["GetPromotionKeyWords", "GetBuiltSelectedCrowds"];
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
    if (!HANDLED.has(method)) return null;
    const p = (prefix || "").toLowerCase();
    if (p === "ruralcommerce" && RC_METHODS.indexOf(method) >= 0) return rcHandle(method, params, db);
    if (p === "crossstore" && CS_METHODS.indexOf(method) >= 0) return csHandle(method, params, db);
    if (p === "lb" && LB_METHODS.indexOf(method) >= 0) return lbHandle(method, params, db);
    if (p === "logistics" && LG_METHODS.indexOf(method) >= 0) return lgHandle(method, params, db);
    if (p === "livebroadcast" && LBC_METHODS.indexOf(method) >= 0) return lbcHandle(method, params, db);
    if (p === "onlinepromotion" && OPR_METHODS.indexOf(method) >= 0) return oprHandle(method, params, db);
    return null;
}

module.exports = { handleModule, isHandled: (m) => [].concat(RC_METHODS, CS_METHODS, LB_METHODS, LG_METHODS, LBC_METHODS, OPR_METHODS).indexOf(m) >= 0 };
