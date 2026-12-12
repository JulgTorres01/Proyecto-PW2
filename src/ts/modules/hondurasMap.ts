import { DEPARTMENT_NAMES, SALES_ZONES, type SalesZone } from '../data/zones';
import { escapeHtml } from '../utils/validation';
import { getLanguage } from './i18n';

function findZoneByDepartment(deptId: string): SalesZone {
  return SALES_ZONES.find((z) => z.departments.includes(deptId)) ?? SALES_ZONES[0];
}

function renderZoneCard(zone: SalesZone, deptId: string | null): void {
  const lang = getLanguage();
  const nameEl = document.getElementById('zone-name');
  const deptBadgeEl = document.getElementById('zone-dept-badge');
  const phoneEl = document.getElementById('zone-phone');
  const descEl = document.getElementById('zone-desc');
  const citiesEl = document.getElementById('zone-cities');
  const callLink = document.getElementById('zone-call-link') as HTMLAnchorElement | null;
  const waLink = document.getElementById('zone-wa-link') as HTMLAnchorElement | null;

  if (!nameEl || !phoneEl || !descEl || !citiesEl) return;

  nameEl.textContent = lang === 'en' ? zone.nameEn : zone.nameEs;
  phoneEl.textContent = zone.phone;
  descEl.textContent = lang === 'en' ? zone.descriptionEn : zone.descriptionEs;

  if (deptBadgeEl) {
    deptBadgeEl.textContent =
      deptId && DEPARTMENT_NAMES[deptId]
        ? DEPARTMENT_NAMES[deptId]
        : lang === 'en'
          ? zone.nameEn
          : zone.nameEs;
  }

  const cities = lang === 'en' ? zone.citiesEn : zone.citiesEs;
  citiesEl.innerHTML = cities
    .map((c) => `<span class="zone-card__chip">${escapeHtml(c)}</span>`)
    .join('');

  if (callLink) {
    callLink.href = `tel:${zone.phone.replace(/\s+/g, '')}`;
  }
  if (waLink) {
    const msg =
      lang === 'en'
        ? `Hello DIMAHE, I would like wholesale information for ${zone.nameEn}.`
        : `Hola DIMAHE, me gustaría información mayorista para ${zone.nameEs}.`;
    waLink.href = `https://wa.me/${zone.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll<SVGElement>('.hn-dept').forEach((el) => {
    const dId = el.dataset.dept || '';
    const belongsToZone = zone.departments.includes(dId);
    el.classList.toggle('is-zone-active', belongsToZone);
    el.classList.toggle('is-selected', dId === deptId);
  });

  document.querySelectorAll<HTMLButtonElement>('.zone-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.zone === zone.id);
  });
}

export function initHondurasMap(): void {
  const mapContainer = document.getElementById('honduras-map-section');
  if (!mapContainer) return;

  let activeZoneId = 'tegucigalpa';
  let activeDepartmentId: string | null = 'francisco-morazan';

  const tooltip = document.getElementById('map-tooltip');
  const pillsContainer = document.getElementById('zone-pills');

  const renderPills = (): void => {
    if (!pillsContainer) return;
    const lang = getLanguage();
    pillsContainer.innerHTML = SALES_ZONES.map(
      (z) => `
      <button type="button" class="zone-pill ${z.id === activeZoneId ? 'is-active' : ''}" data-zone="${escapeHtml(z.id)}">
        <span class="zone-pill__dot zone-pill__dot--${escapeHtml(z.id)}" aria-hidden="true"></span>
        <span class="zone-pill__text">${escapeHtml(lang === 'en' ? z.nameEn : z.nameEs)}</span>
        <span class="zone-pill__phone">${escapeHtml(z.phone)}</span>
      </button>
    `
    ).join('');

    pillsContainer.querySelectorAll<HTMLButtonElement>('.zone-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const zId = btn.dataset.zone;
        const zone = SALES_ZONES.find((z) => z.id === zId);
        if (zone) {
          activeZoneId = zone.id;
          activeDepartmentId = zone.departments[0] ?? null;
          renderZoneCard(zone, activeDepartmentId);
        }
      });
    });
  };

  document.querySelectorAll<SVGElement>('.hn-dept').forEach((deptEl) => {
    const deptId = deptEl.dataset.dept || '';
    const zone = findZoneByDepartment(deptId);
    deptEl.style.setProperty('--zone-color', zone.color);

    const selectDepartment = (): void => {
      activeZoneId = zone.id;
      activeDepartmentId = deptId;
      renderZoneCard(zone, deptId);
    };

    deptEl.addEventListener('click', selectDepartment);

    deptEl.addEventListener('keydown', (e: Event) => {
      const ke = e as KeyboardEvent;
      if (ke.key === 'Enter' || ke.key === ' ') {
        ke.preventDefault();
        selectDepartment();
      }
    });

    const positionTooltip = (me: MouseEvent): void => {
      if (!tooltip) return;
      const rect = mapContainer.querySelector('.hn-map-stage')?.getBoundingClientRect();
      if (rect) {
        tooltip.style.left = `${me.clientX - rect.left + 12}px`;
        tooltip.style.top = `${me.clientY - rect.top - 12}px`;
      }
    };

    deptEl.addEventListener('mouseenter', (e: Event) => {
      if (!tooltip) return;
      const deptName = DEPARTMENT_NAMES[deptId] || deptId;
      tooltip.innerHTML = `<strong>${escapeHtml(deptName)}</strong><span>${escapeHtml(zone.phone)}</span>`;
      tooltip.classList.add('is-visible');
      positionTooltip(e as MouseEvent);
    });

    deptEl.addEventListener('mousemove', (e: Event) => {
      positionTooltip(e as MouseEvent);
    });

    deptEl.addEventListener('mouseleave', () => {
      tooltip?.classList.remove('is-visible');
    });
  });

  renderPills();
  const initialZone = SALES_ZONES.find((z) => z.id === activeZoneId) ?? SALES_ZONES[0];
  renderZoneCard(initialZone, activeDepartmentId);

  window.addEventListener('dimahe:langchange', () => {
    renderPills();
    const z = SALES_ZONES.find((item) => item.id === activeZoneId) ?? SALES_ZONES[0];
    renderZoneCard(z, activeDepartmentId);
  });
}
