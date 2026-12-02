// utils/validate.js — validasi server-side (cermin validasi klien + batas DB).

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isEmail(v) { return EMAIL_RE.test(String(v || "").trim()); }

export function trim(v) { return String(v ?? "").trim(); }

// Validasi modul CRUD berdasarkan CFG. Mengembalikan { ok, errors, values }.
export function validateModule(key, cfg, body) {
  const errors = {};
  const values = {};
  for (const [name, , type, options] of cfg.fields) {
    const raw = body[name];
    let v = raw == null ? "" : String(raw).trim();
    if (type === "number") {
      if (v === "") { errors[name] = "Jumlah wajib diisi."; values[name] = 0; continue; }
      const n = Number(v);
      if (!Number.isFinite(n)) { errors[name] = "Jumlah harus angka."; values[name] = 0; continue; }
      if (n < 0) { errors[name] = "Jumlah tidak boleh negatif."; }
      values[name] = n;
      // field number pertama wajib ada
      continue;
    }
    if (type === "select") {
      const list = options || [];
      if (!list.includes(v)) { errors[name] = "Pilihan tidak valid."; v = list[0] || ""; }
      values[name] = v;
      continue;
    }
    if (type === "date") {
      if (v === "") { errors[name] = "Tanggal wajib diisi."; values[name] = v; continue; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || isNaN(new Date(v + "T00:00:00").getTime())) {
        errors[name] = "Format tanggal tidak valid.";
      }
      values[name] = v;
      continue;
    }
    // text
    if (v === "") { errors[name] = `${name} wajib diisi.`; }
    values[name] = v;
  }
  return { ok: Object.keys(errors).length === 0, errors, values };
}

// validasi login/registrasi manual
export function validateCredentials({ nama, email, password }, { requireNama = false } = {}) {
  const errors = {};
  const e = trim(email);
  const p = password == null ? "" : String(password);
  if (requireNama) {
    const n = trim(nama);
    if (!n) errors.nama = "Nama wajib diisi.";
    else if (n.length < 3) errors.nama = "Nama minimal 3 karakter.";
  }
  if (!e) errors.email = "Email wajib diisi.";
  else if (!isEmail(e)) errors.email = "Format email belum benar. Contoh: nama@gmail.com";
  if (!p) errors.password = "Password wajib diisi.";
  else if (p.length < 6) errors.password = "Password minimal 6 karakter.";
  return { ok: Object.keys(errors).length === 0, errors, values: { nama: trim(nama), email: e, password: p } };
}
