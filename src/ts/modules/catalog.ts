import { ALL_BRANDS, FEATURED_BRANDS, type BrandInfo } from '../data/brands';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS_CATALOG,
  type ProductCategoryId,
} from '../data/products';
import { HQ_CONTACT } from '../data/zones';
import { escapeHtml, sanitizeSearchQuery } from '../utils/validation';
import { getLanguage, t } from './i18n';

const VALID_CATEGORY_IDS = new Set<ProductCategoryId>([
  'all',
  ...PRODUCT_CATEGORIES.map((c) => c.id),
]);

const CATEGORY_ICONS: Record<string, string> = {
  engine: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="10" y="16" width="24" height="18" rx="3"/><path d="M16 10h12M22 10v6M6 20v10M6 25h4M34 21h6l3 3v6h-9M15 34v4h14v-4"/></svg>`,
  gear: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="24" cy="24" r="8"/><circle cx="24" cy="24" r="15" stroke-dasharray="6 4"/><path d="M24 4v5M24 39v5M4 24h5M39 24h5"/></svg>`,
  suspension: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M24 6v7M17 15l14 4-14 4 14 4-14 4 14 4M24 35v7"/><circle cx="24" cy="6" r="2.5"/><circle cx="24" cy="42" r="2.5"/></svg>`,
  brake: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="6"/><path d="M35 12a16 16 0 0 1 4 15l-6-2a10 10 0 0 0-2-9z" fill="currentColor" opacity="0.18"/></svg>`,
  bearing: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="8"/><circle cx="24" cy="11.5" r="2.2"/><circle cx="24" cy="36.5" r="2.2"/><circle cx="11.5" cy="24" r="2.2"/><circle cx="36.5" cy="24" r="2.2"/></svg>`,
  electric: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M26 6L12 26h11l-3 16 16-22H25l1-14z"/></svg>`,
};

