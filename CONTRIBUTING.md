# Contributing — SIMOM

Terima kasih! SIMOM **fullstack vanilla MVC + NeonDB**. Kontribusi kode, dokumen, test, desain disambut. Bahasa komunikasi & dokumen: **Bahasa Indonesia**; kode (nama var/komentar) jelas.

## Kode etik

Saling menghormati; beri kritik pada kode bukan orang; **jangan** commit secret/data pribadi; **jangan** menyertakan kode yang menipu. 

## Setup

Lihat `docs/WORKFLOW.md`. `npm install`; `.env` dari `.env.example`; `npm run migrate`; `npm run seed`; `npm run dev`. 

## Prinsip

- **Vanilla**: tanpa framework/ORM/TS/build. 
- **MVC**: model tidak tahu HTTP; view tidak tahu SQL; controller tipis. 
- **Parameterized SQL**; **esc** output; **CSRF**; tidak bocorkan secret. 
- **Paritas desain** `docs/DESIGN.md`. 
- **Jujur**: update docs; jangan klaim test sukses kalau tidak dijalankan. 

## Git

Conventional Commits; branch; PR. `.gitattributes` LF. Jangan commit `.env`,`node_modules`,secret. `_archive` tidak di-publish. 

## Style

ESM; `async/await`; 2-space; string konsisten; `esc`; pesan Indonesia; JSDoc ringan opsional. 

## Testing

Tambah test (`node:test`) untuk perubahan logika; jangan melemahkan check; lapor jujur. 

## Docs

Update `docs/*` + `CHANGELOG.md`. 

## Keamanan

Jangan laporkan kerentanan publik; ikuti `SECURITY.md`. 

## Lisensi kontribusi

Dengan menyumbang, Anda setuju kontribusi di bawah **MIT** (`LICENSE`). 

## Cara kontribusi

1. fork/branch. 2. perubahan + docs + test. 3. `npm run migrate/seed` uji di Neon lokal. 4. PR dengan checklist. 5. review. 

## Checklist PR

- [ ] Tanpa framework/ORM/TS/build. 
- [ ] MVC terjaga; parameterized; esc; CSRF. 
- [ ] Tidak commit secret. 
- [ ] Docs + changelog. 
- [ ] Smoke test; tidak klaim palsu. 
