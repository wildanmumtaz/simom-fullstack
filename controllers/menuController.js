import { layout } from "../views/layouts/layout.js";
import { menuPage } from "../views/pages/menu.js";
import { APP_TITLE } from "../config/constants.js";
import { html } from "../utils/http.js";

export async function menu(req, res) {
  html(res, layout(menuPage({ user: req.user }), { title: `Menu · ${APP_TITLE}`, user: req.user, req, active: "menu" }));
}
