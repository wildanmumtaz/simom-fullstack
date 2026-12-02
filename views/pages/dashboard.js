// views/pages/dashboard.js — dulu dash().
import { esc } from "../../utils/escape.js";
import { rp, tgl } from "../../utils/format.js";
import { stat, bar } from "../partials/index.js";

export function dashboardPage({ item, data }) {
  const { aktif, prokerCount, upcomingCount, saldo, upcoming, proker } = data;

  const head = `<div class="mod-head">
    <a class="back" href="/menu"><i class="bi bi-arrow-left" aria-hidden="true"></i> Menu utama</a>
    <div class="mod-title"><span class="mc-icon"><i class="bi ${esc(item.icon)}" aria-hidden="true"></i></span>
      <div><h1>${esc(item.label)}</h1><p>${esc(item.desc)}</p></div></div></div>`;

  const stats = `<div class="stats stats-4">${
    stat("bi-people-fill", aktif, "Anggota aktif") +
    stat("bi-clipboard2-check", prokerCount, "Program kerja") +
    stat("bi-calendar-event", upcomingCount, "Kegiatan mendatang") +
    stat("bi-wallet2", rp(saldo), "Saldo kas")
  }</div>`;

  const upcomingHtml = upcoming.length
    ? upcoming.slice(0, 4).map((k) => `<li><span>${esc(k.nama)}<small>${esc(k.tempat)}</small></span><time>${esc(tgl(k.tanggal))}</time></li>`).join("")
    : `<li class="empty">Belum ada kegiatan mendatang.</li>`;

  const prokerHtml = proker.map((p) =>
    `<li class="col"><span>${esc(p.nama)}<small>${Number(p.progres) || 0}%</small></span>${bar(p.progres)}</li>`).join("");

  const panels = `<div class="panels">
    <section class="panel"><h2>Kegiatan terdekat</h2><ul class="plist">${upcomingHtml}</ul></section>
    <section class="panel"><h2>Progres program kerja</h2><ul class="plist">${prokerHtml}</ul></section>
  </div>`;

  return `<div class="page page-module" data-page="module">${head}<div class="mod-body">${stats}${panels}</div></div>`;
}
