// views/pages/monitoring.js — dulu monitor(). Slider + POST (progressive enhancement).
import { esc } from "../../utils/escape.js";
import { slugOf } from "../../utils/format.js";
import { csrfHiddenInput } from "../../middleware/csrf.js";
import { bar, badge } from "../partials/index.js";

export function monitoringPage({ req, item, proker, avg }) {
  const csrf = csrfHiddenInput(req);
  const head = `<div class="mod-head">
    <a class="back" href="/menu"><i class="bi bi-arrow-left" aria-hidden="true"></i> Menu utama</a>
    <div class="mod-title"><span class="mc-icon"><i class="bi ${esc(item.icon)}" aria-hidden="true"></i></span>
      <div><h1>${esc(item.label)}</h1><p>${esc(item.desc)}</p></div></div></div>`;

  const avgPanel = `<section class="panel avg-panel"><h2>Rata-rata progres seluruh program</h2>
    <p class="avg"><strong id="monAvg">${avg}%</strong></p>
    <div class="bar" id="monBar"><i style="width:${avg}%"></i></div></section>`;

  const list = proker.map((p, i) => {
    const prog = Number(p.progres) || 0;
    return `<li class="mon-item panel">
      <div class="mon-top"><h2>${esc(p.nama)}</h2>${badge(p.status)}</div>
      <p class="mon-meta">${esc(p.divisi)} · Target ${esc(p.target)}</p>
      ${bar(prog).replace('class="bar"', 'class="bar"')}
      <form method="POST" action="/m/monitoring/${esc(String(p.id))}/progres" class="mon-range" data-prog-form>
        ${csrf}
        <span>Progres: <b class="mon-pct">${prog}%</b></span>
        <input type="range" min="0" max="100" step="5" value="${prog}" name="progres" data-prog="${i}"
          aria-label="Progres ${esc(p.nama)}" data-csrf="${esc(csrfTokenAttr(req))}">
        <noscript><button type="submit" class="btn btn-outline btn-sm">Simpan</button></noscript>
      </form>
    </li>`;
  }).join("");

  return `<div class="page page-module" data-page="module">${head}
    <div class="mod-body">${avgPanel}<ul class="mon-list">${list}</ul></div></div>`;
}

function csrfTokenAttr(req) { return req.session?.csrf || ""; }
