// middleware/auth.js — muat user dari sesi; requireAuth.
import { db } from "../models/db.js";
import { publicUser } from "../models/User.js";

export async function loadUser(req) {
  req.user = null;
  const uid = req.session?.user_id;
  if (!uid) return null;
  try {
    const rows = await db()`SELECT * FROM users WHERE id = ${uid}`;
    req.user = rows[0] ? publicUser(rows[0]) : null;
  } catch { req.user = null; }
  return req.user;
}

// halaman web: redirect /login kalau belum masuk
export async function requireAuth(req, res, next) {
  if (!req.user) {
    const nextUrl = encodeURIComponent(req.url || "/menu");
    res.writeHead(303, { Location: `/login?next=${nextUrl}` });
    res.end();
    return;
  }
  await next();
}

// API JSON: 401
export async function requireAuthApi(req, res, next) {
  if (!req.user) {
    res.writeHead(401, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: { code: "unauthorized", message: "Perlu login." } }));
    return;
  }
  await next();
}
