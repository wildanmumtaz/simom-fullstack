# ARCHITECTURE — SIMOM Fullstack Vanilla + NeonDB

Dokumen ini menjelaskan arsitektur **SIMOM** setelah migrasi dari aplikasi statis 3-file ke **fullstack vanilla MVC** dengan database **NeonDB (PostgreSQL)**. Bahasa dokumen: Bahasa Indonesia. Lihat juga `CONTEXT.md`, `SPEC.md`, `DESIGN.md`, `WORKFLOW.md`.

## 1. Ringkasan sistem

**SIMOM (Sistem Informasi Manajemen Organisasi Mahasiswa)** adalah aplikasi web untuk **satu organisasi mahasiswa** (UIN Ar-Raniry Banda Aceh) mengelola:

- **Anggota** (data & struktur pengurus)
- **Program Kerja** (proker)
- **Kegiatan** (jadwal acara)
- **Keuangan** (kas masuk/keluar)
- **Administrasi** (surat & arsip)
- **Dashboard** (ringkasan)
- **Monitoring** (progres proker)
- **Laporan** (ringkasan + CSV + cetak)

## 2. Tujuan & non-tujuan

**Tujuan**
- **Vanilla**: tanpa framework frontend/backend, tanpa build, tanpa ORM, tanpa TypeScript. Node `http` + ESM.
- **MVC**: pemisahan **Model / View / Controller** yang jelas.
- **Fullstack**: server-rendered HTML + JSON API opsional; satu Node server.
- **Persistensi**: **NeonDB** PostgreSQL serverless; **SQL parameterized**.
- **Keamanan**: auth manual + **Google OAuth**, sesi server-side, **CSRF**, hashing, rate limit, security headers, output escaping.
- **Aksesibilitas & bahasa**: `lang="id"`, Bahasa Indonesia, responsif, reduced-motion, print.
- **Paritas**: mempertahankan desain & fitur aplikasi sebelumnya (`_archive/legacy-static`).

**Non-tujuan**
- Tidak memakai Next.js/Express/Nest/React/Vue; tidak multi-tenant penuh (single-tenant; `organization_id` ditandai opsional); tidak microservices; tidak mobile native; tidak real-time WebSocket.

## 3. Prinsip

1. **Sederhana & eksplisit.** Router manual, rendering fungsi JS→HTML, `esc()`.
2. **Satu dependency runtime**: `@neondatabase/serverless` (klien DB, bukan framework). Frontend tanpa dependency.
3. **Separation of concerns** MVC.
4. **Secure by default**: escape output, parameterized SQL, CSRF, `httpOnly` cookie, hashing, no secrets in code, no stack leak in prod.
5. **Jujur**: halaman publik jalan tanpa DB; fitur DB gagal dengan pesan jelas, bukan pura-pura sukses.
6. **Progressive enhancement**: form native + redirect (PRG); JS vanilla hanya menambah kenyamanan.

## 4. Tech stack

| Lapisan | Pilihan |
|---|---|
| Runtime | **Node.js ≥ 20** (LTS), ESM (`"type":"module"`) |
| Server | Node **`http`** built-in; router manual (`app.js`) |
| Backend | Vanilla JS; tanpa framework |
| DB | **NeonDB PostgreSQL** serverless; `@neondatabase/serverless`; SQL native; pooled `DATABASE_URL`, direct `DIRECT_URL` |
| View | Server-rendered **JS template functions** + layout/partials; `esc()` |
| Frontend | Vanilla **HTML/CSS/JS**; tanpa bundler; `public/css/style.css`, `public/js/main.js` |
| Fonts/icons | Inter Tight (Google Fonts CDN), Bootstrap Icons 1.11.3 (CDN) |
| Auth | `node:crypto` scrypt + salt; sesi `sessions` table + `httpOnly` cookie; **Google OAuth 2.0** Authorization Code (tanpa lib, `fetch`) |
| CSRF | synchronizer token per sesi |
| Config | env `.env` + `config/env.js`; `.env.example` |

