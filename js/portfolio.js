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
  if (e.key === 'Escape') closeLightbox();
});
