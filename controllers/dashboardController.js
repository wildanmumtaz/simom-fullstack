import { layout } from "../views/layouts/layout.js";
import { dashboardPage } from "../views/pages/dashboard.js";
import { MENU_ITEMS, APP_TITLE } from "../config/constants.js";
import { html } from "../utils/http.js";
import * as Anggota from "../models/Anggota.js";
import * as Proker from "../models/Proker.js";
import * as Kegiatan from "../models/Kegiatan.js";
import * as Keuangan from "../models/Keuangan.js";

export async function dashboard(req, res) {
  const item = MENU_ITEMS.find((m) => m.slug === "dashboard");
  const [aktif, prokerCount, upcomingCount, keuangan, upcoming, proker] = await Promise.all([
    Anggota.countAktif(),
    Proker.count(),
    Kegiatan.countUpcoming(),
    Keuangan.summary(),
    Kegiatan.upcoming(4),
    Proker.list(),
  ]);
  const data = { aktif, prokerCount, upcomingCount, saldo: keuangan.saldo, upcoming, proker };
  html(res, layout(dashboardPage({ item, data }), { title: `Dashboard · ${APP_TITLE}`, user: req.user, req, active: "menu" }));
}
