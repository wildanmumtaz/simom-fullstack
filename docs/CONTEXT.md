# CONTEXT — Konteks Proyek SIMOM

Ringkasan cepat untuk kontributor & asisten AI. Bahasa Indonesia. Sumber kebenaran detail: `ARCHITECTURE.md`, `SPEC.md`, `DESIGN.md`, `PRD.md`, `WORKFLOW.md`. Kode lama di `_archive/legacy-static/`.

## 1. Apa ini

**SIMOM = Sistem Informasi Manajemen Organisasi Mahasiswa.** App web untuk **satu organisasi mahasiswa** di **Universitas Islam Negeri (UIN) Ar-Raniry Banda Aceh**. Pembuat: **Wildan Mumtaz**. ©2026. Lisensi **MIT**. 

**Versi awal**: static frontend-only 3 file (`index.html`,`main.js`,`style.css`), `lang="id"`. **Versi sekarang (target)**: **fullstack vanilla MVC + NeonDB**. `_archive/legacy-static/` menyimpan snapshot kode lama (tidak di-publish otomatis; `.gitignore`).

## 2. Kondisi repo

Root: `server.js`,`app.js`,`package.json`, `config/`,`routes/`,`controllers/`,`models/`,`views/`,`middleware/`,`services/`,`utils/`,`public/`,`database/`,`scripts/`,`docs/`. Node≥20 ESM. `npm install`; `npm run migrate`; `npm run seed`; `npm start`. Satu dependency `@neondatabase/serverless`. **Catatan**: harness melaporkan **bukan git repo** di env terbaru; user yang akan `git init`/commit. Tidak ada `.env` (lihat `.env.example`). 

## 3. Sumber kebenaran fitur (dari kode lama, dipertahankan)

- **Routing (lama hash)**: `#/`,`#/login`,`#/menu`,`#/m/<slug>`. **Baru**: server `/`,`/login`,`/menu`,`/m/<slug>`. 
- **Slug 8**: `dashboard, anggota, program-kerja, kegiatan, keuangan, administrasi, monitoring, laporan`. `slugOf`. `program-kerja`→`proker`. Unknown→`/menu`. 
- **Sesi lama**: `sessionStorage simom_user {nama,gmail}`. **Baru**: `sessions`+cookie; `users`. 
- **DB lama**: `localStorage simom_db`. **Baru**: Neon. 
- **Seed** `seedDB()` → `database/seeds/seed.sql`. 

## 4. Model data

`users`,`sessions`,`anggota`,`proker`,`kegiatan`,`keuangan`,`administrasi`. (SPEC §4, ARCHITECTURE §7, `database/schema.sql`.) Status: `Aktif/Nonaktif`; `Direncanakan/Berjalan/Selesai`; `Masuk/Keluar`; `Surat Masuk/Surat Keluar/Arsip`. `proker.progres 0..100`. 

## 5. Konstanta kode

`MENU_ITEMS`,`CFG`,`SLUG_TO_TABLE`,`CRUD_MODULES`,`STATUS`,`APP_TITLE`,`ORG_NAME`,`ORG_FULL`. `esc`,`rp`,`tgl`,`today`,`slugOf`,`firstName`,`isoDate`. `utils/`. 

## 6. Auth

**Manual**: `users(email unique, password_hash scrypt, nama, role)`. **Google OAuth**: `google_sub`,`email_verified`. `GOOGLE_*`. `SESSION_SECRET`. Cookie `simom_session`. **CSRF** `_csrf`. Rate limit. **Catatan jujur**: kode lama **tidak** verifikasi; versi baru **memverifikasi**. 

## 7. Environment

`.env.example`. `DATABASE_URL`(pooled Neon),`DIRECT_URL`(unpooled migrasi; **bukan** `DATABASE_URL_POOLED`/`DATABASE_URL_UNPOOLED`),`NODE_ENV`,`PORT`,`HOST`,`APP_URL`,`TRUST_PROXY`,`SESSION_*`,`GOOGLE_*`,`PGSSLMODE`. `.env` gitignored. 

## 8. Desain (ringkas)

`public/css/style.css`. Warna `--bg #f4f0ea --surface #ebe6de --surface-2 #e2dcd2 --ink #141210 --ink-soft #5f5a54 --line #d6cfc5 --accent #ff5b14 --accent-deep #e04a08 --on-dark #f7f3ed`. `--font Inter Tight`. `--r-*`. `--ease`. `--header-h`. `--pad`. 960/640. reduced-motion. print. Inter Tight + Bootstrap Icons CDN. `DESIGN.md`. 

## 9. Glossary

- **SIMOM**: Sistem Informasi Manajemen Organisasi Mahasiswa. 
- **UIN Ar-Raniry**: Universitas Islam Negeri Ar-Raniry Banda Aceh. 
- **Anggota**: pengurus/anggota. **Jabatan/Divisi**. **status Aktif/Nonaktif**. 
- **Proker**: program kerja. **target**. **progres**. 
- **Kegiatan**: acara. **Tempat/Tanggal**. 
- **Keuangan**: kas. **Masuk/Keluar**. **jumlah**. **saldo**. **Rp**. 
- **Administrasi**: surat/arsip. **Surat Masuk/Surat Keluar/Arsip**. **nomor**. 
- **Dashboard**: ringkasan. **Monitoring**: progres. **Laporan**: ringkasan+CSV+cetak. 
- **MVC**: Model-View-Controller. **Vanilla**: tanpa framework. **NeonDB**: PostgreSQL serverless. 
- **PRG**: Post/Redirect/Get. **CSRF**: synchronizer. **OAuth**: Google. **esc**: escaping. **slug**. **CSV BOM/CRLF**. 

## 10. Gotchas

- **Login lama tidak verifikasi**; baru **memverifikasi**. 
- **`proker.progres`** reset 0/100 saat tambah; status auto; slider; tidak tampil tabel. 
- **CSV** `proker`, BOM, CRLF, quoted. 
- **Hash→server**. 
- **`program-kerja`→`proker`. 
- **PRG + CSRF.** 
- **CRLF/LF** `.gitattributes`. 
- **esc()** semua output. 
- **`simom_*` keys lama hanya `_archive`.** 
- **`.env` no commit.** 

## 11. Cara jalan lama (referensi)

Static `index.html` + `style.css`+`main.js`; bisa `file://` atau static server. **Baru** Node server + Neon. `_archive/legacy-static`. 

## 12. Peta kode lama→baru

(Sama `ARCHITECTURE.md §13`.) `index.html`→views; `style.css`→`public/css/style.css`; `main.js`→routes+`public/js/main.js`; `MENU_ITEMS/CFG/KEY`→`config/constants.js`; `seedDB`→`seed.sql`; `localStorage/sessionStorage`→Neon+sessions; `esc/rp/tgl`→utils; CRUD→`crudFactory`+`models/crud`; dashboard/monitoring/laporan→controllers. 

## 13. Non-goals

§PRD §3. Tidak framework/ORM/TS/build; tidak multi-tenant; tidak real-time; tidak mobile; tidak edit wajib. 

## 14. Links

`README.md`,`docs/*`,`CHANGELOG.md`,`LICENSE`,`CONTRIBUTING.md`,`SECURITY.md`,`.env.example`,`database/schema.sql`,`_archive/legacy-static`. 
