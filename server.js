/**
 * AllPass DCSC - Standalone Edition
 * Single-port HTTP service with embedded account system, JSON database and full static frontend.
 * Run: node server.js   (PORT env supported, binds 0.0.0.0)
 * Zero external dependencies. No outbound requests.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");
const { Database, uuid, DATA_DIR } = require("./lib/db");
const { handleApi, parseBody, send } = require("./lib/api");

const PORT = Number(process.env.PORT || 8080);
const PUBLIC = path.join(__dirname, "public");
const UPLOADS = path.join(DATA_DIR, "uploads");
const db = new Database();

const MIME = {
    ".html": "text/html; charset=utf-8", ".htm": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8", ".acg": "application/json; charset=utf-8",
    ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif",
    ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff": "font/woff",
    ".woff2": "font/woff2", ".ttf": "font/ttf", ".eot": "application/vnd.ms-fontobject",
    ".zip": "application/zip", ".pdf": "application/pdf", ".mp4": "video/mp4",
    ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".xls": "application/vnd.ms-excel",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ".doc": "application/msword", ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".ppt": "application/vnd.ms-powerpoint", ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
};

const fileIndex = new Map();
function buildIndex() {
    fileIndex.clear();
    (function walk(dir, base) {
        for (const name of fs.readdirSync(dir)) {
            const full = path.join(dir, name);
            const st = fs.statSync(full);
            if (st.isDirectory()) walk(full, (base ? base + "/" : "") + name.toLowerCase());
            else fileIndex.set((base ? base + "/" : "") + name.toLowerCase(), full);
        }
    })(PUBLIC, "");
}
buildIndex();

const baseConfig = JSON.parse(fs.readFileSync(path.join(PUBLIC, "ap_scripts/config/acbb_basicconfig.acg"), "utf8"));
function buildConfig(req) {
    const host = req.headers.host || `127.0.0.1:${PORT}`;
    const idx = host.lastIndexOf(":");
    const hostname = idx > 0 && !host.endsWith("]") ? host.slice(0, idx) : host;
    const port = idx > 0 && !host.endsWith("]") ? host.slice(idx + 1) : "";
    const cfg = JSON.parse(JSON.stringify(baseConfig));
    cfg.front_IP = host;
    cfg.file_IP = host;
    cfg.webapi_IP = host;
    cfg.filebase_Url = "/";
    for (const p of Object.values(cfg.platform)) {
        if ("ip" in p) p.ip = hostname;
        if ("port" in p) p.port = port;
    }
    cfg.copyright.logo = "../Img/Common/logo.png";
    return Buffer.from(JSON.stringify(cfg, null, 2), "utf8");
}

function safeRel(urlPath) {
    let rel = decodeURIComponent(urlPath.split("?")[0]);
    rel = rel.replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/^\//, "");
    if (rel.toLowerCase().startsWith("allpassdcsc/")) rel = rel.slice("allpassdcsc/".length);
    if (rel.includes("..")) return null;
    return rel.toLowerCase();
}

function serveFile(req, res, rel, extraDirs = []) {
    if (!rel) return false;
    let full = fileIndex.get(rel);
    if (!full) {
        for (const dir of extraDirs) {
            const candidate = path.join(dir, rel);
            if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) { full = candidate; break; }
            // Uploads are stored at the root of UPLOADS, while the client previews them via /image/<name>
            if (rel.startsWith("image/")) {
                const flat = path.join(dir, rel.slice("image/".length));
                if (fs.existsSync(flat) && fs.statSync(flat).isFile()) { full = flat; break; }
            }
        }
    }
    if (!full) return false;
    const ext = path.extname(full).toLowerCase();
    let body = fs.readFileSync(full);
    if (ext === ".acg" && rel.endsWith("acbb_basicconfig.acg")) body = buildConfig(req);
    res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-cache",
        "Access-Control-Allow-Origin": "*"
    });
    res.end(req.method === "HEAD" ? undefined : body);
    return true;
}

function parseMultipart(raw, contentType) {
    const match = /boundary=(?:"([^"]+)"|([^;\s]+))/.exec(contentType || "");
    if (!match) return null;
    const boundary = Buffer.from("--" + (match[1] || match[2]));
    const parts = [];
    let start = raw.indexOf(boundary);
    while (start >= 0) {
        const next = raw.indexOf(boundary, start + boundary.length);
        if (next < 0) break;
        const chunk = raw.slice(start + boundary.length, next);
        const headEnd = chunk.indexOf(Buffer.from("\r\n\r\n"));
        if (headEnd > 0) {
            const head = chunk.slice(0, headEnd).toString("utf8");
            let body = chunk.slice(headEnd + 4);
            if (body.slice(-2).toString() === "\r\n") body = body.slice(0, -2);
            const name = /name="([^"]+)"/.exec(head);
            const file = /filename="([^"]+)"/.exec(head);
            parts.push({ name: name ? name[1] : "", filename: file ? file[1] : "", body });
        }
        start = next;
    }
    return parts;
}

async function handleUpload(req, res) {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    await new Promise((r) => req.on("end", r));
    const raw = Buffer.concat(chunks);
    const ctype = String(req.headers["content-type"] || "");
    let filename = "upload.bin";
    let content = raw;
    const parts = ctype.includes("multipart/form-data") ? parseMultipart(raw, ctype) : null;
    if (parts) {
        const filePart = parts.find((p) => p.filename);
        if (filePart) { filename = path.basename(filePart.filename); content = filePart.body; }
    } else {
        const u = new URL(req.url, "http://localhost");
        filename = path.basename(u.searchParams.get("fileName") || "upload.bin");
    }
    const stored = uuid().replace(/-/g, "") + "_" + filename.replace(/[^\w.\-\u4e00-\u9fa5]/g, "_");
    fs.mkdirSync(UPLOADS, { recursive: true });
    fs.writeFileSync(path.join(UPLOADS, stored), content);
    const response = {
        FileName: stored,
        OriginalName: filename,
        FileSize: content.length,
        PreviewPath: "/image/" + stored,
        FilePath: "/image/" + stored,
        status: true
    };
    const body = JSON.stringify(JSON.stringify(response));
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
    res.end(body);
}

async function handle(req, res) {
    if (req.method === "OPTIONS") {
        res.writeHead(204, {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,PATCH,OPTIONS",
            "Access-Control-Allow-Headers": "*"
        });
        return res.end();
    }
    const u = new URL(req.url, "http://localhost");
    const p = u.pathname.toLowerCase();

    if (p === "/" || p === "/index.html") {
        res.writeHead(302, { Location: "/AllPassDCSC/login.html" });
        return res.end();
    }
    if (p.startsWith("/api/")) return handleApi(req, res, u, db);
    if (p.includes("uploadservice") || p.includes("/uploadfile")) return handleUpload(req, res);

    if (p.includes("downloadservice") || p.startsWith("/downloadfile/")) {
        const name = path.basename(u.searchParams.get("fileName") || p.split("/").pop() || "");
        const file = path.join(UPLOADS, name);
        if (name && fs.existsSync(file)) {
            res.writeHead(200, { "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename="${encodeURIComponent(name)}"` });
            return res.end(fs.readFileSync(file));
        }
        return send(res, { message: "file not found" }, "", 404);
    }

    const rel = safeRel(u.pathname);
    if (rel === "ap_scripts/config/acbb_wcf.acg") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        return res.end("{}");
    }
    if (serveFile(req, res, rel, [UPLOADS])) return;
    if (rel.startsWith("allpassdcsc/")) {
        const stripped = rel.slice("allpassdcsc/".length);
        if (serveFile(req, res, stripped, [UPLOADS])) return;
    }

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found: " + u.pathname);
}

http.createServer(handle).listen(PORT, "0.0.0.0", () => {
    console.log(`[standalone] listening on http://0.0.0.0:${PORT}/AllPassDCSC/login.html`);
    console.log(`[standalone] database: ${path.join(DATA_DIR, "db.json")}`);
});
