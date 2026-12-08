import { useEffect, useState } from 'react';

interface InitialPreloaderProps {
  prefersReducedMotion: boolean;
}

export function InitialPreloader({ prefersReducedMotion }: InitialPreloaderProps) {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'opening' | 'hidden'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1' || prefersReducedMotion) {
        return 'hidden';
      }
    }
    return 'idle';
  });

  useEffect(() => {
    if (phase === 'hidden') return;
    if (prefersReducedMotion) {
      setPhase('hidden');
      return;
    }

    let playTimer: number | undefined;
    let openTimer: number | undefined;
    let hideTimer: number | undefined;

    const startSequence = () => {
      playTimer = window.setTimeout(() => setPhase('playing'), 30);
      openTimer = window.setTimeout(() => setPhase('opening'), 1200);
      hideTimer = window.setTimeout(() => setPhase('hidden'), 2050);
    };

    if (document.fonts && document.fonts.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 300)),
      ]).then(startSequence);
    } else {
      startSequence();
    }

    // Hard failsafe so content is never obstructed
    const failsafeTimer = window.setTimeout(() => setPhase('hidden'), 2800);

    return () => {
      window.clearTimeout(playTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(failsafeTimer);
    };
  }, [prefersReducedMotion]);

  if (phase === 'hidden') return null;

  return (
    <div
      className={`initial-preloader ${phase}`}
      id="initialPreloader"
      role="status"
      aria-label="Opening Jharokha Fine Dine Restaurant"
      onClick={() => setPhase('hidden')}
    >
      <div className="lattice-door lattice-door-left" aria-hidden="true">
        <svg className="lattice-filigree" viewBox="0 0 140 320" fill="none" stroke="#C89B5E" strokeWidth="1.2">
          <path d="M140 20 H40 C24 20 14 32 14 48 V272 C14 288 24 300 40 300 H140" />
          <path d="M140 50 H60 C46 50 38 60 38 74 V246 C38 260 46 270 60 270 H140" strokeDasharray="4 4" />
          <path d="M88 118 C102 128 114 140 114 160 V195 H62 V160 C62 140 74 128 88 118 Z" />
          <circle cx="88" cy="160" r="36" />
        </svg>
        <div className="center-seam-beam" />
      </div>

      <div className="lattice-door lattice-door-right" aria-hidden="true">
        <svg className="lattice-filigree" viewBox="0 0 140 320" fill="none" stroke="#C89B5E" strokeWidth="1.2">
          <path d="M0 20 H100 C116 20 126 32 126 48 V272 C126 288 116 300 100 300 H0" />
          <path d="M0 50 H80 C94 50 102 60 102 74 V246 C102 260 94 270 80 270 H0" strokeDasharray="4 4" />
          <path d="M52 118 C66 128 78 140 78 160 V195 H26 V160 C26 140 38 128 52 118 Z" />
          <circle cx="52" cy="160" r="36" />
        </svg>
      </div>

      <div className="preloader-crest">
        <div className="lantern-halo" aria-hidden="true" />
        <svg
          className="preloader-arch-svg"
          viewBox="0 0 84 92"
          fill="none"
          stroke="#C89B5E"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="arch-outer-path"
            d="M12 84 V38 C12 26 21 20 29 14 C34 10 38 7 42 4 C46 7 50 10 55 14 C63 20 72 26 72 38 V84 H12 Z"
          />
          <path
            className="arch-inner-path"
            d="M22 84 V41 C22 31 29 25 36 20 C39 18 40.5 16.5 42 15 C43.5 16.5 45 18 48 20 C55 25 62 31 62 41 V84"
          />
          <circle className="arch-star" cx="42" cy="46" r="3.2" fill="#F2D399" stroke="none" />
        </svg>
        <div className="preloader-brand-title">JHAROKHA</div>
        <div className="preloader-brand-sub">100% PURE VEG FINE DINE · BURHANPUR</div>
      </div>
    </div>
  );
}
