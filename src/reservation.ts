/**
 * reservation.ts : validation du formulaire et envoi simulé.
 * Chargé en type="module" dans reservation.html.
 */

import { CONFIG } from './config.js';
import { Toast } from './main.js';

/* ---------- Types ---------- */

// Les identifiants des champs du formulaire
type FieldId =
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'phone'
  | 'date'
  | 'time'
  | 'guests'
  | 'consent';

// Un champ peut être un input, un select ou un textarea
type FormField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

// Les données récupérées dans le formulaire
interface ReservationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

/* ---------- Éléments de la page ---------- */

const form = document.getElementById('reservationForm') as HTMLFormElement | null;
const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement | null;
const formMessage = document.getElementById('formMessage');

// Récupère un champ par son id
function getField(id: string): FormField | null {
  return document.getElementById(id) as FormField | null;
}

/* ---------- Règles de validation ---------- */

// Chaque règle reçoit la valeur du champ et renvoie true si elle est valide
const validators: Record<FieldId, (v: string) => boolean> = {
  firstName: (v) => v.trim().length >= CONFIG.MIN_NAME_LENGTH,
  lastName: (v) => v.trim().length >= CONFIG.MIN_NAME_LENGTH,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  phone: (v) => /^[\d\s+\-.]{7,}$/.test(v.trim()),
  date: (v) => {
    if (!v) return false;
    const selected = new Date(v);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selected >= today;
  },
  time: (v) => v !== '',
  guests: (v) => {
    const n = parseInt(v, 10);
    return n >= 1 && n <= CONFIG.MAX_GUESTS;
  },
  // La case à cocher se lit avec "checked", pas avec "value"
  consent: () => {
    const box = document.getElementById('consent') as HTMLInputElement | null;
    return box?.checked === true;
  },
};

const errorMessages: Record<FieldId, string> = {
  firstName: 'Prénom requis (2 caractères minimum).',
  lastName: 'Nom requis (2 caractères minimum).',
  email: 'Adresse email invalide.',
  phone: 'Numéro de téléphone invalide.',
  date: "Date invalide : choisissez aujourd'hui ou une date future.",
  time: 'Veuillez sélectionner un créneau.',
  guests: `Nombre de couverts invalide (1 à ${CONFIG.MAX_GUESTS}).`,
  consent: 'Vous devez accepter les conditions.',
};

// La liste des champs, typée, pour pouvoir faire des boucles
const fieldIds = Object.keys(validators) as FieldId[];

/* ---------- Affichage des erreurs ---------- */

// Empêche de choisir une date passée
function setMinDate(): void {
  const dateInput = getField('date') as HTMLInputElement | null;
  if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
  }
}

// Affiche un message d'erreur sous le champ
function showFieldError(fieldId: FieldId, message: string): void {
  const field = getField(fieldId);
  if (!field) return;

  field.classList.add('invalid');

  // On n'ajoute le message qu'une seule fois
  if (document.getElementById(`err-${fieldId}`)) return;

  const error = document.createElement('small');
  error.id = `err-${fieldId}`;
  error.style.cssText = 'display:block;color:#e07070;font-size:0.72rem;margin-top:4px;';
  error.textContent = message;
  field.parentNode?.appendChild(error);
}

// Retire l'erreur d'un champ
function clearFieldError(fieldId: FieldId): void {
  getField(fieldId)?.classList.remove('invalid');
  document.getElementById(`err-${fieldId}`)?.remove();
}

// Efface l'erreur dès que le champ est corrigé
function attachLiveValidation(): void {
  fieldIds.forEach((fieldId) => {
    const field = getField(fieldId);
    if (!field) return;

    const eventName = field.type === 'checkbox' ? 'change' : 'blur';

    field.addEventListener(eventName, () => {
      if (validators[fieldId](field.value)) {
        clearFieldError(fieldId);
      }
    });
  });
}

/* ---------- Validation et données ---------- */

// Vérifie tous les champs, affiche les erreurs, renvoie true si tout est bon
function validateForm(): boolean {
  let valid = true;

  fieldIds.forEach((fieldId) => {
    const value = getField(fieldId)?.value ?? '';

    if (validators[fieldId](value)) {
      clearFieldError(fieldId);
    } else {
      showFieldError(fieldId, errorMessages[fieldId]);
      valid = false;
    }
  });

  return valid;
}

// Lit la valeur d'un champ (texte vide si le champ n'existe pas)
function readValue(id: string): string {
  return getField(id)?.value.trim() ?? '';
}

// Récupère toutes les valeurs du formulaire
function collectFormData(): ReservationData {
  return {
    firstName: readValue('firstName'),
    lastName: readValue('lastName'),
    email: readValue('email'),
    phone: readValue('phone'),
    date: readValue('date'),
    time: readValue('time'),
    guests: readValue('guests'),
    message: readValue('message'),
  };
}

/* ---------- Envoi simulé ---------- */

// Simule un appel serveur : attend un moment, échoue 1 fois sur 20
function simulateSubmit(data: ReservationData): Promise<ReservationData> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.05) {
        resolve(data);
      } else {
        reject(new Error('Erreur serveur simulée'));
      }
    }, CONFIG.SUBMIT_SIMULATION);
  });
}

// Désactive le bouton pendant l'envoi
function setLoading(isLoading: boolean): void {
  if (!submitBtn) return;
  submitBtn.disabled = isLoading;
  submitBtn.textContent = isLoading ? 'Envoi en cours…' : 'Confirmer la réservation';
}

// Affiche le message de succès ou d'erreur sous le formulaire
function showFormMessage(type: 'success' | 'error', text: string): void {
  if (!formMessage) return;
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
}

// Transforme "2026-12-24" en "jeudi 24 décembre 2026"
function formatDateFR(dateStr: string): string {
  if (!dateStr) return '';
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/* ---------- Soumission ---------- */

async function handleSubmit(event: Event): Promise<void> {
  event.preventDefault();
  if (!form) return;

  if (formMessage) formMessage.className = 'form-message';

  // 1. Validation : on s'arrête au premier champ invalide
  if (!validateForm()) {
    const firstInvalid = form.querySelector<HTMLElement>('.invalid');
    firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    firstInvalid?.focus();
    return;
  }

  // 2. On lit les données avant de vider le formulaire
  const data = collectFormData();
  setLoading(true);

  // 3. Envoi simulé
  try {
    await simulateSubmit(data);
    setLoading(false);
    form.reset();

    showFormMessage(
      'success',
      `Merci ${data.firstName} ! Réservation confirmée pour le ${formatDateFR(data.date)} à ${data.time}.`
    );
    Toast.show('Réservation confirmée, à très bientôt !');

    setTimeout(() => {
      formMessage?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  } catch {
    setLoading(false);
    showFormMessage(
      'error',
      'Une erreur est survenue. Veuillez réessayer ou nous appeler directement.'
    );
  }
}

/* ---------- Démarrage ---------- */

document.addEventListener('DOMContentLoaded', () => {
  setMinDate();
  attachLiveValidation();
  form?.addEventListener('submit', handleSubmit);
});
