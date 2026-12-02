// routes/web.js — tabel route halaman HTML + form. Order matters (spesifik dulu).
import * as home from "../controllers/homeController.js";
import * as auth from "../controllers/authController.js";
import * as menu from "../controllers/menuController.js";
import { dashboard } from "../controllers/dashboardController.js";
import { anggota } from "../controllers/anggotaController.js";
import { proker } from "../controllers/prokerController.js";
import { kegiatan } from "../controllers/kegiatanController.js";
import { keuangan } from "../controllers/keuanganController.js";
import { administrasi } from "../controllers/administrasiController.js";
import * as monitoring from "../controllers/monitoringController.js";
import * as laporan from "../controllers/laporanController.js";
import { requireAuth } from "../middleware/auth.js";

export function registerWeb(add) {
  // publik
  add("GET", "/", home.home);
  add("GET", "/login", auth.showLogin);
  add("POST", "/login", auth.doLogin);
  add("GET", "/register", auth.showRegister);
  add("POST", "/register", auth.doRegister);
  add("POST", "/logout", auth.logout);
  add("GET", "/auth/google", auth.googleStart);
  add("GET", "/auth/google/callback", auth.googleCallback);

  // health
  add("GET", "/healthz", (req, res) => { res.writeHead(200, { "Content-Type": "application/json" }); res.end('{"ok":true}'); });

  // perlu auth
  add("GET", "/menu", requireAuth, menu.menu);

  // dashboard
  add("GET", "/m/dashboard", requireAuth, dashboard);

  // CRUD modules (spesifik dulu)
  registerCrud(add, "anggota", anggota);
  registerCrud(add, "program-kerja", proker);
  registerCrud(add, "kegiatan", kegiatan);
  registerCrud(add, "keuangan", keuangan);
  registerCrud(add, "administrasi", administrasi);

  // monitoring
  add("GET", "/m/monitoring", requireAuth, monitoring.monitoring);
  add("POST", "/m/monitoring/:id/progres", requireAuth, monitoring.setProgres);

  // laporan
  add("GET", "/m/laporan", requireAuth, laporan.laporan);
  add("GET", "/m/laporan/csv/:key", requireAuth, laporan.csv);
  add("GET", "/m/laporan/print", requireAuth, laporan.printLaporan);

  // unknown module slug -> /menu (paritas kode lama)
  add("GET", "/m/:slug", requireAuth, (req, res) => { res.writeHead(303, { Location: "/menu" }); res.end(); });
}

function registerCrud(add, slug, controller) {
  add("GET", `/m/${slug}`, requireAuth, controller.list);
  add("POST", `/m/${slug}`, requireAuth, controller.create);
  add("POST", `/m/${slug}/:id/delete`, requireAuth, controller.remove);
}
