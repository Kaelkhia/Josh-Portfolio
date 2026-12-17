(() => {
  try {
    if (localStorage.getItem('lightsOff') === '1') {
      applyTheme(true);
    }
  } catch (_) {}

  const cord = document.getElementById('lampCord');
  const line = document.getElementById('lampCordLine');
  if (!cord || !line) return;

  const BASE_HEIGHT = 54;
  const MAX_STRETCH = 75;
  const TRIGGER_PULL = 20;

  let dragging = false;
  let movedEnough = false;
  let startY = 0;
  let pulledDistance = 0;

  function snapAndToggle() {
    line.style.transition = 'height 0.14s ease-out';
    line.style.height = `${BASE_HEIGHT + 28}px`;
    setTimeout(() => {
      toggleTheme();
      line.style.transition = 'height 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)';
      line.style.height = `${BASE_HEIGHT}px`;
    }, 110);
  }

  cord.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    movedEnough = false;
    startY = e.clientY;
    pulledDistance = 0;
    cord.classList.add('is-pulling');
    line.style.transition = 'none';
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const deltaY = e.clientY - startY;
    if (Math.abs(deltaY) > 6) movedEnough = true;
    pulledDistance = Math.max(0, Math.min(MAX_STRETCH, deltaY));
    line.style.height = `${BASE_HEIGHT + pulledDistance}px`;
  });

  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    cord.classList.remove('is-pulling');
    line.style.transition = 'height 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)';

    if (pulledDistance >= TRIGGER_PULL) {
      toggleTheme();
    }
    line.style.height = `${BASE_HEIGHT}px`;
  });

  cord.addEventListener('click', () => {
    if (movedEnough) {
      movedEnough = false;
      return;
    }
    snapAndToggle();
  });
})();
