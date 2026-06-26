'use strict';

/* ============================================================
   Ultra Plast — Main JS
   Sections: Mobile Nav · Hero Slider · Scroll Reveal · Filter · Contact Form
   ============================================================ */

// ── Mobile Navigation ──────────────────────────────────────
(function initMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const nav    = document.getElementById('mobile-nav');
  const backdrop = nav?.querySelector('.mobile-nav__backdrop');
  if (!toggle || !nav) return;

  function open() {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () =>
    toggle.getAttribute('aria-expanded') === 'true' ? close() : open()
  );

  backdrop?.addEventListener('click', close);

  nav.querySelectorAll('.mobile-nav__link').forEach(link => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) close();
  });
})();


// ── Mark active nav link ────────────────────────────────────
(function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav__link, .mobile-nav__link').forEach(a => {
    const href = a.getAttribute('href')?.split('/').pop() || 'index.html';
    if (href === path) a.classList.add('is-active');
  });
})();


// ── Language toggle stub ────────────────────────────────────
// TODO: i18n — wire Arabic locale when translations are ready
(function initLangToggle() {
  document.querySelectorAll('.lang-toggle__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-toggle__btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (btn.dataset.lang === 'ar') {
        // TODO: i18n — load Arabic strings and set dir="rtl"
        console.info('[Ultra Plast] Arabic locale: not yet implemented.');
      }
    });
  });
})();


// ── Hero Slider ─────────────────────────────────────────────
(function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  if (!slides.length) return;

  let current  = 0;
  let timer    = null;
  const DELAY  = 5000;

  function goTo(idx) {
    slides[current].classList.remove('is-active');
    dots[current]?.classList.remove('is-active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current]?.classList.add('is-active');
  }

  function startAutoplay() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), DELAY);
  }

  function stopAutoplay() { clearInterval(timer); }

  prevBtn?.addEventListener('click', () => { goTo(current - 1); startAutoplay(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); startAutoplay(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAutoplay(); });
  });

  // Pause on hover
  const sliderEl = document.querySelector('.hero-slider');
  sliderEl?.addEventListener('mouseenter', stopAutoplay);
  sliderEl?.addEventListener('mouseleave', startAutoplay);

  // Keyboard nav
  sliderEl?.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { goTo(current - 1); startAutoplay(); }
    if (e.key === 'ArrowRight') { goTo(current + 1); startAutoplay(); }
  });

  startAutoplay();
})();


// ── Scroll Reveal ────────────────────────────────────────────
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if (!revealEls.length || !('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    revealEls.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => obs.observe(el));
})();


// ── Product Filter (products.html) ───────────────────────────
(function initProductFilter() {
  const chips      = document.querySelectorAll('.filter-chip');
  const categories = document.querySelectorAll('.product-category');
  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      const filter = chip.dataset.filter;

      categories.forEach(cat => {
        if (filter === 'all' || cat.dataset.category === filter) {
          cat.hidden = false;
          cat.style.display = '';
        } else {
          cat.hidden = true;
          cat.style.display = 'none';
        }
      });
    });
  });
})();


// ── Contact Form ─────────────────────────────────────────────
// TODO: wire form — replace the submit handler below with your API/service call
(function initContactForm() {
  const form        = document.getElementById('contact-form');
  const formWrap    = document.getElementById('contact-form-wrap');
  const successMsg  = document.getElementById('form-success');
  if (!form) return;

  const REQUIRED_FIELDS = ['name', 'email', 'message'];

  function showError(input, msg) {
    const group = input.closest('.form-group');
    group?.classList.add('has-error');
    input.classList.add('is-error');
    const errEl = group?.querySelector('.form-error-msg');
    if (errEl) errEl.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input) {
    const group = input.closest('.form-group');
    group?.classList.remove('has-error');
    input.classList.remove('is-error');
    input.removeAttribute('aria-invalid');
  }

  function validateEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function validateForm() {
    let valid = true;

    form.querySelectorAll('[data-required]').forEach(input => {
      clearError(input);
      if (!input.value.trim()) {
        showError(input, 'This field is required.');
        valid = false;
      } else if (input.type === 'email' && !validateEmail(input.value)) {
        showError(input, 'Please enter a valid email address.');
        valid = false;
      }
    });

    return valid;
  }

  // Inline validation on blur
  form.querySelectorAll('[data-required]').forEach(input => {
    input.addEventListener('blur', () => {
      clearError(input);
      if (!input.value.trim()) {
        showError(input, 'This field is required.');
      } else if (input.type === 'email' && !validateEmail(input.value)) {
        showError(input, 'Please enter a valid email address.');
      }
    });
    input.addEventListener('input', () => clearError(input));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) return;

    // TODO: wire form — send data to your backend / form service here
    // Example: fetch('/api/contact', { method: 'POST', body: new FormData(form) })

    // Graceful success UI state (no submission)
    if (formWrap)  formWrap.style.display = 'none';
    if (successMsg) successMsg.classList.add('is-visible');
    successMsg?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
