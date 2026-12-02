// models/User.js — data access tabel users.
import { db } from "./db.js";

const sql = () => db();

export async function findById(id) {
  const rows = await sql()`SELECT * FROM users WHERE id = ${id}`;
  return rows[0] || null;
}

export async function findByEmail(email) {
  const rows = await sql()`SELECT * FROM users WHERE lower(email) = lower(${String(email).trim()})`;
  return rows[0] || null;
}

export async function findByGoogleSub(sub) {
  const rows = await sql()`SELECT * FROM users WHERE google_sub = ${sub}`;
  return rows[0] || null;
}

export async function createUser({ nama, email, passwordHash = null, googleSub = null, emailVerified = false, role = "member" }) {
  const rows = await sql()`
    INSERT INTO users (nama, email, password_hash, google_sub, email_verified, role)
    VALUES (${nama}, ${String(email).trim().toLowerCase()}, ${passwordHash}, ${googleSub}, ${emailVerified}, ${role})
    RETURNING *`;
  return rows[0];
}

export async function linkGoogleSub(userId, googleSub, emailVerified = true) {
  const rows = await sql()`
    UPDATE users SET google_sub = ${googleSub}, email_verified = ${emailVerified}, updated_at = now()
    WHERE id = ${userId} RETURNING *`;
  return rows[0] || null;
}

// tidak pernah kembalikan password_hash ke view
export function publicUser(u) {
  if (!u) return null;
  const { password_hash, ...rest } = u;
  return rest;
}
