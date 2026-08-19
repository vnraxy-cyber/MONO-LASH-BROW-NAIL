/* =========================================================
   MONO LASH • BROW • NAIL — Main Script
   ========================================================= */

(function () {
  "use strict";

  /* ---------------- NAVBAR TEMPLATE ---------------- */
  const NAV_ITEMS = [
    { label: "Beranda", href: "index.html", key: "home" },
    { label: "Treatment", href: "treatment.html", key: "treatment" },
    { label: "Beautician", href: "beautician.html", key: "beautician" },
    { label: "Membership", href: "membership.html", key: "membership" },
    { label: "Promo", href: "promo.html", key: "promo" },
    { label: "Tentang Kami", href: "about.html", key: "about" },
  ];

  function buildNavbar(activeKey) {
    const links = NAV_ITEMS.map(
      (item) => `
      <li class="nav-item">
        <a class="nav-link ${item.key === activeKey ? "active" : ""}" href="${item.href}">${item.label}</a>
      </li>`
    ).join("");

    return `
    <nav class="navbar navbar-expand-lg navbar-mono fixed-top" id="mainNavbar">
      <div class="container-xl">
        <a class="navbar-brand" href="index.html">
          MONO
          <span class="brand-tagline">LASH &bull; BROW &bull; NAIL</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain" aria-controls="navMain" aria-expanded="false" aria-label="Toggle navigation">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMain">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center">
            ${links}
          </ul>
          <div class="nav-cta">
            <button class="btn btn-pink" type="button" data-bs-toggle="modal" data-bs-target="#bookingModal">Booking Now</button>
            <span class="user-icon" aria-hidden="true"><i class="bi bi-person"></i></span>
          </div>
        </div>
      </div>
    </nav>`;
  }

  /* ---------------- FOOTER TEMPLATE ---------------- */
  function buildFooter() {
    return `
    <footer class="site-footer">
      <div class="container-xl">
        <div class="row g-4 footer-accordion">
          <div class="col-lg-4 col-12 f-col">
            <div class="f-logo">MONO</div>
            <div class="f-tagline">LASH &bull; BROW &bull; NAIL</div>
            <p>Your beauty, our passion. Menjadi versi terbaik dirimu bersama Mono.</p>
            <div class="footer-socials">
              <a href="#" class="icon-btn" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
              <a href="#" class="icon-btn" aria-label="TikTok"><i class="bi bi-tiktok"></i></a>
              <a href="#" class="icon-btn" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
            </div>
          </div>
          <div class="col-lg-2 col-6 f-col">
            <div class="f-col-head"><h6>Menu</h6><i class="bi bi-chevron-down d-lg-none"></i></div>
            <div class="f-col-body">
              <ul>
                <li><a href="index.html">Beranda</a></li>
                <li><a href="treatment.html">Treatment</a></li>
                <li><a href="beautician.html">Beautician</a></li>
                <li><a href="membership.html">Membership</a></li>
                <li><a href="promo.html">Promo</a></li>
                <li><a href="about.html">Tentang Kami</a></li>
              </ul>
            </div>
          </div>
          <div class="col-lg-3 col-6 f-col">
            <div class="f-col-head"><h6>Informasi</h6><i class="bi bi-chevron-down d-lg-none"></i></div>
            <div class="f-col-body">
              <ul>
                <li><a href="#">Cara Booking</a></li>
                <li><a href="#">Pembayaran</a></li>
                <li><a href="#">Kebijakan Privasi</a></li>
                <li><a href="#">Kebijakan Pembatalan</a></li>
                <li><a href="#">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div class="col-lg-3 col-12 f-col">
            <div class="f-col-head"><h6>Kontak</h6><i class="bi bi-chevron-down d-lg-none"></i></div>
            <div class="f-col-body">
              <ul class="f-contact">
                <li><i class="bi bi-geo-alt"></i><span>Mono Beauty Studio, Jl. Contoh Alamat, Bekasi Selatan</span></li>
                <li><i class="bi bi-telephone"></i><span>0821-xxxx-xxxx</span></li>
                <li><i class="bi bi-envelope"></i><span>hello@monobeauty.id</span></li>
                <li><i class="bi bi-clock"></i><span>Senin &ndash; Minggu, 10.00 &ndash; 21.00 WIB</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          &copy; 2024 Mono Lash, Brow, and Nails. All Rights Reserved.
        </div>
      </div>
    </footer>`;
  }

  /* ---------------- BOOKING MODAL TEMPLATE ---------------- */
  function buildModal() {
    return `
    <div class="modal fade modal-mono" id="bookingModal" tabindex="-1" aria-labelledby="bookingModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="bookingModalLabel">Booking Treatment</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form id="bookingForm" novalidate>
              <div class="mb-3">
                <label class="form-label">Nama Lengkap</label>
                <input type="text" class="form-control" id="bkName" placeholder="Masukkan nama kamu" required>
                <div class="invalid-feedback">Nama wajib diisi.</div>
              </div>
              <div class="mb-3">
                <label class="form-label">Nomor WhatsApp</label>
                <input type="tel" class="form-control" id="bkPhone" placeholder="08xx-xxxx-xxxx" required pattern="^[0-9+\\-\\s]{9,15}$">
                <div class="invalid-feedback">Masukkan nomor WhatsApp yang valid.</div>
              </div>
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Pilih Treatment</label>
                  <select class="form-select" id="bkTreatment" required>
                    <option value="" selected disabled>Pilih treatment</option>
                    <option>Eyelash Extension</option>
                    <option>Eyelash Lift</option>
                    <option>Brow Lamination</option>
                    <option>Brow Tint</option>
                    <option>Nail Art</option>
                    <option>Gel Polish</option>
                    <option>Nail Extension</option>
                    <option>Manicure</option>
                    <option>Pedicure</option>
                  </select>
                  <div class="invalid-feedback">Pilih salah satu treatment.</div>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Pilih Beautician</label>
                  <select class="form-select" id="bkBeautician" required>
                    <option value="" selected disabled>Pilih beautician</option>
                    <option>Nabila</option>
                    <option>Cindy</option>
                    <option>Vina</option>
                    <option>Alya</option>
                    <option>Dinda</option>
                    <option>Rara</option>
                  </select>
                  <div class="invalid-feedback">Pilih salah satu beautician.</div>
                </div>
              </div>
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Pilih Tanggal</label>
                  <input type="date" class="form-control" id="bkDate" required>
                  <div class="invalid-feedback">Pilih tanggal booking.</div>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Pilih Jam</label>
                  <input type="time" class="form-control" id="bkTime" required>
                  <div class="invalid-feedback">Pilih jam booking.</div>
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label">Catatan (opsional)</label>
                <textarea class="form-control" id="bkNotes" rows="3" placeholder="Tulis catatan tambahan..."></textarea>
              </div>
              <button type="submit" class="btn btn-pink btn-block-w">Confirm Booking</button>
            </form>
            <div class="booking-success" id="bookingSuccess">
              <div class="bs-icon"><i class="bi bi-check-lg"></i></div>
              <h4>Booking Berhasil!</h4>
              <p>Terima kasih! Tim Mono akan segera menghubungi kamu melalui WhatsApp untuk konfirmasi jadwal.</p>
              <button type="button" class="btn btn-outline-pink mt-2" data-bs-dismiss="modal">Tutup</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ---------------- INJECT LAYOUT ---------------- */
  function injectLayout() {
    const activeKey = document.body.getAttribute("data-page") || "home";
    const navPlaceholder = document.getElementById("navbar-placeholder");
    const footerPlaceholder = document.getElementById("footer-placeholder");
    const modalPlaceholder = document.getElementById("modal-placeholder");

    if (navPlaceholder) navPlaceholder.outerHTML = buildNavbar(activeKey);
    if (footerPlaceholder) footerPlaceholder.outerHTML = buildFooter();
    if (modalPlaceholder) modalPlaceholder.outerHTML = buildModal();
  }

  /* ---------------- NAVBAR SCROLL STATE ---------------- */
  function initNavbarScroll() {
    const nav = document.getElementById("mainNavbar");
    if (!nav) return;
    function onScroll() {
      if (window.scrollY > 20) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- BACK TO TOP ---------------- */
  function initBackToTop() {
    const btn = document.createElement("button");
    btn.className = "back-to-top";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    document.body.appendChild(btn);

    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 500) btn.classList.add("show");
        else btn.classList.remove("show");
      },
      { passive: true }
    );

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- FADE IN ON SCROLL ---------------- */
  function initFadeIn() {
    const items = document.querySelectorAll(".fade-in-up");
    if (!("IntersectionObserver" in window) || !items.length) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------------- IMAGE FALLBACK ---------------- */
  function initImageFallback() {
    document.querySelectorAll("img[data-fallback-bg]").forEach((img) => {
      img.addEventListener("error", function handler() {
        img.removeEventListener("error", handler);
        img.style.background = img.getAttribute("data-fallback-bg");
        img.src =
          "data:image/svg+xml;charset=UTF-8," +
          encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='#FBE0E7'/><text x='50%' y='50%' font-family='sans-serif' font-size='16' fill='#D94772' text-anchor='middle' dominant-baseline='middle'>MONO</text></svg>`
          );
      });
    });
  }

  /* ---------------- GENERIC FILTER (data-filter-group) ---------------- */
  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const groupName = group.getAttribute("data-filter-group");
      const pills = group.querySelectorAll(".filter-pill, .cat-item");
      const targets = document.querySelectorAll(
        `[data-filter-target="${groupName}"]`
      );

      pills.forEach((pill) => {
        pill.addEventListener("click", function () {
          pills.forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          const value = pill.getAttribute("data-filter-value");

          // sync twin controls (desktop sidebar <-> mobile tabs) sharing same group
          document
            .querySelectorAll(
              `[data-filter-group="${groupName}"] [data-filter-value]`
            )
            .forEach((twin) => {
              twin.classList.toggle(
                "active",
                twin.getAttribute("data-filter-value") === value
              );
            });

          targets.forEach((card) => {
            const cats = (card.getAttribute("data-category") || "").split(" ");
            if (value === "all" || cats.includes(value)) {
              card.style.display = "";
              card.classList.remove("fade-in-up");
              void card.offsetWidth;
              card.classList.add("fade-in-up", "in-view");
            } else {
              card.style.display = "none";
            }
          });
        });
      });
    });
  }

  /* ---------------- BOOKING FORM ---------------- */
  function initBookingForm() {
    document.addEventListener("submit", function (e) {
      if (e.target && e.target.id === "bookingForm") {
        e.preventDefault();
        const form = e.target;
        if (!form.checkValidity()) {
          e.stopPropagation();
          form.classList.add("was-validated");
          return;
        }
        form.classList.remove("was-validated");
        form.style.display = "none";
        const success = document.getElementById("bookingSuccess");
        if (success) success.style.display = "block";

        // reset for next open
        setTimeout(() => {
          const modalEl = document.getElementById("bookingModal");
          if (modalEl) {
            modalEl.addEventListener(
              "hidden.bs.modal",
              function resetOnce() {
                form.reset();
                form.classList.remove("was-validated");
                form.style.display = "";
                if (success) success.style.display = "none";
                modalEl.removeEventListener("hidden.bs.modal", resetOnce);
              }
            );
          }
        }, 0);
      }
    });
  }

  /* ---------------- BOOKING TRIGGER PRESET (treatment/beautician cards) ---------------- */
  function initBookingPresets() {
    document.addEventListener("click", function (e) {
      const trigger = e.target.closest("[data-book-treatment], [data-book-beautician]");
      if (!trigger) return;
      const treatment = trigger.getAttribute("data-book-treatment");
      const beautician = trigger.getAttribute("data-book-beautician");
      setTimeout(() => {
        const tSelect = document.getElementById("bkTreatment");
        const bSelect = document.getElementById("bkBeautician");
        if (treatment && tSelect) tSelect.value = treatment;
        if (beautician && bSelect) bSelect.value = beautician;
      }, 150);
    });
  }

  /* ---------------- FOOTER ACCORDION (mobile) ---------------- */
  function initFooterAccordion() {
    document.addEventListener("click", function (e) {
      const head = e.target.closest(".f-col-head");
      if (!head || window.innerWidth >= 768) return;
      const col = head.closest(".f-col");
      if (col) col.classList.toggle("open");
    });
  }

  /* ---------------- INIT ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    injectLayout();
    initNavbarScroll();
    initBackToTop();
    initFadeIn();
    initImageFallback();
    initFilters();
    initBookingForm();
    initBookingPresets();
    initFooterAccordion();
  });
})();
