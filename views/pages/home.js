import { heroOrbit } from "../partials/heroOrbit.js";

export function homePage() {
  return `<section class="page page-home" data-page="home" aria-labelledby="homeTitle">
    <div class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span>Banda Aceh</p>
        <p class="campus">Universitas Islam Negeri<br>Ar-Raniry</p>
        <h1 id="homeTitle" class="display">SIMOM<span class="dot">.</span></h1>
        <p class="hero-sub">Sistem Informasi Manajemen Organisasi Mahasiswa</p>
        <p class="hero-note">Platform digital mahasiswa</p>
        <div class="hero-actions"><a href="/login" class="btn btn-primary btn-lg">Log in <i class="bi bi-arrow-right" aria-hidden="true"></i></a></div>
      </div>
      ${heroOrbit()}
    </div>

    <div class="cta-band">
      <div>
        <h2>Satu tempat untuk seluruh kegiatan organisasi.</h2>
        <p>Anggota, program kerja, keuangan, sampai laporan, tersusun rapi dan bisa dipantau bersama.</p>
      </div>
      <a href="/login" class="btn btn-accent">Log in <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
    </div>
  </section>`;
}
