/**
 * Atlético Pass — Interactive Landing Page Behavior
 * - Sticky transparent->navy navbar & discreet collapsible menu
 * - Interactive hero phone mockup tabs (Billet / Fidélité / Giveaway)
 * - Loyalty & Social Impact simulator
 * - Scroll-reveal & animated counters
 * - Campaign poster fullscreen lightbox
 * - Accessible FAQ accordion
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initPhoneMockupTabs();
  initLoyaltySimulator();
  initRevealAndCounters();
  initAdControls();
  initFaqAccordion();
});

function initNavbar() {
  const navbar = document.getElementById('mainNavbar');
  const toggleBtn = document.getElementById('navToggle');
  const dropdown = document.getElementById('navDropdown');
  const navLinks = document.querySelectorAll('.nav-dropdown-link');

  if (!navbar) return;

  const updateScrollState = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });

  const setMenuOpen = (open) => {
    if (!dropdown || !toggleBtn) return;
    dropdown.classList.toggle('is-open', open);
    dropdown.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    toggleBtn.innerHTML = open
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  };

  if (toggleBtn && dropdown) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(!dropdown.classList.contains('is-open'));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    const mobileCta = dropdown.querySelector('.nav-cta-mobile');
    if (mobileCta) {
      mobileCta.addEventListener('click', () => setMenuOpen(false));
    }

    document.addEventListener('click', (e) => {
      if (dropdown.classList.contains('is-open') && !navbar.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  // Highlight active section in the dropdown
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((lnk) => {
            lnk.classList.toggle('is-active', lnk.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

function initPhoneMockupTabs() {
  const tabs = document.querySelectorAll('[data-phone-tab]');
  const screens = document.querySelectorAll('[data-phone-screen]');
  if (!tabs.length || !screens.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.phoneTab;

      tabs.forEach((btn) => {
        const active = btn.dataset.phoneTab === target;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      screens.forEach((screen) => {
        screen.classList.toggle('is-active', screen.dataset.phoneScreen === target);
      });
    });
  });
}

function initLoyaltySimulator() {
  const range = document.getElementById('simMatches');
  const raffleToggle = document.getElementById('simRaffleToggle');
  const matchCountEl = document.getElementById('simMatchLabel');
  const pointsEl = document.getElementById('simPoints');
  const tierEl = document.getElementById('simTier');
  const chancesEl = document.getElementById('simChances');
  const mealsEl = document.getElementById('simMeals');

  if (!range || !pointsEl || !tierEl || !chancesEl || !mealsEl) return;

  const updateSimulator = () => {
    const matches = Number(range.value) || 1;
    const withRaffle = raffleToggle ? raffleToggle.checked : true;

    const pointsPerMatch = 150;
    const bonusRafflePoints = withRaffle ? 50 : 0;
    const totalPoints = matches * (pointsPerMatch + bonusRafflePoints);

    let tier = 'Supporter';
    if (totalPoints >= 2200) {
      tier = 'Légende VIP';
    } else if (totalPoints >= 1000) {
      tier = 'Fidèle Or';
    }

    const giveawayChances = matches * 2 + (withRaffle ? matches * 2 : 0);
    const solidarityMeals = withRaffle ? matches * 2 : Math.floor(matches / 2);

    if (matchCountEl) {
      matchCountEl.textContent = `${matches} ${matches > 1 ? 'matchs / saison' : 'match / saison'}`;
    }
    pointsEl.textContent = `${totalPoints.toLocaleString('fr-FR')} pts`;
    tierEl.textContent = tier;
    chancesEl.textContent = `${giveawayChances} chances`;
    mealsEl.textContent = `${solidarityMeals} repas`;
  };

  range.addEventListener('input', updateSimulator);
  if (raffleToggle) raffleToggle.addEventListener('change', updateSimulator);
  updateSimulator();
}

function initRevealAndCounters() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  const counterEls = document.querySelectorAll('[data-counter]');

  const animateCounter = (el) => {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = Number(el.dataset.counter) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const value = Math.round(target * eased);
      el.textContent = `${value.toLocaleString('fr-FR')}${suffix}`;
      if (elapsed < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    counterEls.forEach(animateCounter);
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.35 }
  );
  counterEls.forEach((el) => counterObserver.observe(el));
}

function initAdControls() {
  const closeBtn = document.getElementById('closeAdLightbox');
  const lightbox = document.getElementById('adLightbox');
  const lightboxTarget = document.getElementById('adLightboxContent');
  const originalPoster = document.getElementById('officialAdPoster');

  if (!lightbox || !lightboxTarget || !originalPoster) return;

  const openModal = () => {
    lightboxTarget.innerHTML = '';
    const clone = originalPoster.cloneNode(true);
    clone.removeAttribute('id');
    clone.removeAttribute('role');
    clone.removeAttribute('tabindex');
    lightboxTarget.appendChild(clone);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  originalPoster.addEventListener('click', openModal);
  originalPoster.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });

  const closeModal = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeModal();
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
