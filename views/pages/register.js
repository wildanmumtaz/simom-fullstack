import { esc } from "../../utils/escape.js";
import { csrfHiddenInput } from "../../middleware/csrf.js";
import { flash } from "../partials/index.js";

export function registerPage({ req, errors = {}, values = {}, message = "", googleEnabled = false } = {}) {
  const csrf = csrfHiddenInput(req);
  return `<section class="page page-login" data-page="register" aria-labelledby="regTitle">
    <div class="login-stage">
      <form class="login-card" id="registerForm" method="POST" action="/register" novalidate>
        ${csrf}
        <div class="login-head"><h1 id="regTitle">Daftar SIMOM</h1><p>Buat akun untuk mengakses menu organisasi.</p></div>
        ${flash(message)}

        <div class="field ${errors.nama ? "has-error" : ""}">
          <label for="nama">Nama</label>
          <div class="input-wrap"><i class="bi bi-person" aria-hidden="true"></i>
            <input type="text" id="nama" name="nama" autocomplete="name" placeholder="Nama lengkap" required minlength="3"
              value="${esc(values.nama || "")}" aria-describedby="namaErr" ${errors.nama ? 'aria-invalid="true"' : ""}></div>
          <p class="error" id="namaErr" role="alert">${esc(errors.nama || "")}</p>
        </div>

        <div class="field ${errors.email ? "has-error" : ""}">
          <label for="email">Email</label>
          <div class="input-wrap"><i class="bi bi-envelope" aria-hidden="true"></i>
            <input type="email" id="email" name="email" autocomplete="email" placeholder="nama@gmail.com" required
              value="${esc(values.email || "")}" aria-describedby="emailErr" ${errors.email ? 'aria-invalid="true"' : ""}></div>
          <p class="error" id="emailErr" role="alert">${esc(errors.email || "")}</p>
        </div>

        <div class="field ${errors.password ? "has-error" : ""}">
          <label for="password">Password</label>
          <div class="input-wrap"><i class="bi bi-lock" aria-hidden="true"></i>
            <input type="password" id="password" name="password" autocomplete="new-password" placeholder="Minimal 6 karakter" required minlength="6"
              aria-describedby="passwordErr" ${errors.password ? 'aria-invalid="true"' : ""}>
            <button type="button" class="toggle-pass" id="togglePass" aria-label="Tampilkan password" aria-pressed="false"><i class="bi bi-eye" aria-hidden="true"></i></button></div>
          <p class="error" id="passwordErr" role="alert">${esc(errors.password || "")}</p>
        </div>

        <div class="login-actions">
          <a href="/login" class="btn btn-ghost"><i class="bi bi-arrow-left" aria-hidden="true"></i> Kembali</a>
          <button type="submit" class="btn btn-accent">Daftar <i class="bi bi-arrow-right" aria-hidden="true"></i></button>
        </div>
        ${googleEnabled ? `<div class="oauth-row"><a class="btn btn-outline btn-sm" href="/auth/google"><i class="bi bi-google" aria-hidden="true"></i> Daftar dengan Google</a></div>` : ""}
      </form>
    </div>
  </section>`;
}
