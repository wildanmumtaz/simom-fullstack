import * as crud from "./crud.js";
import { CFG } from "../config/constants.js";
const T = "administrasi"; const C = CFG.administrasi;
export const list = (q = "") => crud.list(T, { q, searchable: C.searchable, orderBy: "tanggal", order: "DESC" });
export const get = (id) => crud.get(T, id);
export const create = (d) => crud.create(T, d);
export const update = (id, d) => crud.update(T, id, d);
export const remove = (id) => crud.remove(T, id);
