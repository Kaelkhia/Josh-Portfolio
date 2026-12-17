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
  if (e.key === 'Escape') {
    closeLightbox();
    closeDrawer();
  }
});

// --- Witty Light Switch Theme Toggle ---
const THEME_KEY = 'mj-chua-light-switch';
const lightSwitchBtn = document.getElementById('lightSwitchBtn');
const lightSwitchLabel = document.getElementById('lightSwitchLabel');
const lightSwitchTrack = document.getElementById('lightSwitchTrack');
const lightSwitchThumb = document.getElementById('lightSwitchThumb');

const LIGHTS_ON_QUIPS = [
  'Lights ON! Blindness is optional.',
  'Flipping the breaker back to daylight.',
  'Back in the light—studio mode active.'
];

const LIGHTS_OFF_QUIPS = [
  'Lights OFF. Your eyes just sighed in relief.',
  'Mood lighting engaged. Don’t trip over the CSS.',
  'Flipped the switch—night owl mode ON.'
];

let quipTimer;
function popLightQuip(isLightsOut) {
  let quipEl = document.getElementById('themeQuip');
  if (!quipEl) {
    quipEl = document.createElement('div');
    quipEl.id = 'themeQuip';
    quipEl.className = 'theme-quip';
    quipEl.setAttribute('role', 'status');
    quipEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(quipEl);
  }

  const list = isLightsOut ? LIGHTS_OFF_QUIPS : LIGHTS_ON_QUIPS;
  quipEl.textContent = list[Math.floor(Math.random() * list.length)];
  quipEl.classList.add('show');

  clearTimeout(quipTimer);
  quipTimer = setTimeout(() => {
    quipEl.classList.remove('show');
  }, 1900);
}

function setLightSwitch(isLightsOut, { showQuip = false } = {}) {
  document.documentElement.classList.toggle('dark', isLightsOut);

  if (lightSwitchBtn) {
    lightSwitchBtn.setAttribute('aria-checked', String(isLightsOut));
  }
  if (lightSwitchLabel) {
    lightSwitchLabel.textContent = isLightsOut ? 'Lights Off' : 'Lights On';
  }
  if (lightSwitchTrack) {
    lightSwitchTrack.classList.toggle('bg-indigo-600', isLightsOut);
    lightSwitchTrack.classList.toggle('bg-amber-300', !isLightsOut);
  }
  if (lightSwitchThumb) {
    lightSwitchThumb.classList.toggle('translate-x-4', isLightsOut);
    lightSwitchThumb.classList.toggle('translate-x-0.5', !isLightsOut);
  }

  if (showQuip) {
    popLightQuip(isLightsOut);
  }
}

function getPreferredLightsOut() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'off') return true;
  if (saved === 'on') return false;
  return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

// Apply initial theme without showing a quip on first load
setLightSwitch(getPreferredLightsOut(), { showQuip: false });

if (lightSwitchBtn) {
  lightSwitchBtn.addEventListener('click', () => {
    const nextLightsOut = !document.documentElement.classList.contains('dark');
    localStorage.setItem(THEME_KEY, nextLightsOut ? 'off' : 'on');
    setLightSwitch(nextLightsOut, { showQuip: true });
  });
}
