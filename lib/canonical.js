/**
 * Exact original-site payloads recorded from the reference AllPassDCSC site.
 * Used as the canonical seed for read-only student reference data and default
 * task content so the standalone site reproduces original content 1:1.
 */
const fs = require("fs");
const path = require("path");

const RECORD_FILE = path.join(__dirname, "..", "seed", "api_recordings.json");
let cache = null;
function records() {
    if (cache) return cache;
    cache = {};
    try {
        if (fs.existsSync(RECORD_FILE)) cache = JSON.parse(fs.readFileSync(RECORD_FILE, "utf8"));
    } catch (e) { console.warn("[canonical] load failed:", e.message); }
    return cache;
}
function unwrap(v) {
    if (typeof v === "string") {
        try { v = JSON.parse(v); } catch (e) { return v; }
        if (typeof v === "string") { try { v = JSON.parse(v); } catch (e) { return v; } }
    }
    if (v && typeof v === "object" && Object.prototype.hasOwnProperty.call(v, "Data")) return v.Data;
    return v;
}
function pick(methodPrefix, predicate) {
    const recs = records();
    const key = Object.keys(recs).find((k) => k.startsWith(methodPrefix) && (!predicate || predicate(k)));
    if (!key) return null;
    return unwrap(recs[key]);
}
const P = {
    get commodityDescription() { return pick("/api/commoditysescribe/GetCommodityDescription?"); },
    get softWorkBasicData() {
        const v = pick("/api/softmarket/GetSoftWorkBasicData?");
        return Array.isArray(v) ? v[0] : v;
    },
    get basicOnlinePromotionInfo() {
        const v = pick("/api/onlinepromotion/GetBasicOnlinePromotionInfo?");
        return v && v.Table ? { basic: v.Table[0], combo: v.Table1 && v.Table1[0] } : null;
    },
    get onlinePlanInfo() {
        const v = pick("/api/onlinepromotion/GetOnlinePlanInfo?");
        return v && v.Table1 ? { table: v.Table || [], units: v.Table1 } : null;
    },
    get onlinePlanSetUpBasicInfo() {
        const v = pick("/api/onlinepromotion/GetOnlinePlanSetUpBasicInfo?");
        return Array.isArray(v) ? v[0] : v;
    },
    get crossstoreProductList() { return pick("/api/crossstore/GetProductList?"); }
};
module.exports = P;
