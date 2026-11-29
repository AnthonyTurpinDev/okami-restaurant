/**
 * main.js — Global UI behaviors: navbar, reveal, scroll, toast, cursor.
 * Runs on every page. Imported as type="module" in HTML.
 */

import { CONFIG } from './config.js';

/* Navbar — becomes opaque when user scrolls past trigger threshold */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  navbar?.classList.toggle('scrolled', window.scrollY > CONFIG.NAVBAR_SCROLL_TRIGGER);
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

/* Active nav link — highlights anchor matching the visible section */
const sections   = document.querySelectorAll<HTMLElement>('section[id]');
const navAnchors = document.querySelectorAll<HTMLElement>('.nav-links a[href^="#"]');

function highlightActiveNav() {
  const scrollPos = window.scrollY + CONFIG.SCROLL_OFFSET + 40;
  sections.forEach(section => {
    const inView = scrollPos >= section.offsetTop &&
                   scrollPos < section.offsetTop + section.offsetHeight;
    if (inView) {
      navAnchors.forEach(a => a.classList.remove('active'));
      document.querySelector<HTMLElement>(`.nav-links a[href="#${section.id}"]`)
              ?.classList.add('active');
    }
  });
}

window.addEventListener('scroll', highlightActiveNav, { passive: true });

/* Hamburger — toggles mobile menu open/closed, locks body scroll */
const Hamburger = (() => {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');

  function toggle(open: boolean) {
    btn?.classList.toggle('open', open);
    menu?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    btn?.setAttribute('aria-expanded', String(open));
  }

  function init() {
    btn?.addEventListener('click', () => toggle(!btn.classList.contains('open')));
    menu?.querySelectorAll<HTMLElement>('a').forEach(a => a.addEventListener('click', () => toggle(false)));
  }

  return { init };
})();

Hamburger.init();

/* Reveal — fades elements in when they enter the viewport */
const Reveal = (() => {
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: CONFIG.REVEAL_THRESHOLD }
  );

  function init() {
    document.querySelectorAll<HTMLElement>('.reveal').forEach(el => observer.observe(el));
  }

  return { init, observer };
})();

Reveal.init();
export { Reveal };

/* Hero background — subtle parallax on scroll, zoom-out on load */
const heroBg = document.querySelector<HTMLElement>('.hero-bg');

if (heroBg) {
  window.addEventListener('load', () => heroBg.classList.add('loaded'));
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1)`;
    }
  }, { passive: true });
}

/* Smooth scroll — intercepts anchor clicks and scrolls with navbar offset */
document.querySelectorAll<HTMLElement>('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - CONFIG.SCROLL_OFFSET,
      behavior: 'smooth',
    });
  });
});

/* Toast — shows a brief status message at the bottom of the screen */
const Toast = (() => {
  const el = document.getElementById('toast');

  function show(message: string, duration: number = CONFIG.TOAST_DURATION) {
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), duration);
  }

  return { show };
})();

window.showToast = Toast.show;
export { Toast };

/* Page transition — fades out before navigating to a new page */
document.querySelectorAll<HTMLElement>('a[data-page]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    e.preventDefault();
    document.body.style.cssText = 'opacity:0; transition:opacity 0.3s ease';
    setTimeout(() => { window.location.href = href; }, CONFIG.PAGE_TRANSITION);
  });
});

window.addEventListener('DOMContentLoaded', () => {
  document.body.style.cssText = 'opacity:0; transition:opacity 0.5s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });
});

/* Cursor dot — gold dot that follows the mouse on desktop hover devices */
const CursorDot = (() => {
  function init() {
    if (!window.matchMedia('(hover: hover)').matches) return;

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

    window.addEventListener('mousemove', e => {
      dot.style.left    = `${e.clientX}px`;
      dot.style.top     = `${e.clientY}px`;
      dot.style.opacity = '1';
    });

    document.querySelectorAll<HTMLElement>('a, button, .menu-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        dot.style.transform = 'translate(-50%,-50%) scale(3)';
        dot.style.opacity   = '0.4';
      });
      el.addEventListener('mouseleave', () => {
        dot.style.transform = 'translate(-50%,-50%) scale(1)';
        dot.style.opacity   = '1';
      });
    });
  }

  return { init };
})();

CursorDot.init();
// ts-fix : déclaration de la fonction globale
declare global {
  interface Window {
    showToast: (message: string, duration?: number) => void;
  }
}
export {};
