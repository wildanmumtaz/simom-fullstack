// views/pages/laporan.js — dulu report().
import { esc } from "../../utils/escape.js";
import { rp, tgl, today } from "../../utils/format.js";
import { csrfHiddenInput } from "../../middleware/csrf.js";

export function laporanPage({ req, item, data }) {
  const { anggotaTotal, anggotaAktif, prokerTotal, prokerSelesai, kegiatanTotal, kegiatanUpcoming, keuangan, administrasiTotal } = data;
  const head = `<div class="mod-head">
    <a class="back" href="/menu"><i class="bi bi-arrow-left" aria-hidden="true"></i> Menu utama</a>
    <div class="mod-title"><span class="mc-icon"><i class="bi ${esc(item.icon)}" aria-hidden="true"></i></span>
      <div><h1>${esc(item.label)}</h1><p>${esc(item.desc)}</p></div></div></div>`;

  const R = [
    ["anggota", "bi-people-fill", "Laporan keanggotaan", `${anggotaTotal} anggota terdata, ${anggotaAktif} aktif.`],
    ["proker", "bi-clipboard2-check", "Laporan program kerja", `${prokerTotal} program, ${prokerSelesai} selesai.`],
    ["kegiatan", "bi-calendar-event", "Laporan kegiatan", `${kegiatanTotal} kegiatan, ${kegiatanUpcoming} akan datang.`],
    ["keuangan", "bi-cash-stack", "Laporan keuangan", `Masuk ${rp(keuangan.masuk)}, keluar ${rp(keuangan.keluar)}, saldo ${rp(keuangan.saldo)}.`],
    ["administrasi", "bi-folder2-open", "Laporan administrasi", `${administrasiTotal} surat dan arsip tercatat.`],
  ];

  const grid = R.map((r) =>
    `<li class="panel rep"><span class="mc-icon"><i class="bi ${r[1]}" aria-hidden="true"></i></span><h2>${esc(r[2])}</h2><p>${esc(r[3])}</p>
      ${r[0] !== "administrasi" ? `<a class="btn btn-outline btn-sm" href="/m/laporan/csv/${r[0]}"><i class="bi bi-download" aria-hidden="true"></i> Unduh CSV</a>`
        : `<a class="btn btn-outline btn-sm" href="/m/laporan/csv/administrasi"><i class="bi bi-download" aria-hidden="true"></i> Unduh CSV</a>`}</li>`).join("");

  return `<div class="page page-module" data-page="module">${head}
    <div class="mod-body">
      <div class="toolbar"><p class="muted">Ringkasan per tanggal ${esc(tgl(today()))}.</p>
        <div><a class="btn btn-primary btn-sm" href="/m/laporan/print"><i class="bi bi-printer" aria-hidden="true"></i> Cetak</a></div>
      </div>
      <ul class="rep-grid">${grid}</ul>
    </div></div>`;
}
