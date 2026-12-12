import { TRANSLATIONS, type Language } from '../data/translations';

const STORAGE_KEY = 'dimahe_lang';

function readStoredLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

function saveStoredLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Almacenamiento local no disponible (modo privado estricto o restricción del navegador)
  }
}

let currentLang: Language = readStoredLanguage();

export function getLanguage(): Language {
  return currentLang;
}

export function t(key: string): string {
  return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS.es[key] ?? key;
}

export function applyTranslations(): void {
  document.documentElement.lang = currentLang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) {
      el.textContent = t(key);
    }
  });

  document
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]')
    .forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key) {
        el.placeholder = t(key);
      }
    });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    const isActive = btn.dataset.langBtn === currentLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  window.dispatchEvent(new CustomEvent('dimahe:langchange', { detail: { lang: currentLang } }));
}

export function setLanguage(lang: Language): void {
  if (lang === currentLang) return;
  currentLang = lang;
  saveStoredLanguage(lang);
  applyTranslations();
}

export function initI18n(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langBtn as Language | undefined;
      if (lang === 'es' || lang === 'en') {
        setLanguage(lang);
      }
    });
  });

  applyTranslations();
}
