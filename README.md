# SIMOM

**Sistem Informasi Manajemen Organisasi Mahasiswa** — Universitas Islam Negeri (UIN) **Ar-Raniry Banda Aceh**. 

**Fullstack vanilla MVC + NeonDB.** Node `http`, ESM, **tanpa framework**, **tanpa build**, **tanpa ORM**; satu dependency DB `@neondatabase/serverless`. Server-rendered HTML + vanilla CSS/JS. Bahasa Indonesia. **MIT**.

> Versi ini `2.0.0`. Kode statis lama di `_archive/legacy-static/`. Lihat `CHANGELOG.md`.

## Fitur

- **8 modul**: Dashboard, Anggota, Program Kerja, Kegiatan, Keuangan, Administrasi, Monitoring, Laporan. 
- **Auth**: manual **email+password** + **Google OAuth 2.0**; scrypt; sesi server-side `httpOnly`; **CSRF**; rate limit. 
- **NeonDB (PostgreSQL)**; skema + migrasi + seed; SQL parameterized. 
- CRUD tambah/hapus; pencarian; progres; agregasi; **CSV**; **cetak**; **PRG**. 
- Desain `public/css/style.css` (krem+hitam+oranye, Inter Tight, responsif, print, reduced-motion, a11y).

## Struktur (MVC fullstack)

```
server.js app.js package.json
config/ routes/ controllers/ models/ views/ middleware/ services/ utils/
public/ (css,js) database/ (schema,migrations,seeds) scripts/ docs/
```

Detail: `docs/ARCHITECTURE.md`. 

## Prasyarat

Node **≥20**, npm, **NeonDB**. 

## Setup

```powershell
npm install
Copy-Item .env.example .env
# isi .env: DATABASE_URL (pooled), DIRECT_URL (unpooled migrasi), SESSION_SECRET, GOOGLE_* (opsional)
npm run migrate
npm run seed
npm start            # http://localhost:3000
```

Dev: `npm run dev`. Reset DB: `npm run db:reset`. 

## Environment

Lihat `.env.example`. **`DATABASE_URL`** pooled Neon `sslmode=require`; **`DIRECT_URL`** unpooled migrasi (menggantikan `DATABASE_URL_UNPOOLED`, **bukan** `DATABASE_URL_POOLED`); `SESSION_SECRET`; `GOOGLE_CLIENT_ID/SECRET/REDIRECT_URI`. `.env` **tidak** di-commit. 

## Scripts

`npm start`,`npm run dev`,`npm run migrate`,`npm run seed`,`npm run db:reset`. 

## Dokumen

- `docs/ARCHITECTURE.md` arsitektur 
- `docs/DESIGN.md` desain 
- `docs/SPEC.md` spesifikasi 
- `docs/PRD.md` produk 
- `docs/CONTEXT.md` konteks 
- `docs/WORKFLOW.md` alur kerja 
- `CHANGELOG.md`, `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `.env.example`, `.gitignore`, `.gitattributes`. 

## Routing

`GET /`,`/login`,`/register`,`POST /login`,`/register`,`/logout`,`/auth/google`,`/auth/google/callback`,`/menu`,`/m/dashboard`,`/m/<modul>`,`POST /m/<modul>`,`POST /m/<modul>/:id/delete`,`/m/monitoring`,`POST /m/monitoring/:id/progres`,`/m/laporan`,`/m/laporan/csv/:key`,`/m/laporan/print`,`/healthz`,`/api/*`. `docs/SPEC.md`. 

## Keamanan

`docs/SECURITY.md`, `SECURITY.md`. CSRF, hashing, `httpOnly`, parameterized, CSP, no secret. 

## Lisensi

**MIT** — lihat `LICENSE`. ©2026 Wildan Mumtaz. 

## Kontribusi

`CONTRIBUTING.md`. 
