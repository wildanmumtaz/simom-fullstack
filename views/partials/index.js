// views/partials/*.js — potongan HTML reusable.
import { esc } from "../../utils/escape.js";
import { slugOf } from "../../utils/format.js";

export function badge(v) { return `<span class="badge b-${slugOf(v)}">${esc(v)}</span>`; }
export function stat(icon, val, label) {
  return `<div class="stat"><i class="bi ${esc(icon)}" aria-hidden="true"></i><strong>${val}</strong><span>${esc(label)}</span></div>`;
}
export function bar(p) { const n = Math.max(0, Math.min(100, Number(p) || 0)); return `<div class="bar"><i style="width:${n}%"></i></div>`; }
export function panel(inner, cls = "") { return `<section class="panel ${esc(cls)}">${inner}</section>`; }
export function muted(s) { return `<p class="muted">${esc(s)}</p>`; }

export function menuCard(item) {
  return `<li>
    <a class="menu-card" href="/m/${esc(item.slug)}" data-label="${esc(item.label)}" data-slug="${esc(item.slug)}">
      <span class="mc-top">
        <span class="mc-icon"><i class="bi ${esc(item.icon)}" aria-hidden="true"></i></span>
        <span class="mc-go"><i class="bi bi-arrow-right" aria-hidden="true"></i></span>
      </span>
      <span>
        <span class="mc-label">${esc(item.label)}</span>
        <span class="mc-desc" style="display:block">${esc(item.desc)}</span>
      </span>
    </a>
  </li>`;
}

export function menuDeco() {
  return `<li class="menu-deco" aria-hidden="true">
    <svg viewBox="0 0 200 200" focusable="false">
      <defs><linearGradient id="gDeco" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ff5b14" stop-opacity="0"/>
        <stop offset=".45" stop-color="#ff5b14"/>
        <stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/>
      </linearGradient></defs>
      <ellipse cx="100" cy="100" rx="88" ry="34" transform="rotate(-24 100 100)" fill="none" stroke="url(#gDeco)" stroke-width="9" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="46" fill="#141210"/>
    </svg>
  </li>`;
}

export function flash(message, kind = "info") {
  if (!message) return "";
  return `<p class="flash flash-${esc(kind)}" role="status">${esc(message)}</p>`;
}
