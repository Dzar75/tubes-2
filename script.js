document.addEventListener("DOMContentLoaded", () => {

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting && e.target.classList.add("active"));
  }, { threshold: 0.2 });

  document.querySelectorAll(".animation").forEach(el => observer.observe(el));

  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - 140) current = sec.id;
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navMenu");
      if (window.innerWidth < 768 && menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});

const getFormData = () => ({
  name: document.getElementById("name").value,
  email: document.getElementById("email").value,
  whatsapp: document.getElementById("whatsapp").value,
  program: document.getElementById("program").value
});

function sendEmail() {
  const d = getFormData();
  if (!d.name || !d.email || !d.program) return alert("Mohon lengkapi data.");

  const subject = "Pendaftaran Mahasiswa Baru ISBI Bandung";
  const body = `Nama: ${d.name}\nEmail: ${d.email}\nWhatsApp: ${d.whatsapp}\nProgram: ${d.program}`;

  location.href = `mailto:defarrazarzero3@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function sendWhatsApp() {
  const d = getFormData();
  if (!d.name || !d.program) return alert("Mohon lengkapi data.");

  const message = `Pendaftaran ISBI Bandung\nNama: ${d.name}\nEmail: ${d.email}\nWhatsApp: ${d.whatsapp}\nProgram: ${d.program}`;
  window.open(`https://wa.me/6281221068135?text=${encodeURIComponent(message)}`, "_blank");
}
