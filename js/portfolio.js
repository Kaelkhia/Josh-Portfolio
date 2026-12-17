const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    cards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

let specEnabled = false;
function toggleSpecMode() {
  specEnabled = !specEnabled;
  document.body.classList.toggle('spec-mode', specEnabled);
  const dot = document.getElementById('specDot');
  if (dot) {
    dot.classList.toggle('bg-blue-600', specEnabled);
    dot.classList.toggle('bg-teal-500', !specEnabled);
  }
}

function applyTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
  const cord = document.getElementById('lampCord');
  const tip = document.getElementById('lampCordTip');
  if (cord) cord.setAttribute('aria-checked', String(isDark));
  if (tip) tip.textContent = isDark ? 'PULL • ON' : 'PULL • OFF';
}

function toggleTheme() {
  const nextIsDark = !document.documentElement.classList.contains('dark');
  applyTheme(nextIsDark);
  try {
    localStorage.setItem('lightsOff', nextIsDark ? '1' : '0');
  } catch (_) {}
}

(() => {
  try {
    const saved = localStorage.getItem('lightsOff');
    if (saved === '1') {
      applyTheme(true);
    }
  } catch (_) {}

  const cord = document.getElementById('lampCord');
  const line = document.getElementById('lampCordLine');
  if (!cord || !line) return;

  const BASE_HEIGHT = 54;
  const MAX_STRETCH = 75;
  const TRIGGER_PULL = 24;

  let dragging = false;
  let startY = 0;
  let pulledDistance = 0;

  cord.addEventListener('pointerdown', (e) => {
    dragging = true;
    startY = e.clientY;
    pulledDistance = 0;
    cord.classList.add('is-pulling');
    line.style.transition = 'none';
    cord.setPointerCapture(e.pointerId);
  });

  cord.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    pulledDistance = Math.max(0, Math.min(MAX_STRETCH, e.clientY - startY));
    line.style.height = `${BASE_HEIGHT + pulledDistance}px`;
  });

  const endPull = () => {
    if (!dragging) return;
    dragging = false;
    cord.classList.remove('is-pulling');
    line.style.transition = 'height 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)';

    if (pulledDistance >= TRIGGER_PULL) {
      toggleTheme();
    } else {
      line.style.height = `${BASE_HEIGHT + 30}px`;
      setTimeout(() => {
        toggleTheme();
        line.style.height = `${BASE_HEIGHT}px`;
      }, 90);
      return;
    }

    line.style.height = `${BASE_HEIGHT}px`;
  };

  cord.addEventListener('pointerup', endPull);
  cord.addEventListener('pointercancel', endPull);
})();

function openDrawer() {
  document.getElementById('navDrawerBackdrop').classList.remove('hidden');
  document.getElementById('navDrawer').classList.remove('translate-x-full');
}
function closeDrawer() {
  document.getElementById('navDrawerBackdrop').classList.add('hidden');
  document.getElementById('navDrawer').classList.add('translate-x-full');
}

function openLightbox(src, title, meta) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  const metaEl = document.getElementById('lightboxMeta');

  if (!modal || !img) return;

  img.src = src || '';
  img.alt = title || 'Portfolio preview';
  if (titleEl) titleEl.textContent = title || '';
  if (metaEl) metaEl.textContent = meta || '';

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.lightbox-trigger');
  if (!trigger) return;
  openLightbox(
    trigger.getAttribute('data-src'),
    trigger.getAttribute('data-title'),
    trigger.getAttribute('data-meta')
  );
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
```[cite: 3]
