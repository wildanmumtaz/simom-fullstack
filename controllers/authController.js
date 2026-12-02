// controllers/authController.js — login manual + register + logout + Google OAuth.
import { randomBytes } from "node:crypto";
import { layout } from "../views/layouts/layout.js";
import { loginPage } from "../views/pages/login.js";
import { registerPage } from "../views/pages/register.js";
import { APP_TITLE } from "../config/constants.js";
import { html, redirect, parseBody, safeNext, serializeCookie } from "../utils/http.js";
import { validateCredentials } from "../utils/validate.js";
import { verifyCsrf } from "../middleware/csrf.js";
import { appendCookie, setSessionCookie, clearSessionCookie } from "../middleware/session.js";
import * as User from "../models/User.js";
import * as Session from "../models/Session.js";
import { hashPassword, verifyPassword, googleAuthUrl, exchangeGoogleCode, fetchGoogleProfile } from "../services/authService.js";
import { env } from "../config/env.js";
import { rateLimit } from "../middleware/rateLimit.js";

const loginLimiter = rateLimit({ windowMs: 60_000, max: 10 });

// ---------- login ----------
export async function showLogin(req, res) {
  if (req.user) return redirect(res, safeNext(req.query.next, "/menu"));
  const next = safeNext(req.query.next, "/menu");
  html(res, layout(loginPage({ req, next, message: req.query.err || "", googleEnabled: env.googleEnabled }),
    { title: `Masuk · ${APP_TITLE}`, user: null, req, active: "login" }));
}

export async function doLogin(req, res) {
  loginLimiter(req, res, async () => {
    try {
      req.body = await parseBody(req);
      if (!verifyCsrf(req, res)) return;
      const next = safeNext(req.body.next, "/menu");
      const email = String(req.body.email || "").trim();
      const password = req.body.password == null ? "" : String(req.body.password);

      const user = await User.findByEmail(email);
      const ok = user && user.password_hash ? await verifyPassword(password, user.password_hash) : false;
      if (!ok) {
        // pesan sama untuk email/password salah (anti user-enumeration)
        return html(res, layout(loginPage({ req, values: { email }, message: "Email atau password salah.", next, googleEnabled: env.googleEnabled }),
          { title: `Masuk · ${APP_TITLE}`, user: null, req, active: "login" }), 401);
      }

      await startSession(req, res, user);
      redirect(res, next);
    } catch (e) { return fail(req, res, e); }
  });
}

// ---------- register ----------
export async function showRegister(req, res) {
  if (req.user) return redirect(res, "/menu");
  html(res, layout(registerPage({ req, googleEnabled: env.googleEnabled }), { title: `Daftar · ${APP_TITLE}`, user: null, req, active: "login" }));
}

export async function doRegister(req, res) {
  loginLimiter(req, res, async () => {
    try {
      req.body = await parseBody(req);
      if (!verifyCsrf(req, res)) return;
      const v = validateCredentials(req.body, { requireNama: true });
      if (!v.ok) {
        return html(res, layout(registerPage({ req, errors: v.errors, values: v.values, googleEnabled: env.googleEnabled }),
          { title: `Daftar · ${APP_TITLE}`, user: null, req, active: "login" }), 422);
      }
      const existing = await User.findByEmail(v.values.email);
      if (existing) {
        return html(res, layout(registerPage({ req, errors: { email: "Email sudah terdaftar." }, values: v.values, googleEnabled: env.googleEnabled }),
          { title: `Daftar · ${APP_TITLE}`, user: null, req, active: "login" }), 409);
      }
      const passwordHash = await hashPassword(v.values.password);
      const user = await User.createUser({ nama: v.values.nama, email: v.values.email, passwordHash, emailVerified: false });
      await startSession(req, res, user);
      redirect(res, "/menu");
    } catch (e) { return fail(req, res, e); }
  });
}

// ---------- logout ----------
export async function logout(req, res) {
  try { req.body = await parseBody(req); } catch {}
  if (req.session && !verifyCsrf(req, res)) return;
  try { if (req.session?.id) await Session.destroySession(req.session.id); } catch {}
  clearSessionCookie(res);
  redirect(res, "/");
}

// ---------- Google OAuth 2.0 ----------
export async function googleStart(req, res) {
  if (!env.googleEnabled) return redirect(res, `/login?err=${encodeURIComponent("Google OAuth belum dikonfigurasi.")}`);
  const state = randomBytes(24).toString("hex");
  appendCookie(res, serializeCookie("simom_gstate", state, { httpOnly: true, secure: env.isProd, sameSite: "Lax", path: "/", maxAge: 600 }));
  redirect(res, googleAuthUrl(state));
}

export async function googleCallback(req, res) {
  try {
    if (!env.googleEnabled) return redirect(res, `/login?err=${encodeURIComponent("Google OAuth belum dikonfigurasi.")}`);
    const { code, state, error } = req.query;
    if (error) return redirect(res, `/login?err=${encodeURIComponent("Login Google dibatalkan.")}`);
    const cookies = req.cookies || {};
    if (!state || !cookies.simom_gstate || state !== cookies.simom_gstate) {
      return redirect(res, `/login?err=${encodeURIComponent("State OAuth tidak valid.")}`);
    }
    appendCookie(res, serializeCookie("simom_gstate", "", { httpOnly: true, secure: env.isProd, sameSite: "Lax", path: "/", maxAge: 0 }));
    if (!code) return redirect(res, `/login?err=${encodeURIComponent("Kode Google tidak ada.")}`);

    const token = await exchangeGoogleCode(code);
    const profile = await fetchGoogleProfile(token.access_token);
    if (!profile?.sub || !profile?.email) return redirect(res, `/login?err=${encodeURIComponent("Profil Google tidak lengkap.")}`);

    const email = String(profile.email).trim().toLowerCase();
    const emailVerified = profile.email_verified === true || profile.email_verified === "true";
    let user = await User.findByGoogleSub(profile.sub);
    if (!user) {
      const byEmail = await User.findByEmail(email);
      if (byEmail) user = await User.linkGoogleSub(byEmail.id, profile.sub, emailVerified);
      else {
        const nama = (profile.name && profile.name.trim()) || email.split("@")[0] || "Mahasiswa";
        const safeNama = nama.length >= 3 ? nama : (nama + "   ").slice(0, 3);
        user = await User.createUser({ nama: safeNama, email, googleSub: profile.sub, emailVerified, role: "member" });
      }
    }
    await startSession(req, res, user);
    redirect(res, "/menu");
  } catch (e) { return redirect(res, `/login?err=${encodeURIComponent("Gagal login dengan Google.")}`); }
}

// ---------- helper ----------
async function startSession(req, res, user) {
  // hancurkan sesi lama, buat sesi baru (session fixation protection)
  try { if (req.session?.id) await Session.destroySession(req.session.id); } catch {}
  const created = await Session.createSession({ userId: user.id, ip: null, userAgent: req.headers["user-agent"] || null });
  req.session = { id: created.id, csrf: created.csrf, user_id: user.id };
  setSessionCookie(res, created.id);
}

function fail(req, res, e) {
  // eslint-disable-next-line no-console
  console.error("[auth]", e?.message || e);
  html(res, layout(loginPage({ req, message: "Terjadi kesalahan. Coba lagi.", googleEnabled: env.googleEnabled }),
    { title: `Masuk · ${APP_TITLE}`, user: null, req, active: "login" }), 500);
}
