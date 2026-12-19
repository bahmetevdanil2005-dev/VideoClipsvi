import { createBackgroundImport } from '../components/background-import.js';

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
  const backgrounds = createBackgroundImport();
  const infographicPanel = document.createElement('div');
  infographicPanel.hidden = true;
  infographicPanel.innerHTML = '<div class="infographic-types"><span class="library-category is-active">Проценты и доли</span></div><p class="infographic-hint">10 вариантов · нажмите на карточку, чтобы повторить анимацию</p><div class="percent-grid"></div>';
  const grid = infographicPanel.querySelector('.percent-grid');
  let theme = {}; try { theme = JSON.parse(localStorage.getItem('clipsvi-theme-settings-v1') || '{}'); } catch (_) {}
  const color = /^#[0-9a-f]{6}$/i.test(theme.accent || '') ? theme.accent : '#438cff';
  const visuals = [
    ['Кольцо', '<div class="pct-ring"><b>35<span>%</span></b></div>'],
    ['Полоса', '<div class="pct-horizontal"><b>35<span>%</span></b><div class="pct-track"><i></i></div></div>'],
    ['Столбец', '<div class="pct-column"><div class="pct-column-track"><i></i></div><b>35<span>%</span></b></div>'],
    ['Сегменты', '<div class="pct-segments"><b>35<span>%</span></b><div>' + '<i></i>'.repeat(20) + '</div></div>'],
    ['Дуга', '<div class="pct-arc"><svg viewBox="0 0 160 90"><path d="M 15 80 A 65 65 0 0 1 145 80"/><path class="pct-progress" d="M 15 80 A 65 65 0 0 1 145 80" pathLength="100"/></svg><b>35<span>%</span></b></div>'],
    ['Заполнение', '<div class="pct-fill"><div></div><b>35<span>%</span></b></div>'],
    ['Точки', '<div class="pct-dots"><div>' + '<i></i>'.repeat(20) + '</div><b>35<span>%</span></b></div>'],
    ['Доля круга', '<div class="pct-pie"><div></div><b>35<span>%</span></b></div>'],
    ['Шкала', '<div class="pct-ruler"><b>35<span>%</span></b><div><i></i></div><small>0 <span>100</span></small></div>'],
    ['Пропорция', '<div class="pct-split"><div><b>35<span>%</span></b></div><div><small>65%</small></div></div>']
  ];
  visuals.forEach(([name, markup], i) => {
    const card = document.createElement('button'); card.type = 'button'; card.className = 'percent-card'; card.style.setProperty('--pct-accent', color);
    card.innerHTML = '<div class="percent-stage"><div class="percent-art">' + markup + '</div><span class="percent-description">Доля от общего</span></div><span class="percent-name">' + String(i + 1).padStart(2, '0') + ' · ' + name + '</span>';
    card.addEventListener('click', () => { const stage=card.querySelector('.percent-stage'); stage.classList.remove('is-playing'); void stage.offsetWidth; stage.classList.add('is-playing'); });
    grid.appendChild(card);
  });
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
      backgrounds.panel.hidden = name !== 'Фоны';
      infographicPanel.hidden = name !== 'Инфографика';


    });
    nav.appendChild(button);
    if (index === 0) button.click();
  });
  section.append(nav, heading, backgrounds.panel, infographicPanel);
  const observer = new MutationObserver(() => { if (!section.isConnected) { backgrounds.destroy(); observer.disconnect(); } });
  observer.observe(document.body, { childList: true, subtree: true });
  return section;
}
