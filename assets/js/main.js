/**
 * main.js — Shubham Car Rentals
 * Shared across: index.html, about.html, services.html,
 *                fleet.html, tariff.html, gallery.html, contact.html
 *
 * HOW TO USE:
 *   Remove the <script>…</script> block from every page and add instead:
 *   <script src="assets/js/main.js" defer></script>
 */

/* ─────────────────────────────────────────
   1. PAGE LOADER
───────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.add('done');
  }, 900);
});

/* ─────────────────────────────────────────
   2. SOUND ENGINE
───────────────────────────────────────── */
let _audioCtx = null;

function getACtx() {
  if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return _audioCtx;
}

function playClick(freq = 520, dur = 0.07, vol = 0.05) {
  try {
    const ctx = getACtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur);
  } catch (e) {}
}

/* ─────────────────────────────────────────
   3. CLICK RIPPLE
───────────────────────────────────────── */
document.addEventListener('click', e => {
  const t = e.target.closest(
    'a, button, .fab, .filter-btn, .gallery-item, .fleet-btn, .carousel-ctrl-btn, .service-check'
  );
  if (!t) return;

  const r = document.createElement('div');
  r.className = 'click-ripple';
  const s = 60;
  Object.assign(r.style, {
    width:  s + 'px',
    height: s + 'px',
    left:   (e.clientX - s / 2) + 'px',
    top:    (e.clientY - s / 2) + 'px',
  });
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 500);
  playClick(520);
});

/* ─────────────────────────────────────────
   4. THEME TOGGLE  (light ↔ dark)
───────────────────────────────────────── */
const html = document.documentElement;
const themeSwitch = document.getElementById('themeSwitch');

html.dataset.theme = localStorage.getItem('scr-theme') || 'light';

if (themeSwitch) {
  themeSwitch.addEventListener('click', () => {
    const next = html.dataset.theme === 'light' ? 'dark' : 'light';
    html.dataset.theme = next;
    localStorage.setItem('scr-theme', next);
    playClick(700);
  });
}

/* ─────────────────────────────────────────
   5. STICKY NAVBAR + SCROLL-TO-TOP
───────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const goTop  = document.getElementById('go-top');

window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('stuck', window.scrollY > 30);
  if (goTop)  goTop.classList.toggle('show',   window.scrollY > 500);
}, { passive: true });

/* ─────────────────────────────────────────
   6. HAMBURGER MENU
───────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    mobileNav.setAttribute('aria-hidden', !open);
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });
}

/* ─────────────────────────────────────────
   7. SCROLL REVEAL
───────────────────────────────────────── */
const srObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('visible');
      srObs.unobserve(en.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.sr').forEach(el => srObs.observe(el));

/* ─────────────────────────────────────────
   8. BOTTOM NAV — active state on scroll
   (index.html only; other pages set active via class in HTML)
───────────────────────────────────────── */
const bottomNavItems = document.querySelectorAll('.bottom-nav-item[data-section]');
if (bottomNavItems.length) {
  const trackedSections = ['home', 'about', 'tariff', 'contact'];
  window.addEventListener('scroll', () => {
    let current = 'home';
    trackedSections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    bottomNavItems.forEach(item => {
      item.classList.toggle('active', item.dataset.section === current);
    });
  }, { passive: true });
}

/* ─────────────────────────────────────────
   9. FAQ ACCORDION  (services.html, tariff.html)
───────────────────────────────────────── */
/* Services page — data-attribute approach */
document.querySelectorAll('.faq-item .faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
    playClick(600);
  });
});

/* Tariff page — onclick="toggleFaq(this)" helper */
window.toggleFaq = function (btn) {
  const item   = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
  playClick(600);
};

/* ─────────────────────────────────────────
   10. GALLERY FILTER  (gallery.html)
───────────────────────────────────────── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterBtns.length && galleryItems.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.setAttribute('data-hidden', match ? 'false' : 'true');
        item.style.display = match ? '' : 'none';
      });
      playClick(600);
    });
  });
}

/* ─────────────────────────────────────────
   11. LIGHTBOX  (gallery.html)
───────────────────────────────────────── */
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbTitle   = document.getElementById('lbTitle');
const lbTag     = document.getElementById('lbTag');
const lbCounter = document.getElementById('lbCounter');

if (lightbox && galleryItems.length) {
  let lbItems = [], lbCurrent = 0;

  function getVisibleItems() {
    return [...galleryItems].filter(item => item.style.display !== 'none');
  }

  function openLightbox(item) {
    lbItems   = getVisibleItems();
    lbCurrent = lbItems.indexOf(item);
    showLbSlide(lbCurrent);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function showLbSlide(idx) {
    const item = lbItems[idx];
    if (!item) return;
    lbImg.src            = item.dataset.src;
    lbImg.alt            = item.dataset.title;
    lbTitle.textContent  = item.dataset.title;
    lbTag.innerHTML      = `<i class="fas fa-tag"></i> ${item.dataset.tag}`;
    lbCounter.textContent = `${idx + 1} / ${lbItems.length}`;
    lbCurrent = idx;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  galleryItems.forEach(item => item.addEventListener('click', () => openLightbox(item)));

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', e => {
    e.stopPropagation();
    showLbSlide((lbCurrent - 1 + lbItems.length) % lbItems.length);
    playClick(480);
  });
  document.getElementById('lbNext')?.addEventListener('click', e => {
    e.stopPropagation();
    showLbSlide((lbCurrent + 1) % lbItems.length);
    playClick(560);
  });

  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   showLbSlide((lbCurrent - 1 + lbItems.length) % lbItems.length);
    if (e.key === 'ArrowRight')  showLbSlide((lbCurrent + 1) % lbItems.length);
  });
}

