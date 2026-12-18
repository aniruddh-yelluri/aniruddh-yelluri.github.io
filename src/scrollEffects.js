export function initScrollEffects() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.documentElement.classList.add('has-js');

  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));

  const revealVisible = () => {
    const cutoff = window.innerHeight * 0.95;
    revealNodes.forEach((el) => {
      if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add('is-revealed');
      }
    });
  };

  let io = null;
  if (!motion.matches && typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.03 }
    );
    revealNodes.forEach((el) => io.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add('is-revealed'));
  }
  revealVisible();

  const progressBar = document.querySelector('[data-scroll-progress]');
  const chapters = [...document.querySelectorAll('.codex-section, #contact')];
  const links = [...document.querySelectorAll('.site-nav__desktop a[href^="#"]')];
  let currentLink;
  const heroParallax = document.querySelector('[data-parallax="hero"]');
  const headings = Array.from(document.querySelectorAll('[data-parallax="heading"]'));

  const tabs = document.querySelectorAll('.stage-tab, .timeline-tab');
  function setUnderlineOrigin(event) {
    const tab = event.currentTarget;
    tab.style.setProperty('--entry-x', (event.clientX - tab.getBoundingClientRect().left) + 'px');
  }
  function tiltPhoto(event) {
    if (motion.matches || event.pointerType !== 'mouse') return;
    const rect = heroParallax.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    heroParallax.style.setProperty('--photo-angle', (4 - 5 * x).toFixed(2) + 'deg');
  }
  tabs.forEach(tab => tab.addEventListener('pointerenter', setUnderlineOrigin));
  heroParallax?.addEventListener('pointermove', tiltPhoto);

  let ticking = false;
  const updateScroll = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (progressBar) {
      const pct = Math.min(1, Math.max(0, scrollY / maxScroll));
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }

    const current = chapters.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .35).pop();
    const id = scrollY >= maxScroll - 1 ? 'contact' : current?.id;
    const link = links.find(el => el.hash === '#' + id);
    if (link !== currentLink) {
      currentLink?.removeAttribute('aria-current');
      link?.setAttribute('aria-current', 'location');
      currentLink = link;
    }

    if (heroParallax && !motion.matches && window.innerWidth > 960) {
      const shift = Math.min(26, scrollY * 0.065);
      heroParallax.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    } else if (heroParallax) {
      heroParallax.style.transform = '';
    }

    headings.forEach((h) => {
      const rect = h.getBoundingClientRect();
      if (motion.matches) {
        h.style.transform = '';
      } else if (rect.top < window.innerHeight && rect.bottom > 0) {
        const ratio = (rect.top / window.innerHeight - 0.5) * 16;
        h.style.transform = `translate3d(${ratio.toFixed(1)}px, 0, 0)`;
      }
    });

    revealVisible();
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  motion.addEventListener('change', onScroll);
  updateScroll();

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    motion.removeEventListener('change', onScroll);
    tabs.forEach(tab => tab.removeEventListener('pointerenter', setUnderlineOrigin));
    heroParallax?.removeEventListener('pointermove', tiltPhoto);
    if (io) io.disconnect();
  };
}
