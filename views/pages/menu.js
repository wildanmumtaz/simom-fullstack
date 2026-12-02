import { esc } from "../../utils/escape.js";
import { firstName } from "../../utils/format.js";
import { MENU_ITEMS } from "../../config/constants.js";
import { menuCard, menuDeco } from "../partials/index.js";

export function menuPage({ user } = {}) {
  const cards = MENU_ITEMS.map(menuCard).join("") + menuDeco();
  return `<section class="page page-menu" data-page="menu" aria-labelledby="menuTitle">
    <div class="menu-head">
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span>Menu utama</p>
        <h1 id="menuTitle">Halo, <span id="userName">${esc(firstName(user?.nama))}</span>.</h1>
        <p class="menu-sub">Pilih bagian organisasi yang ingin kamu kelola.</p>
      </div>
    </div>
    <ul class="menu-grid" id="menuGrid">${cards}</ul>
  </section>`;
}
