import * as crud from "./crud.js";
import { CFG } from "../config/constants.js";
const T = "anggota"; const C = CFG.anggota;
export const list = (q = "") => crud.list(T, { q, searchable: C.searchable });
export const get = (id) => crud.get(T, id);
export const create = (d) => crud.create(T, d);
export const update = (id, d) => crud.update(T, id, d);
export const remove = (id) => crud.remove(T, id);
export async function countAktif() {
  const { db } = await import("./db.js");
  const rows = await db()`SELECT COUNT(*)::int AS n FROM anggota WHERE status = 'Aktif'`;
  return rows[0]?.n ?? 0;
}
