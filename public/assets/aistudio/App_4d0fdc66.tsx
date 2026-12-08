import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InitialPreloader } from './components/InitialPreloader';
import { LightboxModal } from './components/LightboxModal';
import { MenuSection } from './components/MenuSection';
import { ServicesBanquetSection } from './components/ServicesBanquetSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { GalleryItem } from './data/restaurantData';

const TRACKED_SECTIONS = [
  { id: 'home', href: '#home' },
  { id: 'about', href: '#about' },
  { id: 'menu', href: '#menu' },
  { id: 'gallery', href: '#gallery' },
  { id: 'banquet', href: '#banquet' },
  { id: 'contact', href: '#contact' },
];

export default function App() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [loaderState, setLoaderState] = useState<'idle' | 'active' | 'completing'>('idle');
  const [pulseLabel, setPulseLabel] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const lastGalleryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const loaderTimerRef = useRef<number | undefined>(undefined);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  // Reduced-motion listener
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Scroll spy & sticky header state
  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 50);
      const scrollMid = window.scrollY + 150;
      let current = '#home';
      for (const item of TRACKED_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollMid >= top) current = item.href;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  // Intersection Observer for reveal-up elements (with scroll safety fallback)
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('.reveal-up'));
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
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollRevealFallback);
    };
  }, [prefersReducedMotion]);

  // Subtle custom cursor follower on desktop fine pointer
  useEffect(() => {
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    const onMouseMove = (e: MouseEvent) => {
      dot.classList.add('visible');
      ring.classList.add('visible');
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button')) {
        ring.classList.add('active');
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button')) {
        ring.classList.remove('active');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, [prefersReducedMotion]);

  const triggerInternalNav = useCallback(
    (label: string) => {
      if (prefersReducedMotion) return;
      window.clearTimeout(loaderTimerRef.current);
      setLoaderState('active');
      setPulseLabel(label);

      loaderTimerRef.current = window.setTimeout(() => {
        setLoaderState('completing');
        loaderTimerRef.current = window.setTimeout(() => {
          setLoaderState('idle');
          setPulseLabel(null);
        }, 200);
      }, 450);
    },
    [prefersReducedMotion],
  );

  const handleOpenLightbox = useCallback(
    (item: GalleryItem, triggerEl: HTMLButtonElement) => {
      lastGalleryTriggerRef.current = triggerEl;
      triggerInternalNav('Gallery Preview');
      setLightboxItem(item);
    },
    [triggerInternalNav],
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxItem(null);
    window.setTimeout(() => {
      lastGalleryTriggerRef.current?.focus();
    }, 0);
  }, []);

  return (
    <>
      <div ref={cursorDotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={cursorRingRef} className="cursor-ring" aria-hidden="true" />

      <InitialPreloader prefersReducedMotion={prefersReducedMotion} />

      <div
        className={`internal-loader-bar ${loaderState !== 'idle' ? loaderState : ''}`}
        id="internalLoaderBar"
        aria-hidden="true"
      />
      <div
        className={`internal-pulse-badge ${pulseLabel ? 'visible' : ''}`}
        id="internalPulseBadge"
        aria-hidden="true"
      >
        <span id="internalPulseText">{pulseLabel || 'Jharokha Concierge'}</span>
      </div>

      <Header
        activeSection={activeSection}
        isScrolled={isScrolled}
        onInternalNav={triggerInternalNav}
      />

      <main>
        <HeroSection
          prefersReducedMotion={prefersReducedMotion}
          onInternalNav={triggerInternalNav}
        />
        <AboutSection />
        <MenuSection onInternalNav={triggerInternalNav} />
        <GallerySection onSelectImage={handleOpenLightbox} />
        <ServicesBanquetSection />
        <TestimonialsSection />
        <ContactSection onInternalNav={triggerInternalNav} />
      </main>

      <Footer onInternalNav={triggerInternalNav} />

      <LightboxModal item={lightboxItem} onClose={handleCloseLightbox} />
    </>
  );
}
