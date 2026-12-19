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
  backgrounds.className = 'motion-grid';
  backgrounds.hidden = true;
  ['Тихая волна', 'Орбиты', 'Световые поля', 'Линии', 'Полярное сияние', 'Мягкий фокус', 'Пульс', 'Горизонт', 'Параллакс', 'Полутон'].forEach((name, index) => {
    const card = document.createElement('article');
    card.className = 'motion-card';
    const preview = document.createElement('div');
    preview.className = 'motion-preview motion-preview-' + (index + 1);
    preview.setAttribute('aria-label', 'Анимированный фон: ' + name);
    preview.innerHTML = '<span></span><span></span><span></span>';
    const caption = document.createElement('div');
    caption.className = 'motion-caption';
    const label = document.createElement('strong');
    label.textContent = name;
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    caption.append(label, number);
    card.append(preview, caption);
    backgrounds.appendChild(card);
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
      backgrounds.hidden = name !== 'Фоны';
    });
    nav.appendChild(button);
    if (index === 0) button.click();
  });
  section.append(nav, heading, backgrounds);
  return section;
}
