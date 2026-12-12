/**
 * Manejo centralizado de errores de carga de imágenes sin atributos `onerror` inline en HTML.
 */
function handleBrokenImage(img: HTMLImageElement): void {
  img.classList.add('is-hidden');
  const fallback = img.nextElementSibling;
  if (fallback instanceof HTMLElement) {
    fallback.classList.remove('is-hidden');
  }
}

export function initImageFallbacks(): void {
  document.addEventListener(
    'error',
    (event) => {
      const target = event.target;
      if (target instanceof HTMLImageElement && target.hasAttribute('data-fallback-img')) {
        handleBrokenImage(target);
      }
    },
    true
  );

  // Revisar imágenes que pudieron fallar antes de que el listener se adjuntara
  document.querySelectorAll<HTMLImageElement>('img[data-fallback-img]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      handleBrokenImage(img);
    }
  });
}
