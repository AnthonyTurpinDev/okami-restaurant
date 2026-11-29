/**
 * reservation.js — Form validation, async submit simulation, user feedback.
 * Imported as type="module" in reservation.html.
 */

import { CONFIG } from './config.js';
import { Toast }   from './main.js';

const form        = document.getElementById('reservationForm');
const submitBtn   = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

/* validators — each key matches a form field id, returns true if value is valid */
const validators: Record<FieldId, Validator> = {
  firstName: (v: string) => v.trim().length >= CONFIG.MIN_NAME_LENGTH,
  lastName:  (v: string) => v.trim().length >= CONFIG.MIN_NAME_LENGTH,
  email:     (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  phone:     (v: string) => /^[\d\s+\-.]{7,}$/.test(v.trim()),
  date:      (v: string) => {
    if (!v) return false;
    const selected = new Date(v);
    const today    = new Date();
    today.setHours(0, 0, 0, 0);
    return selected >= today;
  },
  time:    (v: string) => v !== '',
  guests:  (v: string) => {
    const n = parseInt(v);
    return n >= 1 && n <= CONFIG.MAX_GUESTS;
  },
  consent: () => (document.getElementById('consent') as HTMLInputElement | null)?.checked === true,
};

const errorMessages: Record<FieldId, string> = {
  firstName: 'Prénom requis (min. 2 caractères).',
  lastName:  'Nom requis (min. 2 caractères).',
  email:     'Adresse email invalide.',
  phone:     'Numéro de téléphone invalide.',
  date:      'Date invalide — choisissez aujourd\'hui ou une date future.',
  time:      'Veuillez sélectionner un créneau.',
  guests:    `Nombre de couverts invalide (1–${CONFIG.MAX_GUESTS}).`,
  consent:   'Vous devez accepter les conditions.',
};

/* setMinDate — prevents selecting a past date in the date input */
function setMinDate() {
  const dateInput = document.getElementById('date') as HTMLInputElement | null;
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
}

/* showFieldError — attaches an inline error message below the field */
function showFieldError(fieldId: FieldId, message: string) {
  const field = getField(fieldId);
  if (!field) return;
  field.classList.add('invalid');

  if (!document.getElementById(`err-${fieldId}`)) {
    const err = document.createElement('small');
    err.id = `err-${fieldId}`;
    err.style.cssText = 'display:block;color:#e07070;font-size:0.72rem;margin-top:4px;';
    err.textContent   = message;
    field.parentNode?.appendChild(err);
  }
}

/* clearFieldError — removes the inline error and invalid state from a field */
function clearFieldError(fieldId: FieldId) {
  getField(fieldId)?.classList.remove('invalid');
  document.getElementById(`err-${fieldId}`)?.remove();
}

/* attachLiveValidation — clears errors in real time as the user corrects fields */
function attachLiveValidation() {
  (Object.keys(validators) as FieldId[]).forEach(fieldId => {
    const field = getField(fieldId);
    if (!field) return;
    const event = field.type === 'checkbox' ? 'change' : 'blur';
    field.addEventListener(event, () => {
      if (validators[fieldId](field.value)) clearFieldError(fieldId);
    });
  });
}

/* validateForm — runs all validators, shows errors, returns overall validity */
function validateForm() {
  let valid = true;
  (Object.keys(validators) as FieldId[]).forEach(fieldId => {
    const field = getField(fieldId);
    const value = field?.value ?? '';
    if (!validators[fieldId](value)) {
      showFieldError(fieldId, errorMessages[fieldId]);
      valid = false;
    } else {
      clearFieldError(fieldId);
    }
  });
  return valid;
}

/* collectFormData — returns a plain object with all field values */
function collectFormData() {
  return {
    firstName: getField('firstName')?.value.trim(),
    lastName:  getField('lastName')?.value.trim(),
    email:     getField('email')?.value.trim(),
    phone:     getField('phone')?.value.trim(),
    date:      getField('date')?.value,
    time:      getField('time')?.value,
    guests:    getField('guests')?.value,
    message:   getField('message')?.value.trim(),
  };
}

/* simulateSubmit — mimics an async API call with a realistic delay */
function simulateSubmit(data: ReservationData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.05 ? resolve(data) : reject(new Error('Server error'));
    }, CONFIG.SUBMIT_SIMULATION);
  });
}

/* setLoading — disables the button and updates its label during submission */
function setLoading(isLoading: boolean) {
  if (!submitBtn) return;
  submitBtn.disabled    = isLoading;
  submitBtn.textContent = isLoading ? 'Envoi en cours…' : 'Confirmer la réservation';
}

/* showFormMessage — displays a success or error banner below the form */
function showFormMessage(type: 'success' | 'error', text: string) {
  if (!formMessage) return;
  formMessage.textContent = text;
  formMessage.className   = `form-message ${type}`;
}

/* formatDateFR — formats an ISO date string to French long format */
function formatDateFR(dateStr: string) {
  if (!dateStr) return '';
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

/* handleSubmit — orchestrates validation, async submit, and user feedback */
async function handleSubmit(e: Event) {
  if (!form) return;
  e.preventDefault();
  if (formMessage) formMessage.className = 'form-message';

  if (!validateForm()) {
    const firstInvalid = form.querySelector<HTMLElement>('.invalid');
    firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    firstInvalid?.focus();
    return;
  }

  const data = collectFormData();
  setLoading(true);

  try {
    await simulateSubmit(data);
    setLoading(false);
    form.reset();
    showFormMessage(
      'success',
      `✓ Merci ${data.firstName} ! Réservation confirmée pour le ${formatDateFR(data.date)} à ${data.time}.`
    );
    Toast.show('Réservation confirmée — à très bientôt !');
    setTimeout(() => formMessage?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);

  } catch {
    setLoading(false);
    showFormMessage('error', 'Une erreur est survenue. Veuillez réessayer ou nous appeler directement.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setMinDate();
  attachLiveValidation();
  form?.addEventListener('submit', handleSubmit);
});
// ts-fix : types du formulaire
type FieldId =
  | 'firstName' | 'lastName' | 'email' | 'phone'
  | 'date' | 'time' | 'guests' | 'consent';

type Validator = (v: string) => boolean;

type FormField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface ReservationData {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
  message?: string;
}

function getField(id: string): FormField | null {
  return document.getElementById(id) as FormField | null;
}
