/* =============================================
   KSA Tour Travel - app.js
   ============================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Init Lucide Icons ---------- */
  if (window.lucide) lucide.createIcons();

  /* ---------- Mobile Menu Toggle ---------- */
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  menuBtn?.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  // Tutup menu saat link diklik
  document.querySelectorAll("[data-nav-m]").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---------- Active Nav on Scroll ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("[data-nav]");

  function updateActiveNav() {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current,
      );
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- Contact Form ---------- */
  const form = document.getElementById("contact-form");
  const btnText = document.getElementById("btn-text");
  const formSuccess = document.getElementById("form-success");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("cf-name").value.trim();
    const phone = document.getElementById("cf-phone").value.trim();
    const pkg = document.getElementById("cf-pkg").value;
    const msg = document.getElementById("cf-msg").value.trim();

    if (!name || !phone) {
      alert("Nama dan nomor WhatsApp wajib diisi.");
      return;
    }

    // Simulasi pengiriman
    btnText.textContent = "Mengirim...";
    form.querySelector('button[type="submit"]').disabled = true;

    setTimeout(() => {
      form.reset();
      btnText.textContent = "Kirim Pesan";
      form.querySelector('button[type="submit"]').disabled = false;
      formSuccess.classList.remove("hidden");

      setTimeout(() => formSuccess.classList.add("hidden"), 5000);

      // Opsional: buka WhatsApp
      // const waText = encodeURIComponent(`Halo KSA Tour Travel!\nNama: ${name}\nPaket: ${pkg}\n${msg}`);
      // window.open(`https://wa.me/6281234567890?text=${waText}`, '_blank');
    }, 1200);
  });
});
