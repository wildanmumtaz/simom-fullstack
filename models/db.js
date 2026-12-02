// models/db.js — koneksi NeonDB (@neondatabase/serverless), SQL parameterized.
import { neon } from "@neondatabase/serverless";
import { env } from "../config/env.js";

let _sql = null;

export function db() {
  if (!_sql) {
    if (!env.DATABASE_URL) {
      throw new Error("DATABASE_URL (NeonDB) belum diatur. Lihat .env.example.");
    }
    _sql = neon(env.DATABASE_URL);
  }
  return _sql;
}

export function dbAvailable() { return env.dbEnabled; }

// helper query aman (tagged template parameterized)
export async function query(strings, ...values) {
  return db()(strings, ...values);
}

// untuk migrasi: koneksi DIRECT_URL (unpooled). Dibuat di scripts/migrate.js.
export function makeDirectClient(connectionString) {
  if (!connectionString) throw new Error("DIRECT_URL/DATABASE_URL belum diatur.");
  return neon(connectionString);
}
