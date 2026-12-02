import { esc } from "../../utils/escape.js";
export function errorPage(message = "Terjadi kesalahan.", status = 500) {
  return `<section class="page" style="padding:48px var(--pad)">
    <h1>${esc(String(status))}</h1>
    <p class="muted">${esc(message)}</p>
    <p style="margin-top:16px"><a class="btn btn-outline btn-sm" href="/">Kembali ke beranda</a></p>
  </section>`;
}
