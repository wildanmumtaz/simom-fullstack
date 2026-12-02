// config/env.js — muat & validasi environment tanpa mencetak secret.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

// Muat .env sederhana (KEY=VALUE per baris) tanpa dependency. Tidak menimpa env yang sudah ada.
function loadDotEnv() {
  const file = join(ROOT, ".env");
  if (!existsSync(file)) return;
  let raw = "";
  try { raw = readFileSync(file, "utf8"); } catch { return; }
  for (const line of raw.split(/\r?\n/)) {
    const s = line.trim();
    if (!s || s.startsWith("#")) continue;
    const eq = s.indexOf("=");
    if (eq === -1) continue;
    const key = s.slice(0, eq).trim();
    let val = s.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}

loadDotEnv();

const NODE_ENV = process.env.NODE_ENV || "development";
const isProd = NODE_ENV === "production";

export const env = {
  NODE_ENV,
  isProd,
  PORT: Number(process.env.PORT || 3000),
  HOST: process.env.HOST || "127.0.0.1",
  APP_URL: process.env.APP_URL || `http://localhost:${Number(process.env.PORT || 3000)}`,
  TRUST_PROXY: process.env.TRUST_PROXY === "true",

  // NeonDB (PostgreSQL)
  // DATABASE_URL = pooled (-pooler) untuk runtime app.
  // DIRECT_URL   = direct/unpooled untuk migrasi (dulu DATABASE_URL_UNPOOLED).
  DATABASE_URL: process.env.DATABASE_URL || "",
  DIRECT_URL: process.env.DIRECT_URL || process.env.DATABASE_URL || "",

  // Sesi
  SESSION_SECRET: process.env.SESSION_SECRET || (isProd ? "" : "dev-insecure-secret-change-me"),
  SESSION_TTL_SECONDS: Number(process.env.SESSION_TTL_SECONDS || 60 * 60 * 24 * 7),
  SESSION_COOKIE_NAME: process.env.SESSION_COOKIE_NAME || "simom_session",

  // Google OAuth 2.0 (opsional; manual email+password tetap aktif)
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || "",
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || "",
  GOOGLE_REDIRECT_URI:
    process.env.GOOGLE_REDIRECT_URI ||
    `${(process.env.APP_URL || `http://localhost:${Number(process.env.PORT || 3000)}`).replace(/\/$/, "")}/auth/google/callback`,

  get googleEnabled() { return Boolean(this.GOOGLE_CLIENT_ID && this.GOOGLE_CLIENT_SECRET); },
  get dbEnabled() { return Boolean(this.DATABASE_URL); },
};

export function validateEnv() {
  const problems = [];
  if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 16) {
    problems.push("SESSION_SECRET kosong/pendek (min 16 karakter; produksi min 32).");
  }
  if (env.isProd && !env.DATABASE_URL) problems.push("DATABASE_URL (NeonDB) wajib di production.");
  if (env.isProd && env.SESSION_SECRET === "dev-insecure-secret-change-me") {
    problems.push("SESSION_SECRET masih default dev di production.");
  }
  return problems;
}

export const ROOT_DIR = ROOT;
