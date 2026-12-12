import type { Language } from '../data/translations';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  zone: string;
  subject: string;
  message: string;
}

export type ContactFieldName = 'name' | 'email' | 'phone' | 'message';

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<ContactFieldName, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,25}$/;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeSearchQuery(raw: string, maxLength = 80): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function validateContactField(
  field: ContactFieldName,
  value: string,
  lang: Language
): string | null {
  const trimmed = value.trim();
  const isEn = lang === 'en';

  switch (field) {
    case 'name':
      if (!trimmed) {
        return isEn ? 'Please enter your name or company.' : 'Ingresa tu nombre completo o empresa.';
      }
      if (trimmed.length < 3) {
        return isEn
          ? 'Name must be at least 3 characters long.'
          : 'El nombre debe tener al menos 3 caracteres.';
      }
      if (trimmed.length > 120) {
        return isEn
          ? 'Name cannot exceed 120 characters.'
          : 'El nombre no puede superar los 120 caracteres.';
      }
      return null;

    case 'email':
      if (!trimmed) {
        return isEn ? 'Please enter your email address.' : 'Ingresa tu correo electrónico.';
      }
      if (!EMAIL_REGEX.test(trimmed) || trimmed.length > 150) {
        return isEn
          ? 'Please enter a valid email address (e.g., name@company.com).'
          : 'Ingresa un correo electrónico válido (ej. nombre@empresa.com).';
      }
      return null;

    case 'phone':
      if (!trimmed) return null;
      if (!PHONE_REGEX.test(trimmed) || trimmed.replace(/\D/g, '').length < 7) {
        return isEn
          ? 'Please enter a valid phone number (at least 7 digits).'
          : 'Ingresa un número de teléfono válido (mínimo 7 dígitos).';
      }
      return null;

    case 'message':
      if (!trimmed) {
        return isEn
          ? 'Please write your message or parts list.'
          : 'Escribe tu mensaje o listado de repuestos.';
      }
      if (trimmed.length < 10) {
        return isEn
          ? 'Message must be at least 10 characters long.'
          : 'El mensaje debe tener al menos 10 caracteres.';
      }
      if (trimmed.length > 2000) {
        return isEn
          ? 'Message cannot exceed 2,000 characters.'
          : 'El mensaje no puede superar los 2,000 caracteres.';
      }
      return null;
  }
}

export function validateContactForm(
  data: ContactFormData,
  lang: Language
): ContactValidationResult {
  const fields: ContactFieldName[] = ['name', 'email', 'phone', 'message'];
  const errors: Partial<Record<ContactFieldName, string>> = {};

  for (const field of fields) {
    const err = validateContactField(field, data[field], lang);
    if (err) {
      errors[field] = err;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
