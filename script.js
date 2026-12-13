// Data proyek portofolio (silakan ganti sesuai proyek Anda)
const projects = [
  {
    title: "Dashboard Manajemen Tugas",
    category: "web",
    description: "Aplikasi web untuk mencatat progres harian, tenggat waktu, dan status tim secara terstruktur.",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    title: "Desain Aplikasi Kasir Mobile",
    category: "ui",
    description: "Rancangan antarmuka dan alur transaksi cepat untuk UMKM dengan tampilan yang jelas.",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    title: "Landing Page Produk SaaS",
    category: "web",
    description: "Halaman promosi responsif dengan performa cepat, bagian fitur, dan skema harga.",
    demoUrl: "#",
    repoUrl: "#"
  }
];

const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("theme-toggle");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const yearEl = document.getElementById("year");

// Tahun otomatis di footer
yearEl.textContent = new Date().getFullYear();

// Render daftar proyek
function renderProjects(filter = "all") {
  const filtered =
    filter === "all"
      ? projects
      : projects.filter((item) => item.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div>
          <span class="project-tag">${project.category.toUpperCase()}</span>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
        <div class="project-links">
          <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Demo</a>
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Kode</a>
        </div>
      </article>
    `
    )
    .join("");
}

renderProjects();

// Event filter proyek
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Dark / Light mode
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Penanganan form kontak (contoh simulasi kirim)
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  formStatus.textContent = `Terima kasih, ${nama}. Pesan Anda sudah tercatat (hubungkan ke layanan form/backend untuk pengiriman asli).`;
  contactForm.reset();
});
