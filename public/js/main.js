/* public/js/main.js — vanilla progressive enhancement (dulu main.js SPA; router hash dihapus). */
(function () {
  "use strict";

  // tahun footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // toast
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  // toggle password
  document.querySelectorAll(".toggle-pass").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = btn.closest(".input-wrap").querySelector("input");
      if (!input) return;
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-pressed", String(show));
      btn.setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
      var icon = btn.firstElementChild;
      if (icon) icon.className = show ? "bi bi-eye-slash" : "bi bi-eye";
    });
  });

  // toggle add-form
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act='toggle']");
    if (!b) return;
    var id = b.getAttribute("data-target") || "addForm";
    var f = document.getElementById(id);
    if (!f) return;
    f.hidden = !f.hidden;
    if (!f.hidden) { var first = f.elements[0]; if (first && first.type !== "hidden") first.focus(); }
  });

  // confirm hapus
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (form.matches("[data-confirm]")) {
      if (!window.confirm(form.getAttribute("data-confirm") || "Hapus data ini?")) e.preventDefault();
    }
  });

  // validasi ringan klien (server tetap memvalidasi)
  document.querySelectorAll("form[novalidate]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      if (!form.checkValidity()) { e.preventDefault(); form.reportValidity(); }
    });
  });

  // Monitoring slider: update live + POST (progressive; noscript fallback ada)
  document.querySelectorAll("[data-prog-form]").forEach(function (form) {
    var range = form.querySelector('input[type="range"]');
    var pct = form.querySelector(".mon-pct");
    var barFill = form.closest(".mon-item").querySelector(".bar i");
    var csrf = (form.querySelector('input[name="_csrf"]') || {}).value || "";
    var monAvg = document.getElementById("monAvg");
    var monBar = document.querySelector("#monBar i");
    var timer;

    function paint() {
      var v = range.value;
      if (pct) pct.textContent = v + "%";
      if (barFill) barFill.style.width = v + "%";
    }

    range.addEventListener("input", function () {
      paint();
      clearTimeout(timer);
      timer = setTimeout(function () {
        var body = new URLSearchParams();
        body.set("progres", range.value);
        body.set("_csrf", csrf);
        fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json", "X-Requested-With": "fetch" },
          body: body.toString(),
          credentials: "same-origin"
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
          if (!data) return;
          // update badge status
          var item = form.closest(".mon-item");
          var badgeEl = item.querySelector(".badge");
          if (badgeEl && data.proker) {
            badgeEl.textContent = data.proker.status;
            badgeEl.className = "badge b-" + String(data.proker.status).toLowerCase().replace(/\s+/g, "-");
          }
          if (data.avg != null) {
            if (monAvg) monAvg.textContent = data.avg + "%";
            if (monBar) monBar.style.width = data.avg + "%";
          }
          toast("Progres diperbarui.");
        }).catch(function () {});
      }, 250);
    });
    // JS aktif: cegah submit native slider (fallback tetap ada)
    form.addEventListener("submit", function (e) { if (window.fetch) e.preventDefault(); });
  });

})();
