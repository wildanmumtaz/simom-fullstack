// middleware/rateLimit.js — throttling in-memory sederhana (login).
const buckets = new Map();

export function rateLimit({ windowMs = 60_000, max = 10, key = (req) => req.socket?.remoteAddress || "x" } = {}) {
  return async function (req, res, next) {
    const k = key(req);
    const now = Date.now();
    const b = buckets.get(k) || { count: 0, reset: now + windowMs };
    if (now > b.reset) { b.count = 0; b.reset = now + windowMs; }
    b.count++;
    buckets.set(k, b);
    if (b.count > max) {
      res.writeHead(429, { "Content-Type": "text/plain; charset=utf-8", "Retry-After": String(Math.ceil((b.reset - now) / 1000)) });
      res.end("Terlalu banyak percobaan. Coba lagi nanti.");
      return;
    }
    await next();
  };
}
