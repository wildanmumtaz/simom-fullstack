// models/crud.js — akses data generik untuk tabel CRUD. SQL parameterized (`sql.query`).
import { db } from "./db.js";

const IDENT = /^[a-z_][a-z0-9_]*$/;
function assertIdent(name) { if (!IDENT.test(name)) throw new Error("Identifier tidak valid: " + name); return name; }

// kolom yang boleh di-order/select (dari CFG), bukan input user mentah.
export async function list(table, { q = "", searchable = [], cols = null, orderBy = null, order = "ASC" } = {}) {
  assertIdent(table);
  const sql = db();
  const params = [];
  let where = "";
  const qq = String(q || "").trim().toLowerCase();
  if (qq && searchable.length) {
    const clauses = searchable.map((c) => {
      assertIdent(c);
      params.push(`%${qq}%`);
      return `lower(coalesce(cast(${c} as text), '')) LIKE $${params.length}`;
    });
    where = `WHERE ${clauses.join(" OR ")}`;
  }
  const select = cols && cols.length ? cols.map(assertIdent).join(", ") : "*";
  let orderSql;
  if (orderBy) { assertIdent(orderBy); orderSql = `ORDER BY ${orderBy} ${order === "DESC" ? "DESC" : "ASC"}`; }
  else { orderSql = `ORDER BY id ASC`; }
  const text = `SELECT ${select} FROM ${table} ${where} ${orderSql}`;
  return sql.query(text, params);
}

export async function get(table, id) {
  assertIdent(table);
  const sql = db();
  const rows = await sql.query(`SELECT * FROM ${table} WHERE id = $1`, [id]);
  return rows[0] || null;
}

export async function create(table, data) {
  assertIdent(table);
  const sql = db();
  const keys = Object.keys(data);
  keys.forEach(assertIdent);
  const cols = keys.join(", ");
  const placeholders = keys.map((_, i) => `$${i + 1}`).join(", ");
  const values = keys.map((k) => data[k]);
  const rows = await sql.query(`INSERT INTO ${table} (${cols}) VALUES (${placeholders}) RETURNING *`, values);
  return rows[0];
}

export async function update(table, id, data) {
  assertIdent(table);
  const sql = db();
  const keys = Object.keys(data);
  keys.forEach(assertIdent);
  const sets = keys.map((k, i) => `${k} = $${i + 1}`).join(", ");
  const values = [...keys.map((k) => data[k]), id];
  // updated_at otomatis kalau kolomnya ada
  const rows = await sql.query(`UPDATE ${table} SET ${sets}, updated_at = now() WHERE id = $${keys.length + 1} RETURNING *`, values);
  return rows[0] || null;
}

export async function remove(table, id) {
  assertIdent(table);
  const sql = db();
  const rows = await sql.query(`DELETE FROM ${table} WHERE id = $1 RETURNING id`, [id]);
  return rows.length > 0;
}