// Antepone la base del sitio (en GitHub Pages es /Proyecto-PW2/)
function assetUrl(path: string): string {
  return path.replace(/^\//, import.meta.env.BASE_URL);
}

function renderBrandSlideCard(b: BrandInfo, lang: 'es' | 'en'): string {
  const safeName = escapeHtml(b.name);
  const safeOrigin = escapeHtml(b.origin);
  const safeSpec = escapeHtml(b.specialty);
  const waMsg =
    lang === 'en'
      ? `Hello DIMAHE, I would like wholesale info about ${b.name} parts.`
      : `Hola DIMAHE, deseo cotizar repuestos de la marca ${b.name}.`;

  const mediaMarkup = b.image
    ? `
      <img
        src="${escapeHtml(assetUrl(b.image))}"
        alt="Logotipo de la marca automotriz ${safeName}"
        class="brand-slide-card__img"
        loading="lazy"
        decoding="async"
        data-fallback-img
      />
      <div class="brand-slide-card__fallback is-hidden">
        <span>${safeName}</span>
      </div>
    `
    : `
      <div class="brand-slide-card__fallback">
        <span>${safeName}</span>
      </div>
    `;

  return `
    <article class="brand-slide-card">
      <div class="brand-slide-card__media">
        ${mediaMarkup}
      </div>
      <div class="brand-slide-card__body">
        <span class="brand-slide-card__origin">${safeOrigin}</span>
        <h3 class="brand-slide-card__name">${safeName}</h3>
        <p class="brand-slide-card__spec">${safeSpec}</p>
        <a
          class="brand-slide-card__cta"
          target="_blank"
          rel="noopener noreferrer"
          href="https://wa.me/${HQ_CONTACT.whatsapp}?text=${encodeURIComponent(waMsg)}"
        >
          ${escapeHtml(t('products.inquire'))} &rarr;
        </a>
      </div>
    </article>
  `;
}

function wireCarouselControls(trackId: string, prevId: string, nextId: string, step = 300): void {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  if (!track) return;

  prevBtn?.addEventListener('click', () => track.scrollBy({ left: -step, behavior: 'smooth' }));
  nextBtn?.addEventListener('click', () => track.scrollBy({ left: step, behavior: 'smooth' }));
}

function initHomeCarousels(): void {
  const brandsTrack = document.getElementById('home-brands-carousel');
  const productsTrack = document.getElementById('home-products-track');

  const renderHome = (): void => {
    const lang = getLanguage();

    if (brandsTrack) {
      brandsTrack.innerHTML = FEATURED_BRANDS.map((b) => renderBrandSlideCard(b, lang)).join('');
    }

    if (productsTrack) {
      productsTrack.innerHTML = PRODUCT_CATEGORIES.map((cat) => {
        const count = PRODUCTS_CATALOG.filter((p) => p.category === cat.id).length;
        const catTitle = escapeHtml(lang === 'en' ? cat.nameEn : cat.nameEs);
        const catDesc = escapeHtml(lang === 'en' ? cat.descEn : cat.descEs);
        return `
          <article class="product-card">
            <div class="product-card__top">
              <h3 class="product-card__title">${catTitle}</h3>
              <span class="product-card__count">${count} ${lang === 'en' ? 'lines' : 'líneas'}</span>
            </div>
            <div class="product-card__visual">
              <img
                src="${escapeHtml(assetUrl(cat.image))}"
                alt="Repuestos automotrices de la categoría ${catTitle}"
                class="product-card__photo"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
                data-fallback-img
              />
              <div class="product-card__icon-fallback is-hidden">
                ${CATEGORY_ICONS[cat.icon] || ''}
              </div>
            </div>
            <p class="product-card__desc">${catDesc}</p>
            <div class="product-card__brands">
              ${cat.featuredBrands.slice(0, 4).map((b) => `<span>${escapeHtml(b)}</span>`).join('')}
            </div>
            <a class="product-card__link" href="./productos.html?tab=parts&cat=${encodeURIComponent(cat.id)}">
              ${lang === 'en' ? 'Explore line' : 'Ver línea'} &rarr;
            </a>
          </article>
        `;
      }).join('');
    }
  };

  renderHome();
  window.addEventListener('dimahe:langchange', renderHome);

  wireCarouselControls('home-brands-carousel', 'brands-carousel-prev', 'brands-carousel-next', 310);
  wireCarouselControls('home-products-track', 'carousel-prev', 'carousel-next', 320);
}

function initFullCatalogPage(): void {
  const catalogRoot =
    document.getElementById('catalog-page-root') ??
    document.querySelector<HTMLElement>('[data-catalog-page]');
  if (!catalogRoot) return;

  const params = new URLSearchParams(window.location.search);
  let activeTab: 'brands' | 'parts' = params.get('tab') === 'parts' ? 'parts' : 'brands';

  let brandSegment: 'featured' | 'all' = 'featured';
  let activeLetter = 'ALL';
  let brandsPage = 1;
  const BRANDS_PER_PAGE = 20;

  const requestedCat = params.get('cat') as ProductCategoryId | null;
  let activeCategory: ProductCategoryId =
    requestedCat && VALID_CATEGORY_IDS.has(requestedCat) ? requestedCat : 'motor';
  let partsPage = 1;
  const PARTS_PER_PAGE = 12;

  const tabBtns = catalogRoot.querySelectorAll<HTMLButtonElement>('[data-catalog-tab]');
  const brandsPanel = document.getElementById('panel-brands');
  const partsPanel = document.getElementById('panel-parts');

  const pageBrandsCarousel = document.getElementById('page-brands-carousel');
  const brandsSegmentEl = document.getElementById('brands-segment-pills');
  const brandsSearchInput = document.getElementById('brands-search-input') as HTMLInputElement | null;
  const alphaFilterEl = document.getElementById('brands-alpha-filter');
  const brandsGridEl = document.getElementById('brands-catalog-grid');
  const brandsCountEl = document.getElementById('brands-count-badge');
  const brandsPagEl = document.getElementById('brands-pagination');

  const catPillsEl = document.getElementById('category-filter-pills');
  const activeCatBannerEl = document.getElementById('active-category-banner');
  const partsSearchInput = document.getElementById('parts-search-input') as HTMLInputElement | null;
  const partsGridEl = document.getElementById('parts-catalog-grid');
  const partsCountEl = document.getElementById('parts-count-badge');
  const partsPagEl = document.getElementById('parts-pagination');

  const initialQ = sanitizeSearchQuery(params.get('q') || '');
  if (initialQ && brandsSearchInput && activeTab === 'brands') {
    brandSegment = 'all';
    brandsSearchInput.value = initialQ;
  }
  if (initialQ && partsSearchInput && activeTab === 'parts') {
    activeCategory = 'all';
    partsSearchInput.value = initialQ;
  }

  const switchTab = (tab: 'brands' | 'parts'): void => {
    activeTab = tab;
    tabBtns.forEach((b) => {
      const isActive = b.dataset.catalogTab === tab;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });
    brandsPanel?.classList.toggle('is-hidden', tab !== 'brands');
    partsPanel?.classList.toggle('is-hidden', tab !== 'parts');
  };

  const renderPagination = (
    container: HTMLElement | null,
    totalItems: number,
    perPage: number,
    currentPage: number,
    onPageChange: (page: number) => void
  ): void => {
    if (!container) return;
    const totalPages = Math.ceil(totalItems / perPage);
    if (totalPages <= 1) {
      container.innerHTML = '';
      return;
    }

    const lang = getLanguage();
    const btns: string[] = [];
    btns.push(
      `<button type="button" class="page-btn" data-p="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>&larr; ${lang === 'en' ? 'Prev' : 'Anterior'}</button>`
    );
    for (let i = 1; i <= totalPages; i++) {
      btns.push(
        `<button type="button" class="page-btn ${i === currentPage ? 'is-active' : ''}" data-p="${i}" ${i === currentPage ? 'aria-current="page"' : ''}>${i}</button>`
      );
    }
    btns.push(
      `<button type="button" class="page-btn" data-p="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>${lang === 'en' ? 'Next' : 'Siguiente'} &rarr;</button>`
    );

    container.innerHTML = btns.join('');
    container.querySelectorAll<HTMLButtonElement>('.page-btn:not([disabled])').forEach((b) => {
      b.addEventListener('click', () => {
        const next = Number(b.dataset.p);
        if (Number.isInteger(next) && next >= 1 && next <= totalPages) {
          onPageChange(next);
        }
      });
    });
  };

  // ---------------- MARCAS ----------------
  const renderPageBrandsCarousel = (): void => {
    if (!pageBrandsCarousel) return;
    const lang = getLanguage();
    pageBrandsCarousel.innerHTML = FEATURED_BRANDS.map((b) => renderBrandSlideCard(b, lang)).join('');
  };

  const renderBrandSegments = (): void => {
    if (!brandsSegmentEl) return;
    const lang = getLanguage();
    brandsSegmentEl.innerHTML = `
      <button type="button" class="segment-pill ${brandSegment === 'featured' ? 'is-active' : ''}" data-seg="featured">
        ${lang === 'en' ? `Japan OEM Featured (${FEATURED_BRANDS.length})` : `Japonesas OEM Destacadas (${FEATURED_BRANDS.length})`}
      </button>
      <button type="button" class="segment-pill ${brandSegment === 'all' ? 'is-active' : ''}" data-seg="all">
        ${lang === 'en' ? `All Brands (${ALL_BRANDS.length})` : `Todas las Marcas (${ALL_BRANDS.length})`}
      </button>
    `;

    brandsSegmentEl.querySelectorAll<HTMLButtonElement>('.segment-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        brandSegment = btn.dataset.seg === 'all' ? 'all' : 'featured';
        activeLetter = 'ALL';
        brandsPage = 1;
        renderBrandSegments();
        renderAlphaFilter();
        renderBrandsGrid();
      });
    });
  };

  const renderAlphaFilter = (): void => {
    if (!alphaFilterEl) return;
    const letters = ['ALL', '0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
    alphaFilterEl.innerHTML = letters
      .map(
        (l) =>
          `<button type="button" class="alpha-btn ${activeLetter === l ? 'is-active' : ''}" data-letter="${l}">${l}</button>`
      )
      .join('');

    alphaFilterEl.querySelectorAll<HTMLButtonElement>('.alpha-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLetter = btn.dataset.letter || 'ALL';
        if (activeLetter !== 'ALL') brandSegment = 'all';
        brandsPage = 1;
        renderBrandSegments();
        renderAlphaFilter();
        renderBrandsGrid();
      });
    });
  };

  const renderBrandsGrid = (): void => {
    if (!brandsGridEl) return;
    const lang = getLanguage();
    const q = sanitizeSearchQuery(brandsSearchInput?.value || '').toLowerCase();

    const baseList = q || activeLetter !== 'ALL' || brandSegment === 'all' ? ALL_BRANDS : FEATURED_BRANDS;

    const filtered = baseList.filter((b) => {
      const qMatch = !q || b.name.toLowerCase().includes(q);
      let letterMatch = true;
      if (activeLetter === '0-9') letterMatch = /^[0-9]/.test(b.name);
      else if (activeLetter !== 'ALL') letterMatch = b.name.toUpperCase().startsWith(activeLetter);
      return qMatch && letterMatch;
    });

    if (brandsCountEl) {
      brandsCountEl.textContent =
        lang === 'en' ? `${filtered.length} brands` : `${filtered.length} marcas`;
    }

    if (filtered.length === 0) {
      brandsGridEl.innerHTML = `<p class="catalog-empty">${
        lang === 'en' ? 'No brands match your filter.' : 'No se encontraron marcas con ese filtro.'
      }</p>`;
      if (brandsPagEl) brandsPagEl.innerHTML = '';
      return;
    }

    const start = (brandsPage - 1) * BRANDS_PER_PAGE;
    const pageItems = filtered.slice(start, start + BRANDS_PER_PAGE);

    brandsGridEl.innerHTML = pageItems
      .map((b) => {
        const safeName = escapeHtml(b.name);
        const waMsg =
          lang === 'en'
            ? `Hello DIMAHE, I need wholesale pricing for brand: ${b.name}`
            : `Hola DIMAHE, deseo cotizar repuestos de la marca: ${b.name}`;

        const logoMarkup = b.image
          ? `
            <img
              src="${escapeHtml(assetUrl(b.image))}"
              alt="Logotipo de la marca automotriz ${safeName}"
              loading="lazy"
              decoding="async"
              data-fallback-img
            />
            <span class="brand-clean-tile__wordmark is-hidden">${safeName}</span>
          `
          : `<span class="brand-clean-tile__wordmark">${safeName}</span>`;

        return `
          <a
            href="https://wa.me/${HQ_CONTACT.whatsapp}?text=${encodeURIComponent(waMsg)}"
            target="_blank"
            rel="noopener noreferrer"
            class="brand-clean-tile ${b.featured ? 'is-featured' : ''}"
            title="${lang === 'en' ? 'Quote via WhatsApp' : 'Cotizar por WhatsApp'}"
          >
            <div class="brand-clean-tile__logo">
              ${logoMarkup}
            </div>
            <div class="brand-clean-tile__meta">
              <span class="brand-clean-tile__tag">${b.featured ? 'JAPAN OEM' : 'DIMAHE'}</span>
              <span class="brand-clean-tile__action">${lang === 'en' ? 'Quote' : 'Cotizar'} &rarr;</span>
            </div>
          </a>
        `;
      })
      .join('');

    renderPagination(brandsPagEl, filtered.length, BRANDS_PER_PAGE, brandsPage, (nextPage) => {
      brandsPage = nextPage;
      renderBrandsGrid();
      brandsGridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  // ---------------- PRODUCTOS ----------------
  const renderCategoryPills = (): void => {
    if (!catPillsEl) return;
    const lang = getLanguage();
    const catButtons = PRODUCT_CATEGORIES.map((c) => {
      const count = PRODUCTS_CATALOG.filter((p) => p.category === c.id).length;
      return `
        <button type="button" class="cat-pill ${activeCategory === c.id ? 'is-active' : ''}" data-cat="${escapeHtml(c.id)}">
          <span>${escapeHtml(lang === 'en' ? c.nameEn : c.nameEs)}</span>
          <small>${count}</small>
        </button>
      `;
    }).join('');

    const allBtn = `
      <button type="button" class="cat-pill ${activeCategory === 'all' ? 'is-active' : ''}" data-cat="all">
        <span>${escapeHtml(t('products.filter.all'))}</span>
        <small>${PRODUCTS_CATALOG.length}</small>
      </button>
    `;

    catPillsEl.innerHTML = catButtons + allBtn;

    catPillsEl.querySelectorAll<HTMLButtonElement>('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCat = btn.dataset.cat as ProductCategoryId;
        activeCategory = VALID_CATEGORY_IDS.has(nextCat) ? nextCat : 'motor';
        partsPage = 1;
        renderCategoryPills();
        renderActiveCategoryBanner();
        renderPartsGrid();
      });
    });
  };

  const renderActiveCategoryBanner = (): void => {
    if (!activeCatBannerEl) return;
    const lang = getLanguage();
    const cat = PRODUCT_CATEGORIES.find((c) => c.id === activeCategory);

    if (!cat) {
      activeCatBannerEl.classList.add('is-hidden');
      return;
    }

    activeCatBannerEl.classList.remove('is-hidden');
    const count = PRODUCTS_CATALOG.filter((p) => p.category === cat.id).length;
    const catTitle = escapeHtml(lang === 'en' ? cat.nameEn : cat.nameEs);
    const catDesc = escapeHtml(lang === 'en' ? cat.descEn : cat.descEs);

    activeCatBannerEl.innerHTML = `
      <div class="cat-banner-card">
        <div class="cat-banner-card__info">
          <span class="cat-banner-card__eyebrow">${count} ${lang === 'en' ? 'PRODUCT LINES' : 'LÍNEAS DE REPUESTOS'}</span>
          <h2>${catTitle}</h2>
          <p>${catDesc}</p>
          <div class="cat-banner-card__brands">
            <strong>${lang === 'en' ? 'Key brands:' : 'Marcas clave:'}</strong>
            ${cat.featuredBrands.map((b) => `<span>${escapeHtml(b)}</span>`).join('')}
          </div>
        </div>
        <div class="cat-banner-card__media">
          <img
            src="${escapeHtml(assetUrl(cat.image))}"
            alt="Repuestos automotrices destacados de ${catTitle}"
            class="cat-banner-card__img"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
            data-fallback-img
          />
          <div class="cat-banner-card__icon is-hidden">
            ${CATEGORY_ICONS[cat.icon] || ''}
          </div>
        </div>
      </div>
    `;
  };

  const renderPartsGrid = (): void => {
    if (!partsGridEl) return;
    const lang = getLanguage();
    const q = sanitizeSearchQuery(partsSearchInput?.value || '').toLowerCase();

    const filtered = PRODUCTS_CATALOG.filter((item) => {
      const catMatch = q ? true : activeCategory === 'all' || item.category === activeCategory;
      const qMatch = !q || item.name.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (partsCountEl) {
      partsCountEl.textContent =
        lang === 'en' ? `${filtered.length} products` : `${filtered.length} repuestos`;
    }

    if (filtered.length === 0) {
      partsGridEl.innerHTML = `<p class="catalog-empty">${
        lang === 'en' ? 'No spare parts match your search.' : 'No se encontraron repuestos con ese filtro.'
      }</p>`;
      if (partsPagEl) partsPagEl.innerHTML = '';
      return;
    }

    const start = (partsPage - 1) * PARTS_PER_PAGE;
    const pageItems = filtered.slice(start, start + PARTS_PER_PAGE);

    partsGridEl.innerHTML = pageItems
      .map((item) => {
        const catMeta = PRODUCT_CATEGORIES.find((c) => c.id === item.category);
        const catLabel = catMeta ? (lang === 'en' ? catMeta.nameEn : catMeta.nameEs) : item.category;
        const iconSvg = catMeta ? CATEGORY_ICONS[catMeta.icon] : '';
        const resolvedImage = item.image || catMeta?.image || '';
        const safeName = escapeHtml(item.name);
        const safeCatLabel = escapeHtml(catLabel);
        const waMsg =
          lang === 'en'
            ? `Hello DIMAHE, I want a wholesale quote for: ${item.name}`
            : `Hola DIMAHE, deseo cotizar al por mayor: ${item.name}`;

        return `
          <article class="part-clean-card">
            <div class="part-clean-card__media">
              <img
                src="${escapeHtml(assetUrl(resolvedImage))}"
                alt="${safeName} — categoría ${safeCatLabel}"
                class="part-clean-card__img"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
                data-fallback-img
              />
              <div class="part-clean-card__placeholder is-hidden">
                ${iconSvg}
              </div>
            </div>
            <div class="part-clean-card__body">
              <span class="part-clean-card__cat">${safeCatLabel}</span>
              <h3 class="part-clean-card__name">${safeName}</h3>
              <a
                class="part-clean-card__cta"
                target="_blank"
                rel="noopener noreferrer"
                href="https://wa.me/${HQ_CONTACT.whatsapp}?text=${encodeURIComponent(waMsg)}"
              >
                ${escapeHtml(t('products.inquire'))} &rarr;
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    renderPagination(partsPagEl, filtered.length, PARTS_PER_PAGE, partsPage, (nextPage) => {
      partsPage = nextPage;
      renderPartsGrid();
      partsGridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.catalogTab === 'parts' ? 'parts' : 'brands';
      switchTab(tab);
    });
  });

  brandsSearchInput?.addEventListener('input', () => {
    brandsPage = 1;
    renderBrandsGrid();
  });

  partsSearchInput?.addEventListener('input', () => {
    partsPage = 1;
    renderPartsGrid();
  });

  switchTab(activeTab);
  renderPageBrandsCarousel();
  wireCarouselControls('page-brands-carousel', 'page-brands-prev', 'page-brands-next', 310);
  renderBrandSegments();
  renderAlphaFilter();
  renderBrandsGrid();
  renderCategoryPills();
  renderActiveCategoryBanner();
  renderPartsGrid();

  window.addEventListener('dimahe:langchange', () => {
    renderPageBrandsCarousel();
    renderBrandSegments();
    renderBrandsGrid();
    renderCategoryPills();
    renderActiveCategoryBanner();
    renderPartsGrid();
  });
}

export function initCatalog(): void {
  initHomeCarousels();
  initFullCatalogPage();
}
