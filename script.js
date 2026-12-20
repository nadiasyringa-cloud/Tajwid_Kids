/* =========================================================
   SCRIPT.JS - TajwidKids (JavaScript murni, tanpa library)
   ========================================================= */

/* ---------- 1. HAMBURGER MENU (mobile) ---------- */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  // Klik tombol hamburger: buka / tutup menu
  hamburger.addEventListener("click", function () {
    const terbuka = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", terbuka);
  });

  // Klik salah satu menu: tutup menu otomatis
  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- 2. SMOOTH SCROLL ----------
   Efek scroll halus sudah diatur di CSS (scroll-behavior: smooth).
   Kode ini hanya memastikan hasilnya juga halus di browser lama. */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    const tujuan = document.querySelector(link.getAttribute("href"));
    if (tujuan) {                       // hanya jika section-nya ada
      e.preventDefault();
      tujuan.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ---------- 3. ANIMASI SAAT SECTION MUNCUL ---------- */
const elemenReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (item) {
      if (item.isIntersecting) {
        item.target.classList.add("show");   // tampilkan
        pengamat.unobserve(item.target);     // cukup sekali
      }
    });
  }, { threshold: 0.12 });
  elemenReveal.forEach(function (el) { pengamat.observe(el); });
} else {
  // Browser lama: langsung tampilkan semua
  elemenReveal.forEach(function (el) { el.classList.add("show"); });
}

/* ---------- 4. GAMBAR GAGAL DIMUAT ----------
   Jika gambar error, kotak pembungkus diberi class "img-error"
   dan CSS menampilkan teks "Gambar belum ditambahkan". */
function tandaiGambarError(img) {
  if (img.parentElement) img.parentElement.classList.add("img-error");
}
document.querySelectorAll("img").forEach(function (img) {
  img.addEventListener("error", function () { tandaiGambarError(img); });
  // Jika gambar sudah terlanjur gagal sebelum script berjalan
  if (img.complete && img.naturalWidth === 0) tandaiGambarError(img);
});

/* ---------- 5. HALAMAN BELAJAR (belajar.html) ----------
   Klik nama bab di sidebar -> tampilkan panel bab itu saja.
   Setiap tombol punya data-panel yang cocok dengan id panel. */
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");

if (sidebar) {
  const tombolBab = sidebar.querySelectorAll(".bab-btn");
  const semuaPanel = document.querySelectorAll(".panel");

  // Buka/tutup sidebar di mobile
  sidebarToggle.addEventListener("click", function () {
    sidebar.classList.toggle("open");
  });

  tombolBab.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      // 1) Matikan semua tombol & panel
      tombolBab.forEach(function (t) { t.classList.remove("active"); });
      semuaPanel.forEach(function (p) { p.hidden = true; });

      // 2) Aktifkan tombol yang diklik & panelnya
      tombol.classList.add("active");
      document.getElementById(tombol.dataset.panel).hidden = false;

      // 3) Tutup sidebar (mobile) dan geser ke area konten
      sidebar.classList.remove("open");
      document.getElementById("konten").scrollIntoView({ behavior: "smooth" });
    });
  });
}
