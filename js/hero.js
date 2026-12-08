import { HERO_SLIDES, RESTAURANT_LINKS } from './data.js';
import { resolveAsset } from './data.js';
import { wrapSlideIndex } from './booking.js';

const SLIDE_DURATION_MS = 5500;

export function initHeroSection({ prefersReducedMotion, onInternalNav }) {
  const heroSection = document.getElementById('home');
  const heroSlider = document.getElementById('heroSlider');
  const slideFraction = document.getElementById('slideFraction');
  const slideProgress = document.getElementById('slideProgress');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const canvas = document.getElementById('heroCanvas');

  if (!heroSection || !heroSlider) return;

  let currentIndex = 0;
  let isPointerHovered = false;
  let isTabHidden = document.hidden;
  let autoTimer = null;
  let touchStart = null;

  const isPaused = () => prefersReducedMotion || isPointerHovered || isTabHidden;

  function renderSlide(index) {
    const slide = HERO_SLIDES[index];
    const headingTag = index === 0 ? 'h1' : 'h2';

    const secondaryCtaHtml = slide.secondaryCtaExternal
      ? `<a href="${slide.secondaryCtaHref}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light">${slide.secondaryCtaLabel}</a>`
      : `<a href="${slide.secondaryCtaHref}" class="btn btn-outline-light" data-nav-label="${slide.secondaryCtaNav || ''}">${slide.secondaryCtaLabel}</a>`;

    heroSlider.innerHTML = `
      <article class="hero-slide active" data-index="${index}">
        <div class="hero-content">
          <div class="hero-eyebrow">
            <span class="veg-badge">
              <span class="veg-dot" aria-hidden="true"></span>
              <span>${slide.badgeText}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>${slide.eyebrowSub}</span>
          </div>

          <${headingTag} class="hero-title">
            ${slide.titlePrefix} <em>${slide.titleEmphasis}</em>
          </${headingTag}>

          <p class="hero-desc">${slide.description}</p>

          <div class="hero-meta-row">
            <div class="hero-price">
              <span class="price-label">${slide.priceLabel}</span>
              <span class="price-value">${slide.priceValue}</span>
            </div>
            <div class="hero-cta-group">
              <a href="${slide.primaryCtaHref}" class="btn btn-gold" data-nav-label="${slide.primaryCtaNav}">
                ${slide.primaryCtaLabel}
              </a>
              ${secondaryCtaHtml}
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-image-frame tilt-arch-card">
            <span class="arch-corner-ornament">${slide.archLabel}</span>
            <div class="hero-image-inner-clip">
              <img
                src="${resolveAsset(slide.image)}"
                alt="${slide.imageAlt}"
                loading="eager"
                referrerpolicy="no-referrer"
                data-resilient="true"
              />
            </div>
            <div class="rotating-crest-seal" aria-hidden="true">
              <svg class="crest-ring-svg" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="crestPath-${slide.id}"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text fill="#F2D399" font-size="8.1" font-weight="600" letter-spacing="2.3">
                  <textPath href="#crestPath-${slide.id}" startOffset="0%">
                    ${slide.crestText}
                  </textPath>
                </text>
              </svg>
              <div class="crest-center-icon">
                <span>${slide.crestMain}</span>
                <span class="crest-subtext">${slide.crestSub}</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;

    // Bind nav labels on slide buttons
    heroSlider.querySelectorAll('[data-nav-label]').forEach((el) => {
      el.addEventListener('click', () => {
        const label = el.getAttribute('data-nav-label');
        if (label) onInternalNav(label);
      });
    });

    // Bind 3D tilt on arch card
    const tiltCard = heroSlider.querySelector('.tilt-arch-card');
    if (tiltCard && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
      tiltCard.addEventListener('mousemove', (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltCard.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      tiltCard.addEventListener('mouseleave', () => {
        tiltCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    if (slideFraction) {
      slideFraction.innerHTML = `
        <span class="current-num">${index + 1}</span>
        <span class="fraction-slash">/</span>
        <span class="total-num">${HERO_SLIDES.length}</span>
      `;
    }

    restartProgressBar();
  }

  function restartProgressBar() {
    if (!slideProgress) return;
    slideProgress.classList.remove('running', 'paused');
    void slideProgress.offsetWidth;
    slideProgress.classList.add(isPaused() ? 'paused' : 'running');
  }

  function resetAutoAdvance() {
    window.clearInterval(autoTimer);
    if (!isPaused() && HERO_SLIDES.length > 1) {
      autoTimer = window.setInterval(() => {
        goToSlide(1, false);
      }, SLIDE_DURATION_MS);
    }
  }

  function goToSlide(delta, userTriggered) {
    currentIndex = wrapSlideIndex(currentIndex, delta, HERO_SLIDES.length);
    renderSlide(currentIndex);
    resetAutoAdvance();
    if (userTriggered) {
      onInternalNav(`Showcase 0${currentIndex + 1}`);
    }
  }

  prevBtn?.addEventListener('click', () => goToSlide(-1, true));
  nextBtn?.addEventListener('click', () => goToSlide(1, true));

  heroSection.addEventListener('mouseenter', () => {
    isPointerHovered = true;
    restartProgressBar();
    resetAutoAdvance();
  });
  heroSection.addEventListener('mouseleave', () => {
    isPointerHovered = false;
    restartProgressBar();
    resetAutoAdvance();
  });

  document.addEventListener('visibilitychange', () => {
    isTabHidden = document.hidden;
    restartProgressBar();
    resetAutoAdvance();
  });

  heroSlider.addEventListener(
    'touchstart',
    (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      touchStart = { x: touch.clientX, y: touch.clientY };
      isPointerHovered = true;
      restartProgressBar();
      resetAutoAdvance();
    },
    { passive: true },
  );

  heroSlider.addEventListener('touchend', (e) => {
    const touch = e.changedTouches[0];
    const start = touchStart;
    touchStart = null;
    isPointerHovered = false;

    if (touch && start) {
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        goToSlide(dx < 0 ? 1 : -1, true);
        return;
      }
    }
    restartProgressBar();
    resetAutoAdvance();
  });

  renderSlide(0);
  resetAutoAdvance();

  // Generative Sacred Mandala & Warm Ember Canvas
  if (canvas) {
    initHeroCanvas(canvas, prefersReducedMotion);
  }
}

function initHeroCanvas(canvas, prefersReducedMotion) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let mandalaAngle = 0;
  let embers = [];
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  function createEmbers() {
    const count = Math.min(54, Math.max(18, Math.floor(width / 24)));
    embers = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.1 + 0.7,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.5 + 0.18),
      alpha: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function resizeCanvas() {
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!mouse.x && !mouse.y) {
      mouse.x = mouse.targetX = width * 0.72;
      mouse.y = mouse.targetY = height * 0.45;
    }
    createEmbers();
  }

  function drawMandala(cx, cy, radius, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    const rings = [radius * 0.42, radius * 0.68, radius * 0.92, radius];
    rings.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(200, 155, 94, ${idx % 2 === 0 ? 0.14 : 0.08})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    const petals = 16;
    for (let i = 0; i < petals; i++) {
      const theta = (i * Math.PI * 2) / petals;
      ctx.save();
      ctx.rotate(theta);
      ctx.beginPath();
      ctx.moveTo(radius * 0.35, 0);
      ctx.quadraticCurveTo(radius * 0.65, radius * 0.14, radius * 0.92, 0);
      ctx.quadraticCurveTo(radius * 0.65, -radius * 0.14, radius * 0.35, 0);
      ctx.strokeStyle = 'rgba(242, 211, 153, 0.11)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFrame(animate) {
    ctx.clearRect(0, 0, width, height);

    mouse.x += (mouse.targetX - mouse.x) * 0.04;
    mouse.y += (mouse.targetY - mouse.y) * 0.04;

    const parallaxX = (mouse.x - width / 2) * 0.035;
    const parallaxY = (mouse.y - height / 2) * 0.035;
    const centerX = (width > 1024 ? width * 0.74 : width * 0.5) + parallaxX;
    const centerY = height * 0.5 + parallaxY;
    const radius = Math.min(width, height) * 0.44;

    if (animate) mandalaAngle += 0.0014;
    drawMandala(centerX, centerY, radius, mandalaAngle);
    drawMandala(centerX, centerY, radius * 0.62, -mandalaAngle * 1.4);

    embers.forEach((p, i) => {
      if (animate) {
        p.x += p.vx + Math.sin(p.phase) * 0.18;
        p.y += p.vy;
        p.phase += 0.02;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
      }

      const pulseAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.5));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(242, 211, 153, ${pulseAlpha})`;
      ctx.fill();

      for (let j = i + 1; j < embers.length; j++) {
        const p2 = embers[j];
        const d = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (d < 95) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(200, 155, 94, ${(1 - d / 95) * 0.09})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener(
    'mousemove',
    (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    },
    { passive: true },
  );

  resizeCanvas();
  drawFrame(false);

  if (!prefersReducedMotion) {
    const renderLoop = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      window.requestAnimationFrame(renderLoop);
    };
    window.requestAnimationFrame(renderLoop);
  }
}

export { RESTAURANT_LINKS };
