// config/constants.js — konstanta bersama (dulu MENU_ITEMS, CFG, KEY di main.js).

export const MENU_ITEMS = [
  { label: "Dashboard", icon: "bi-speedometer2", desc: "Ringkasan kondisi organisasi", slug: "dashboard" },
  { label: "Anggota", icon: "bi-people-fill", desc: "Data dan struktur pengurus", slug: "anggota" },
  { label: "Program Kerja", icon: "bi-clipboard2-check", desc: "Rencana dan target kerja", slug: "program-kerja" },
  { label: "Kegiatan", icon: "bi-calendar-event", desc: "Jadwal dan acara organisasi", slug: "kegiatan" },
  { label: "Keuangan", icon: "bi-cash-stack", desc: "Pemasukan dan pengeluaran kas", slug: "keuangan" },
  { label: "Administrasi", icon: "bi-folder2-open", desc: "Surat, arsip, dan dokumen", slug: "administrasi" },
  { label: "Monitoring", icon: "bi-graph-up-arrow", desc: "Pantau progres kegiatan", slug: "monitoring" },
  { label: "Laporan", icon: "bi-file-earmark-bar-graph", desc: "Laporan pertanggungjawaban", slug: "laporan" },
];

// slug -> kunci tabel. (dulu KEY = { "program-kerja": "proker" })
export const SLUG_TO_TABLE = { "program-kerja": "proker" };

// Konfigurasi tabel CRUD (dulu CFG). cols: kolom tampil. fields: [name,label,type,options?]
export const CFG = {
  anggota: {
    table: "anggota",
    cols: [["nama", "Nama"], ["jabatan", "Jabatan"], ["divisi", "Divisi"], ["status", "Status"]],
    fields: [
      ["nama", "Nama", "text"],
      ["jabatan", "Jabatan", "text"],
      ["divisi", "Divisi", "text"],
      ["status", "Status", "select", ["Aktif", "Nonaktif"]],
    ],
    searchable: ["nama", "jabatan", "divisi", "status"],
  },
  proker: {
    table: "proker",
    cols: [["nama", "Program"], ["divisi", "Divisi"], ["target", "Target"], ["status", "Status"]],
    fields: [
      ["nama", "Nama program", "text"],
      ["divisi", "Divisi", "text"],
      ["target", "Target waktu", "text"],
      ["status", "Status", "select", ["Direncanakan", "Berjalan", "Selesai"]],
    ],
    searchable: ["nama", "divisi", "target", "status"],
  },
  kegiatan: {
    table: "kegiatan",
    cols: [["nama", "Kegiatan"], ["tanggal", "Tanggal"], ["tempat", "Tempat"]],
    fields: [["nama", "Nama kegiatan", "text"], ["tanggal", "Tanggal", "date"], ["tempat", "Tempat", "text"]],
    searchable: ["nama", "tanggal", "tempat"],
  },
  keuangan: {
    table: "keuangan",
    cols: [["ket", "Keterangan"], ["tanggal", "Tanggal"], ["jenis", "Jenis"], ["jumlah", "Jumlah"]],
    fields: [
      ["ket", "Keterangan", "text"],
      ["tanggal", "Tanggal", "date"],
      ["jenis", "Jenis", "select", ["Masuk", "Keluar"]],
      ["jumlah", "Jumlah (Rp)", "number"],
    ],
    searchable: ["ket", "tanggal", "jenis", "jumlah"],
  },
  administrasi: {
    table: "administrasi",
    cols: [["judul", "Judul"], ["nomor", "Nomor"], ["jenis", "Jenis"], ["tanggal", "Tanggal"]],
    fields: [
      ["judul", "Judul dokumen", "text"],
      ["nomor", "Nomor surat", "text"],
      ["jenis", "Jenis", "select", ["Surat Masuk", "Surat Keluar", "Arsip"]],
      ["tanggal", "Tanggal", "date"],
    ],
    searchable: ["judul", "nomor", "jenis", "tanggal"],
  },
};

// modul CRUD yang punya halaman + route POST
export const CRUD_MODULES = {
  anggota: { slug: "anggota", tableKey: "anggota" },
  "program-kerja": { slug: "program-kerja", tableKey: "proker" },
  kegiatan: { slug: "kegiatan", tableKey: "kegiatan" },
  keuangan: { slug: "keuangan", tableKey: "keuangan" },
  administrasi: { slug: "administrasi", tableKey: "administrasi" },
};

export const STATUS = {
  anggota: ["Aktif", "Nonaktif"],
  proker: ["Direncanakan", "Berjalan", "Selesai"],
  keuangan_jenis: ["Masuk", "Keluar"],
  administrasi_jenis: ["Surat Masuk", "Surat Keluar", "Arsip"],
};

export const APP_TITLE = "SIMOM · UIN Ar-Raniry Banda Aceh";
export const ORG_NAME = "UIN Ar-Raniry Banda Aceh";
export const ORG_FULL = "Universitas Islam Negeri Ar-Raniry Banda Aceh";
