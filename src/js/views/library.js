import '../components/motion-backgrounds.js';

export function render() {
  const section = document.createElement('section');
  section.className = 'view library-view';
  const categories = ['Видео', 'Фото', 'Инфографика', 'Интерфейсы', 'Иконки', 'Логотипы', 'Фоны', 'Субтитры', 'Акцентные субтитры', 'Переходы', 'Звуковые эффекты'];
  const nav = document.createElement('nav');
  nav.className = 'library-categories';
  nav.setAttribute('aria-label', 'Категории библиотеки');
  const heading = document.createElement('div');
  heading.className = 'library-section-heading';
  const title = document.createElement('h2');
  heading.appendChild(title);
  const backgrounds = document.createElement('div');
  backgrounds.className = 'library-background-grid';
  backgrounds.hidden = true;
  const indices = [2, 3, 6, 7, 8, 9, 10, 13, 14, 15];
  let raf = 0, active = null;
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; active = null; };
  function applyPalette() {
    let theme = {};
    try { theme = JSON.parse(localStorage.getItem('clipsvi-theme-settings-v1') || '{}'); } catch (_) {}
    const palette = theme.palettes?.backgrounds || {};
    window.ClipViMotionBackgrounds.setPalette({
      base: palette.base || '#ffffff',
      glow: palette.glow || theme.accent || '#438cff',
      soft: palette.soft || theme.secondary || theme.accent || '#2563eb'
    });
  }
  function paint(canvas, index, animate) {
    stop();
    const w = 120, h = 160, ctx = canvas.getContext('2d');
    canvas.width = w; canvas.height = h;
    const state = window.ClipViMotionBackgrounds.init(index, w, h);
    let last = 0, time = .65;
    const draw = now => {
      if (!canvas.isConnected || backgrounds.hidden) { stop(); return; }
      if (!last || now - last >= 67) {
        const dt = last ? Math.min(.1, (now - last) / 1000) : 0;
        last = now; time += dt;
        window.ClipViMotionBackgrounds.draw(index, ctx, w, h, time, dt, state);
      }
      if (animate && active === canvas) raf = requestAnimationFrame(draw);
    };
    active = animate ? canvas : null;
    draw(performance.now());
  }
  indices.forEach((index, i) => {
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'background-card';
    card.setAttribute('aria-pressed', 'false');
    const stage = document.createElement('span'); stage.className = 'background-stage motion-background-stage';
    const canvas = document.createElement('canvas'); canvas.className = 'motion-background-canvas';
    const label = document.createElement('span'); label.className = 'background-card-label';
    label.textContent = String(i + 1).padStart(2, '0') + ' · ' + window.ClipViMotionBackgrounds.names[index];
    stage.append(canvas, label); card.append(stage); backgrounds.append(card);
    card.addEventListener('click', () => {
      const selected = card.getAttribute('aria-pressed') !== 'true';
      backgrounds.querySelectorAll('.background-card').forEach(item => { item.classList.remove('is-selected'); item.setAttribute('aria-pressed', 'false'); });
      if (selected) { card.classList.add('is-selected'); card.setAttribute('aria-pressed', 'true'); paint(canvas, index, true); }
      else stop();
    });
  });
  function showBackgrounds() {
    applyPalette();
    backgrounds.querySelectorAll('canvas').forEach((canvas, i) => paint(canvas, indices[i], false));
  }
  categories.forEach((name, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'library-category';
    button.textContent = name;
    button.addEventListener('click', () => {
      nav.querySelectorAll('button').forEach(item => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      title.textContent = name;
      backgrounds.hidden = name !== 'Фоны';
      if (name === 'Фоны') requestAnimationFrame(showBackgrounds); else stop();
    });
    nav.appendChild(button);
    if (index === 0) button.click();
  });
  section.append(nav, heading, backgrounds);
  const observer = new MutationObserver(() => { if (!section.isConnected) { stop(); observer.disconnect(); } });
  observer.observe(document.body, { childList: true, subtree: true });
  return section;
}
