# DESIGN — Design System SIMOM

Dokumen ini mengunci desain visual SIMOM, diturunkan dari `style.css` asli (kini `public/css/style.css`). Tujuan: menjaga **paritas** saat migrasi fullstack. Bahasa UI: **Bahasa Indonesia**. Lihat `ARCHITECTURE.md`.

## 1. Arah desain

**"Studio kreatif": krem hangat + hitam + oranye, tipografi grotesk tebal, kartu membulat, tombol pil.** Bersih, hangat, modern, aksesibel. Satu aksen (oranye) di atas krem/hitam.

## 2. Token warna (`:root`)

| Token | Nilai | Fungsi |
|---|---|---|
| `--bg` | `#f4f0ea` | latar halaman (krem) |
| `--surface` | `#ebe6de` | kartu |
| `--surface-2` | `#e2dcd2` | isian/bar/progress track |
| `--ink` | `#141210` | teks/utama/hitam |
| `--ink-soft` | `#5f5a54` | teks sekunder |
| `--line` | `#d6cfc5` | border |
| `--accent` | `#ff5b14` | oranye aksen |
| `--accent-deep` | `#e04a08` | hover aksen |
| `--on-dark` | `#f7f3ed` | teks di atas hitam |
| (dark panel) | `#141210` | login/CTA/add-form |
| (muted on dark) | `#b9b2a9` | teks sekunder di hitam |
| (error) | `#ff7a7a` border / `#ff9d8a` teks | error field |
| hero SVG | `#FF5B14/#FF9A3C/#141210/#4a443e/#1c1917/#0a0908/#fff` | orbit |

## 3. Tipografi

- `--font: "Inter Tight","Helvetica Neue",Arial,system-ui,sans-serif`.
- Inter Tight via Google Fonts (`wght@400;500;600;700;800`); fallback system.
- Bobot 400/500/600/700/800; heading 700/800; `letter-spacing` ketat (`-.01..-.045em`); `line-height` 1.05–1.5.
- Skala responsif `clamp()` (mis. `display` `clamp(4.5rem,14vw,10.5rem)`); base 16px; `-webkit-font-smoothing`.
- `lang="id"`.

## 4. Shape & spacing

- `--r-sm:12px`, `--r-md:20px`, `--r-lg:28px`, `--r-pill:999px`.
- `--header-h:76px` (`68px` ≤640px); `--pad:clamp(20px,4vw,56px)`.
- Shadows: header blur; login `0 30px 60px -30px ...`; float-tile; toast `0 20px 40px -16px`; accent glow.
- `--ease:cubic-bezier(.22,.8,.24,1)`; transitions ~.2s; `pageIn .5s`; `spin` orbit.

## 5. Motion & aksesibilitas

- `pageIn`, `spin` (orbit-a/b/c), hover transforms, `:focus-visible` outline 3px accent, smooth scroll.
- **`@media (prefers-reduced-motion: reduce)`**: animasi/transition ~0.
- `aria-hidden`, `aria-label`, `aria-current`, `aria-invalid`, `aria-pressed`, `aria-describedby`, `role="alert/status"`, `sr-only`, **skip-link**, `:focus-visible`, kontras, `lang="id"`, `alt`/`focusable=false`.
- **`@media print`**: sembunyikan header/footer/toolbar/toast/aksi; `background:#fff`.

## 6. Layout

- Header sticky `grid 1fr auto 1fr`; brand; nav; aksi. 
- `.page` `pageIn`. 
- Hero 2-kolom + orbit SVG + `.art-core`. 
- `.menu-grid` 3→2→1; `.menu-card`; `.menu-deco`. 
- `.mod-*`; `.stats(-4)`; `.panels`; `.plist`; tabel `.table-wrap/.tbl`; **tabel→kartu** ≤640. 
- Footer flex. Toast bottom-center.
- **Responsif** `@media max-width:960px` & `640px`.

## 7. Komponen

