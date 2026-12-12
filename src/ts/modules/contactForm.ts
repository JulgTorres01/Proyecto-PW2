import { HQ_CONTACT, SALES_ZONES } from '../data/zones';
import {
  escapeHtml,
  validateContactField,
  validateContactForm,
  type ContactFieldName,
  type ContactFormData,
} from '../utils/validation';
import { getLanguage, t } from './i18n';

const VALIDATED_FIELDS: ContactFieldName[] = ['name', 'email', 'phone', 'message'];

export function initContactForm(): void {
  const zonesList = document.getElementById('contact-zones-list');
  const form = document.getElementById('dimahe-contact-form') as HTMLFormElement | null;
  const feedback = document.getElementById('contact-form-feedback');

  const renderZonesDirectory = (): void => {
    if (!zonesList) return;
    const lang = getLanguage();
    zonesList.innerHTML = SALES_ZONES.map(
      (z) => `
      <div class="contact-zone-row">
        <div>
          <strong>${escapeHtml(lang === 'en' ? z.nameEn : z.nameEs)}</strong>
          <p>${escapeHtml((lang === 'en' ? z.citiesEn : z.citiesEs).join(', '))}</p>
        </div>
        <a href="tel:${escapeHtml(z.phone.replace(/\s+/g, ''))}" class="contact-zone-row__phone">${escapeHtml(z.phone)}</a>
      </div>
    `
    ).join('');
  };

  renderZonesDirectory();
  window.addEventListener('dimahe:langchange', renderZonesDirectory);

  if (!form || !feedback) return;

  const getFieldControl = (
    field: ContactFieldName
  ): HTMLInputElement | HTMLTextAreaElement | null => {
    return form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement | null;
  };

  const setFieldError = (field: ContactFieldName, errorMsg: string | null): void => {
    const control = getFieldControl(field);
    const errorEl = document.getElementById(`err-${field}`);
    const wrapper = control?.closest('.form-field');

    if (wrapper) {
      wrapper.classList.toggle('is-invalid', Boolean(errorMsg));
    }
    if (control) {
      if (errorMsg) {
        control.setAttribute('aria-invalid', 'true');
      } else {
        control.removeAttribute('aria-invalid');
      }
    }
    if (errorEl) {
      errorEl.textContent = errorMsg ?? '';
    }
  };

  const clearAllErrors = (): void => {
    VALIDATED_FIELDS.forEach((field) => setFieldError(field, null));
  };

  // Validación en vivo al salir del campo o corregir un campo con error
  VALIDATED_FIELDS.forEach((field) => {
    const control = getFieldControl(field);
    if (!control) return;

    control.addEventListener('blur', () => {
      const errorMsg = validateContactField(field, control.value, getLanguage());
      setFieldError(field, errorMsg);
    });

    control.addEventListener('input', () => {
      if (control.getAttribute('aria-invalid') === 'true') {
        const errorMsg = validateContactField(field, control.value, getLanguage());
        setFieldError(field, errorMsg);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    try {
      const lang = getLanguage();
      const formData = new FormData(form);
      const data: ContactFormData = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        zone: String(formData.get('zone') || '').trim(),
        subject: String(formData.get('subject') || '').trim(),
        message: String(formData.get('message') || '').trim(),
      };

      const validation = validateContactForm(data, lang);
      clearAllErrors();

      if (!validation.valid) {
        let firstInvalidField: ContactFieldName | null = null;
        for (const field of VALIDATED_FIELDS) {
          const msg = validation.errors[field] ?? null;
          if (msg) {
            setFieldError(field, msg);
            if (!firstInvalidField) firstInvalidField = field;
          }
        }

        feedback.className = 'form-feedback is-error';
        feedback.textContent =
          lang === 'en'
            ? 'Please review the highlighted fields before sending.'
            : 'Por favor revisa los campos marcados antes de enviar.';

        if (firstInvalidField) {
          getFieldControl(firstInvalidField)?.focus();
        }
        return;
      }

      const mailSubject = `[Web DIMAHE] ${data.subject} — ${data.name}`;
      const mailBody = [
        `Nombre/Empresa: ${data.name}`,
        `Correo: ${data.email}`,
        `Teléfono: ${data.phone || 'No proporcionado'}`,
        `Zona/País: ${data.zone}`,
        '',
        'Mensaje:',
        data.message,
      ].join('\n');

      const mailtoUrl = `mailto:${HQ_CONTACT.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
      const openMailText = lang === 'en' ? 'Open email client' : 'Abrir cliente de correo';

      feedback.className = 'form-feedback is-success';
      feedback.innerHTML = `${escapeHtml(t('contact.form.success'))} <a href="${escapeHtml(mailtoUrl)}">${openMailText} &rarr;</a>`;
      form.reset();
      clearAllErrors();
    } catch (error) {
      console.error('[DIMAHE] Error al procesar el formulario de contacto:', error);
      feedback.className = 'form-feedback is-error';
      feedback.textContent =
        getLanguage() === 'en'
          ? 'An unexpected error occurred. Please contact us directly at Importaciones_h@hotmail.com.'
          : 'Ocurrió un error inesperado. Contáctanos directamente a Importaciones_h@hotmail.com.';
    }
  });
}
