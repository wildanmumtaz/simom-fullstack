// controllers/crudFactory.js — controller CRUD generik per modul (tabel CRUD).
import { layout } from "../views/layouts/layout.js";
import { renderCrud } from "../views/pages/crud.js";
import { CFG, MENU_ITEMS, APP_TITLE } from "../config/constants.js";
import { html, redirect, parseBody } from "../utils/http.js";
import { validateModule } from "../utils/validate.js";
import { verifyCsrf } from "../middleware/csrf.js";
import * as crud from "../models/crud.js";

export function makeCrudController({ slug, tableKey, model = null }) {
  const cfg = CFG[tableKey];
  const item = MENU_ITEMS.find((m) => m.slug === slug) || { label: slug, desc: "", icon: "bi-folder", slug };

  return {
    async list(req, res) {
      const q = req.query.q || "";
      const rows = model ? await model.list(q) : await crud.list(cfg.table, { q, searchable: cfg.searchable });
      let keuanganSummary = null;
      if (tableKey === "keuangan") {
        const Keuangan = await import("../models/Keuangan.js");
        keuanganSummary = await Keuangan.summary();
      }
      const message = req.query.ok || req.query.err || "";
      const body = renderCrud({ req, item, cfg, key: tableKey, slug, rows, q, keuanganSummary, message });
      html(res, layout(body, { title: `${item.label} · ${APP_TITLE}`, user: req.user, req, active: "menu" }));
    },

    async create(req, res) {
      req.body = await parseBody(req);
      if (!verifyCsrf(req, res)) return;
      const { ok, errors, values } = validateModule(tableKey, cfg, req.body);
      if (!ok) {
        // kembali ke halaman dengan pesan singkat (PRG sederhana)
        const msg = Object.values(errors)[0] || "Data tidak valid.";
        return redirect(res, `/m/${slug}?err=${encodeURIComponent(msg)}`);
      }
      if (model && model.create) await model.create(values);
      else await crud.create(cfg.table, values);
      redirect(res, `/m/${slug}?ok=${encodeURIComponent("Data ditambahkan.")}`);
    },

    async remove(req, res) {
      req.body = await parseBody(req);
      if (!verifyCsrf(req, res)) return;
      const id = req.params.id;
      if (model && model.remove) await model.remove(id); else await crud.remove(cfg.table, id);
      redirect(res, `/m/${slug}?ok=${encodeURIComponent("Data dihapus.")}`);
    },
  };
}