## 5. Arsitektur & diagram

```
                    ┌──────────────────────────────────────────────┐
   Browser          │                 Node.js (single process)      │
  ┌───────────┐     │  server.js → app.js (router + middleware)      │
  │ Vanilla   │ HTTP│                                                │
  │ HTML/CSS/ │────▶│  routes/web.js   routes/api.js                 │
  │ JS + form │◀────│      │                                         │
  └───────────┘     │      ▼   controllers/*  (tipis)                │
                    │   services/* (auth, report)                    │
                    │      ▼   models/* (SQL)                        │
                    │   models/db.js → @neondatabase/serverless      │
                    └───────────────┬────────────────────────────────┘
                                    │ pooled DATABASE_URL (SSL)
                                    ▼
                          ┌──────────────────────┐
                          │   NeonDB PostgreSQL   │
                          │ users/sessions/       │
                          │ anggota/proker/...    │
                          └──────────────────────┘
            Migrasi: DIRECT_URL (unpooled) → scripts/migrate.js / seed.js
```

**Request lifecycle (halaman HTML)**
1. `server.js` `http.createServer` → `app.handle`.
2. `setSecurityHeaders`.
3. Static? serve `public/` (anti traversal). 
4. `attachSession`: baca cookie; `Session.findSession`; kalau tidak ada buat sesi anonim (untuk CSRF); set `Set-Cookie`.
5. `loadUser`: ambil `users` dari `session.user_id`.
6. Route match; chain `middleware` (`requireAuth`, `verifyCsrf`, `rateLimit`).
7. Controller memanggil `models`/`services`.
8. View render `layout(...)`; `html()` kirim. PRG untuk POST.
9. `errorHandler` → 404/500; tidak bocorkan stack di prod.

## 6. Pola MVC

**MODEL (`models/`, `database/`)**
- `models/db.js` koneksi Neon (`neon(DATABASE_URL)`), `query`, `makeDirectClient(DIRECT_URL)`.
- `models/crud.js` generik `list/get/create/update/remove` (parameterized; identifier allowlist).
- `models/User.js`, `Session.js`, `Anggota.js`, `Proker.js`, `Kegiatan.js`, `Keuangan.js`, `Administrasi.js`.
- `Proker`: `statusFromProgres`, `setProgres`, `create` (progres 0/100), `avgProgres`.
- `Keuangan.summary`, `Kegiatan.upcoming/countUpcoming`, `Anggota.countAktif`.
- **Tidak** tahu HTTP/HTML. **Tidak** string-concat SQL.

**VIEW (`views/`, `public/`)**
- `views/layouts/layout.js`, `views/partials/*`, `views/pages/*`.
- `esc`/`escAttr`, `jsonForScript`. `public/css/style.css`, `public/js/main.js`. **Tidak** tahu SQL.

**CONTROLLER (`controllers/`, `routes/`, `middleware/`)**
- `homeController`, `authController`, `menuController`, `dashboardController`, `anggotaController`, `prokerController`, `kegiatanController`, `keuanganController`, `administrasiController`, `monitoringController`, `laporanController`, `crudFactory`.
- `routes/web.js`, `routes/api.js`. `middleware/session`, `csrf`, `auth`, `rateLimit`, `validate`, `errorHandler`, `staticFiles`.

## 7. Model data (NeonDB)

Lihat `database/schema.sql`. Tabel: `users`, `sessions`, `anggota`, `proker`, `kegiatan`, `keuangan`, `administrasi`. `BIGSERIAL id`, `created_at/updated_at`, `CHECK` enum, index. `sessions.user_id` nullable (sesi anonim CSRF). `users.password_hash` nullable untuk OAuth; `CHECK (password_hash IS NOT NULL OR google_sub IS NOT NULL)`. Migrasi `scripts/migrate.js` (DIRECT_URL); seed `scripts/seed.js`. **Single-tenant**; `organization_id` opsional kemudian.

