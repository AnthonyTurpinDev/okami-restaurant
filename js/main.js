/* =========================
   SMOOTH SCROLL (NAV)
========================= */

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");

    // ignore liens vers autres pages
    if (!targetId.startsWith("#")) return;

    e.preventDefault();

    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

/* =========================
   BOUTON RESERVATION HERO
========================= */

const reserveBtn = document.getElementById("reserveBtn");

if (reserveBtn) {
  reserveBtn.addEventListener("click", () => {
    const reservationSection = document.getElementById("reservation");

    if (reservationSection) {
      reservationSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
}

/* =========================
   FORM RESERVATION (BASIQUE)
========================= */

const form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const people = document.getElementById("people").value;

    if (!name || !date || !people) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    // simulation validation
    alert(`Réservation confirmée pour ${name} 👍`);

    form.reset();
  });
}

/* =========================
   ANIMATION SIMPLE SCROLL (OPTION PROPRE)
========================= */

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll("section").forEach(section => {
  section.style.opacity = 0;
  section.style.transform = "translateY(20px)";
  section.style.transition = "0.6s ease";

  observer.observe(section);
});