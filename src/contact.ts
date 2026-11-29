/**
 * contact.ts : validation du formulaire de contact et envoi simulé.
 * Chargé en type="module" dans contact.html.
 */

import { CONFIG } from './config.js';
import { Toast } from './main.js';

type ContactFieldId =
  | 'contactFirstName'
  | 'contactLastName'
  | 'contactEmail'
  | 'contactSubject'
  | 'contactMessage';

type FormField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const form = document.getElementById('contactForm') as HTMLFormElement | null;
const submitBtn = document.getElementById('contactSubmitBtn') as HTMLButtonElement | null;
const formMessage = document.getElementById('contactFormMessage');

const MIN_MESSAGE_LENGTH = 10;
const SUBMIT_LABEL = 'Envoyer le message →';

function getField(id: string): FormField | null {
  return document.getElementById(id) as FormField | null;
}

const validators: Record<ContactFieldId, (v: string) => boolean> = {
  contactFirstName: (v) => v.trim().length >= CONFIG.MIN_NAME_LENGTH,
  contactLastName: (v) => v.trim().length >= CONFIG.MIN_NAME_LENGTH,
  contactEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  contactSubject: (v) => v !== '',
  contactMessage: (v) => v.trim().length >= MIN_MESSAGE_LENGTH,
};

const errorMessages: Record<ContactFieldId, string> = {
  contactFirstName: 'Prénom requis (2 caractères minimum).',
  contactLastName: 'Nom requis (2 caractères minimum).',
  contactEmail: 'Adresse email invalide.',
  contactSubject: 'Veuillez choisir un sujet.',
  contactMessage: `Message requis (${MIN_MESSAGE_LENGTH} caractères minimum).`,
};

const fieldIds = Object.keys(validators) as ContactFieldId[];

function showFieldError(fieldId: ContactFieldId): void {
  const field = getField(fieldId);
  if (!field) return;

  field.classList.add('invalid');
  field.setAttribute('aria-invalid', 'true');

  if (document.getElementById(`err-${fieldId}`)) return;

  const error = document.createElement('small');
  error.id = `err-${fieldId}`;
  error.className = 'field-error';
  error.textContent = errorMessages[fieldId];
  field.setAttribute('aria-describedby', error.id);
  field.parentNode?.appendChild(error);
}

function clearFieldError(fieldId: ContactFieldId): void {
  const field = getField(fieldId);
  field?.classList.remove('invalid');
  field?.removeAttribute('aria-invalid');
  field?.removeAttribute('aria-describedby');
  document.getElementById(`err-${fieldId}`)?.remove();
}

function attachLiveValidation(): void {
  fieldIds.forEach((fieldId) => {
    const field = getField(fieldId);
    if (!field) return;
    field.addEventListener('blur', () => {
      if (validators[fieldId](field.value)) clearFieldError(fieldId);
    });
  });
}

function validateForm(): boolean {
  let valid = true;
  fieldIds.forEach((fieldId) => {
    const value = getField(fieldId)?.value ?? '';
    if (validators[fieldId](value)) {
      clearFieldError(fieldId);
    } else {
      showFieldError(fieldId);
      valid = false;
    }
  });
  return valid;
}

// Simule un envoi : aucun message ne part réellement
function simulateSend(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, CONFIG.SUBMIT_SIMULATION);
  });
}

function setLoading(isLoading: boolean): void {
  if (!submitBtn) return;
  submitBtn.disabled = isLoading;
  submitBtn.textContent = isLoading ? 'Envoi en cours…' : SUBMIT_LABEL;
}

function showFormMessage(type: 'success' | 'error', text: string): void {
  if (!formMessage) return;
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
}

async function handleSubmit(event: Event): Promise<void> {
  event.preventDefault();
  if (!form) return;

  if (formMessage) formMessage.className = 'form-message';

  if (!validateForm()) {
    const firstInvalid = form.querySelector<HTMLElement>('.invalid');
    firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    firstInvalid?.focus();
    return;
  }

  setLoading(true);

  try {
    await simulateSend();
    form.reset();
    showFormMessage('success', 'Merci, votre message a bien été pris en compte (envoi simulé).');
    Toast.show('Message envoyé (simulation)');
  } catch {
    showFormMessage('error', 'Une erreur est survenue. Veuillez réessayer.');
  } finally {
    setLoading(false);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  attachLiveValidation();
  form?.addEventListener('submit', handleSubmit);
});
