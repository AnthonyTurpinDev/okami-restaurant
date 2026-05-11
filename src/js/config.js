/**
 * config.js — Central configuration for ŌKAMI website.
 * Single source of truth for URLs, timings, thresholds.
 * Import this module wherever a value is needed — never hardcode.
 */

export const CONFIG = {

  /* Data */
  MENU_URL: '../data/menu.json',

  /* UI timings (ms) */
  TOAST_DURATION:      3500,
  PAGE_TRANSITION:      300,
  SUBMIT_SIMULATION:   1400,

  /* Layout */
  SCROLL_OFFSET:         80,   // navbar height in px
  NAVBAR_SCROLL_TRIGGER: 60,   // px before navbar gets .scrolled

  /* Reveal observer */
  REVEAL_THRESHOLD:    0.12,

  /* Form */
  MIN_NAME_LENGTH:        2,
  MAX_GUESTS:            20,

  /* Image fallback */
  FALLBACK_IMAGE: 'assets/images/fallback.jpg',

  /* Contact */
  PHONE:   '+33 1 42 60 12 34',
  EMAIL:   'contact@okami-paris.fr',
  ADDRESS: '12 Rue de la Paix, 75002 Paris',
};