`.btn` (+`-primary`,`-accent`,`-outline`,`-ghost`,`-sm`,`-lg`); `.skip-link`; `.nav-link`; `.brand`; `.menu-card`(`.mc-top`,`.mc-icon`,`.mc-go`,`.mc-label`,`.mc-desc`); `.float-tile`; `.menu-deco`; `.login-card`; `.field`/`.input-wrap`/`.error`/`.has-error`; `.toggle-pass`; `.badge b-*`; `.stat`; `.panel`; `.bar`; `.table-wrap`/`.tbl`; `.empty`; `.icon-btn`; `.toolbar`/`.search`; `.add-form`/`.lt-field`/`.af-actions`; `.mon-*`; `.rep-grid`/`.rep`; `.toast`; `.muted`; `.sr-only`. 
**Tambahan fullstack**: `.inline-form`, `.oauth-row`, `.flash`, `a.menu-card`.

## 8. Status badge (`b-<slug>`)

- `b-aktif`,`b-selesai`,`b-masuk` → ink. `b-berjalan`,`b-keluar` → accent. `b-nonaktif` → outline. `b-direncanakan` default surface-2. `slugOf`.

## 9. Ikon

**Bootstrap Icons 1.11.3** CDN. Modul: dashboard `bi-speedometer2`, anggota `bi-people-fill`, proker `bi-clipboard2-check`, kegiatan `bi-calendar-event`, keuangan `bi-cash-stack`, administrasi `bi-folder2-open`, monitoring `bi-graph-up-arrow`, laporan `bi-file-earmark-bar-graph`. Lainnya: `bi-mortarboard-fill`, `bi-arrow-right/left`, `bi-box-arrow-right`, `bi-plus-lg`, `bi-trash3`, `bi-search`, `bi-printer`, `bi-download`, `bi-eye/eye-slash`, `bi-lock`, `bi-person`, `bi-envelope`, `bi-google`, dst. `aria-hidden`.

## 10. Voice & copy

Bahasa Indonesia. Label konsisten: **Masuk/Keluar**, **Log in**, **Tambah/Simpan/Batal/Hapus**, **Cari data**, **Cetak/Unduh CSV**, **Kembali/Kembali ke beranda/Menu utama**. Kalimat pendek. Kosong: *"Belum ada data…"* / *"Tidak ada data yang cocok dengan pencarian."*. Konfirmasi: *"Hapus data ini?"*. Sapaan *"Halo, <nama depan>."*. 

## 11. Teks halaman inti (paritas)

- Beranda: eyebrow *"Banda Aceh"*, *"Universitas Islam Negeri Ar-Raniry"*, `SIMOM.`, *"Sistem Informasi Manajemen Organisasi Mahasiswa"*, *"Platform digital mahasiswa"*, CTA `Log in`, pita *"Satu tempat untuk seluruh kegiatan organisasi…"*.
- Login: *"Masuk ke SIMOM"*, *"Isi data berikut untuk membuka menu organisasi."*, field **Email/Password** (dulu **Gmail**; sekarang email + OAuth Google), *"Minimal 6 karakter"*, **Submit**, *"Kembali"*. Tambahan *"Masuk dengan Google"* & *"Daftar"*.
- Menu: *"Menu utama"*, *"Halo, <nama>."*, *"Pilih bagian organisasi yang ingin kamu kelola."*.
- Footer: *"© <tahun> SIMOM · UIN Ar-Raniry Banda Aceh. Hak cipta dilindungi."* + *"Dibuat oleh Wildan Mumtaz"*.

## 12. Token implementasi & konversi

CSS tidak perlu build. Path `style.css`→`/css/style.css`. `main.js`→`/js/main.js`. Tidak ada perubahan kelas agar paritas. 

## 13. Aset

Font Google CDN + Bootstrap Icons CDN; SVG inline; `favicon.ico` (opsional `public/img`). Tidak ada gambar raster wajib.

## 14. Cetak

`@media print` + `window.print()`; halaman `/m/laporan/print`.
