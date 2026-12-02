import * as crud from "./crud.js";
import { CFG } from "../config/constants.js";
import { db } from "./db.js";
const T = "keuangan"; const C = CFG.keuangan;
export const list = (q = "") => crud.list(T, { q, searchable: C.searchable, orderBy: "tanggal", order: "DESC" });
export const get = (id) => crud.get(T, id);
export const create = (d) => crud.create(T, d);
export const update = (id, d) => crud.update(T, id, d);
export const remove = (id) => crud.remove(T, id);

export async function summary() {
  const rows = await db()`
    SELECT
      COALESCE(SUM(jumlah) FILTER (WHERE jenis = 'Masuk'), 0)::numeric AS masuk,
      COALESCE(SUM(jumlah) FILTER (WHERE jenis = 'Keluar'), 0)::numeric AS keluar
    FROM keuangan`;
  const masuk = Number(rows[0]?.masuk ?? 0);
  const keluar = Number(rows[0]?.keluar ?? 0);
  return { masuk, keluar, saldo: masuk - keluar };
}
