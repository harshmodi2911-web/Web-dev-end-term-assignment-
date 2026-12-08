/**
 * Two-Phase Lattice Door Preloader (#initialPreloader)
 */
export function initPreloader(prefersReducedMotion) {
  const preloader = document.getElementById('initialPreloader');
  if (!preloader) return;

  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1' || prefersReducedMotion) {
    preloader.hidden = true;
    preloader.classList.add('hidden');
    return;
  }

  let playTimer;
  let openTimer;
  let hideTimer;
  let failsafeTimer;

  const hidePreloader = () => {
    window.clearTimeout(playTimer);
    window.clearTimeout(openTimer);
    window.clearTimeout(hideTimer);
    window.clearTimeout(failsafeTimer);
    preloader.classList.remove('playing', 'opening');
    preloader.hidden = true;
    preloader.classList.add('hidden');
  };

  preloader.addEventListener('click', hidePreloader);

  const startSequence = () => {
    playTimer = window.setTimeout(() => {
      preloader.classList.add('playing');
    }, 30);
    openTimer = window.setTimeout(() => {
      preloader.classList.remove('playing');
      preloader.classList.add('opening');
    }, 1200);
    hideTimer = window.setTimeout(hidePreloader, 2050);
  };

  if (document.fonts && document.fonts.ready) {
    Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, 300)),
    ]).then(startSequence);
  } else {
    startSequence();
  }

  failsafeTimer = window.setTimeout(hidePreloader, 2800);
}
