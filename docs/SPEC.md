# SPEC — Spesifikasi SIMOM Fullstack Vanilla + NeonDB

Spesifikasi teknis & fungsional. Lihat `ARCHITECTURE.md`, `DESIGN.md`, `PRD.md`. Bahasa Indonesia.

## 1. Peran & akses

- **member**: pengguna login; akses `/menu`, semua `/m/*`, POST CRUD, monitoring, laporan. 
- **admin**: role di `users` (default `member`); perbedaan fitur admin opsional; minimal akses sama.
- **anonymous**: `GET /`,`/login`,`/register`,`/auth/google`,`/healthz`, static. Semua `/menu`,`/m/*`,`/api/me`,`/api/db` butuh auth → `303 /login?next=...` (web) / `401` (API).
- Pengguna login membuka `/login` → `/menu`.

## 2. Auth (SPEC)

### 2.1 Manual email + password
- **Register** `POST /register`: `nama` wajib trim len≥3; `email` regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` unik case-insensitive; `password` len≥6. `password_hash=scrypt$N$r$p$salt$hash`. `422` invalid, `409` email taken.
- **Login** `POST /login`: cari email; `verifyPassword`. **Pesan sama** *"Email atau password salah."* `401`. Tidak mengungkap apakah email ada. `next` `safeNext`.
- **Logout** `POST /logout` + CSRF; hapus sesi; clear cookie; `/`.
- **Catatan**: kode lama **tidak** memverifikasi; versi ini **memverifikasi**.

### 2.2 Google OAuth 2.0 (Authorization Code, vanilla)
- `GOOGLE_CLIENT_ID/SECRET`, `GOOGLE_REDIRECT_URI`, `APP_URL`. Jika tidak diatur, tombol disembunyikan & route error.
- `GET /auth/google`: `state` random → cookie `simom_gstate` (httpOnly,10m); redirect `https://accounts.google.com/o/oauth2/v2/auth?client_id&redirect_uri&response_type=code&scope=openid email profile&state&access_type=online&prompt=select_account`.
- `GET /auth/google/callback`: `error`→`/login?err=...`; **validasi `state`==cookie**; clear; `code`→`POST https://oauth2.googleapis.com/token` (grant `authorization_code`); `GET https://openidconnect.googleapis.com/v1/userinfo` `Bearer`; butuh `sub`,`email`; `email_verified`. 
- **Upsert**: `findByGoogleSub(sub)` → `findByEmail` link `google_sub` → `createUser` (`nama` dari `name`/email-local min3, `passwordHash=null`, `emailVerified`, `role=member`). Buat sesi; `/menu`.

### 2.3 Sesi
- `sessions.id` token hex 32B; `csrf`; `expires_at` = now + `SESSION_TTL_SECONDS`; `user_id` nullable; `ip`,`user_agent`. 
- Cookie `SESSION_COOKIE_NAME=simom_session`, `httpOnly`, `secure`(prod), `sameSite=Lax`, `path=/`, `maxAge`. 
- **Session fixation**: `destroySession` lama + `createSession` baru saat login. `findSession` `expires_at>now`. `purgeExpired`.
- `loadUser` → `users`, **tidak** mengembalikan `password_hash`.

### 2.4 CSRF
- Synchronizer token `sessions.csrf`. Hidden `_csrf`. Header `X-CSRF-Token`/`X-XSRF-Token`. `verifyCsrf` `timingSafeEqual`. Semua `POST`. `403`. 
- Google `state` terpisah. 

### 2.5 Rate limiting
- `rateLimit` login/register `10/60s` per IP; `429`. (in-memory).

## 3. Routing

```
GET  /                      home
GET  /login   POST /login
GET  /register POST /register
POST /logout
GET  /auth/google   GET /auth/google/callback
GET  /healthz
GET  /menu                                  [auth]
GET  /m/dashboard                           [auth]
GET  /m/anggota            ?q=              [auth]
POST /m/anggota                             [auth+csrf]
POST /m/anggota/:id/delete                  [auth+csrf]
GET  /m/program-kerja      ?q=              [auth]
POST /m/program-kerja                       [auth+csrf]
POST /m/program-kerja/:id/delete            [auth+csrf]
GET  /m/kegiatan  POST /m/kegiatan  POST /m/kegiatan/:id/delete
GET  /m/keuangan  POST /m/keuangan  POST /m/keuangan/:id/delete
GET  /m/administrasi POST /m/administrasi POST /m/administrasi/:id/delete
GET  /m/monitoring                          [auth]
POST /m/monitoring/:id/progres              [auth+csrf]   (JSON bila Accept/X-Requested-With; else PRG)
GET  /m/laporan                             [auth]
GET  /m/laporan/csv/:key                    [auth]  key∈anggota|proker|kegiatan|keuangan|administrasi
GET  /m/laporan/print                       [auth]
GET  /api/health   GET /api/me   GET /api/db
GET  /css/* /js/* /img/* /public/* (static)
GET  /m/:slug -> /menu   ; unknown -> 404
```

**PRG** untuk POST. **Hash routes lama** `#/`,`#/login`,`#/menu`,`#/m/...` diganti route server. **Slug** `slugOf`; `program-kerja`→`proker`. Unknown `/m/:slug`→`/menu`. 

