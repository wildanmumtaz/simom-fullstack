// middleware/csrf.js — synchronizer token (dulu tidak ada CSRF di SPA statis).
import { randomBytes, timingSafeEqual } from "node:crypto";
import { send } from "../utils/http.js";

export function csrfToken(req) { return req.session?.csrf || ""; }

function safeEqual(a, b) {
  const ba = Buffer.from(String(a || ""));
  const bb = Buffer.from(String(b || ""));
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export function verifyCsrf(req, res) {
  const expected = req.session?.csrf;
  const provided =
    req.body?._csrf ?? req.headers["x-csrf-token"] ?? req.headers["x-xsrf-token"] ?? req.query?._csrf ?? "";
  if (!expected || !safeEqual(expected, provided)) {
    send(res, 403, "CSRF token tidak valid. Muat ulang halaman lalu coba lagi.", { "Content-Type": "text/plain; charset=utf-8" });
    return false;
  }
  return true;
}

export function csrfHiddenInput(req) {
  const t = csrfToken(req);
  return `<input type="hidden" name="_csrf" value="${t}">`;
}

export function newCsrf() { return randomBytes(24).toString("hex"); }
