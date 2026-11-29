/**
 * menu.ts : charge menu.json, affiche les catégories et les plats, gère les onglets.
 * Chargé en type="module" dans menu.html.
 */
import { CONFIG } from './config.js';
import { Reveal } from './main.js';
/* ---------- Éléments de la page ---------- */
const tabsContainer = document.getElementById('menuTabs');
const menuContainer = document.getElementById('menuContainer');
/* ---------- Construction des éléments ---------- */
// Crée un élément avec une classe et un texte (le texte n'est jamais interprété comme du HTML)
function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    if (text !== undefined)
        element.textContent = text;
    return element;
}
// Construit la carte d'un plat
function createDishCard(dish) {
    const card = createElement('article', 'menu-card reveal');
    const header = createElement('div', 'menu-card-header');
    header.appendChild(createElement('h3', 'menu-card-name', dish.name));
    header.appendChild(createElement('span', 'menu-card-price', String(dish.price)));
    card.appendChild(header);
    card.appendChild(createElement('p', 'menu-card-desc', dish.description));
    if (dish.tag) {
        card.appendChild(createElement('span', 'menu-tag', dish.tag));
    }
    return card;
}
// Construit le bouton d'onglet d'une catégorie
function createTab(category, isFirst) {
    const tab = createElement('button', `menu-tab${isFirst ? ' active' : ''}`, category.label);
    tab.type = 'button';
    tab.dataset.target = category.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(isFirst));
    tab.setAttribute('aria-controls', `panel-${category.id}`);
    return tab;
}
// Construit le panneau d'une catégorie avec tous ses plats
function createPanel(category, isFirst) {
    const panel = createElement('div', `menu-panel${isFirst ? ' active' : ''}`);
    panel.id = `panel-${category.id}`;
    panel.setAttribute('role', 'tabpanel');
    category.items.forEach((dish) => {
        panel.appendChild(createDishCard(dish));
    });
    return panel;
}
/* ---------- Affichage du menu ---------- */
function renderMenu(data) {
    if (!tabsContainer || !menuContainer)
        return;
    tabsContainer.replaceChildren();
    menuContainer.replaceChildren();
    data.categories.forEach((category, index) => {
        const isFirst = index === 0;
        tabsContainer.appendChild(createTab(category, isFirst));
        menuContainer.appendChild(createPanel(category, isFirst));
    });
    attachTabEvents();
    observeNewRevealEls();
}
/* ---------- Onglets ---------- */
// Au clic : active l'onglet et le panneau correspondants
function attachTabEvents() {
    const tabs = document.querySelectorAll('.menu-tab');
    const panels = document.querySelectorAll('.menu-panel');
    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            panels.forEach((p) => p.classList.remove('active'));
            document.getElementById(`panel-${tab.dataset.target}`)?.classList.add('active');
            observeNewRevealEls();
        });
    });
}
// Relance l'animation d'apparition sur les cartes pas encore visibles
function observeNewRevealEls() {
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        Reveal.observer.observe(el);
    });
}
/* ---------- Chargement ---------- */
// Vérifie que les données ont la forme attendue
function isMenuData(value) {
    return (typeof value === 'object' &&
        value !== null &&
        Array.isArray(value.categories));
}
async function loadMenu() {
    try {
        const response = await fetch(CONFIG.MENU_URL);
        if (!response.ok)
            throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!isMenuData(data))
            throw new Error('Format de menu.json invalide');
        renderMenu(data);
    }
    catch (error) {
        console.error('Chargement du menu impossible :', error);
        if (menuContainer) {
            const message = createElement('p', 'menu-error', 'Impossible de charger le menu. Veuillez réessayer.');
            message.style.cssText =
                'color:var(--color-text-muted);padding:2rem;text-align:center;';
            menuContainer.replaceChildren(message);
        }
    }
}
document.addEventListener('DOMContentLoaded', loadMenu);
