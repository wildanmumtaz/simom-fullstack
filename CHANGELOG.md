# Changelog

Semua perubahan penting proyek SIMOM. Format **Keep a Changelog**; versi **SemVer**.

## [Unreleased]

## [2.0.0] - 2026-12-02

### Added
- **Migrasi fullstack vanilla MVC + NeonDB**: Node `http` tanpa framework; ESM; satu dependency `@neondatabase/serverless`.
- **Auth**: `users` + scrypt + salt; **manual email+password** (`/register`,`/login`) **+ Google OAuth 2.0** (`/auth/google`,`/auth/google/callback`, `state`, `sub`, `email_verified`).
- **Sesi server-side** `sessions` + cookie `simom_session` `httpOnly`/`secure`/`sameSite=Lax`; session-fixation protection; `/logout`.
- **CSRF** synchronizer token (`_csrf`,`X-CSRF-Token`); **rate limit** login; **security headers** (CSP, nosniff, X-Frame-Options, Referrer-Policy, HSTS prod); `safeNext`.
- **NeonDB schema** `database/schema.sql` + `database/migrations/001_init.sql` + `database/seeds/seed.sql`; `scripts/migrate.js`,`scripts/seed.js`; `DATABASE_URL`(pooled)+`DIRECT_URL`(unpooled migrasi; menggantikan `DATABASE_URL_UNPOOLED`, **bukan** `DATABASE_URL_POOLED`).
- **MVC**: `controllers/`,`models/`,`views/`,`routes/`,`middleware/`,`services/`,`utils/`,`config/`,`public/`.
- **Server-rendered** `views/pages` + `layout` + `partials`; **PRG**; `esc`; route server `/m/...`.
- **Frontend vanilla** `public/js/main.js` (progressive enhancement; router hash dihapus); `public/css/style.css` (dari `style.css`, + `.inline-form/.oauth-row/.flash`).
- **`/healthz`**, `/api/health`, `/api/me`, `/api/db`.
- **Pencarian server `?q=`**; CRUD paritas; Monitoring `POST /m/monitoring/:id/progres` + JSON/PRG; Dashboard agregasi SQL; Keuangan `FILTER`; **CSV** BOM/CRLF + quoted; **Cetak** `/m/laporan/print`.
- **`@media print`, reduced-motion, a11y** dipertahankan.
- **12 file + README**: `docs/ARCHITECTURE.md`,`docs/DESIGN.md`,`docs/SPEC.md`,`docs/PRD.md`,`docs/CONTEXT.md`,`docs/WORKFLOW.md`,`CHANGELOG.md`,`LICENSE`(MIT),`.gitignore`,`.env.example`,`.gitattributes`,`CONTRIBUTING.md`,`SECURITY.md`,`README.md`.
- `.env.example`,`.gitignore`,`.gitattributes`,`LICENSE`,`CONTRIBUTING`,`SECURITY`.
- Snapshot kode lama `_archive/legacy-static/` (tidak di-publish otomatis).
- `package.json` scripts `start/dev/migrate/seed/db:reset`.

### Changed
- **Stack**: static 3-file → **fullstack vanilla MVC**. 
- **Persistensi**: `localStorage simom_db` → **NeonDB**. 
- **Sesi**: `sessionStorage simom_user` → **sessions DB + cookie**. 
- **Routing**: hash `#/...` → server `/...`. 
- **Login**: dulu **tidak memverifikasi**; sekarang **memverifikasi** + OAuth. Field **Gmail→Email**. 
- `MENU_ITEMS/CFG/KEY` → `config/constants.js`. `seedDB()` → `seed.sql`. `esc/rp/tgl`→`utils`. 
- Versi proyek `2.0.0`.

### Removed
- Root `index.html`,`main.js`,`style.css` (dipindah; backup `_archive`). 
- SPA hash router. 
- (tidak ada) dependency framework.

### Security
- CSRF, rate limit, `httpOnly` cookie, session rotation, scrypt, no `password_hash` to view, output escaping, CSP, `safeNext`, no secret in repo, parameterized SQL, `SESSION_SECRET`, `.env` gitignore.

## [1.0.0] - SIMOM statis (kode awal)

### Added
- Static vanilla SPA 3-file; hash router; `MENU_ITEMS` 8; login (validasi format; **tanpa verifikasi kredensial**); sesi `sessionStorage`; CRUD `localStorage` + `seedDB`; CSV; print; desain `style.css`; `lang=id`. 

> Catatan jujur: rilis awal **tidak** memverifikasi login & memakai storage browser; **tidak** ada backend/DB/keamanan server. Riwayat git repo awal: `Commit pertama`, `initial commit for v2`. 
