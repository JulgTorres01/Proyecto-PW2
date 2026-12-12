import '../styles/main.less';
import { initCatalog } from './modules/catalog';
import { initContactForm } from './modules/contactForm';
import { initHondurasMap } from './modules/hondurasMap';
import { initI18n } from './modules/i18n';
import { initImageFallbacks } from './modules/imageFallback';
import { initNavigation } from './modules/navigation';

function safeInit(moduleName: string, initializer: () => void): void {
  try {
    initializer();
  } catch (error) {
    console.error(`[DIMAHE] Error al inicializar el módulo "${moduleName}":`, error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  safeInit('imageFallback', initImageFallbacks);
  safeInit('i18n', initI18n);
  safeInit('navigation', initNavigation);
  safeInit('catalog', initCatalog);
  safeInit('hondurasMap', initHondurasMap);
  safeInit('contactForm', initContactForm);
});
