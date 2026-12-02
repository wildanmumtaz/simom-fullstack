# WORKFLOW — Alur Kerja Pengembangan SIMOM

Bahasa Indonesia. SIMOM fullstack vanilla MVC + NeonDB. Lihat `CONTRIBUTING.md`, `ARCHITECTURE.md`.

## 1. Prasyarat

- **Node.js ≥ 20** (LTS), npm. `node -v`, `npm -v`. 
- **Git**. 
- Akun **NeonDB** (https://neon.tech) + proyek PostgreSQL; ambil **connection string pooled** + **direct/unpooled**. 
- (Opsional) **Google Cloud** OAuth client untuk Google login. 
- Editor. Windows PowerShell.

## 2. Setup lokal

```powershell
git clone <repo>; cd SIMOM
npm install
Copy-Item .env.example .env        # isi nilai (tanpa commit)
# edit .env: DATABASE_URL (pooled), DIRECT_URL (unpooled), SESSION_SECRET, GOOGLE_*
npm run migrate                    # schema -> Neon via DIRECT_URL
npm run seed                       # data demo
npm run dev                        # node --watch server.js  (atau npm start)
# buka http://localhost:3000
```

**Env**: `DATABASE_URL` pooled `-pooler` `sslmode=require`; `DIRECT_URL` unpooled untuk migrasi; `SESSION_SECRET` ≥32 random prod; `GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback`. `.env` gitignored. 

## 3. Scripts (`package.json`)

`npm start`, `npm run dev`, `npm run migrate`, `npm run seed`, `npm run db:reset`. 

## 4. NeonDB

- Pooled runtime vs unpooled migrasi. SSL. 
- `npm run migrate` `database/schema.sql`. `npm run seed`. 
- Jangan taruh `DATABASE_URL` di kode/commit; `.env.example` tanpa secret. 
- `DIRECT_URL` (**bukan** `DATABASE_URL_POOLED`/`DATABASE_URL_UNPOOLED`). 

## 5. Struktur kerja MVC

- Ubah **data**: `models/*`. 
- Ubah **tampilan**: `views/*` + `public/css`/`public/js`. 
- Ubah **alur**: `controllers/*` + `routes/*`. 
- Konstanta: `config/constants.js`. 
- Jangan campur SQL di controller/view; jangan HTML di model. 

## 6. Git

**Branch**: `main`, `feat/...`, `fix/...`, `docs/...`, `chore/...`. Jangan langsung main untuk perubahan besar. 
**Commit Conventional Commits**: `feat`,`fix`,`docs`,`chore`,`refactor`,`test`,`style`,`perf`. 
**PR**: deskripsi; screenshot; checklist; jangan commit `.env`/`node_modules`; `CHANGELOG`. 
**`.gitattributes` LF**. (Env terbaru bukan git repo; user `git init`.) 

## 7. Code style

ESM; `async/await`; `esc`; parameterized SQL; `const`; fungsi kecil; tidak bocorkan secret; pesan Indonesia; tidak ada build. 

## 8. Testing

Tidak ada suite wajib; **rekomendasi `node:test`**; smoke `node server.js` + `/healthz`; `GET /`; login; CRUD; `npm run migrate` idempotent; `npm audit`. 

## 9. DB migration

Tambah `database/migrations/NNN_*.sql`; jangan ubah `001_init` setelah release; `npm run migrate`. 

## 10. Deployment

Node server; `npm install --omit=dev`; env host; Neon pooled; `npm run migrate`; `npm run seed`; `npm start`; `/healthz`; `NODE_ENV=production`; `SESSION_SECRET`; `secure`. Tidak ada build. 

## 11. Release

Update `CHANGELOG.md`; versi SemVer; tag; deploy. 

## 12. Troubleshooting

- DB error: cek `DATABASE_URL`,`sslmode`,`DIRECT_URL`,`npm run migrate`,Neon. Publik tetap jalan. 
- 403 CSRF: muat ulang; cookie; `_csrf`. 
- OAuth: `GOOGLE_*`, redirect URI, state. 
- CRLF: `.gitattributes`. 
- Port: `PORT`. 
- `Cannot find package @neondatabase/serverless`: `npm install`. 

## 13. Checklist

`npm install`; `.env`; `migrate`; `seed`; `npm run dev`; smoke; `npm audit`; commit (no secrets); update docs. 

## 14. Keamanan

No secret commit; `SESSION_SECRET`; `DATABASE_URL`; `GOOGLE_CLIENT_SECRET`; esc; parameterized; CSRF; rate limit; scrypt; `SECURITY.md`. 
