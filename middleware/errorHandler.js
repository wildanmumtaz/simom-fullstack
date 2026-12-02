// middleware/errorHandler.js — error handler; jangan bocorkan stack di production.
import { env } from "../config/env.js";

export function notFoundHandler(req, res, view) {
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end(view ? view(req) : `<!doctype html><meta charset="utf-8"><title>404</title><h1>404 · Halaman tidak ditemukan</h1>`);
}

export function errorHandler(err, req, res, view) {
  // eslint-disable-next-line no-console
  console.error("[error]", err?.message || err);
  if (res.headersSent) { try { res.end(); } catch {} return; }
  const status = err?.statusCode || 500;
  const message = env.isProd ? "Terjadi kesalahan server." : (err?.message || "Internal Server Error");
  const acceptsJson = (req.headers["accept"] || "").includes("application/json") || req.url?.startsWith("/api/");
  if (acceptsJson) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: { code: "internal_error", message } }));
    return;
  }
  res.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
  res.end(view ? view(message, status) : `<!doctype html><meta charset="utf-8"><title>Error</title><h1>${status}</h1><p>${escapeHtml(message)}</p>`);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
