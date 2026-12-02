// views/layouts/layout.js — shell HTML bersama (dulu <header>/<footer> index.html).
import { esc } from "../../utils/escape.js";
import { APP_TITLE } from "../../config/constants.js";
import { csrfHiddenInput } from "../../middleware/csrf.js";

export function layout(content, opts = {}) {
  const {
    title = APP_TITLE,
    description = "SIMOM, Sistem Informasi Manajemen Organisasi Mahasiswa UIN Ar-Raniry Banda Aceh.",
    user = null,
    req = null,
    active = "",
    bodyClass = "",
  } = opts;
  const loggedIn = !!user;
  const csrf = req ? csrfHiddenInput(req) : "";

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body class="${esc(bodyClass)}">
  <a class="skip-link" href="#main">Lewati ke konten</a>

  <header class="site-header">
    <a class="brand" href="/" aria-label="SIMOM, kembali ke beranda">
      <span class="brand-mark"><i class="bi bi-mortarboard-fill" aria-hidden="true"></i></span>
      <span class="brand-text">SIMOM</span>
    </a>

    <nav class="header-nav" aria-label="Navigasi utama">
      <a href="/" class="nav-link ${active === "home" ? "is-active" : ""}" data-nav="home" ${active === "home" ? 'aria-current="page"' : ""}>Beranda</a>
      ${loggedIn
        ? `<a href="/menu" class="nav-link ${active === "menu" ? "is-active" : ""}" data-nav="menu" ${active === "menu" ? 'aria-current="page"' : ""}>Menu</a>`
        : `<a href="/login" class="nav-link ${active === "login" ? "is-active" : ""}" data-nav="login" ${active === "login" ? 'aria-current="page"' : ""}>Masuk</a>`}
    </nav>

    <div class="header-action">
      ${loggedIn
        ? `<form method="POST" action="/logout" class="inline-form">${csrf}<button type="submit" class="btn btn-outline btn-sm"><i class="bi bi-box-arrow-right" aria-hidden="true"></i> Keluar</button></form>`
        : `<a href="/login" class="btn btn-outline btn-sm">Log in <i class="bi bi-arrow-right" aria-hidden="true"></i></a>`}
    </div>
  </header>

  <main id="main" tabindex="-1">
    ${content}
  </main>

  <footer class="site-footer">
    <span>© <span id="year">${new Date().getFullYear()}</span> SIMOM · UIN Ar-Raniry Banda Aceh. Hak cipta dilindungi.</span>
    <span>Dibuat oleh Wildan Mumtaz</span>
  </footer>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="/js/main.js" defer></script>
</body>
</html>`;
}
