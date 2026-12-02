// middleware/session.js — pasang sesi (DB) + cookie. Session bisa anonim (user_id NULL).
import { parseCookies, serializeCookie } from "../utils/http.js";
import { env } from "../config/env.js";
import * as Session from "../models/Session.js";

export function clientIp(req) {
  if (env.TRUST_PROXY) {
    const xf = req.headers["x-forwarded-for"];
    if (xf) return String(xf).split(",")[0].trim();
  }
  return req.socket?.remoteAddress || null;
}

export async function attachSession(req, res) {
  const cookies = parseCookies(req);
  req.cookies = cookies;
  const sessionId = cookies[env.SESSION_COOKIE_NAME];
  req.session = null;

  try {
    if (sessionId) {
      const s = await Session.findSession(sessionId);
      if (s) req.session = s;
    }
    if (!req.session) {
      const created = await Session.createSession({
        userId: null,
        ip: clientIp(req),
        userAgent: req.headers["user-agent"] || null,
      });
      req.session = { id: created.id, csrf: created.csrf, user_id: null, expires_at: created.expiresAt };
      setSessionCookie(res, created.id);
    }
  } catch (e) {
    // DB belum siap: jangan crash halaman publik; sesi tidak tersedia.
    req.session = null;
    req.sessionError = e;
  }
}

export function setSessionCookie(res, id) {
  appendCookie(res, serializeCookie(env.SESSION_COOKIE_NAME, id, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: "Lax",
    path: "/",
    maxAge: env.SESSION_TTL_SECONDS,
  }));
}

export function clearSessionCookie(res) {
  appendCookie(res, serializeCookie(env.SESSION_COOKIE_NAME, "", {
    httpOnly: true, secure: env.isProd, sameSite: "Lax", path: "/", maxAge: 0,
  }));
}

export function appendCookie(res, cookie) {
  const prev = res.getHeader("Set-Cookie");
  if (!prev) res.setHeader("Set-Cookie", [cookie]);
  else if (Array.isArray(prev)) res.setHeader("Set-Cookie", [...prev, cookie]);
  else res.setHeader("Set-Cookie", [prev, cookie]);
}
