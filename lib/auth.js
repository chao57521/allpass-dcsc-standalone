/**
 * Local authentication: AES decryption (compatible with frontend CryptoJS),
 * SVG captcha, HMAC-signed bearer tokens.
 */
const crypto = require("crypto");

const AES_KEY = Buffer.from("12345678900000001234567890000000", "utf8");
const AES_IV = Buffer.from("1234567890000000", "utf8");
const TOKEN_SECRET = crypto.createHash("sha256").update("allpass-dcsc-standalone-secret-v1").digest();

function decryptAes(hex) {
    if (typeof hex !== "string" || !/^[0-9a-fA-F]+$/.test(hex)) return String(hex == null ? "" : hex);
    try {
        const decipher = crypto.createDecipheriv("aes-256-cbc", AES_KEY, AES_IV);
        return Buffer.concat([decipher.update(Buffer.from(hex, "hex")), decipher.final()]).toString("utf8");
    } catch (e) {
        return hex;
    }
}

function signToken(payload) {
    const body = Buffer.from(JSON.stringify(Object.assign({}, payload, {
        exp: Date.now() + 7 * 24 * 3600 * 1000
    })), "utf8").toString("base64url");
    const sig = crypto.createHmac("sha256", TOKEN_SECRET).update(body).digest("base64url");
    return body + "." + sig;
}

function verifyToken(token) {
    if (typeof token !== "string" || !token.includes(".")) return null;
    const [body, sig] = token.split(".");
    const expected = crypto.createHmac("sha256", TOKEN_SECRET).update(body).digest("base64url");
    if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    try {
        const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
        if (payload.exp && payload.exp < Date.now()) return null;
        return payload;
    } catch (e) {
        return null;
    }
}

function getToken(req) {
    const auth = String(req.headers.authorization || "");
    if (auth.toLowerCase().startsWith("bearer ")) return verifyToken(auth.slice(7).trim());
    return null;
}

const captchas = new Map();

function createCaptcha() {
    const key = crypto.randomUUID();
    const code = String(Math.floor(1000 + Math.random() * 9000));
    captchas.set(key, { code, expires: Date.now() + 5 * 60 * 1000 });
    // prune expired entries
    for (const [k, v] of captchas) {
        if (v.expires < Date.now()) captchas.delete(k);
    }
    const colors = ["#2b5b84", "#3f7c54", "#8a4b3c", "#5d4a8a"];
    let lines = "";
    for (let i = 0; i < 5; i++) {
        const x1 = Math.floor(Math.random() * 30);
        const y1 = Math.floor(Math.random() * 45);
        const x2 = 80 + Math.floor(Math.random() * 40);
        const y2 = Math.floor(Math.random() * 45);
        lines += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${colors[i % colors.length]}" stroke-opacity="0.35" stroke-width="1"/>`;
    }
    let chars = "";
    for (let i = 0; i < 4; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const y = 28 + Math.floor(Math.random() * 8);
        const rot = Math.floor(Math.random() * 24) - 12;
        chars += `<text x="${12 + i * 22}" y="${y}" font-family="Arial,sans-serif" font-size="24" font-weight="bold" fill="${color}" transform="rotate(${rot} ${12 + i * 22} ${y})">${code[i]}</text>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="45" viewBox="0 0 110 45"><rect width="110" height="45" fill="#f4f7fa"/>${lines}${chars}</svg>`;
    return {
        ImageKey: key,
        ImageBase: "data:image/svg+xml;base64," + Buffer.from(svg, "utf8").toString("base64")
    };
}

function checkCaptcha(key, value) {
    const item = captchas.get(key);
    if (!item) return -2; // expired
    captchas.delete(key);
    if (item.expires < Date.now()) return -2;
    const code = decryptAes(value).trim().toUpperCase();
    if (code !== item.code) return -3; // wrong
    return 1;
}

module.exports = { decryptAes, signToken, verifyToken, getToken, createCaptcha, checkCaptcha };
