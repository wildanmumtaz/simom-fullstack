# Security Policy — SIMOM

## Pelaporan kerentanan

**Jangan** buka issue publik untuk kerentanan keamanan. Laporkan **privat** ke pemelihara (kontak proyek; placeholder `security@example.com` — ganti dengan kontak nyata sebelum publish). Sertakan: deskripsi, langkah reproduksi, dampak, versi/commit, mitigasi sementara. Kami berusaha merespons & memperbaiki; kredit bila diinginkan. **Jangan** uji serangan terhadap sistem nyata/data pengguna.

## Versi didukung

| Versi | Status |
|---|---|
| `2.x` (fullstack vanilla + NeonDB) | didukung |
| `1.x` / kode statis lama | tidak didukung (backup `_archive`) |

## Ruang lingkup

`server.js`,`app.js`,`controllers`,`models`,`middleware`,`services`,`routes`,`views`,`public`,`database`,`scripts`,`config`,`routes`, dependency `@neondatabase/serverless`, config env, Neon. 

## Praktik keamanan (implementasi)

- **Secret**: `DATABASE_URL`,`DIRECT_URL`,`SESSION_SECRET`,`GOOGLE_CLIENT_SECRET`,password **tidak** di repo/log/commit; `.env` gitignored; `.env.example` tanpa nilai; prod pakai secret manager. `password_hash` tidak ke view. 
- **DB**: Neon SSL; **parameterized SQL**; identifier allowlist; least privilege; migrasi `DIRECT_URL`. 
- **Auth**: scrypt+salt; pesan sama anti-enumeration; rate limit; **OAuth `state`**; `email_verified`; **session fixation** rotate; `httpOnly`+`secure`+`sameSite=Lax`; `destroySession`. 
- **CSRF**: synchronizer `_csrf`/`X-CSRF-Token`. 
- **XSS**: `esc` semua output; `jsonForScript`; CSP. 
- **HTTP**: `X-Content-Type-Options`,`X-Frame-Options DENY`,`Referrer-Policy`,`COOP`,HSTS prod; `safeNext`; `notFound`; error tidak bocorkan stack prod. 
- **Static**: anti path-traversal. 
- **Cookie**: nama, attributes. 
- **Dependency**: `npm audit`; versi terkini. 

## Batasan

Single-tenant; tidak ada RBAC penuh; rate limit in-memory per proses; sesi server-side butuh DB. 

## Disclaimer

Disediakan "as is" MIT; tidak menjamin bebas kerentanan. 

## Kepatuhan

Jangan akses data user tanpa hak. Laporkan insiden ke pemelihara. 
