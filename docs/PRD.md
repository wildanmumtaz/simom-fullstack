# PRD — Product Requirements Document: SIMOM

## 1. Visi & misi

**SIMOM (Sistem Informasi Manajemen Organisasi Mahasiswa)** = platform digital untuk **satu organisasi mahasiswa** mengelola anggota, program kerja, kegiatan, keuangan, administrasi, dengan pemantauan & laporan. **Visi**: satu tempat untuk seluruh kegiatan organisasi, tersusun rapi, transparan, bisa dipantau bersama. **Konteks**: Universitas Islam Negeri Ar-Raniry Banda Aceh.

**Misi versi ini**: mengubah aplikasi statis menjadi **fullstack vanilla MVC** dengan **NeonDB**, **tanpa framework**, menjaga desain & fitur, menambah **persistensi server**, **auth manual + Google OAuth**, **keamanan**, dan **dokumentasi**.

## 2. Problem statement

Kondisi awal: aplikasi **static frontend-only**, 3 file; **tidak ada backend**; **tidak ada database**; data **localStorage**; **sessionStorage**; **login tidak memverifikasi**; **tidak ada keamanan server/CSRF**; **tidak ada `.gitignore`/LICENSE/docs**; CRUD hanya tambah+hapus; data **tidak lintas perangkat/user**; tidak ada persistensi server; **tidak ada test**.

## 3. Sasaran & non-sasaran

**Sasaran**: fullstack; MVC; vanilla; NeonDB; paritas; auth; keamanan; aksesibilitas; dokumentasi; reproducible. 
**Non-sasaran**: framework; ORM; TypeScript; build; multi-tenant penuh; microservices; mobile; real-time; RBAC rumit; multi-bahasa; edit penuh wajib.

## 4. Personas

- **Ketua/Anggota Pengurus**: kelola anggota & struktur. 
- **Sekretaris**: kegiatan, administrasi surat/arsip. 
- **Bendahara**: keuangan kas, laporan keuangan. 
- **Kepala Divisi**: program kerja, monitoring progres. 
- **Mahasiswa**: akses melihat ringkasan (menurut peran). 
- **Administrator**: kelola akun & data.

## 5. Kondisi sekarang (as-is) → to-be

| Aspek | As-is (kode lama) | To-be |
|---|---|---|
| Arsitektur | static 3-file SPA | fullstack vanilla MVC |
| Server | tidak ada | Node `http` vanilla |
| DB | `localStorage` | **NeonDB PostgreSQL** |
| Sesi | `sessionStorage` | `sessions`+cookie httpOnly |
| Login | tanpa verifikasi | **manual + Google OAuth + scrypt** |
| Keamanan | esc output saja | +CSRF+rate limit+headers+hashing |
| Routing | hash `#/...` | route server `/m/...` |
| Build | tidak ada | tidak ada (vanilla) + 1 dep DB |
| Docs | tidak ada | 6 docs + README + governance |
| Files | 3 | +package/schema/scripts/env +12 |

## 6. Fitur

**MUST (paritas + fullstack)**: 8 modul; menu; login; logout; **manual email+password + Google OAuth**; server-side session; **CSRF**; server validation; Neon persistence; dashboard; CRUD tambah/hapus; pencarian; progres monitoring; agregasi keuangan; laporan + CSV + cetak; **12 file + README**; env; migrasi+seed; **paritas desain**. 
**SHOULD**: edit penuh; `/api/*`; `updated_at`; `email_verified`; rate limit; security headers; PRG. 
**COULD**: `organization_id`; admin RBAC; tests `node:test`; CI; i18n; print styling lanjutan. 

## 7. User stories + acceptance

