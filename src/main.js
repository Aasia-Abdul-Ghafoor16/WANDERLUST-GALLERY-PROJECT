import { PHOTOS, PHILES } from './data.js';
import './style.css';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   RENDER GALLERY — cards are built from data.js, not typed by hand.
   Masonry itself is plain CSS (column layout in style.css) —
   no JS measuring, no circular layout bugs, no resize listener.
   ============================================================ */
const gallery = document.getElementById('gallery');
const emptyState = document.getElementById('emptyState');

// tiny inline placeholder used only if a photo fails to load
const BROKEN_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520">
       <rect width="100%" height="100%" fill="#e9e2d2"/>
       <text x="50%" y="50%" font-family="sans-serif" font-size="15"
             fill="#8a8577" text-anchor="middle">Image unavailable</text>
     </svg>`
  );

function cardTemplate(photo) {
  const phile = PHILES[photo.category];
  return `
    <figure class="card" data-category="${photo.category}">
      <div class="card-frame">
        <div class="photo">
          <img
            src="${photo.fallback}"
            srcset="${photo.src420} 420w, ${photo.src800} 800w, ${photo.src1200} 1200w"
            sizes="(max-width:640px) 92vw, (max-width:1000px) 45vw, 22vw"
            alt="${photo.alt}"
            loading="lazy"
            decoding="async"
            data-id="${photo.id}"
          >
          <div class="card-overlay">
            <h3>${photo.title}</h3>
            <p>${photo.text}</p>
          </div>
        </div>
        <span class="tag tag-${photo.category}">
          <span class="tag-num">No. ${photo.num}</span>
          <span class="tag-name">${phile.name}</span>
          <span class="tag-label">${phile.label}</span>
        </span>
      </div>
    </figure>`;
}

function renderGallery() {
  gallery.innerHTML = PHOTOS.map(cardTemplate).join('');

  // broken-image fallback, wired in JS rather than an inline onerror attribute
  gallery.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      img.srcset = '';
      img.src = BROKEN_IMG;
      img.classList.add('img-broken');
    }, { once: true });
  });
}

function renderCounts() {
  document.getElementById('countAll').textContent = PHOTOS.length;
  Object.keys(PHILES).forEach(cat => {
    const el = document.getElementById(`count-${cat}`);
    if (el) el.textContent = PHOTOS.filter(p => p.category === cat).length;
  });
}

renderGallery();
renderCounts();

/* ============================================================
   FILTERING
   ============================================================ */
const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const cards = Array.from(gallery.querySelectorAll('.card'));
    let visibleCount = 0;

    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('filtered-out', !match);
      card.hidden = false; // stays in flow briefly for the fade-out transition
      if (match) visibleCount++;
    });

    // drop hidden cards from layout only after the fade finishes,
    // so CSS columns don't leave a visible gap-jump
    window.setTimeout(() => {
      cards.forEach(card => {
        card.hidden = card.classList.contains('filtered-out');
      });
    }, reduceMotion ? 0 : 220);

    emptyState.hidden = visibleCount !== 0;
  });
});

/* ============================================================
   LIGHTBOX
   ============================================================ */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbTag    = document.getElementById('lbTag');
const lbTitle  = document.getElementById('lbTitle');
const lbText   = document.getElementById('lbText');
const lbCount  = document.getElementById('lbCount');
const lbClose  = document.getElementById('lbClose');
const lbPrev   = document.getElementById('lbPrev');
const lbNext   = document.getElementById('lbNext');

let currentList = PHOTOS.slice();
let currentIndex = 0;

function visiblePhotos() {
  const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
  return activeFilter === 'all' ? PHOTOS.slice() : PHOTOS.filter(p => p.category === activeFilter);
}

function openLightbox(photoId) {
  currentList = visiblePhotos();
  currentIndex = currentList.findIndex(p => p.id === photoId);
  if (currentIndex < 0) currentIndex = 0;
  renderLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderLightbox() {
  const photo = currentList[currentIndex];
  const phile = PHILES[photo.category];
  lbImg.src = photo.full;
  lbImg.alt = photo.alt;
  lbTag.textContent = `${phile.name} — ${phile.label}`;
  lbTitle.textContent = photo.title;
  lbText.textContent = photo.text;
  lbCount.textContent = `No. ${photo.num}  ·  ${currentIndex + 1} / ${currentList.length}`;
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function step(dir) {
  currentIndex = (currentIndex + dir + currentList.length) % currentList.length;
  renderLightbox();
}

gallery.addEventListener('click', e => {
  const frame = e.target.closest('.card-frame');
  if (!frame) return;
  const img = frame.querySelector('img');
  openLightbox(img.dataset.id);
});
gallery.addEventListener('keydown', e => {
  const frame = e.target.closest('.card-frame');
  if (!frame) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openLightbox(frame.querySelector('img').dataset.id);
  }
});
// make frames keyboard-focusable without touching the render template
gallery.querySelectorAll('.card-frame').forEach(f => f.setAttribute('tabindex', '0'));

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => step(-1));
lbNext.addEventListener('click', () => step(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

/* ============================================================
   HERO — slideshow backdrop + scroll parallax
   ============================================================ */
const heroLayers = Array.from(document.querySelectorAll('.hero-bg-layer'));
const heroBgWrap = document.querySelector('.hero-bg');
const heroDotsEl = document.getElementById('heroDots');
const heroInner  = document.getElementById('heroInner');
const hero       = document.getElementById('hero');

let heroIndex = 0;
let heroTimer = null;
const HERO_INTERVAL = 5500;

heroLayers.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'hero-dot';
  dot.setAttribute('aria-label', `Show background ${i + 1}`);
  dot.addEventListener('click', () => goToHeroSlide(i, true));
  heroDotsEl.appendChild(dot);
});
const dots = Array.from(heroDotsEl.children);

function goToHeroSlide(i, userTriggered) {
  heroLayers[heroIndex]?.classList.remove('active');
  dots[heroIndex]?.classList.remove('active');
  heroIndex = i;
  const layer = heroLayers[heroIndex];
  // restart the ken-burns animation each time this layer becomes active
  layer.classList.remove('active');
  void layer.offsetWidth; // force reflow so the animation replays
  layer.classList.add('active');
  dots[heroIndex]?.classList.add('active');
  if (userTriggered) restartHeroTimer();
}

function restartHeroTimer() {
  clearInterval(heroTimer);
  if (reduceMotion) return;
  heroTimer = setInterval(() => {
    goToHeroSlide((heroIndex + 1) % heroLayers.length, false);
  }, HERO_INTERVAL);
}

goToHeroSlide(0, false);
restartHeroTimer();

// subtle scroll parallax — background drifts slower than the page,
// foreground copy drifts a little faster and fades as it leaves view
if (!reduceMotion) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const heroHeight = hero.offsetHeight;
      const progress = Math.min(y / heroHeight, 1);
      const clampedY = Math.min(y, heroHeight);

      heroBgWrap.style.transform = `translateY(${clampedY * 0.18}px)`;
      heroInner.style.transform = `translateY(${clampedY * 0.32}px)`;
      heroInner.style.opacity = String(1 - progress * 1.1);

      ticking = false;
    });
  }, { passive: true });
}
