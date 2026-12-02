// routes/api.js — JSON API minimal (opsional; server-rendered tetap utama).
import { json } from "../utils/http.js";
import { requireAuthApi } from "../middleware/auth.js";
import { db } from "../models/db.js";

export function registerApi(add) {
  add("GET", "/api/health", (req, res) => json(res, { ok: true }));
  add("GET", "/api/me", requireAuthApi, (req, res) => json(res, { user: req.user }));
  add("GET", "/api/db", requireAuthApi, async (req, res) => {
    try { await db()`SELECT 1`; json(res, { ok: true }); }
    catch (e) { json(res, { ok: false, error: e.message }, 503); }
  });
}
