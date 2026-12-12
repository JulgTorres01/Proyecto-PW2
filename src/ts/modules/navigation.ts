export function initNavigation(): void {
  const header = document.querySelector<HTMLElement>('.site-header');
  const toggleBtn = document.querySelector<HTMLButtonElement>('#nav-toggle');
  const navMenu = document.querySelector<HTMLElement>('#nav-menu');
  const scrollTopBtn = document.querySelector<HTMLButtonElement>('#scroll-top-btn');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      toggleBtn.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        toggleBtn.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Highlight active page link
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll<HTMLAnchorElement>('.site-header__link').forEach((link) => {
    if (link.getAttribute('href') === `./${page}`) {
      link.classList.add('is-active');
    }
  });

  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 360);
    }
  });

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
