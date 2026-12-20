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
  infographicPanel.innerHTML = '<div class="infographic-types"><button type="button" class="library-category is-active" data-infotype="percent" aria-pressed="true">Проценты и доли</button><button type="button" class="library-category" data-infotype="quantity" aria-pressed="false">Количество</button><button type="button" class="library-category" data-infotype="comparison" aria-pressed="false">Сравнение</button><button type="button" class="library-category" data-infotype="interval" aria-pressed="false">Промежутки времени</button><button type="button" class="library-category" data-infotype="sequence" aria-pressed="false">Последовательность</button><button type="button" class="library-category" data-infotype="rating" aria-pressed="false">Рейтинг</button><button type="button" class="library-category" data-infotype="facts" aria-pressed="false">Карточки фактов</button><button type="button" class="library-category" data-infotype="branch" aria-pressed="false">Ветвление</button><button type="button" class="library-category" data-infotype="chain" aria-pressed="false">Цепочка</button><button type="button" class="library-category" data-infotype="links" aria-pressed="false">Связи</button><button type="button" class="library-category" data-infotype="hierarchy" aria-pressed="false">Иерархия</button><button type="button" class="library-category" data-infotype="path" aria-pressed="false">Путь</button><button type="button" class="library-category" data-infotype="cycle" aria-pressed="false">Цикл</button><button type="button" class="library-category" data-infotype="overlap" aria-pressed="false">Пересечение</button></div><p class="infographic-hint">10 вариантов · нажмите на карточку, чтобы повторить анимацию</p><div class="percent-grid" data-infogrid="percent"></div><div class="percent-grid" data-infogrid="quantity" hidden></div><div class="percent-grid" data-infogrid="comparison" hidden></div><div class="percent-grid" data-infogrid="interval" hidden></div><div class="percent-grid" data-infogrid="sequence" hidden></div><div class="percent-grid" data-infogrid="rating" hidden></div><div class="percent-grid" data-infogrid="facts" hidden></div><div class="percent-grid" data-infogrid="branch" hidden></div><div class="percent-grid" data-infogrid="chain" hidden></div><div class="percent-grid" data-infogrid="links" hidden></div><div class="percent-grid" data-infogrid="hierarchy" hidden></div><div class="percent-grid" data-infogrid="path" hidden></div><div class="percent-grid" data-infogrid="cycle" hidden></div><div class="percent-grid" data-infogrid="overlap" hidden></div>';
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
  const quantityGrid = infographicPanel.querySelector('[data-infogrid="quantity"]');
  const quantityVisuals = [
    ['Счётчик', '<div class="qty-centered"><b data-count>1 280</b><small>участников</small></div>'],
    ['Карточка', '<div class="qty-panel"><small>Всего проектов</small><b data-count>1 280</b><i></i></div>'],
    ['Точки', '<div class="qty-dot-layout"><div class="qty-dots">' + '<i></i>'.repeat(16) + '</div><div><b data-count>1 280</b><small>человек</small></div></div>'],
    ['Столбцы', '<div class="qty-bars"><div><i></i><i></i><i></i><i></i><i></i></div><b data-count>1 280</b></div>'],
    ['Блоки', '<div class="qty-tiles">' + '<i></i>'.repeat(8) + '<b data-count>1 280</b></div>'],
    ['Метка', '<div class="qty-tag"><span></span><div><small>Количество</small><b data-count>1 280</b></div></div>'],
    ['Шкала', '<div class="qty-scale"><small>Количество</small><b data-count>1 280</b><div><i></i></div></div>'],
    ['Группа', '<div class="qty-people"><div>' + '<i></i>'.repeat(5) + '</div><b data-count>1 280</b><small>человек</small></div>'],
    ['Кольца', '<div class="qty-rings"><i></i><i></i><b data-count>1 280</b></div>'],
    ['Табло', '<div class="qty-board"><small>ИТОГО</small><b data-count>1 280</b><div><i></i><i></i><i></i></div></div>']
  ];
  quantityVisuals.forEach(([name, markup], i) => {
    const card = document.createElement('button'); card.type = 'button'; card.className = 'percent-card'; card.style.setProperty('--pct-accent', color);
    card.innerHTML = '<div class="percent-stage"><div class="percent-art">' + markup + '</div><span class="percent-description">Количество</span></div><span class="percent-name">' + String(i + 1).padStart(2, '0') + ' · ' + name + '</span>';
    let animation = 0;
    card.addEventListener('click', () => {
      cancelAnimationFrame(animation); const stage = card.querySelector('.percent-stage'), number = card.querySelector('[data-count]');
      stage.classList.remove('is-playing'); void stage.offsetWidth; stage.classList.add('is-playing');
      const start = performance.now();
      function tick(now) { if (!card.isConnected) return; const t = Math.min(1, (now-start)/1100), eased = 1-Math.pow(1-t,3); number.textContent = Math.round(1280*eased).toLocaleString('ru-RU'); if(t<1) animation=requestAnimationFrame(tick); }
      animation = requestAnimationFrame(tick);
    });
    quantityGrid.appendChild(card);
  });
  const comparisonGrid = infographicPanel.querySelector('[data-infogrid="comparison"]');
  const comparisonVisuals = [
    ['Две карточки', '<div class="cmp-cards"><div><small>ДО</small><b>24</b></div><div><small>ПОСЛЕ</small><b>68</b></div></div>'],
    ['Столбцы', '<div class="cmp-bars"><div><i></i><small>ДО</small></div><div><i></i><small>ПОСЛЕ</small></div></div>'],
    ['Стрелка', '<div class="cmp-arrow"><b>24</b><i>→</i><b>68</b></div>'],
    ['Полосы', '<div class="cmp-lines"><div><small>ДО</small><i></i><b>24</b></div><div><small>ПОСЛЕ</small><i></i><b>68</b></div></div>'],
    ['Доли', '<div class="cmp-shares"><div>24</div><div>68</div></div>'],
    ['Контраст', '<div class="cmp-contrast"><div><small>ДО</small><b>24</b></div><div><small>ПОСЛЕ</small><b>68</b></div></div>'],
    ['Шкала', '<div class="cmp-axis"><div><i></i><i></i></div><section><b>24</b><b>68</b></section></div>'],
    ['Кольца', '<div class="cmp-circles"><div><b>24</b></div><div><b>68</b></div></div>'],
    ['Разница', '<div class="cmp-difference"><small>ИЗМЕНЕНИЕ</small><b>+44</b><div><span>24</span><i>→</i><span>68</span></div></div>'],
    ['Таблица', '<div class="cmp-table"><div><small>ДО</small><b>24</b></div><div><small>ПОСЛЕ</small><b>68</b></div></div>']
  ];
  comparisonVisuals.forEach(([name, markup], i) => {
    const card = document.createElement('button'); card.type = 'button'; card.className = 'percent-card'; card.style.setProperty('--pct-accent', color);
    card.innerHTML = '<div class="percent-stage"><div class="percent-art">' + markup + '</div><span class="percent-description">Сравнение показателей</span></div><span class="percent-name">' + String(i + 1).padStart(2, '0') + ' · ' + name + '</span>';
    card.addEventListener('click', () => { const stage = card.querySelector('.percent-stage'); stage.classList.remove('is-playing'); void stage.offsetWidth; stage.classList.add('is-playing'); });
    comparisonGrid.appendChild(card);
  });
  const intervalGrid = infographicPanel.querySelector('[data-infogrid="interval"]');
  const intervalVisuals = [
    ['Линия времени', '<div class="time-line"><div><i></i><i></i></div><section><b>2020</b><b>2025</b></section><small>5 лет</small></div>'],
    ['Период', '<div class="time-period"><small>ПЕРИОД</small><b>5 лет</b><div><span>2020</span><i>→</i><span>2025</span></div></div>'],
    ['Календарь', '<div class="time-calendar"><small>ПРОШЛО</small><b>30</b><span>дней</span></div>'],
    ['Дуга времени', '<div class="pct-arc"><svg viewBox="0 0 160 90"><path d="M 15 80 A 65 65 0 0 1 145 80"/><path class="pct-progress" d="M 15 80 A 65 65 0 0 1 145 80" pathLength="100"/></svg><b>5 <span>лет</span></b></div>'],
    ['Отсчёт', '<div class="time-countdown"><small>ОСТАЛОСЬ</small><div><b>03</b><i>:</i><b>24</b></div><span>минуты · секунды</span></div>'],
    ['Этапы периода', '<div class="time-steps"><div><i></i><i></i><i></i><i></i></div><section><span>2020</span><span>2025</span></section></div>'],
    ['Две даты', '<div class="time-dates"><div><small>НАЧАЛО</small><b>2020</b></div><i>—</i><div><small>КОНЕЦ</small><b>2025</b></div></div>'],
    ['Прогресс', '<div class="time-progress"><small>ПРОШЛО</small><b>8 месяцев</b><div><i></i></div><span>из 12 месяцев</span></div>'],
    ['Часы', '<div class="time-clock"><div><i></i><i></i></div><section><b>24</b><small>часа</small></section></div>'],
    ['Интервал', '<div class="time-bracket"><div><i></i><i></i></div><b>5 лет</b><section><small>2020</small><small>2025</small></section></div>']
  ];
  intervalVisuals.forEach(([name, markup], i) => {
    const card = document.createElement('button'); card.type = 'button'; card.className = 'percent-card'; card.style.setProperty('--pct-accent', color);
    card.innerHTML = '<div class="percent-stage"><div class="percent-art">' + markup + '</div><span class="percent-description">Промежуток времени</span></div><span class="percent-name">' + String(i + 1).padStart(2, '0') + ' · ' + name + '</span>';
    card.addEventListener('click', () => { const stage = card.querySelector('.percent-stage'); stage.classList.remove('is-playing'); void stage.offsetWidth; stage.classList.add('is-playing'); });
    intervalGrid.appendChild(card);
  });
  const sequenceGrid = infographicPanel.querySelector('[data-infogrid="sequence"]');
  const sequenceVisuals = [
    ['Шаги', '<div class="seq-steps"><div><i>1</i><span>Идея</span></div><div><i>2</i><span>План</span></div><div><i>3</i><span>Запуск</span></div></div>'],
    ['Лента', '<div class="seq-lane"><div><b>01</b><span>Идея</span></div><div><b>02</b><span>План</span></div><div><b>03</b><span>Запуск</span></div></div>'],
    ['Карточки', '<div class="seq-cards"><div><small>01</small><span>Идея</span></div><div><small>02</small><span>План</span></div><div><small>03</small><span>Запуск</span></div></div>'],
    ['Цепочка', '<div class="seq-chain"><div>Идея</div><i>→</i><div>План</div><i>→</i><div>Запуск</div></div>'],
    ['Дорожка', '<div class="seq-road"><div><i></i><i></i><i></i></div><section><span>Идея</span><span>План</span><span>Запуск</span></section></div>'],
    ['Список', '<div class="seq-list"><div><i>01</i><span>Идея</span></div><div><i>02</i><span>План</span></div><div><i>03</i><span>Запуск</span></div></div>'],
    ['Ступени', '<div class="seq-stairs"><div><span>01</span></div><div><span>02</span></div><div><span>03</span></div></div>'],
    ['Разделители', '<div class="seq-separated"><div><small>ЭТАП 01</small><span>Идея</span></div><div><small>ЭТАП 02</small><span>План</span></div><div><small>ЭТАП 03</small><span>Запуск</span></div></div>'],
    ['Маршрут', '<div class="seq-route"><div><i></i><span>Идея</span></div><div><i></i><span>План</span></div><div><i></i><span>Запуск</span></div></div>'],
    ['Прогресс', '<div class="seq-progress"><small>ТРИ ЭТАПА</small><div><i></i><i></i><i></i></div><section><span>Идея</span><span>План</span><span>Запуск</span></section></div>']
  ];
  sequenceVisuals.forEach(([name, markup], i) => {
    const card = document.createElement('button'); card.type = 'button'; card.className = 'percent-card'; card.style.setProperty('--pct-accent', color);
    card.innerHTML = '<div class="percent-stage"><div class="percent-art">' + markup + '</div><span class="percent-description">Последовательность</span></div><span class="percent-name">' + String(i + 1).padStart(2, '0') + ' · ' + name + '</span>';
    card.addEventListener('click', () => { const stage = card.querySelector('.percent-stage'); stage.classList.remove('is-playing'); void stage.offsetWidth; stage.classList.add('is-playing'); });
    sequenceGrid.appendChild(card);
  });
  const newGroups = [
    ['rating', 'Рейтинг', [
      ['Звёзды', '<div class="rating-stars"><div>★ ★ ★ ★ ★</div><b>4,8</b><small>оценка</small></div>'],
      ['Место', '<div class="rating-place"><small>МЕСТО В РЕЙТИНГЕ</small><b>№ 1</b></div>'],
      ['Три позиции', '<div class="rating-list"><div><i>01</i><span>Первый</span></div><div><i>02</i><span>Второй</span></div><div><i>03</i><span>Третий</span></div></div>'],
      ['Пьедестал', '<div class="rating-podium"><div>2</div><div>1</div><div>3</div></div>'],
      ['Оценка', '<div class="rating-badge"><b>4,8</b><small>из 5</small></div>'],
      ['Шкала оценки', '<div class="rating-meter"><small>ОЦЕНКА</small><b>8,5</b><div><i></i></div><span>из 10</span></div>'],
      ['Медаль', '<div class="rating-medal"><div>1</div><small>ПЕРВОЕ МЕСТО</small></div>'],
      ['Строки рейтинга', '<div class="rating-rows"><div><span>01</span><i></i></div><div><span>02</span><i></i></div><div><span>03</span><i></i></div></div>'],
      ['Топ', '<div class="rating-top"><small>РЕЙТИНГ</small><b>ТОП 10</b><i></i></div>'],
      ['Результат', '<div class="rating-result"><div><b>9,2</b></div><small>РЕЗУЛЬТАТ</small></div>']
    ]],
    ['facts', 'Карточка факта', [
      ['Короткий факт', '<div class="fact-box"><small>ФАКТ</small><b>Новый рекорд</b><span>Короткое пояснение</span></div>'],
      ['Цитата', '<div class="fact-quote"><i>“</i><b>Важные слова</b><small>Автор цитаты</small></div>'],
      ['Заголовок', '<div class="fact-headline"><small>СОБЫТИЕ</small><b>Главная новость</b><i></i></div>'],
      ['Число и факт', '<div class="fact-number"><b>42</b><div><small>ФАКТ</small><span>Короткое пояснение</span></div></div>'],
      ['Имя', '<div class="fact-profile"><i></i><div><b>Имя Фамилия</b><small>Должность</small></div></div>'],
      ['Выноска', '<div class="fact-callout"><i></i><b>Важная деталь</b><small>Короткое пояснение</small></div>'],
      ['Событие', '<div class="fact-event"><small>2025</small><b>Важное событие</b><span>Короткое пояснение</span></div>'],
      ['Подчёркивание', '<div class="fact-underline"><small>ГЛАВНОЕ</small><b>Ключевая мысль</b><i></i></div>'],
      ['Две строки', '<div class="fact-split"><small>ФАКТ</small><b>Короткий заголовок</b><span>Дополнительная деталь</span></div>'],
      ['Маркер', '<div class="fact-marker"><i></i><div><small>ОБРАТИТЕ ВНИМАНИЕ</small><b>Важная мысль</b></div></div>']
    ]]
  ];
  newGroups.forEach(([type, description, items]) => {
    const target = infographicPanel.querySelector('[data-infogrid="' + type + '"]');
    items.forEach(([name, markup], i) => {
      const card = document.createElement('button'); card.type = 'button'; card.className = 'percent-card'; card.style.setProperty('--pct-accent', color);
      card.innerHTML = '<div class="percent-stage"><div class="percent-art">' + markup + '</div><span class="percent-description">' + description + '</span></div><span class="percent-name">' + String(i + 1).padStart(2, '0') + ' · ' + name + '</span>';
      card.addEventListener('click', () => { const stage = card.querySelector('.percent-stage'); stage.classList.remove('is-playing'); void stage.offsetWidth; stage.classList.add('is-playing'); });
      target.appendChild(card);
    });
  });
  const branchPaths = [
    ['M90 28 V52 Q90 60 80 64 L34 84 M90 52 V84 M100 64 L146 84', [[34,96],[90,96],[146,96]]],
    ['M36 28 V105 M36 48 H92 M36 72 H92 M36 96 H92', [[118,48],[118,72],[118,96]]],
    ['M90 30 C90 55 42 57 42 83 M90 30 C90 55 138 57 138 83', [[42,96],[138,96]]],
    ['M30 30 C30 56 67 49 67 69 C67 89 109 81 109 104', [[30,24],[67,74],[127,108]]],
    ['M90 62 Q64 50 42 38 M90 62 H35 M90 62 Q64 74 42 90 M90 62 Q116 50 138 38 M90 62 H145 M90 62 Q116 74 138 90', [[32,35],[29,62],[32,95],[148,35],[151,62],[148,95]]],
    ['M90 25 V50 H45 V75 M90 50 H135 V75 M45 75 V96 M135 75 V96', [[45,96],[135,96]]],
    ['M32 68 H70 Q90 68 100 48 L130 32 M70 68 Q90 68 100 88 L130 104', [[30,68],[145,28],[145,108]]],
    ['M90 24 V48 M52 48 H128 M52 48 V70 M128 48 V70 M34 70 H70 M110 70 H146 M34 70 V95 M70 70 V95 M110 70 V95 M146 70 V95', [[34,102],[70,102],[110,102],[146,102]]],
    ['M90 68 C90 40 56 42 42 30 M90 68 C90 40 124 42 138 30 M90 68 C90 96 56 94 42 106 M90 68 C90 96 124 94 138 106', [[35,27],[145,27],[35,109],[145,109]]],
    ['M24 70 H66 M66 70 C85 70 88 34 110 34 H140 M66 70 C85 70 88 106 110 106 H140', [[25,70],[150,34],[150,106]]]
  ];
  function branchGraphic(index) {
    const [path, nodes] = branchPaths[index];
    const origin = /^M(\d+) (\d+)/.exec(path);
    const overlapsNode = nodes.some(([x, y]) => Math.abs(x - Number(origin[1])) < 18 && Math.abs(y - Number(origin[2])) < 13);
    return '<svg class="branch-art" viewBox="0 0 180 140" aria-label="Схема ветвления"><path pathLength="100" d="'+path+'"/>' + nodes.map(([x,y], n) => '<g class="branch-node" style="--node:'+n+'"><rect x="'+(x-12)+'" y="'+(y-7)+'" width="24" height="14" rx="7"/><text x="'+x+'" y="'+(y+3)+'">'+(n+1)+'</text></g>').join('') + (overlapsNode ? '' : '<circle class="branch-origin" cx="'+origin[1]+'" cy="'+origin[2]+'" r="4"/>') + '</svg>';
  }
  const chainDesigns = [
    '<div class="chain-a"><span>Событие</span><i>→</i><span>Действие</span><i>→</i><span>Результат</span></div>',
    '<div class="chain-b"><div><b>01</b><span>Событие</span></div><div><b>02</b><span>Действие</span></div><div><b>03</b><span>Результат</span></div></div>',
    '<div class="chain-c"><span>Событие</span><span>Действие</span><span>Результат</span></div>',
    '<div class="chain-d"><div><small>ПРИЧИНА</small><span>Событие</span></div><i>↓</i><div><small>ДЕЙСТВИЕ</small><span>Процесс</span></div><i>↓</i><div><small>ИТОГ</small><span>Результат</span></div></div>',
    '<div class="chain-e"><div><i></i><span>Событие</span></div><div><i></i><span>Действие</span></div><div><i></i><span>Результат</span></div></div>',
    '<div class="chain-f"><div><small>01</small><span>Событие</span></div><div><small>02</small><span>Действие</span></div><div><small>03</small><span>Результат</span></div></div>',
    '<div class="chain-g"><div><i>1</i><span>Событие</span></div><div><i>2</i><span>Действие</span></div><div><i>3</i><span>Результат</span></div></div>',
    '<div class="chain-h"><div>Событие</div><div>Действие</div><div>Результат</div></div>',
    '<div class="chain-i"><div><i></i><span>Событие</span></div><div><i></i><span>Действие</span></div><div><i></i><span>Результат</span></div></div>',
    '<div class="chain-j"><small>ОТ ПРИЧИНЫ К РЕЗУЛЬТАТУ</small><div><span>Событие</span><span>Действие</span><span>Результат</span></div></div>'
  ];
  const diagrams = [
    ['branch', 'Ветвление', ['Три направления', 'Вертикаль', 'Две ветви', 'Каскад', 'Центр', 'Структура', 'Развилка', 'Уровни', 'Модули', 'Горизонталь']],
    ['chain', 'Цепочка', ['Три звена', 'Вертикальная', 'Стрелки', 'Карточки', 'Линия', 'Ступени', 'Переходы', 'Лента', 'Маршрут', 'Этапы']]
  ];
  diagrams.forEach(([type, description, names]) => {
    const target = infographicPanel.querySelector('[data-infogrid="' + type + '"]');
    names.forEach((name, i) => {
      const card = document.createElement('button'); card.type = 'button'; card.className = 'percent-card'; card.style.setProperty('--pct-accent', color);
      let markup;
      if (type === 'branch') markup = branchGraphic(i);
      else markup = chainDesigns[i];
      card.innerHTML = '<div class="percent-stage"><div class="percent-art">' + markup + '</div><span class="percent-description">' + description + '</span></div><span class="percent-name">' + String(i + 1).padStart(2, '0') + ' · ' + name + '</span>';
      card.addEventListener('click', () => { const stage = card.querySelector('.percent-stage'); stage.classList.remove('is-playing'); void stage.offsetWidth; stage.classList.add('is-playing'); });
      target.appendChild(card);
    });
  });
  const networkGroups = [
    ['links', 'Связи', ['Пара', 'Центр', 'Сеть', 'Треугольник', 'Круг', 'Диалог', 'Линия', 'Стороны', 'Вокруг темы', 'Узлы']],
    ['hierarchy', 'Иерархия', ['Уровни', 'Подчинение', 'Дерево', 'Команда', 'Структура', 'Отделы', 'Ступени', 'Вертикаль', 'Организация', 'Группы']],
    ['path', 'Путь', ['Маршрут', 'Точки', 'Направление', 'Этапы пути', 'Поворот', 'Пунктир', 'От старта к цели', 'Движение', 'Шаги', 'Финиш']],
    ['cycle', 'Цикл', ['Круг', 'Повторение', 'Три этапа', 'Оборот', 'Процесс', 'Кольцо', 'Ритм', 'Петля', 'Обновление', 'Круговорот']],
    ['overlap', 'Пересечение', ['Две области', 'Общее', 'Три области', 'Сходство', 'Связь', 'Баланс', 'Центр', 'Сопоставление', 'Союз', 'Общая часть']]
  ];
  networkGroups.forEach(([type, title, names]) => {
    const grid = infographicPanel.querySelector('[data-infogrid="' + type + '"]');
    names.forEach((name, i) => {
      const paths = {
        links:['M35 70 H145','M90 70 L35 35 M90 70 L145 35 M90 70 L90 115','M35 30 L145 30 L145 110 L35 110 Z M35 30 L145 110','M90 25 L30 110 H150 Z','M90 20 C155 20 155 120 90 120 C25 120 25 20 90 20','M35 50 H145 M145 90 H35','M20 70 H160','M25 35 L90 70 L155 35 M25 105 L90 70 L155 105','M90 70 L35 28 M90 70 L145 28 M90 70 L35 112 M90 70 L145 112','M30 35 H90 V105 H150'],
        hierarchy:['M90 25 V50 H45 V90 M90 50 H135 V90','M30 25 V110 M30 50 H110 M30 80 H110 M30 110 H110','M90 20 V42 H45 V68 M90 42 H135 V68 M45 68 H25 M45 68 H65 M135 68 H115 M135 68 H155','M90 25 V62 M25 62 H155 M25 62 V95 M68 62 V95 M112 62 V95 M155 62 V95','M25 30 H90 V70 H150','M90 20 V50 M45 50 H135 M45 50 V95 M90 50 V95 M135 50 V95','M25 110 H65 V80 H105 V50 H150 V20','M90 20 V120','M90 25 C90 55 35 50 35 95 M90 25 C90 55 90 55 90 95 M90 25 C90 55 145 50 145 95','M90 20 V40 H40 V75 H20 M40 75 H60 M90 40 H140 V75 H120 M140 75 H160'],
        path:['M20 100 C45 100 35 35 80 35 S125 105 160 30','M20 70 H160','M20 105 L65 105 L65 40 L120 40 L120 95 L160 95','M25 100 L90 35 L155 100','M20 105 Q90 -5 160 105','M20 35 C60 35 50 105 90 105 S125 35 160 35','M20 105 L90 70 L160 35','M25 25 V95 Q25 110 40 110 H140 Q155 110 155 95 V45','M25 110 H65 V75 H110 V40 H155','M20 70 Q55 20 90 70 T160 70'],
        cycle:['M90 20 A50 50 0 1 1 89.9 20','M45 35 Q90 0 135 35 Q165 70 135 105 Q90 140 45 105 Q15 70 45 35','M90 20 L145 105 H35 Z','M40 30 H140 V110 H40 Z','M30 70 C30 20 150 20 150 70 S30 120 30 70','M90 30 A40 40 0 1 1 89.9 30 M90 15 A55 55 0 1 0 90.1 15','M30 70 Q60 15 90 70 T150 70 Q120 125 90 70 T30 70','M35 70 C35 15 145 15 145 70 C145 125 35 125 35 70','M90 18 L140 45 V95 L90 122 L40 95 V45 Z','M40 40 Q90 0 140 40 Q175 70 140 100 Q90 140 40 100 Q5 70 40 40'],
        overlap:['M55 70 m-35 0 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0 M110 70 m-35 0 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0','M30 42 H110 V98 H30 Z M70 42 H150 V98 H70 Z','M65 48 m-29 0 a29 29 0 1 0 58 0 a29 29 0 1 0 -58 0 M115 48 m-29 0 a29 29 0 1 0 58 0 a29 29 0 1 0 -58 0 M90 92 m-29 0 a29 29 0 1 0 58 0 a29 29 0 1 0 -58 0','M20 70 Q55 10 100 70 Q55 130 20 70 M80 70 Q125 10 160 70 Q125 130 80 70','M30 30 H115 V105 H30 Z M65 45 H150 V120 H65 Z','M20 70 C20 25 110 25 110 70 S20 115 20 70 M70 70 C70 25 160 25 160 70 S70 115 70 70','M25 35 H105 V105 H25 Z M75 35 H155 V105 H75 Z','M35 70 L75 25 L115 70 L75 115 Z M65 70 L105 25 L145 70 L105 115 Z','M30 70 A35 35 0 1 1 100 70 A35 35 0 1 1 30 70 M80 70 A35 35 0 1 1 150 70 A35 35 0 1 1 80 70','M25 50 Q25 30 45 30 H95 Q115 30 115 50 V90 Q115 110 95 110 H45 Q25 110 25 90 Z M65 50 Q65 30 85 30 H135 Q155 30 155 50 V90 Q155 110 135 110 H85 Q65 110 65 90 Z']
      };
      const labels = type === 'links' ? ['А','Б','В'] : type === 'hierarchy' ? ['Главное','Уровень 1','Уровень 2'] : type === 'path' ? ['Начало','Этап','Цель'] : type === 'cycle' ? ['Шаг 1','Шаг 2','Шаг 3'] : ['А','Общее','Б'];
      const content='<div class="network-design"><svg viewBox="0 0 180 140" aria-hidden="true"><path pathLength="100" d="'+paths[type][i]+'"/></svg><div>'+labels.map(label=>'<span>'+label+'</span>').join('')+'</div></div>';
      const card=document.createElement('button');card.type='button';card.className='percent-card';card.style.setProperty('--pct-accent',color);
      card.innerHTML='<div class="percent-stage"><div class="percent-art">'+content+'</div><span class="percent-description">'+title+'</span></div><span class="percent-name">'+String(i+1).padStart(2,'0')+' · '+name+'</span>';
      card.addEventListener('click',()=>{const stage=card.querySelector('.percent-stage');stage.classList.remove('is-playing');void stage.offsetWidth;stage.classList.add('is-playing');});grid.appendChild(card);
    });
  });
  infographicPanel.querySelectorAll('[data-infotype]').forEach(button => button.addEventListener('click', () => {
    infographicPanel.querySelectorAll('[data-infotype]').forEach(item => { const selected = item === button; item.classList.toggle('is-active', selected); item.setAttribute('aria-pressed', String(selected)); });
    infographicPanel.querySelectorAll('[data-infogrid]').forEach(item => { item.hidden = item.dataset.infogrid !== button.dataset.infotype; });
  }));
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
