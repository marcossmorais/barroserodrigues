// Menu mobile
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

const closeMenu = () => {
  if (!navToggle || !navMenu) return;
  navMenu.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menu');
};

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu();
      navToggle.focus();
    }
  });
}

// Estado do cabeçalho ao rolar + parallax suave na hero
const siteHeader = document.querySelector('.site-header');
const heroPhotoImg = document.querySelector('.hero__photo img');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let scrollTicking = false;
const updateOnScroll = () => {
  const y = window.scrollY;
  if (siteHeader) {
    siteHeader.classList.toggle('is-scrolled', y > 24);
  }
  if (heroPhotoImg && !prefersReducedMotion && y < window.innerHeight * 1.2) {
    heroPhotoImg.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0) scale(1.04)`;
  }
  scrollTicking = false;
};

updateOnScroll();
window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  },
  { passive: true }
);

// Ano no rodapé
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Revelação suave ao rolar
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Lightbox do portfólio
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const triggers = Array.from(document.querySelectorAll('.portfolio__trigger'));

if (lightbox && lightboxImg && triggers.length) {
  let activeIndex = 0;

  const showImage = (index) => {
    activeIndex = (index + triggers.length) % triggers.length;
    const item = triggers[activeIndex];
    const imgEl = item.querySelector('img');
    lightboxImg.src = item.dataset.lightbox || '';
    lightboxImg.alt = imgEl ? imgEl.alt : '';
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || '';
  };

  const openLightbox = (index) => {
    showImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (triggers[activeIndex]) triggers[activeIndex].focus();
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showImage(activeIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showImage(activeIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(activeIndex - 1);
    if (event.key === 'ArrowRight') showImage(activeIndex + 1);
  });
}
