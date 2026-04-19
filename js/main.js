/* ================================================
   main.js — Alison Postighone Photography
   Handles: nav scroll, mobile menu, lightbox
   ================================================ */

// ---------- Footer year ----------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Nav: scroll effect ----------
const nav = document.getElementById('siteNav');
if (nav) {
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

// ---------- Nav: mobile hamburger ----------
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ---------- Lightbox ----------
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbClose   = document.getElementById('lbClose');
const lbPrev    = document.getElementById('lbPrev');
const lbNext    = document.getElementById('lbNext');

if (lightbox && lbImg) {
  let currentImages = [];   // array of { src, alt }
  let currentIndex  = 0;

  function openLightbox(images, index) {
    currentImages = images;
    currentIndex  = index;
    showImage(currentIndex);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showImage(index) {
    const { src, alt } = currentImages[index];
    lbImg.src = src;
    lbImg.alt = alt;
    // Prev/next visibility
    lbPrev.style.opacity = (currentImages.length > 1) ? '1' : '0';
    lbNext.style.opacity = (currentImages.length > 1) ? '1' : '0';
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    showImage(currentIndex);
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    showImage(currentIndex);
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', prevImage);
  lbNext.addEventListener('click',  nextImage);

  // Close on overlay click
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   prevImage();
    if (e.key === 'ArrowRight')  nextImage();
  });

  // Touch swipe support
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) nextImage();
      else         prevImage();
    }
  }, { passive: true });

  // ---------- Wire up gallery items ----------
  function registerGallery(galleryId) {
    const gallery = document.getElementById(galleryId);
    if (!gallery) return;

    const items = gallery.querySelectorAll('.gallery-item');
    const imageData = Array.from(items).map(item => ({
      src: item.querySelector('img').src,
      alt: item.querySelector('img').alt
    }));

    items.forEach((item, i) => {
      item.addEventListener('click', () => {
        // Only open if item is visible (for filtered gallery)
        if (!item.classList.contains('hidden')) {
          // Build visible images array for filtered views
          const visibleItems = Array.from(items).filter(el => !el.classList.contains('hidden'));
          const visibleData  = visibleItems.map(el => ({
            src: el.querySelector('img').src,
            alt: el.querySelector('img').alt
          }));
          const visibleIndex = visibleItems.indexOf(item);
          openLightbox(visibleData, visibleIndex);
        }
      });
    });
  }

  registerGallery('homeGallery');
  registerGallery('portfolioGallery');
}
