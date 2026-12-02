import { layout } from "../views/layouts/layout.js";
import { homePage } from "../views/pages/home.js";
import { APP_TITLE } from "../config/constants.js";
import { html } from "../utils/http.js";

export async function home(req, res) {
  html(res, layout(homePage(), { title: APP_TITLE, user: req.user, req, active: "home" }));
}
