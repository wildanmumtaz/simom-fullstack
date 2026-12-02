import { layout } from "../views/layouts/layout.js";
import { monitoringPage } from "../views/pages/monitoring.js";
import { MENU_ITEMS, APP_TITLE } from "../config/constants.js";
import { html, redirect, parseBody, json } from "../utils/http.js";
import { verifyCsrf } from "../middleware/csrf.js";
import * as Proker from "../models/Proker.js";

const item = MENU_ITEMS.find((m) => m.slug === "monitoring");

export async function monitoring(req, res) {
  const proker = await Proker.list();
  const avg = await Proker.avgProgres();
  const body = monitoringPage({ req, item, proker, avg });
  html(res, layout(body, { title: `Monitoring · ${APP_TITLE}`, user: req.user, req, active: "menu" }));
}

export async function setProgres(req, res) {
  req.body = await parseBody(req);
  if (!verifyCsrf(req, res)) return;
  const id = req.params.id;
  const progres = req.body.progres;
  const updated = await Proker.setProgres(id, progres);
  const avg = await Proker.avgProgres();
  // JSON untuk fetch JS; fallback PRG
  if ((req.headers["accept"] || "").includes("application/json") || req.headers["x-requested-with"] === "fetch") {
    return json(res, { ok: true, proker: updated, avg });
  }
  redirect(res, `/m/monitoring?ok=${encodeURIComponent("Progres diperbarui.")}`);
}
