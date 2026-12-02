import * as crud from "./crud.js";
import { CFG } from "../config/constants.js";
import { db } from "./db.js";
const T = "kegiatan"; const C = CFG.kegiatan;
export const list = (q = "") => crud.list(T, { q, searchable: C.searchable });
export const get = (id) => crud.get(T, id);
export const create = (d) => crud.create(T, d);
export const update = (id, d) => crud.update(T, id, d);
export const remove = (id) => crud.remove(T, id);
export async function upcoming(limit = 4) {
  const rows = await db()`
    SELECT * FROM kegiatan WHERE tanggal >= CURRENT_DATE ORDER BY tanggal ASC LIMIT ${limit}`;
  return rows;
}
export async function countUpcoming() {
  const rows = await db()`SELECT COUNT(*)::int AS n FROM kegiatan WHERE tanggal >= CURRENT_DATE`;
  return rows[0]?.n ?? 0;
}
