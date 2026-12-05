// Interaksi navigasi dan elemen kecil untuk Reben.DEV

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Buka menu navigasi" : "Tutup menu navigasi");
    navLinks.classList.toggle("open", !isOpen);
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    });
  });
}

// Tahun footer otomatis mengikuti tahun saat ini.
const yearElement = document.getElementById("current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Rotasi teks profesi sederhana tanpa library tambahan.
const roleElement = document.getElementById("role-text");
const roles = ["Web Developer", "Informatics Student", "Lifelong Learner"];
let roleIndex = 0;

if (roleElement && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.classList.add("role-changing");

    window.setTimeout(() => {
      roleElement.textContent = roles[roleIndex];
      roleElement.classList.remove("role-changing");
    }, 180);
  }, 2800);
}

// Menandai link navigasi sesuai section yang sedang terlihat.
const sections = document.querySelectorAll("main section[id], header#top");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((sec) => observer.observe(sec));
}

// Form kontak: validasi sederhana, lalu buka aplikasi email (mailto).
const CONTACT_EMAIL = "emailkamu@gmail.com"; // GANTI dengan email aslimu
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = [...contactForm.querySelectorAll("input, textarea")];
    let valid = true;

    fields.forEach((field) => {
      const ok = field.checkValidity() && field.value.trim() !== "";
      field.classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });

    formStatus.classList.toggle("error", !valid);
    if (!valid) {
      formStatus.textContent = "Mohon lengkapi semua kolom dengan benar.";
      return;
    }

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    const subject = encodeURIComponent(`Pesan dari ${name} (portofolio)`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    formStatus.textContent = "Membuka aplikasi email kamu…";
    contactForm.reset();
  });
}