- *Sebagai pengurus, saya ingin login email+password* → `POST /login` verifikasi; salah→pesan sama; session cookie. 
- *...login Google* → OAuth; upsert. 
- *...menambah anggota* → validasi; tersimpan Neon; muncul tabel; CSRF. 
- *...menghapus data* → confirm; `DELETE`; PRG. 
- *...mencari* → `?q=`. 
- *...mengubah progres* → slider; clamp; status auto; rata-rata update; persist. 
- *...melihat dashboard* → statistik benar. 
- *...laporan + CSV + cetak* → ringkasan; CSV BOM/CRLF; print. 
- *...keluar* → sesi hapus. 
- *...data tidak hilang* → Neon. 

**Acceptance**: `npm install`, `cp .env.example .env`, isi Neon `DATABASE_URL`+`DIRECT_URL`, `npm run migrate`, `npm run seed`, `npm start`; beranda; login; menu 8; CRUD; monitoring; laporan; CSV; cetak; `/healthz`. 

## 8. Success metrics

Fitur paritas; data persisten lintas restart/device; auth aman; tanpa SQL injection/XSS/CSRF; `npm run migrate/seed` sukses di Neon; `/healthz`; docs lengkap; tanpa framework. (Tidak mengklaim performa terukur tanpa test.)

## 9. Scope

**Dalam**: server-rendered MVC vanilla; Neon; auth; sesi; CSRF; seed; docs; env; governance. **Luar**: framework/ORM/TS/build; multi-tenant; real-time; mobile; payment; multi-bahasa. 

## 10. Asumsi

Node≥20; Neon tersedia; `DATABASE_URL` valid SSL; single-tenant; Bahasa Indonesia; CDN font/icon; no build. 

## 11. Constraints

Vanilla; satu dependency DB; Neon PostgreSQL; Windows/PowerShell + Node; `.gitattributes` LF; no secrets; (awalnya tidak ada git di env terbaru; user akan commit). 

## 12. Risks & mitigation

| Risiko | Mitigasi |
|---|---|
| DB Neon tidak siap | publik jalan; `/healthz`; `/api/db`; pesan jelas; `npm run migrate`. |
| SQL injection | parameterized. |
| XSS | `esc`; CSP. |
| CSRF | token. |
| Credential stuffing | rate limit; pesan sama; scrypt. |
| OAuth state | cookie+check. |
| Session fixation | rotate. |
| Open redirect | `safeNext`. |
| Loss kode lama | `_archive/legacy-static`. |
| CRLF/LF | `.gitattributes`. |
| Scope creep | non-goals. |

## 13. Roadmap / phasing

P0 docs+scaffold+env+schema; P1 models+Neon; P2 auth+session+CSRF; P3 controllers+views paritas; P4 CRUD+search; P5 monitoring+dashboard; P6 laporan+CSV+print; P7 frontend vanilla; P8 security; P9 deploy; P10 optional edit/API/tests.

## 14. Open questions (konfirmasi sebelumnya; default dipakai)

rendering server-rendered; auth **manual + Google OAuth**; `DIRECT_URL`; `@neondatabase/serverless`; sesi DB; CSRF synchronizer; Indonesia; MIT `Wildan Mumtaz`; README; create+delete+progres (+edit opsional); single-tenant; root-MVC; Node≥20; **email umum (bukan hanya Gmail)**; commit kode lama tidak otomatis. 

## 15. Glossary

Lihat `CONTEXT.md`. 

## 16. Privacy & data

Data organisasi; password **scrypt**, tidak disimpan plaintext; sesi token; **tidak** membagi `password_hash`; OAuth `sub`/`email`; hapus sesi logout; (opsional hapus data). 

## 17. Lisensi

**MIT** (`LICENSE`). 

---

**Changelog**: lihat `CHANGELOG.md`. **Kontribusi**: `CONTRIBUTING.md`. **Keamanan**: `SECURITY.md`. **Alur**: `WORKFLOW.md`. **Konteks**: `CONTEXT.md`. **Arsitektur**: `ARCHITECTURE.md`. **Desain**: `DESIGN.md`. **Spesifikasi**: `SPEC.md`.
