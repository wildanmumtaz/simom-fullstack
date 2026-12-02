import { layout } from "../views/layouts/layout.js";
import { laporanPage } from "../views/pages/laporan.js";
import { MENU_ITEMS, APP_TITLE, CFG } from "../config/constants.js";
import { html, send } from "../utils/http.js";
import { toCsv } from "../services/reportService.js";
import * as Anggota from "../models/Anggota.js";
import * as Proker from "../models/Proker.js";
import * as Kegiatan from "../models/Kegiatan.js";
import * as Keuangan from "../models/Keuangan.js";
import * as Administrasi from "../models/Administrasi.js";
import * as crud from "../models/crud.js";
import { today } from "../utils/format.js";

const item = MENU_ITEMS.find((m) => m.slug === "laporan");

export async function laporan(req, res) {
  const data = await laporanData();
  const body = laporanPage({ req, item, data });
  html(res, layout(body, { title: `Laporan · ${APP_TITLE}`, user: req.user, req, active: "menu" }));
}

async function laporanData() {
  const [anggotaRows, prokerRows, kegiatanRows, keuangan, administrasiRows, upcoming] = await Promise.all([
    Anggota.list(), Proker.list(), Kegiatan.list(), Keuangan.summary(), Administrasi.list(), Kegiatan.upcoming(9999),
  ]);
  return {
    anggotaTotal: anggotaRows.length,
    anggotaAktif: anggotaRows.filter((a) => a.status === "Aktif").length,
    prokerTotal: prokerRows.length,
    prokerSelesai: prokerRows.filter((p) => p.status === "Selesai").length,
    kegiatanTotal: kegiatanRows.length,
    kegiatanUpcoming: upcoming.length,
    keuangan,
    administrasiTotal: administrasiRows.length,
  };
}

const CSV_KEY = { anggota: "anggota", proker: "proker", kegiatan: "kegiatan", keuangan: "keuangan", administrasi: "administrasi" };

export async function csv(req, res) {
  const key = req.params.key;
  const tableKey = CSV_KEY[key];
  if (!tableKey || !CFG[tableKey]) { send(res, 404, "Dataset tidak ditemukan."); return; }
  const rows = await crud.list(CFG[tableKey].table, { searchable: [] });
  const out = toCsv(tableKey, rows);
  send(res, 200, out, {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": `attachment; filename="simom-${key}.csv"`,
  });
}

// Cetak: halaman laporan sederhana + auto print (print CSS dipertahankan).
export async function printLaporan(req, res) {
  const data = await laporanData();
  const rows = [
    ["Laporan keanggotaan", `${data.anggotaTotal} anggota terdata, ${data.anggotaAktif} aktif.`],
    ["Laporan program kerja", `${data.prokerTotal} program, ${data.prokerSelesai} selesai.`],
    ["Laporan kegiatan", `${data.kegiatanTotal} kegiatan, ${data.kegiatanUpcoming} akan datang.`],
    ["Laporan keuangan", `Saldo ${data.keuangan.saldo}.`],
    ["Laporan administrasi", `${data.administrasiTotal} surat dan arsip tercatat.`],
  ].map((r) => `<li class="panel rep"><h2>${r[0]}</h2><p>${r[1]}</p></li>`).join("");
  const page = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Cetak Laporan · SIMOM</title>
    <link rel="stylesheet" href="/css/style.css"></head><body class="print-mode">
    <main class="page page-module" style="padding:24px"><h1>Laporan SIMOM</h1>
    <p class="muted">Ringkasan per tanggal ${today()}.</p><ul class="rep-grid">${rows}</ul></main>
    <script>window.onload=function(){window.print();}<\/script></body></html>`;
  send(res, 200, page, { "Content-Type": "text/html; charset=utf-8" });
}
