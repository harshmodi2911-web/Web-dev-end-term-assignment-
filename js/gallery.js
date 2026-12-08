import { GALLERY_ITEMS, resolveAsset } from './data.js';

export function initGalleryAndLightbox({ onInternalNav }) {
  const galleryMasonry = document.getElementById('galleryMasonry');
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');

  let lastTriggerEl = null;
  let prevOverflow = '';

  if (galleryMasonry) {
    galleryMasonry.innerHTML = GALLERY_ITEMS.map((item) => {
      const spanClass =
        item.layoutClass === 'tall'
          ? 'item-tall'
          : item.layoutClass === 'wide'
            ? 'item-wide'
            : '';

      return `
        <button
          type="button"
          class="gallery-item ${spanClass}"
          data-gallery-id="${item.id}"
          aria-label="Open gallery image: ${item.caption}"
        >
          <figure class="gallery-figure">
            <img
              src="${resolveAsset(item.image)}"
              alt="${item.alt}"
              loading="lazy"
              referrerpolicy="no-referrer"
              data-resilient="true"
            />
            <figcaption>${item.caption}</figcaption>
          </figure>
        </button>
      `;
    }).join('');

    galleryMasonry.addEventListener('click', (e) => {
      const trigger = e.target.closest('.gallery-item');
      if (!trigger) return;
      const itemId = trigger.getAttribute('data-gallery-id');
      const item = GALLERY_ITEMS.find((entry) => entry.id === itemId);
      if (!item) return;

      openLightbox(item, trigger);
    });
  }

  function openLightbox(item, triggerEl) {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lastTriggerEl = triggerEl;
    onInternalNav('Gallery Preview');

    lightboxImage.src = resolveAsset(item.image);
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightbox.setAttribute('aria-label', `Gallery preview: ${item.caption}`);
    lightbox.hidden = false;
    lightbox.classList.add('open');

    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightbox.classList.remove('open');
    document.body.style.overflow = prevOverflow;
    window.setTimeout(() => {
      lastTriggerEl?.focus();
    }, 0);
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      lightboxClose?.focus();
    }
  });
}
