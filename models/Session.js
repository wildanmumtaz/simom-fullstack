// models/Session.js — sesi server-side di NeonDB. token acak httpOnly cookie.
import { randomBytes } from "node:crypto";
import { db } from "./db.js";
import { env } from "../config/env.js";

const sql = () => db();

function newToken() { return randomBytes(32).toString("hex"); }

export async function createSession({ userId = null, ip = null, userAgent = null, csrf = null } = {}) {
  const id = newToken();
  const csrfToken = csrf || randomBytes(24).toString("hex");
  const expiresAt = new Date(Date.now() + env.SESSION_TTL_SECONDS * 1000);
  await sql()`
    INSERT INTO sessions (id, user_id, csrf, created_at, expires_at, ip, user_agent)
    VALUES (${id}, ${userId}, ${csrfToken}, now(), ${expiresAt.toISOString()}, ${ip}, ${userAgent})`;
  return { id, csrf: csrfToken, userId, expiresAt };
}

export async function findSession(id) {
  if (!id) return null;
  const rows = await sql()`
    SELECT * FROM sessions WHERE id = ${id} AND expires_at > now()`;
  return rows[0] || null;
}

export async function attachUser(sessionId, userId) {
  await sql()`UPDATE sessions SET user_id = ${userId} WHERE id = ${sessionId}`;
}

export async function rotateCsrf(sessionId) {
  const csrf = randomBytes(24).toString("hex");
  await sql()`UPDATE sessions SET csrf = ${csrf} WHERE id = ${sessionId}`;
  return csrf;
}

export async function destroySession(id) {
  if (!id) return;
  await sql()`DELETE FROM sessions WHERE id = ${id}`;
}

export async function destroyUserSessions(userId) {
  await sql()`DELETE FROM sessions WHERE user_id = ${userId}`;
}

export async function purgeExpired() {
  await sql()`DELETE FROM sessions WHERE expires_at <= now()`;
}
