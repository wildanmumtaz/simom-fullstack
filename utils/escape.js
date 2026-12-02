// utils/escape.js — escaping HTML & output (dulu esc() di main.js).
export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// escape untuk konteks attribute
export function escAttr(s) { return esc(s); }

// JSON aman untuk <script> (cegah </script> injection)
export function jsonForScript(v) {
  return JSON.stringify(v ?? null).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}
