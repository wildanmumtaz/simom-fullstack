// views/partials/heroOrbit.js — SVG orbit hero (dulu inline index.html).
export function heroOrbit() {
  return `<div class="hero-art" aria-hidden="true">
    <svg viewBox="0 0 500 500" class="orbit-svg" focusable="false">
      <defs>
        <linearGradient id="gRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FF5B14" stop-opacity="0" />
          <stop offset="0.35" stop-color="#FF5B14" />
          <stop offset="0.7" stop-color="#FF9A3C" />
          <stop offset="1" stop-color="#FF5B14" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="gRing2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#141210" stop-opacity="0" />
          <stop offset="0.5" stop-color="#141210" stop-opacity=".55" />
          <stop offset="1" stop-color="#141210" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="gSphere" cx=".35" cy=".3" r=".9">
          <stop offset="0" stop-color="#4a443e" />
          <stop offset=".45" stop-color="#1c1917" />
          <stop offset="1" stop-color="#0a0908" />
        </radialGradient>
        <radialGradient id="gGlow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#FF5B14" stop-opacity=".35" />
          <stop offset="1" stop-color="#FF5B14" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="250" cy="250" r="240" fill="url(#gGlow)" />
      <g class="orbit orbit-a"><ellipse cx="250" cy="250" rx="232" ry="84" transform="rotate(-24 250 250)" fill="none" stroke="url(#gRing2)" stroke-width="2" /></g>
      <circle cx="250" cy="250" r="128" fill="url(#gSphere)" />
      <ellipse cx="212" cy="196" rx="46" ry="26" fill="#fff" opacity=".08" transform="rotate(-30 212 196)" />
      <g class="orbit orbit-b"><ellipse cx="250" cy="250" rx="226" ry="78" transform="rotate(-24 250 250)" fill="none" stroke="url(#gRing)" stroke-width="12" stroke-linecap="round" /></g>
      <g class="orbit orbit-c"><ellipse cx="250" cy="250" rx="198" ry="60" transform="rotate(-24 250 250)" fill="none" stroke="url(#gRing)" stroke-width="3" stroke-linecap="round" opacity=".8" /></g>
    </svg>
    <div class="art-core"><i class="bi bi-mortarboard-fill"></i></div>
  </div>`;
}
