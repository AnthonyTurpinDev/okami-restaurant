/**
 * main.ts : comportements communs à toutes les pages.
 * Barre de navigation, apparition au scroll, parallax, toast, transitions, curseur.
 * Chargé en type="module" dans les pages HTML.
 */
import { CONFIG } from './config.js';
// true si le visiteur a demandé moins d'animations dans son système
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- Barre de navigation ---------- */
const navbar = document.getElementById('navbar');
// La barre devient opaque quand on a assez défilé
function handleNavbarScroll() {
    navbar?.classList.toggle('scrolled', window.scrollY > CONFIG.NAVBAR_SCROLL_TRIGGER);
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();
/* ---------- Lien actif selon la section visible ---------- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
function highlightActiveNav() {
    const scrollPos = window.scrollY + CONFIG.SCROLL_OFFSET + 40;
    sections.forEach((section) => {
        const inView = scrollPos >= section.offsetTop &&
            scrollPos < section.offsetTop + section.offsetHeight;
        if (inView) {
            navAnchors.forEach((a) => a.classList.remove('active'));
            document
                .querySelector(`.nav-links a[href="#${section.id}"]`)
                ?.classList.add('active');
        }
    });
}
window.addEventListener('scroll', highlightActiveNav, { passive: true });
/* ---------- Menu mobile (hamburger) ---------- */
const hamburgerBtn = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
// Ouvre ou ferme le menu, bloque le défilement de la page quand il est ouvert
function toggleMobileMenu(open) {
    hamburgerBtn?.classList.toggle('open', open);
    mobileMenu?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    hamburgerBtn?.setAttribute('aria-expanded', String(open));
}
hamburgerBtn?.addEventListener('click', () => {
    const isOpen = hamburgerBtn.classList.contains('open');
    toggleMobileMenu(!isOpen);
});
// Un clic sur un lien ferme le menu
mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(false));
});
// La touche Échap ferme aussi le menu
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape')
        toggleMobileMenu(false);
});
/* ---------- Apparition des éléments au scroll ---------- */
// Ajoute la classe "visible" quand un élément entre dans l'écran
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: CONFIG.REVEAL_THRESHOLD });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
// Utilisé par menu.ts pour les cartes créées après le chargement
const Reveal = { observer: revealObserver };
/* ---------- Image du hero : zoom au chargement, léger parallax ---------- */
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
    window.addEventListener('load', () => heroBg.classList.add('loaded'));
    if (!reduceMotion) {
        window.addEventListener('scroll', () => {
            if (window.scrollY < window.innerHeight) {
                heroBg.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1)`;
            }
        }, { passive: true });
    }
}
/* ---------- Défilement fluide vers les ancres ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#')
            return;
        const target = document.querySelector(href);
        if (!target)
            return;
        event.preventDefault();
        window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - CONFIG.SCROLL_OFFSET,
            behavior: reduceMotion ? 'auto' : 'smooth',
        });
    });
});
/* ---------- Toast : petit message en bas de l'écran ---------- */
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(message, duration = CONFIG.TOAST_DURATION) {
    if (!toastEl)
        return;
    // On annule le minuteur précédent pour ne pas fermer le nouveau message trop tôt
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('show');
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
}
const Toast = { show: showToast };
/* ---------- Transition entre les pages ---------- */
// Fondu d'entrée à l'ouverture de la page
window.addEventListener('DOMContentLoaded', () => {
    if (reduceMotion)
        return;
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});
// Fondu de sortie avant de changer de page
document.querySelectorAll('a[data-page]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#'))
            return;
        event.preventDefault();
        if (!reduceMotion) {
            document.body.style.transition = 'opacity 0.3s ease';
            document.body.style.opacity = '0';
        }
        setTimeout(() => {
            window.location.href = href;
        }, reduceMotion ? 0 : CONFIG.PAGE_TRANSITION);
    });
});
// Retour en arrière : le navigateur peut réafficher la page figée en transparence
window.addEventListener('pageshow', (event) => {
    if (event.persisted)
        document.body.style.opacity = '1';
});
/* ---------- Point doré qui suit la souris ---------- */
function initCursorDot() {
    // Uniquement sur les appareils avec une vraie souris
    if (reduceMotion || !window.matchMedia('(hover: hover)').matches)
        return;
    const dot = document.createElement('div');
    dot.id = 'cursor-dot';
    dot.style.cssText = `
    position:fixed; width:6px; height:6px;
    background:var(--color-gold); border-radius:50%;
    pointer-events:none; z-index:9999;
    transform:translate(-50%,-50%);
    transition:transform 0.1s ease, opacity 0.3s ease;
    opacity:0;
  `;
    document.body.appendChild(dot);
    window.addEventListener('mousemove', (event) => {
        dot.style.left = `${event.clientX}px`;
        dot.style.top = `${event.clientY}px`;
        dot.style.opacity = '1';
    });
    // Un seul écouteur : fonctionne aussi sur les éléments créés plus tard
    document.addEventListener('mouseover', (event) => {
        const target = event.target;
        const onInteractive = target.closest('a, button, .menu-card') !== null;
        dot.style.transform = `translate(-50%,-50%) scale(${onInteractive ? 3 : 1})`;
        dot.style.opacity = onInteractive ? '0.4' : '1';
    });
}
initCursorDot();
export { Reveal, Toast };