## 4. Model & validasi

### 4.1 `anggota`
kolom `nama*`,`jabatan`,`divisi`,`status∈{Aktif,Nonaktif}`. Tampil `nama,jabatan,divisi,status`. `nama` wajib. badge `status`. 
### 4.2 `proker` (Program Kerja, slug `program-kerja`)
`nama*`,`divisi`,`target`,`status∈{Direncanakan,Berjalan,Selesai}`; `progres 0..100`. Tampil `nama,divisi,target,status`. 
- **Create**: `progres = status==='Selesai' ? 100 : 0`. 
- **status auto**: `progres>=100 Selesai; >0 Berjalan; =0 Direncanakan`. 
- `progres` tidak di form tambah; diubah via Monitoring. 
### 4.3 `kegiatan`
`nama*`,`tanggal date*`,`tempat`. Tampil `nama,tanggal,tempat`. 
### 4.4 `keuangan`
`ket*`,`tanggal date*`,`jenis∈{Masuk,Keluar}`,`jumlah number* >=0`. Tampil `ket,tanggal,jenis,jumlah` (`jumlah`→Rp). `numeric(14,2)`. badge `jenis`. 
### 4.5 `administrasi`
`judul*`,`nomor`,`jenis∈{Surat Masuk,Surat Keluar,Arsip}`,`tanggal date*`. Tampil `judul,nomor,jenis,tanggal`. 

**Validasi server** `validateModule` + DB CHECK; text trim; required; date `YYYY-MM-DD` valid; number finite ≥0; select in options. **PRG `?err`.** Pesan Indonesia. `id` BIGSERIAL. `created_at/updated_at`. 

## 5. CRUD semantics

- **Create** `POST /m/<mod>`. **Delete** `POST .../:id/delete` + `window.confirm`. **Update progres** monitoring. (**Edit** opsional menambah `PUT/PATCH`.)
- **Tidak ada edit** pada paritas inti. 
- **Pencarian** `?q=` server-side `ILIKE` pada kolom tampil; pesan kosong. 
- **Aksi** butuh auth+CSRF. 

## 6. Dashboard

- anggota `status='Aktif'`; `proker` total; kegiatan `tanggal>=CURRENT_DATE` (jumlah + 4 terdekat `nama`,`tempat`,`tanggal`); saldo `SUM(jumlah) FILTER`. Progres `proker`. 

## 7. Keuangan

Pemasukan `SUM(jumlah) WHERE jenis='Masuk'`; Pengeluaran `'Keluar'`; Saldo `masuk-keluar`; Rp id-ID. 

## 8. Monitoring

- rata-rata `AVG(progres)`. 
- slider `0..100 step 5`; `POST /m/monitoring/:id/progres` `progres`; clamp; status auto; update live; JSON `{ok,proker,avg}` atau PRG. noscript fallback. 

## 9. Laporan

- ringkasan; tanggal `today`. 
- **CSV** `/m/laporan/csv/:key`: `Content-Type text/csv; charset=utf-8`; `Content-Disposition attachment simom-<key>.csv`; header **label**; semua sel `"..."`; `""`; **BOM `\ufeff`**; **CRLF**; `\r\n`; tanggal ISO; key `proker` untuk program kerja. 
- **Cetak** `/m/laporan/print` + `window.print()`; print CSS. 

## 10. Format

Rp `Number→toLocaleString("id-ID")` + "Rp "; tanggal `id-ID day:numeric month:short year:numeric`; `today()` ISO; `slugOf`; `firstName`; `esc`. `isoDate` `YYYY-MM-DD`. 

## 11. HTTP & error

Codes 200/303/400/401/403/404/409/422/429/500/503. JSON `{error:{code,message}}`. `errorHandler`; prod tidak bocorkan stack; `notFound`. Security headers. CSP. 

## 12. Database (NeonDB)

Skema `database/schema.sql`. `DATABASE_URL`(pooled),`DIRECT_URL`(unpooled migrasi). SSL. `npm run migrate`,`npm run seed`. Parameterized. `updated_at`. 

## 13. NFR

**Performance**: `Promise.all`, index, pooled. **Security**: §2 + headers + esc + no secret. **A11y**: `docs/DESIGN.md`. **i18n**: Indonesia. **Reliability**: PRG, error handling, `/healthz`, honest errors. **Vanilla**: no framework/build. 

## 14. Checklist paritas (kode lama → baru)

8 modul; route `/m/<slug>`; menu 8; slug map; CFG; badge; search; tambah/hapus; `progres`; monitoring; dashboard; keuangan; laporan; CSV; print; toast; `esc/rp/tgl`; Indonesia; desain. **Perubahan**: hash→server routes; `localStorage/sessionStorage`→Neon+sessions; login **memverifikasi** + Google OAuth; CSRF; PRG; server validation. 

## 15. Edge cases

DB down→publik jalan, fitur DB pesan jelas; empty table→pesan; search no match; unknown slug→`/menu`; invalid id→tidak ada efek; progres clamp; `tanggal` invalid→422/`err`; CSV kosong→header saja; OAuth state mismatch→err; email taken→409; `email_verified`. 
