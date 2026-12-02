// services/reportService.js — agregasi & CSV.
import { CFG } from "../config/constants.js";
import { isoDate } from "../utils/format.js";

// CSV dari tabel CRUD (dulu csv() di main.js): header label, semua sel quoted, "" escape, BOM, CRLF.
export function toCsv(key, rows) {
  const c = CFG[key];
  const head = c.cols.map((x) => x[1]);
  const body = rows.map((r) => c.cols.map((x) => cellValue(x[0], r[x[0]])));
  const lines = [head, ...body].map((row) => row.map(csvCell).join(",")).join("\r\n");
  return "\ufeff" + lines + "\r\n";
}

function cellValue(col, v) {
  if (col === "tanggal") return isoDate(v);
  return v == null ? "" : String(v);
}
function csvCell(v) { return '"' + String(v ?? "").replace(/"/g, '""') + '"'; }
