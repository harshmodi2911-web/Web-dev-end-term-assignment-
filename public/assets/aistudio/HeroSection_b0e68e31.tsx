import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { HERO_SLIDES, RESTAURANT_LINKS } from '../data/restaurantData';
import { wrapSlideIndex } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  prefersReducedMotion: boolean;
  onInternalNav: (label: string) => void;
}

const SLIDE_DURATION_MS = 5500;

export function HeroSection({ prefersReducedMotion, onInternalNav }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPointerHovered, setIsPointerHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false,
  );
  const [progressKey, setProgressKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const isPaused = prefersReducedMotion || isPointerHovered || isTabHidden;

  const currentIndexRef = useRef(0);
  currentIndexRef.current = currentIndex;

  const goToSlide = useCallback(
    (delta: number, userTriggered: boolean) => {
      const next = wrapSlideIndex(currentIndexRef.current, delta, HERO_SLIDES.length);
      setCurrentIndex(next);
      setProgressKey((k) => k + 1);
      if (userTriggered) {
        onInternalNav(`Showcase 0${next + 1}`);
      }
    },
    [onInternalNav],
  );

  useEffect(() => {
    const handleVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    if (isPaused || HERO_SLIDES.length < 2) return;
    const timer = window.setInterval(() => {
      goToSlide(1, false);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToSlide, progressKey]);

  // Generative Sacred Mandala & Warm Ember Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mandalaAngle = 0;
    let rafId: number | null = null;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    interface Ember {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
      phase: number;
    }
    let embers: Ember[] = [];

    const createEmbers = () => {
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
    };

    const resizeCanvas = () => {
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
    };

    const drawMandala = (cx: number, cy: number, radius: number, angle: number) => {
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
    };

    const drawFrame = (animate: boolean) => {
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
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    drawFrame(false);

    if (!prefersReducedMotion) {
      const renderLoop = () => {
        if (!document.hidden) {
          drawFrame(true);
        }
        rafId = window.requestAnimationFrame(renderLoop);
      };
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsPointerHovered(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    const start = touchStartRef.current;
    touchStartRef.current = null;
    setIsPointerHovered(false);

    if (!touch || !start) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      goToSlide(dx < 0 ? 1 : -1, true);
    }
  };

  const handleCardTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };

  const resetCardTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      className="hero-section"
      id="home"
      onMouseEnter={() => setIsPointerHovered(true)}
      onMouseLeave={() => setIsPointerHovered(false)}
    >
      <canvas ref={canvasRef} id="heroCanvas" data-testid="hero-canvas" aria-hidden="true" />
      <div className="hero-ambient-glow" aria-hidden="true" />

      <div className="container hero-container">
        <div
          className="hero-slider"
          id="heroSlider"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <article className="hero-slide active" key={activeSlide.id} data-index={currentIndex}>
            <div className="hero-content">
              <div className="hero-eyebrow">
                <span className="veg-badge">
                  <span className="veg-dot" aria-hidden="true" />
                  <span>{activeSlide.badgeText}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeSlide.eyebrowSub}</span>
              </div>

              {currentIndex === 0 ? (
                <h1 className="hero-title">
                  {activeSlide.titlePrefix} <em>{activeSlide.titleEmphasis}</em>
                </h1>
              ) : (
                <h2 className="hero-title">
                  {activeSlide.titlePrefix} <em>{activeSlide.titleEmphasis}</em>
                </h2>
              )}

              <p className="hero-desc">{activeSlide.description}</p>

              <div className="hero-meta-row">
                <div className="hero-price">
                  <span className="price-label">{activeSlide.priceLabel}</span>
                  <span className="price-value">{activeSlide.priceValue}</span>
                </div>
                <div className="hero-cta-group">
                  <a
                    href={activeSlide.primaryCtaHref}
                    className="btn btn-gold"
                    onClick={() => onInternalNav(activeSlide.primaryCtaNav)}
                  >
                    {activeSlide.primaryCtaLabel}
                  </a>
                  {activeSlide.secondaryCtaExternal ? (
                    <a
                      href={activeSlide.secondaryCtaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-light"
                    >
                      {activeSlide.secondaryCtaLabel}
                    </a>
                  ) : (
                    <a
                      href={activeSlide.secondaryCtaHref}
                      className="btn btn-outline-light"
                      onClick={() =>
                        activeSlide.secondaryCtaNav && onInternalNav(activeSlide.secondaryCtaNav)
                      }
                    >
                      {activeSlide.secondaryCtaLabel}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div
                className="hero-image-frame tilt-arch-card"
                onMouseMove={handleCardTilt}
                onMouseLeave={resetCardTilt}
              >
                <span className="arch-corner-ornament">{activeSlide.archLabel}</span>
                <div className="hero-image-inner-clip">
                  <ResilientImage
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    loading="eager"
                  />
                </div>
                <div className="rotating-crest-seal" aria-hidden="true">
                  <svg className="crest-ring-svg" viewBox="0 0 120 120">
                    <defs>
                      <path
                        id={`crestPath-${activeSlide.id}`}
                        d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                      />
                    </defs>
                    <text fill="#F2D399" fontSize="8.1" fontWeight="600" letterSpacing="2.3">
                      <textPath href={`#crestPath-${activeSlide.id}`} startOffset="0%">
                        {activeSlide.crestText}
                      </textPath>
                    </text>
                  </svg>
                  <div className="crest-center-icon">
                    <span>{activeSlide.crestMain}</span>
                    <span className="crest-subtext">{activeSlide.crestSub}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="hero-controls">
          <div className="slide-fraction" id="slideFraction" aria-live="polite">
            <span className="current-num">{currentIndex + 1}</span>
            <span className="fraction-slash">/</span>
            <span className="total-num">{HERO_SLIDES.length}</span>
          </div>
          <div className="slide-progress-track">
            <div
              key={`${progressKey}-${isPaused ? 'paused' : 'running'}`}
              className={`slide-progress-fill ${isPaused ? 'paused' : 'running'}`}
              id="slideProgress"
            />
          </div>
          <div className="slide-arrows">
            <button
              type="button"
              className="arrow-btn"
              id="prevSlide"
              aria-label="Previous Slide"
              onClick={() => goToSlide(-1, true)}
            >
              ←
            </button>
            <button
              type="button"
              className="arrow-btn"
              id="nextSlide"
              aria-label="Next Slide"
              onClick={() => goToSlide(1, true)}
            >
              →
            </button>
          </div>
        </div>

        <div className="hero-order-row">
          <span className="hero-order-label">Order online</span>
          <a
            href={RESTAURANT_LINKS.zomatoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-zomato btn-sm"
            aria-label="Order Jharokha Fine Dine Restaurant on Zomato"
          >
            Zomato
          </a>
          <a
            href={RESTAURANT_LINKS.swiggyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-swiggy btn-sm"
            aria-label="Order Jharokha Fine Dine Restaurant on Swiggy"
          >
            Swiggy
          </a>
        </div>
      </div>
    </section>
  );
}
