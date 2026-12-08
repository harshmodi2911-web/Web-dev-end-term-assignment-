import { initPreloader } from './preloader.js';
import { initHeroSection } from './hero.js';
import { initMenuSection } from './menu.js';
import { initGalleryAndLightbox } from './gallery.js';
import { initContactForm } from './contact.js';

const TRACKED_SECTIONS = [
  { id: 'home', href: '#home' },
  { id: 'about', href: '#about' },
  { id: 'menu', href: '#menu' },
  { id: 'gallery', href: '#gallery' },
  { id: 'banquet', href: '#banquet' },
  { id: 'contact', href: '#contact' },
];

function createResilientFallback(img) {
  const alt = img.getAttribute('alt') || 'Jharokha Fine Dine Restaurant';
  const fallback = document.createElement('div');
  fallback.className = `resilient-fallback ${img.className || ''}`.trim();
  fallback.setAttribute('role', 'img');
  fallback.setAttribute('aria-label', alt);
  fallback.innerHTML = `
    <svg viewBox="0 0 48 48" width="36" height="36" fill="none" stroke="#C89B5E" stroke-width="1.5" aria-hidden="true">
      <path d="M9 43V22C9 15 14 12 18 9C21 7 22.5 5.5 24 4C25.5 5.5 27 7 30 9C34 12 39 15 39 22V43H9Z" />
      <circle cx="24" cy="26" r="2.2" fill="#C89B5E" />
    </svg>
  `;
  const caption = document.createElement('span');
  caption.textContent = alt;
  fallback.appendChild(caption);
  img.replaceWith(fallback);
}

function initResilientImages() {
  document.addEventListener(
    'error',
    (e) => {
      const target = e.target;
      if (target && target.tagName === 'IMG' && target.hasAttribute('data-resilient')) {
        createResilientFallback(target);
      }
    },
    true,
  );
}

function initInternalLoader(getPrefersReducedMotion) {
  const loaderBar = document.getElementById('internalLoaderBar');
  const pulseBadge = document.getElementById('internalPulseBadge');
  const pulseText = document.getElementById('internalPulseText');
  let loaderTimer;

  return function triggerInternalNav(label) {
    if (getPrefersReducedMotion() || !loaderBar || !pulseBadge || !pulseText) return;

    window.clearTimeout(loaderTimer);
    loaderBar.classList.remove('completing');
    loaderBar.classList.add('active');
    pulseText.textContent = label || 'Jharokha Concierge';
    pulseBadge.classList.add('visible');

    loaderTimer = window.setTimeout(() => {
      loaderBar.classList.remove('active');
      loaderBar.classList.add('completing');
      loaderTimer = window.setTimeout(() => {
        loaderBar.classList.remove('completing');
        pulseBadge.classList.remove('visible');
      }, 200);
    }, 450);
  };
}

function initHeaderAndScrollSpy({ onInternalNav }) {
  const header = document.getElementById('siteHeader');
  const mainNav = document.getElementById('mainNav');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const isSubpage = header?.classList.contains('solid-subpage');

  let menuOpen = false;

  function setMenuOpen(next) {
    menuOpen = next;
    header?.classList.toggle('menu-open', menuOpen);
    mainNav?.classList.toggle('open', menuOpen);
    mobileToggle?.setAttribute('aria-expanded', String(menuOpen));
  }

  mobileToggle?.addEventListener('click', () => setMenuOpen(!menuOpen));

  document.addEventListener('click', (event) => {
    if (menuOpen && header && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      mobileToggle?.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 920 && menuOpen) {
      setMenuOpen(false);
    }
  });

  document.querySelectorAll('[data-nav-label]').forEach((el) => {
    el.addEventListener('click', () => {
      const label = el.getAttribute('data-nav-label');
      if (label) onInternalNav(label);
      setMenuOpen(false);
    });
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  function updateScrollState() {
    if (header && !isSubpage) {
      header.classList.toggle('scrolled', window.scrollY > 50);
    }

    if (!isSubpage) {
      const scrollMid = window.scrollY + 150;
      let current = '#home';
      for (const item of TRACKED_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollMid >= top) current = item.href;
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === current);
      });
    }
  }

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
}

function initScrollReveals(prefersReducedMotion) {
  const revealItems = Array.from(document.querySelectorAll('.reveal-up'));
  if (revealItems.length === 0) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -24px 0px' },
  );

  revealItems.forEach((el) => observer.observe(el));

  const handleScrollRevealFallback = () => {
    const vh = window.innerHeight || 800;
    revealItems.forEach((el) => {
      if (!el.classList.contains('revealed')) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add('revealed');
        }
      }
    });
  };

  window.addEventListener('scroll', handleScrollRevealFallback, { passive: true });
}

function initCursorFollower(prefersReducedMotion) {
  if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  window.addEventListener(
    'mousemove',
    (e) => {
      dot.classList.add('visible');
      ring.classList.add('visible');
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    },
    { passive: true },
  );

  document.addEventListener(
    'mouseover',
    (e) => {
      if (e.target.closest('a, button')) {
        ring.classList.add('active');
      }
    },
    { passive: true },
  );

  document.addEventListener(
    'mouseout',
    (e) => {
      if (e.target.closest('a, button')) {
        ring.classList.remove('active');
      }
    },
    { passive: true },
  );
}

document.addEventListener('DOMContentLoaded', () => {
  const mediaQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let prefersReducedMotion = Boolean(mediaQuery?.matches);
  mediaQuery?.addEventListener('change', (e) => {
    prefersReducedMotion = e.matches;
  });

  initResilientImages();
  initPreloader(prefersReducedMotion);

  const onInternalNav = initInternalLoader(() => prefersReducedMotion);
  initHeaderAndScrollSpy({ onInternalNav });
  initHeroSection({ prefersReducedMotion, onInternalNav });
  initMenuSection({ onInternalNav });
  initGalleryAndLightbox({ onInternalNav });
  initContactForm({ onInternalNav });
  initScrollReveals(prefersReducedMotion);
  initCursorFollower(prefersReducedMotion);

  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
