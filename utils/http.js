// utils/http.js — helper request/response Node http.

const MAX_BODY = 1_000_000; // 1 MB

export function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error("Payload terlalu besar")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

export async function parseBody(req) {
  const ct = (req.headers["content-type"] || "").toLowerCase();
  const raw = await readBody(req);
  if (!raw) return {};
  if (ct.includes("application/json")) {
    try { return JSON.parse(raw); } catch { return {}; }
  }
  // default: application/x-www-form-urlencoded
  const params = new URLSearchParams(raw);
  const obj = {};
  for (const [k, v] of params) {
    if (obj[k] !== undefined) {
      if (Array.isArray(obj[k])) obj[k].push(v); else obj[k] = [obj[k], v];
    } else obj[k] = v;
  }
  return obj;
}

export function parseCookies(req) {
  const header = req.headers["cookie"] || "";
  const out = {};
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i === -1) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    if (!k) continue;
    try { out[k] = decodeURIComponent(v); } catch { out[k] = v; }
  }
  return out;
}

export function serializeCookie(name, value, opts = {}) {
  let s = `${name}=${encodeURIComponent(value)}`;
  if (opts.maxAge != null) s += `; Max-Age=${Math.floor(opts.maxAge)}`;
  if (opts.expires) s += `; Expires=${opts.expires.toUTCString()}`;
  s += `; Path=${opts.path || "/"}`;
  if (opts.httpOnly !== false) s += "; HttpOnly";
  if (opts.secure) s += "; Secure";
  if (opts.sameSite) s += `; SameSite=${opts.sameSite}`;
  if (opts.domain) s += `; Domain=${opts.domain}`;
  return s;
}

export function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

export function html(res, body, status = 200, headers = {}) {
  send(res, status, body, { "Content-Type": "text/html; charset=utf-8", ...headers });
}

export function json(res, data, status = 200, headers = {}) {
  send(res, status, JSON.stringify(data), { "Content-Type": "application/json; charset=utf-8", ...headers });
}

export function redirect(res, location, status = 303, headers = {}) {
  send(res, status, "", { Location: location, ...headers });
}

// amankan redirect internal (cegah open redirect)
export function safeNext(next, fallback = "/menu") {
  if (typeof next !== "string") return fallback;
  if (!next.startsWith("/") || next.startsWith("//")) return fallback;
  if (next.startsWith("/\\")) return fallback;
  return next;
}

export function notFound(res, message = "Not Found") { send(res, 404, message); }