## 8. Auth, sesi, CSRF

- **Manual**: `POST /register` (nama≥3, email, password≥6 → scrypt), `POST /login` (verify; pesan sama anti-enumeration).
- **Google OAuth 2.0**: `GET /auth/google` (state anti-CSRF cookie) → `accounts.google.com`; `GET /auth/google/callback` (validasi state; tukar `code`; ambil `userinfo`; upsert `google_sub`/`email`; `email_verified`).
- **Sesi**: token acak 32-byte; `sessions` row; cookie `simom_session` `httpOnly`, `secure`(prod), `sameSite=Lax`, `path=/`, `maxAge`. **Session fixation**: sesi lama dihancurkan saat login. `POST /logout`.
- **CSRF**: `_csrf` hidden / `X-CSRF-Token`; `verifyCsrf` `timingSafeEqual`. Semua POST.
- **Rate limit** login in-memory.

## 9. Keamanan

CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Cross-Origin-Opener-Policy`, HSTS(prod); `form-action`. `safeNext` anti open-redirect. `esc` output. Parameterized SQL. `password_hash` tidak ke view. No secret in repo/log. Detail: `SECURITY.md`.

## 10. Routing

Lihat `SPEC.md`. Singkat: `GET /`, `/login`,`/register`, `POST /login`,`/register`,`/logout`, `/auth/google(/callback)`, `/menu`, `/m/dashboard`, `/m/<modul>`, `POST /m/<modul>`, `POST /m/<modul>/:id/delete`, `/m/monitoring`, `POST /m/monitoring/:id/progres`, `/m/laporan`, `/m/laporan/csv/:key`, `/m/laporan/print`, `/healthz`, `/api/*`, static, 404. Unknown `/m/:slug`→`/menu`; hash routes lama `#/...` diganti route server nyata.

## 11. Konfigurasi & deployment

`.env.example`. `DATABASE_URL`(pooled)+`DIRECT_URL`(unpooled migrasi; **ganti** `DATABASE_URL_UNPOOLED`, **bukan** `DATABASE_URL_POOLED`), `NODE_ENV`,`PORT`,`HOST`,`APP_URL`,`TRUST_PROXY`,`SESSION_SECRET`,`SESSION_TTL_SECONDS`,`SESSION_COOKIE_NAME`,`GOOGLE_*`. Build: tidak ada; `npm install`; `npm run migrate`; `npm run seed`; `npm start`. Deploy Node server; `npm run migrate` sekali; env di host; Neon pooled runtime. `/healthz`.

## 12. Keterbatasan & evolusi

- Tidak ada edit penuh (opsional menambah `PUT/PATCH` + form edit). 
- JSON API `/api/*` minimal. 
- Session rate limit in-memory (per proses). 
- Tidak ada tests otomatis di versi ini (rekomendasi `node:test`).
- Multi-org `organization_id`. 
- Login sebelumnya tidak verifikasi; **versi ini memverifikasi** (lihat `CONTEXT.md`).

## 13. Peta migrasi dari kode lama

| Lama | Baru |
|---|---|
| `index.html` static | `views/pages/*` + `layout` + `partials` |
| `style.css` | `public/css/style.css` |
| `main.js` SPA hash + router | `routes/web.js` + `public/js/main.js` kecil |
| `MENU_ITEMS/CFG/KEY` | `config/constants.js` |
| `seedDB()` + `localStorage simom_db` | `database/seeds/seed.sql` + Neon + `scripts/seed.js` |
| `sessionStorage simom_user` | `sessions` + cookie + `middleware/auth` |
| login tanpa verifikasi | `users` + scrypt + Google OAuth |
| `esc/rp/tgl/today/slugOf/firstName` | `utils/escape.js`, `utils/format.js` |
| `crud/drawRows` | `controllers/crudFactory` + `views/pages/crud.js` + `models/crud.js` |
| `dash/monitor/report/csv` | `dashboardController`/`monitoringController`/`laporanController` + `services/reportService` |
