/* =========================
   MENU DATA RENDER
========================= */

const entreesContainer = document.getElementById("entrees-container");
const platsContainer = document.getElementById("plats-container");
const dessertsContainer = document.getElementById("desserts-container");

/* =========================
   FETCH MENU JSON
========================= */

fetch("data/menu.json")
  .then((res) => res.json())
  .then((data) => {
    renderCategory(data.entrees, entreesContainer);
    renderCategory(data.plats, platsContainer);
    renderCategory(data.desserts, dessertsContainer);
  })
  .catch((err) => {
    console.error("Erreur chargement menu :", err);
  });

/* =========================
   RENDER FUNCTION
========================= */

function renderCategory(items, container) {
  if (!container) return;

  items.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("menu-item");

    div.innerHTML = `
      <p>
        <span>${item.name}</span>
        <span>${item.price}</span>
      </p>
    `;

    container.appendChild(div);
  });
}