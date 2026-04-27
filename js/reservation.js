/* =========================
   RESERVATION FORM LOGIC
========================= */

const form = document.getElementById("reservationForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // inputs
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const date = document.getElementById("date");
    const time = document.getElementById("time");
    const people = document.getElementById("people");

    // reset previous state
    clearErrors();

    let isValid = true;

    /* =========================
       VALIDATION SIMPLE
    ========================= */

    if (!name.value.trim()) {
      showError(name, "Nom requis");
      isValid = false;
    }

    if (!email.value.includes("@")) {
      showError(email, "Email invalide");
      isValid = false;
    }

    if (!date.value) {
      showError(date, "Date requise");
      isValid = false;
    }

    if (!time.value) {
      showError(time, "Heure requise");
      isValid = false;
    }

    if (!people.value || people.value <= 0) {
      showError(people, "Nombre de personnes invalide");
      isValid = false;
    }

    /* =========================
       SUCCESS CASE
    ========================= */

    if (isValid) {
      showSuccess("Réservation confirmée 👍");

      form.reset();
    }
  });
}

/* =========================
   ERROR UI
========================= */

function showError(input, message) {
  const error = document.createElement("small");
  error.classList.add("error-message");
  error.innerText = message;

  input.parentElement.appendChild(error);
  input.style.borderColor = "red";
}

/* =========================
   CLEAR ERRORS
========================= */

function clearErrors() {
  document.querySelectorAll(".error-message").forEach(el => el.remove());

  document.querySelectorAll("input").forEach(input => {
    input.style.borderColor = "#333";
  });
}

/* =========================
   SUCCESS MESSAGE
========================= */

function showSuccess(message) {
  const existing = document.querySelector(".success-message");
  if (existing) existing.remove();

  const div = document.createElement("div");
  div.classList.add("success-message");
  div.innerText = message;

  div.style.position = "fixed";
  div.style.bottom = "20px";
  div.style.right = "20px";
  div.style.background = "#c8a96a";
  div.style.color = "#0d0d0d";
  div.style.padding = "12px 18px";
  div.style.borderRadius = "6px";

  document.body.appendChild(div);

  setTimeout(() => {
    div.remove();
  }, 3000);
}