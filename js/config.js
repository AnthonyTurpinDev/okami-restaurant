/**
 * config.ts : réglages communs du site.
 * Un seul endroit pour les chemins, les durées et les seuils.
 * Chargé en type="module" par les autres fichiers.
 */
export const CONFIG = {
    /* Données */
    MENU_URL: 'data/menu.json',
    /* Durées en millisecondes */
    TOAST_DURATION: 3500, // affichage d'un message
    PAGE_TRANSITION: 300, // fondu avant de changer de page
    SUBMIT_SIMULATION: 1400, // délai de l'envoi simulé du formulaire
    /* Mise en page */
    SCROLL_OFFSET: 80, // hauteur de la barre de navigation, en px
    NAVBAR_SCROLL_TRIGGER: 60, // défilement (px) à partir duquel la barre devient opaque
    /* Apparition au scroll : part de l'élément visible pour déclencher l'effet */
    REVEAL_THRESHOLD: 0.12,
    /* Formulaire */
    MIN_NAME_LENGTH: 2,
    MAX_GUESTS: 6,
};
