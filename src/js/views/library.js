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
  infographicPanel.innerHTML = '<div class="infographic-types" aria-label="Тип инфографики"></div><p class="infographic-hint">Выберите тип, затем нажмите на карточку, чтобы запустить анимацию.</p><iframe class="library-reference-frame" title="Библиотека инфографики" src="./infographic-reference.html" loading="lazy"></iframe>';
  const typeBar = infographicPanel.querySelector('.infographic-types');
  const frame = infographicPanel.querySelector('iframe');
  const groups = [
    ['Все', /./],
    ['Числа и графики', /счётчик|прогресс|столбц|тренд|рейтинг|полос|рост|доля|спидометр|цифр|одометр/i],
    ['Карточки', /карточ|плашк|отзыв|уведомлен|колод|факт|знаете|шторк/i],
    ['Даты и время', /дат|врем|месяц|таймер|этап|дорожная карта/i],
    ['Сравнения и списки', /сравнен|до \/ после|vs|чек|шаг|пункт|сплит|воронк/i],
    ['Интерфейсы', /поиск|браузер|запрос|мессенджер|плеер|услуг|иконок/i]
  ];
  let activeGroup = groups[0];
  function filterInfographics() {
    const doc = frame.contentDocument;
    if (!doc?.querySelector('#grid')) return;
    doc.querySelectorAll('#grid .card').forEach(card => {
      card.style.display = activeGroup[1].test(card.querySelector('.name')?.textContent || '') ? '' : 'none';
    });
    frame.style.height = Math.max(300, doc.documentElement.scrollHeight + 24) + 'px';
  }
  groups.forEach(group => {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'library-category'; button.textContent = group[0];
    button.addEventListener('click', () => { activeGroup = group; typeBar.querySelectorAll('button').forEach(item => { const selected = item === button; item.classList.toggle('is-active', selected); item.setAttribute('aria-pressed', String(selected)); }); filterInfographics(); });
    typeBar.appendChild(button);
    if (group === activeGroup) { button.classList.add('is-active'); button.setAttribute('aria-pressed', 'true'); } else button.setAttribute('aria-pressed', 'false');
  });
  frame.addEventListener('load', filterInfographics);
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
      if (name === 'Инфографика') requestAnimationFrame(filterInfographics);

    });
    nav.appendChild(button);
    if (index === 0) button.click();
  });
  section.append(nav, heading, backgrounds.panel, infographicPanel);
  const observer = new MutationObserver(() => { if (!section.isConnected) { backgrounds.destroy(); observer.disconnect(); } });
  observer.observe(document.body, { childList: true, subtree: true });
  return section;
}