/* ─────────────────────────────────────────
   12. FLEET DRAG-SCROLL + ARROW BUTTONS  (index.html, fleet.html)
───────────────────────────────────────── */
const fleetTrack = document.getElementById('fleetTrack');
if (fleetTrack) {
  let isDown = false, startX, startScroll;
  fleetTrack.addEventListener('mousedown',  e => { isDown = true; startX = e.pageX - fleetTrack.offsetLeft; startScroll = fleetTrack.scrollLeft; fleetTrack.classList.add('dragging'); });
  fleetTrack.addEventListener('mouseleave', ()  => { isDown = false; fleetTrack.classList.remove('dragging'); });
  fleetTrack.addEventListener('mouseup',    ()  => { isDown = false; fleetTrack.classList.remove('dragging'); });
  fleetTrack.addEventListener('mousemove',  e  => {
    if (!isDown) return;
    e.preventDefault();
    fleetTrack.scrollLeft = startScroll - (e.pageX - fleetTrack.offsetLeft - startX) * 1.4;
  });

  document.getElementById('fleetPrev')?.addEventListener('click', () => fleetTrack.scrollBy({ left: -320, behavior: 'smooth' }));
  document.getElementById('fleetNext')?.addEventListener('click', () => fleetTrack.scrollBy({ left:  320, behavior: 'smooth' }));
}

/* ─────────────────────────────────────────
   13. FLEET FILTER TABS  (fleet.html)
───────────────────────────────────────── */
const fleetTabs       = document.querySelectorAll('.filter-tab');
const fleetCategories = document.querySelectorAll('.fleet-category');

if (fleetTabs.length && fleetCategories.length) {
  fleetTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      fleetTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      fleetCategories.forEach(cat => {
        if (filter === 'all' || cat.dataset.category === filter) {
          cat.style.display = '';
          cat.querySelectorAll('.sr:not(.visible)').forEach(el => {
            setTimeout(() => el.classList.add('visible'), 100);
          });
        } else {
          cat.style.display = 'none';
        }
      });
      playClick(600);
    });
  });
}

/* ─────────────────────────────────────────
   14. AUTO PHOTO CAROUSEL  (index.html, fleet.html showcase)
───────────────────────────────────────── */
const autoSlides = document.getElementById('autoSlides');
if (autoSlides) {
  const dots      = document.querySelectorAll('.carousel-dot');
  const totalSl   = autoSlides.children.length;
  let   curSlide  = 0;
  let   autoTimer;

  function goToSlide(idx) {
    curSlide = (idx + totalSl) % totalSl;
    autoSlides.style.transform = `translateX(-${curSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === curSlide));
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goToSlide(curSlide + 1), 4000);
  }

  autoTimer = setInterval(() => goToSlide(curSlide + 1), 4000);

  document.getElementById('showcaseNext')?.addEventListener('click', () => { goToSlide(curSlide + 1); resetAuto(); });
  document.getElementById('showcasePrev')?.addEventListener('click', () => { goToSlide(curSlide - 1); resetAuto(); });
  dots.forEach(d => d.addEventListener('click', () => { goToSlide(+d.dataset.index); resetAuto(); }));
}

/* ─────────────────────────────────────────
   15. HERO PARALLAX  (index.html)
───────────────────────────────────────── */
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      heroVisual.style.transform = `translateY(${window.scrollY * 0.1}px)`;
    }
  }, { passive: true });
}

/* ─────────────────────────────────────────
   16. NEWSLETTER FORM  (index.html)
───────────────────────────────────────── */
window.handleNewsletter = function (e) {
  e.preventDefault();
  const btn  = e.target.querySelector('button');
  const orig = btn.textContent;
  btn.textContent        = "✓ We'll be in touch!";
  btn.style.background   = '#22c55e';
  btn.style.color        = '#fff';
  setTimeout(() => {
    btn.textContent      = orig;
    btn.style.background = '';
    btn.style.color      = '';
    e.target.reset();
  }, 3500);
};

/* ─────────────────────────────────────────
   17. CONTACT / ENQUIRY FORM  (contact.html)
───────────────────────────────────────── */
/* Set minimum date on the date picker */
const dateField = document.getElementById('fdate');
if (dateField) {
  const today = new Date().toISOString().split('T')[0];
  dateField.min   = today;
  dateField.value = today;
}

window.submitForm = function (e) {
  e.preventDefault();
  const name  = document.getElementById('fname')?.value.trim();
  const phone = document.getElementById('fphone')?.value.trim();
  const date  = document.getElementById('fdate')?.value;
  if (!name || !phone || !date) {
    alert('Please fill in your name, phone number, and travel date.');
    return;
  }
  const formContent = document.getElementById('formContent');
  const formSuccess = document.getElementById('formSuccess');
  if (formContent) formContent.style.display = 'none';
  if (formSuccess) formSuccess.style.display  = 'block';
  playClick(700);
};

/* ─────────────────────────────────────────
   18. FLEET PAGE BOOKING MODAL  (fleet.html)
───────────────────────────────────────── */
const modalBackdrop = document.getElementById('modalBackdrop');

window.openModal = function (vehicle) {
  const nameSpan = document.getElementById('modalVehicleName');
  if (nameSpan) nameSpan.textContent = vehicle;
  if (modalBackdrop) modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function () {
  if (modalBackdrop) modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
};

window.closeModalOutside = function (e) {
  if (e.target === modalBackdrop) window.closeModal();
};

window.handleBooking = function (e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  btn.textContent    = "✓ Request Sent! We'll call you shortly.";
  btn.style.background = '#22c55e';
  setTimeout(() => {
    window.closeModal();
    btn.textContent      = 'Send Booking Request';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
};