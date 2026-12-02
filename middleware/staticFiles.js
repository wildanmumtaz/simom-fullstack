// middleware/staticFiles.js — serve aset statis dari public/ (anti path traversal).
import { readFile, stat } from "node:fs/promises";
import { join, normalize, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_ROOT = normalize(join(__dirname, "..", "public"));

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
  ".map": "application/json; charset=utf-8",
};

export async function serveStatic(req, res, pathname) {
  try {
    let rel = decodeURIComponent(pathname);
    if (rel.endsWith("/")) rel += "index.html";
    const safe = normalize(join(PUBLIC_ROOT, rel));
    if (safe !== PUBLIC_ROOT && !safe.startsWith(PUBLIC_ROOT + sep)) return false; // traversal
    const st = await stat(safe);
    if (!st.isFile()) return false;
    const data = await readFile(safe);
    const type = TYPES[extname(safe).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type, "Cache-Control": cacheFor(extname(safe)) });
    res.end(data);
    return true;
  } catch { return false; }
}

function cacheFor(ext) {
  if ([".css", ".js", ".woff", ".woff2", ".ttf", ".png", ".jpg", ".svg", ".ico"].includes(ext.toLowerCase())) {
    return "public, max-age=3600";
  }
  return "no-cache";
}
