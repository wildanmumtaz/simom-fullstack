// views/pages/crud.js — halaman modul CRUD (dulu crud()/drawRows() di main.js).
import { esc } from "../../utils/escape.js";
import { rp, tgl } from "../../utils/format.js";
import { csrfHiddenInput } from "../../middleware/csrf.js";
import { badge, stat, flash } from "../partials/index.js";

export function renderCrud({ req, item, cfg, key, slug, rows, q = "", keuanganSummary = null, message = "" }) {
  const csrf = csrfHiddenInput(req);
  const base = `/m/${esc(slug)}`;

  const stats = (key === "keuangan" && keuanganSummary)
    ? `<div class="stats">${
        stat("bi-arrow-down-circle", rp(keuanganSummary.masuk), "Pemasukan") +
        stat("bi-arrow-up-circle", rp(keuanganSummary.keluar), "Pengeluaran") +
        stat("bi-wallet2", rp(keuanganSummary.saldo), "Saldo kas")
      }</div>`
    : "";

  const fields = cfg.fields.map((x) => {
    const [name, label, type, options] = x;
    const id = "f_" + name;
    const inp = type === "select"
      ? `<select id="${id}" name="${esc(name)}">${(options || []).map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select>`
      : `<input id="${id}" name="${esc(name)}" type="${esc(type)}" required${type === "number" ? ' min="0" step="any"' : ""}>`;
    return `<div class="lt-field"><label for="${id}">${esc(label)}</label>${inp}</div>`;
  }).join("");

  const head = cfg.cols.map((x) => `<th>${esc(x[1])}</th>`).join("") + `<th><span class="sr-only">Aksi</span></th>`;

  const body = rows.length
    ? rows.map((r) => `<tr>${cfg.cols.map((x) => `<td data-label="${esc(x[1])}">${cell(x[0], r[x[0]])}</td>`).join("")}
        <td class="td-act">
          <form method="POST" action="${base}/${esc(String(r.id))}/delete" class="inline-form" data-confirm="Hapus data ini?">
            ${csrf}<button type="submit" class="icon-btn" aria-label="Hapus data"><i class="bi bi-trash3" aria-hidden="true"></i></button>
          </form>
        </td></tr>`).join("")
    : `<tr><td colspan="${cfg.cols.length + 1}" class="empty">${q ? "Tidak ada data yang cocok dengan pencarian." : "Belum ada data. Klik Tambah untuk mulai."}</td></tr>`;

  return `<div class="page page-module" data-page="module">
    <div class="mod-head">
      <a class="back" href="/menu"><i class="bi bi-arrow-left" aria-hidden="true"></i> Menu utama</a>
      <div class="mod-title">
        <span class="mc-icon"><i class="bi ${esc(item.icon)}" aria-hidden="true"></i></span>
        <div><h1>${esc(item.label)}</h1><p>${esc(item.desc)}</p></div>
      </div>
    </div>
    <div class="mod-body">
      ${flash(message)}
      ${stats}
      <div class="toolbar">
        <form method="GET" action="${base}" class="search" role="search">
          <i class="bi bi-search" aria-hidden="true"></i>
          <input type="search" name="q" value="${esc(q)}" placeholder="Cari data" aria-label="Cari data">
        </form>
        <button type="button" class="btn btn-primary btn-sm" data-act="toggle" data-target="addForm"><i class="bi bi-plus-lg" aria-hidden="true"></i> Tambah</button>
      </div>
      <form class="add-form" id="addForm" method="POST" action="${base}" hidden>
        ${csrf}
        ${fields}
        <div class="af-actions">
          <button type="submit" class="btn btn-accent btn-sm">Simpan</button>
          <button type="button" class="btn btn-outline btn-sm" data-act="toggle" data-target="addForm">Batal</button>
        </div>
      </form>
      <div class="table-wrap"><table class="tbl"><thead><tr>${head}</tr></thead><tbody id="tb">${body}</tbody></table></div>
    </div>
  </div>`;
}

function cell(col, v) {
  if (col === "jumlah") return rp(v);
  if (col === "tanggal") return esc(tgl(v));
  if (col === "status" || col === "jenis") return badge(v ?? "");
  return esc(v ?? "");
}
