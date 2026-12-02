// utils/format.js — format & helper (dulu rp/tgl/today/slugOf/firstName di main.js).

export function slugOf(l) { return String(l ?? "").toLowerCase().trim().replace(/\s+/g, "-"); }

// "Rp 1.234.567" (id-ID). Jumlah boleh numeric/string.
export function rp(n) { return "Rp " + Number(n || 0).toLocaleString("id-ID"); }

// tanggal id-ID; input "YYYY-MM-DD" atau Date. Kembalikan string mentah kalau invalid.
export function tgl(v) {
  if (v == null || v === "") return "";
  // Postgres DATE bisa keluar sebagai Date atau "YYYY-MM-DD..."
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10);
  const d = new Date(s + "T00:00:00");
  if (isNaN(d.getTime())) return String(v);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export function today() { return new Date().toISOString().slice(0, 10); }

export function firstName(full) { return String(full || "").trim().split(/\s+/)[0] || "Mahasiswa"; }

// normalisasi nilai tanggal DB (Date | string) -> "YYYY-MM-DD" untuk <input type=date> & output
export function isoDate(v) {
  if (v == null || v === "") return "";
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
}

export function num(v) { const n = Number(v); return Number.isFinite(n) ? n : 0; }

export function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
