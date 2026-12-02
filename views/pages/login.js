import { esc } from "../../utils/escape.js";
import { csrfHiddenInput } from "../../middleware/csrf.js";
import { flash } from "../partials/index.js";

export function loginPage({ req, errors = {}, values = {}, message = "", next = "", googleEnabled = false } = {}) {
  const csrf = csrfHiddenInput(req);
  const email = values.email || "";
  return `<section class="page page-login" data-page="login" aria-labelledby="loginTitle">
    <div class="login-stage">
      <span class="float-tile ft-1"><i class="bi bi-clipboard2-data" aria-hidden="true"></i></span>
      <span class="float-tile ft-2"><i class="bi bi-pc-display-horizontal" aria-hidden="true"></i></span>
      <span class="float-tile ft-3"><i class="bi bi-file-earmark-bar-graph" aria-hidden="true"></i></span>
      <span class="float-tile ft-4"><i class="bi bi-graph-up-arrow" aria-hidden="true"></i></span>

      <form class="login-card" id="loginForm" method="POST" action="/login" novalidate>
        ${csrf}
        <input type="hidden" name="next" value="${esc(next)}">
        <div class="login-head">
          <h1 id="loginTitle">Masuk ke SIMOM</h1>
          <p>Isi data berikut untuk membuka menu organisasi.</p>
        </div>
        ${flash(message)}

        <div class="field ${errors.email ? "has-error" : ""}">
          <label for="email">Email</label>
          <div class="input-wrap">
            <i class="bi bi-envelope" aria-hidden="true"></i>
            <input type="email" id="email" name="email" autocomplete="email" inputmode="email"
              placeholder="nama@gmail.com" required aria-describedby="emailErr" value="${esc(email)}"
              ${errors.email ? 'aria-invalid="true"' : ""}>
          </div>
          <p class="error" id="emailErr" role="alert">${esc(errors.email || "")}</p>
        </div>

        <div class="field ${errors.password ? "has-error" : ""}">
          <label for="password">Password</label>
          <div class="input-wrap">
            <i class="bi bi-lock" aria-hidden="true"></i>
            <input type="password" id="password" name="password" autocomplete="current-password"
              placeholder="Minimal 6 karakter" required aria-describedby="passwordErr"
              ${errors.password ? 'aria-invalid="true"' : ""}>
            <button type="button" class="toggle-pass" id="togglePass" aria-label="Tampilkan password" aria-pressed="false">
              <i class="bi bi-eye" aria-hidden="true"></i>
            </button>
          </div>
          <p class="error" id="passwordErr" role="alert">${esc(errors.password || "")}</p>
        </div>

        <div class="login-actions">
          <a href="/" class="btn btn-ghost"><i class="bi bi-arrow-left" aria-hidden="true"></i> Kembali</a>
          <button type="submit" class="btn btn-accent">Submit <i class="bi bi-arrow-right" aria-hidden="true"></i></button>
        </div>

        ${googleEnabled ? `<div class="oauth-row">
          <a class="btn btn-outline btn-sm" href="/auth/google"><i class="bi bi-google" aria-hidden="true"></i> Masuk dengan Google</a>
        </div>` : ""}

        <p class="muted" style="text-align:center;margin-top:6px">
          Belum punya akun? <a href="/register" style="text-decoration:underline">Daftar</a>
        </p>
      </form>
    </div>
  </section>`;
}
