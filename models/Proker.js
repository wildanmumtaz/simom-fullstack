import * as crud from "./crud.js";
import { CFG } from "../config/constants.js";
import { db } from "./db.js";
const T = "proker"; const C = CFG.proker;
export const list = (q = "") => crud.list(T, { q, searchable: C.searchable });
export const get = (id) => crud.get(T, id);
export const update = (id, d) => crud.update(T, id, d);
export const remove = (id) => crud.remove(T, id);

// status otomatis dari progres
export function statusFromProgres(p) {
  const n = Number(p) || 0;
  return n >= 100 ? "Selesai" : n > 0 ? "Berjalan" : "Direncanakan";
}

// tambah proker: progres 100 kalau Selesai else 0 (paritas kode lama)
export async function create(d) {
  const progres = d.status === "Selesai" ? 100 : 0;
  return crud.create(T, { ...d, progres });
}

// update progres (Monitoring) + status auto
export async function setProgres(id, progres) {
  const n = Math.max(0, Math.min(100, Math.round(Number(progres) || 0)));
  const status = statusFromProgres(n);
  const rows = await db()`
    UPDATE proker SET progres = ${n}, status = ${status}, updated_at = now()
    WHERE id = ${id} RETURNING *`;
  return rows[0] || null;
}

export async function count() {
  const rows = await db()`SELECT COUNT(*)::int AS n FROM proker`;
  return rows[0]?.n ?? 0;
}
export async function countSelesai() {
  const rows = await db()`SELECT COUNT(*)::int AS n FROM proker WHERE status = 'Selesai'`;
  return rows[0]?.n ?? 0;
}
export async function avgProgres() {
  const rows = await db()`SELECT COALESCE(AVG(progres), 0)::numeric AS a FROM proker`;
  return Math.round(Number(rows[0]?.a ?? 0));
}
