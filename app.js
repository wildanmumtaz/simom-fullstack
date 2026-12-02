// app.js — wiring: router + middleware + static + security headers + error handling.
import { attachSession } from "./middleware/session.js";
import { loadUser } from "./middleware/auth.js";
import { serveStatic } from "./middleware/staticFiles.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { layout } from "./views/layouts/layout.js";
import { notFoundPage } from "./views/pages/notFound.js";
import { errorPage } from "./views/pages/error.js";
import { registerWeb } from "./routes/web.js";
import { registerApi } from "./routes/api.js";
import { env } from "./config/env.js";

const routes = [];

export function add(method, pattern, ...handlers) {
  const { regex, keys } = compile(pattern);
  routes.push({ method: method.toUpperCase(), regex, keys, handlers });
}

function compile(pattern) {
  const keys = [];
  const src = pattern
    .replace(/[.+*?^${}()|[\]\\]/g, "\\$&") // escape regex chars kecuali :
    .replace(/:([a-zA-Z_][a-zA-Z0-9_]*)/g, (_, k) => { keys.push(k); return "([^/]+)"; });
  return { regex: new RegExp(`^${src}$`), keys };
}

function match(route, method, pathname) {
  if (route.method !== method) return null;
  const m = route.regex.exec(pathname);
  if (!m) return null;
  const params = {};
  route.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
  return params;
}

registerWeb(add);
registerApi(add);

export async function handle(req, res) {
  try {
    setSecurityHeaders(res);
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;

    // static assets
    if (req.method === "GET" && isStaticPath(pathname)) {
      const served = await serveStatic(req, res, pathname);
      if (served) return;
    }

    req.query = Object.fromEntries(url.searchParams.entries());
    req.params = {};

    // sesi + user
    await attachSession(req, res);
    await loadUser(req);

    // dispatch
    for (const route of routes) {
      const params = match(route, req.method, pathname);
      if (!params) continue;
      req.params = params;
      await runChain(req, res, route.handlers);
      return;
    }

    // 404
    notFoundHandler(req, res, () => layout(notFoundPage(), { title: "404 · SIMOM", user: req.user, req }));
  } catch (err) {
    errorHandler(err, req, res, (msg, status) => layout(errorPage(msg, status), { title: "Error · SIMOM", user: req?.user, req }));
  }
}

async function runChain(req, res, handlers) {
  let i = 0;
  async function next() {
    if (i >= handlers.length) return;
    const h = handlers[i++];
    if (res.writableEnded) return;
    await h(req, res, next);
  }
  await next();
}

function isStaticPath(p) {
  return p.startsWith("/css/") || p.startsWith("/js/") || p.startsWith("/img/") ||
    p.startsWith("/public/") || p.startsWith("/assets/") ||
    p === "/favicon.ico" || p === "/robots.txt" || /\.(css|js|png|jpg|jpeg|gif|svg|webp|ico|woff|woff2|ttf|map|txt|pdf)$/i.test(p);
}

function setSecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Content-Security-Policy",
    "default-src 'self'; img-src 'self' data: https:; font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; " +
    "script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://accounts.google.com");
  if (env.isProd) res.setHeader("Strict-Transport-Security", "max-age=15552000; includeSubDomains");
}
