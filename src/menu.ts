/**
 * menu.js — Fetches menu.json, renders categories and items, handles tab switching.
 * Imported as type="module" in menu.html.
 */

import { CONFIG } from './config.js';
import { Reveal }  from './main.js';

const tabsContainer  = document.getElementById('menuTabs');
const menuContainer  = document.getElementById('menuContainer');

/* renderMenuItem — builds the HTML string for a single dish card */
function renderMenuItem(item: Dish) {
  const tag = item.tag ? `<span class="menu-tag">${item.tag}</span>` : '';
  return `
    <article class="menu-card reveal">
      <div class="menu-card-header">
        <h3 class="menu-card-name">${item.name}</h3>
        <span class="menu-card-price">${item.price}</span>
      </div>
      <p class="menu-card-desc">${item.description}</p>
      ${tag}
    </article>
  `;
}

/* renderMenu — injects tabs and panels from parsed JSON data */
function renderMenu(data: MenuData) {
  if (!tabsContainer || !menuContainer) return;

  tabsContainer.innerHTML = '';
  menuContainer.innerHTML = '';

  data.categories.forEach((cat, index) => {
    const tab = document.createElement('button');
    tab.className          = `menu-tab${index === 0 ? ' active' : ''}`;
    tab.dataset.target     = cat.id;
    tab.textContent        = cat.label;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(index === 0));
    tab.setAttribute('aria-controls', `panel-${cat.id}`);
    tabsContainer.appendChild(tab);

    const panel = document.createElement('div');
    panel.className = `menu-panel${index === 0 ? ' active' : ''}`;
    panel.id        = `panel-${cat.id}`;
    panel.setAttribute('role', 'tabpanel');
    panel.innerHTML = cat.items.map(renderMenuItem).join('');
    menuContainer.appendChild(panel);
  });

  attachTabEvents();
  observeNewRevealEls();
}

/* attachTabEvents — switches active tab and panel on click */
function attachTabEvents() {
  const tabs = document.querySelectorAll<HTMLElement>('.menu-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      document.querySelectorAll<HTMLElement>('.menu-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(`panel-${tab.dataset.target}`)?.classList.add('active');

      observeNewRevealEls();
    });
  });
}

/* observeNewRevealEls — re-runs the reveal observer on newly visible cards */
function observeNewRevealEls() {
  document.querySelectorAll<HTMLElement>('.reveal:not(.visible)').forEach(el => {
    Reveal.observer.observe(el);
  });
}

/* loadMenu — fetches menu.json and boots the render, shows error on failure */
async function loadMenu() {
  try {
    const res = await fetch(CONFIG.MENU_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderMenu(data);
  } catch (err) {
    console.error('[ŌKAMI] Menu load failed:', err);
    if (menuContainer) {
      menuContainer.innerHTML = `
        <p style="color:var(--color-text-muted);padding:2rem;text-align:center;">
          Impossible de charger le menu. Veuillez réessayer.
        </p>`;
    }
  }
}

document.addEventListener('DOMContentLoaded', loadMenu);
// ts-fix : types du menu (à comparer avec data/menu.json)
interface Dish {
  name: string;
  description: string;
  price: number | string;
  tags?: string[];
}

interface Category {
  id: string;
  name: string;
  items: Dish[];
}

interface MenuData {
  categories: Category[];
}
