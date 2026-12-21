import { icon } from '../components/icons.js';
import { FONT_FILES, ensureFonts, DEFAULT_MAIN, DEFAULT_ACCENT } from '../fonts.js';
import { extractBrand, buildPalettes, auditPalettes } from '../palette.js';

const STORAGE_KEY = 'clipsvi-theme-settings-v1';
const DEFAULTS = {
  accent: '#438cff',
  secondary: '#2563eb',
  highlight: '#60a5fa',
  font: 'Montserrat',
  accentFont: 'Bad Script',
  fontMode: 'split'
};
const FONTS = [
  { name: "Montserrat", label: "Montserrat", sample: "Геометричный универсальный" },
  { name: "Inter", label: "Inter", sample: "Чистый современный" },
  { name: "Manrope", label: "Manrope", sample: "Мягкий геометричный" },
  { name: "Rubik", label: "Rubik", sample: "Округлый выразительный" },
  { name: "IBM Plex Sans", label: "IBM Plex Sans", sample: "Редакционный технический" },
  { name: "Roboto", label: "Roboto", sample: "Универсальный нейтральный" },
  { name: "Open Sans", label: "Open Sans", sample: "Читаемый универсальный" },
  { name: "PT Sans", label: "PT Sans", sample: "Русский классический гротеск" },
  { name: "Ubuntu", label: "Ubuntu", sample: "Характерный гуманистический" },
  { name: "Golos Text", label: "Golos Text", sample: "Современный русский гротеск" },
  { name: "Fira Sans", label: "Fira Sans", sample: "Технический гротеск" },
  { name: "Oswald", label: "Oswald", sample: "Узкий высокий" },
  { name: "Roboto Condensed", label: "Roboto Condensed", sample: "Узкий компактный" },
  { name: "PT Serif", label: "PT Serif", sample: "Классический с засечками" },
  { name: "Noto Serif", label: "Noto Serif", sample: "Универсальная антиква" },
  { name: "Playfair Display", label: "Playfair Display", sample: "Контрастный журнальный" },
  { name: "Cormorant Garamond", label: "Cormorant Garamond", sample: "Изящный кинематографичный" },
  { name: "Lora", label: "Lora", sample: "Мягкий книжный" },
  { name: "Caveat", label: "Caveat", sample: "Рукописный" },
  { name: "Bad Script", label: "Bad Script", sample: "Рисованный от руки" },
  { name: "Comfortaa", label: "Comfortaa", sample: "Округлый мягкий" },
  { name: "Unbounded", label: "Unbounded", sample: "Футуристичный дисплейный" },
  { name: "Russo One", label: "Russo One", sample: "Жирный спортивный" },
  { name: "Yeseva One", label: "Yeseva One", sample: "Плакатный с засечками" },
  { name: "Noto Sans", label: "Noto Sans", sample: "Нейтральный универсальный" },
  { name: "Noto Sans Mono", label: "Noto Sans Mono", sample: "Моноширинный технический" }
];

function readSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }; }
  catch { return { ...DEFAULTS }; }
}
const FONT_LIST = FONTS.filter(font => FONT_FILES[font.name]);
function validHex(value) { return /^#[0-9a-f]{6}$/i.test(value); }
// Настройки персонализируют только видеоряд. Глобальную тему приложения не меняем.
function applySettings(_value) {}
function hexToRgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
function saveSettings(value) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  applySettings(value);
}

export function applySavedTheme() { applySettings(readSettings()); }

export function render() {
  const section = document.createElement('section');
  section.className = 'view settings-view';
  const current = readSettings();
  applySettings(current);
  const roleNames = { base:'основа', deep:'глубина', soft:'мягкий', glow:'свечение', light:'светлый', primary:'основной', secondary:'второй', accent:'акцент', outline:'контур', contrast:'контраст', text:'текст', highlight:'подсветка', background:'фон', surface:'поверхность', surfaceAlt:'поверхность 2', title:'заголовок', data:'данные', line:'линия', muted:'приглушённый' };
  section.innerHTML = `
    <div class="settings-heading">
      <div><p class="view-eyebrow">ПЕРСОНАЛИЗАЦИЯ</p><h1 class="view-title">Настройки</h1>
      <p class="view-description">Создай собственный стиль ClipsVi. Изменения можно предварительно посмотреть и в любой момент вернуть стандартную тему.</p></div>
      <button class="settings-reset" type="button" data-reset>${icon('rotate-ccw')} <span>По умолчанию</span></button>
    </div>
    <div class="settings-card ui-theme-card"><div class="settings-card-head"><div><span class="settings-index">◐</span><h2>Тема интерфейса</h2></div><p>Выбери оформление приложения</p></div><div class="settings-seg" role="group" aria-label="Тема интерфейса"><button type="button" data-ui-theme="dark">Тёмная</button><button type="button" data-ui-theme="light">Светлая</button></div></div>
    <div class="settings-layout">
      <div class="settings-main">
        <section class="settings-card">
          <div class="settings-card-head"><div><span class="settings-index">01</span><h2>Цветовая тема</h2></div><p>Настрой основные цвета интерфейса и элементов</p></div>
          <div class="settings-colors">
            ${[['accent','Акцентный цвет','Основные выделения'],['secondary','Дополнительный','Второй цвет темы'],['highlight','Цвет деталей','Акценты и маркеры']].map(([key,label,desc]) => `
              <label class="settings-color-row"><span><b>${label}</b><small>${desc}</small></span><span class="settings-color-control"><input type="color" data-color="${key}" aria-label="${label}"><input type="text" data-hex="${key}" maxlength="7" spellcheck="false" aria-label="HEX ${label}"></span></label>`).join('')}
          </div>
        </section>
        <section class="settings-card">
          <div class="settings-card-head"><div><span class="settings-index">02</span><h2>Палитра из изображения</h2></div><p>Загрузи фото или логотип — цвета бренда подберутся сами, а субтитры, фоны и элементы не будут сливаться</p></div>
          <label class="settings-upload" data-upload-zone>
            <input type="file" accept="image/*" data-image hidden>
            <span class="settings-upload-icon">${icon('image-plus')}</span><b>Загрузить изображение</b><small>PNG, JPG или WEBP · обработка происходит на устройстве</small>
          </label>
          <div class="settings-photo" data-photo hidden>
            <div class="settings-photo-stage"><canvas data-photo-canvas aria-label="Изображение: нажми, чтобы взять цвет"></canvas></div>
            <div class="settings-photo-tools">
              <p class="settings-hint">Выбери цвет бренда и нажми на нужное место фото — цвет возьмётся пипеткой.</p>
              <div class="settings-brand" data-brand></div>
              <div class="settings-seg" role="group" aria-label="Схема"><button type="button" data-mode="dark">Тёмная схема</button><button type="button" data-mode="light">Светлая схема</button></div>
              <label class="settings-slider"><span>Насыщенность</span><input type="range" min="-50" max="50" value="0" data-adjust="saturation"><output data-out="saturation">0</output></label>
              <label class="settings-slider"><span>Яркость</span><input type="range" min="-30" max="30" value="0" data-adjust="lightness"><output data-out="lightness">0</output></label>
              <button class="settings-link-button" type="button" data-regenerate>Подобрать заново по фото</button>
            </div>
          </div>
          <div class="settings-palette" data-palette hidden></div>
          <div class="settings-audit" data-audit hidden></div>
          <p class="settings-hint" data-image-status>Палитра появится здесь после загрузки изображения.</p>
          <button class="settings-apply-palette" type="button" data-apply-palette disabled>Применить палитру</button>
        </section>
        <section class="settings-card">
          <div class="settings-card-head"><div><span class="settings-index">03</span><h2>Шрифты</h2></div><p>Основной шрифт, акцентный для ключевых слов или один на всё видео</p></div>
          <div class="settings-seg settings-font-mode" role="group" aria-label="Режим шрифтов"><button type="button" data-fontmode="split">Основной + акцентный</button><button type="button" data-fontmode="unified">Один для всего</button></div>
          <div class="settings-font-target" data-font-target role="group" aria-label="Какой шрифт выбираем"><button type="button" data-target="font">Основной</button><button type="button" data-target="accentFont">Акцентный</button></div>
          <div class="settings-font-list">
            ${FONT_LIST.map(font => `<button class="settings-font-option" type="button" data-font="${font.name}"><span class="settings-font-meta"><b>${font.label}</b><small>${font.sample}</small></span><span class="settings-font-sample" data-sample="${font.name}">Жж Яя 123</span><span class="settings-font-check">${icon('check')}</span></button>`).join('')}
          </div>
          <p class="settings-hint">Шрифты скачиваются только когда они показываются на этой странице или нужны для предпросмотра и сборки видео.</p>
        </section>
      </div>
      <aside class="settings-preview-card">
        <div class="settings-preview-top"><span>ПРЕДПРОСМОТР</span><span class="settings-live"><i></i> LIVE</span></div>
        <div class="settings-preview" data-preview>
          <div class="settings-preview-art"><span class="settings-preview-orb"></span><span class="settings-preview-orb second"></span><span class="settings-preview-tag">CLIPSVI / STUDIO</span><div class="settings-preview-copy"><small>ТВОЙ СТИЛЬ</small><h3>Создавай<br>свои<br><em>истории.</em></h3><p>Создавай. Настраивай. Публикуй.</p></div><div class="settings-preview-button">Начать проект <span>↗</span></div></div>
        </div>
        <p class="settings-preview-note">Предпросмотр обновляется сразу при изменении цветов и шрифта.</p>
      </aside>
    </div>`;
  let value = { ...current };
  if (!FONT_FILES[value.font]) value.font = DEFAULT_MAIN;
  if (!FONT_FILES[value.accentFont]) value.accentFont = DEFAULT_ACCENT;
  let fontTarget = 'font';
  let imageData = null, pickSlot = 0;
  section.querySelectorAll('[data-ui-theme]').forEach(button => {
    const sync = () => { const selected = document.documentElement.dataset.uiTheme === button.dataset.uiTheme; button.classList.toggle('is-active', selected); button.setAttribute('aria-pressed', String(selected)); };
    button.addEventListener('click', () => { document.documentElement.dataset.uiTheme = button.dataset.uiTheme; try { localStorage.setItem('clipsvi-ui-theme', button.dataset.uiTheme); } catch (_) {} section.querySelectorAll('[data-ui-theme]').forEach(item => { const selected = item === button; item.classList.toggle('is-active', selected); item.setAttribute('aria-pressed', String(selected)); }); }); sync();
  });
  const colorInputs = [...section.querySelectorAll('[data-color]')];
  const hexInputs = [...section.querySelectorAll('[data-hex]')];
  const paletteBox = section.querySelector('[data-palette]');
  const auditBox = section.querySelector('[data-audit]');
  const status = section.querySelector('[data-image-status]');
  const applyPalette = section.querySelector('[data-apply-palette]');
  const photoBox = section.querySelector('[data-photo]');
  const photoCanvas = section.querySelector('[data-photo-canvas]');
  const brandBox = section.querySelector('[data-brand]');
  const fontFamilyCss = name => "'" + name + "',sans-serif";

  function sync() {
    saveSettings(value);
    colorInputs.forEach(input => { input.value = value[input.dataset.color]; });
    hexInputs.forEach(input => { input.value = value[input.dataset.hex]; });
    const unified = value.fontMode === 'unified';
    section.querySelectorAll('[data-fontmode]').forEach(b => b.classList.toggle('active', b.dataset.fontmode === value.fontMode));
    section.querySelector('[data-font-target]').hidden = unified;
    if (unified) fontTarget = 'font';
    section.querySelectorAll('[data-target]').forEach(b => b.classList.toggle('active', b.dataset.target === fontTarget));
    const activeName = value[fontTarget];
    section.querySelectorAll('[data-font]').forEach(button => button.classList.toggle('active', button.dataset.font === activeName));
    const preview = section.querySelector('[data-preview]');
    preview.style.setProperty('--preview-accent', value.accent);
    preview.style.setProperty('--preview-secondary', value.secondary);
    preview.style.setProperty('--preview-highlight', value.highlight);
    const accentName = unified ? value.font : value.accentFont;
    preview.style.fontFamily = fontFamilyCss(value.font);
    preview.style.setProperty('--preview-accent-font', fontFamilyCss(accentName));
    ensureFonts([value.font, accentName]).then(() => { preview.style.fontFamily = fontFamilyCss(value.font); });
  }
  // Шрифт скачивается только когда его выбирают (или наводят курсор): список открывается без загрузки файлов.
  const loadSample = name => ensureFonts([name]).then(() => {
    const node = section.querySelector('[data-sample="' + name + '"]');
    if (node) node.style.fontFamily = fontFamilyCss(name);
  });
  section.querySelectorAll('[data-font]').forEach(button => {
    button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') loadSample(button.dataset.font); });
  });

  colorInputs.forEach(input => input.addEventListener('input', () => { value[input.dataset.color] = input.value.toLowerCase(); sync(); }));
  hexInputs.forEach(input => input.addEventListener('change', () => {
    const key = input.dataset.hex, hex = input.value.trim();
    if (validHex(hex)) { value[key] = hex.toLowerCase(); sync(); } else input.value = value[key];
  }));
  section.querySelectorAll('[data-font]').forEach(button => button.addEventListener('click', () => { value[fontTarget] = button.dataset.font; loadSample(button.dataset.font); sync(); }));
  section.querySelectorAll('[data-fontmode]').forEach(button => button.addEventListener('click', () => { value.fontMode = button.dataset.fontmode; sync(); }));
  section.querySelectorAll('[data-target]').forEach(button => button.addEventListener('click', () => { fontTarget = button.dataset.target; sync(); }));

  // ---------- палитра из изображения ----------
  function brandState() { return value.brand || (value.brand = { colors: ['#438cff', '#2563eb', '#60a5fa'], mode: 'dark', saturation: 0, lightness: 0 }); }
  function rebuild() {
    const brand = brandState();
    value.palettes = buildPalettes(brand.colors, { mode: brand.mode, saturation: brand.saturation, lightness: brand.lightness });
    renderBrand(); renderGeneratedPalettes(); saveSettings(value);
    applyPalette.disabled = false;
  }
  function renderBrand() {
    const brand = brandState();
    brandBox.innerHTML = brand.colors.map((hex, i) => `<button type="button" class="settings-brand-chip${i === pickSlot ? ' active' : ''}" data-slot="${i}"><i style="background:${hex}"></i><span>${['Основной','Второй','Акцент'][i]}</span><small>${hex}</small></button>`).join('');
    brandBox.querySelectorAll('[data-slot]').forEach(b => b.addEventListener('click', () => { pickSlot = Number(b.dataset.slot); renderBrand(); }));
    section.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === brand.mode));
    ['saturation', 'lightness'].forEach(key => {
      const input = section.querySelector(`[data-adjust="${key}"]`); input.value = brand[key];
      section.querySelector(`[data-out="${key}"]`).textContent = brand[key];
    });
  }
  function drawPhoto(img) {
    const maxW = Math.min(360, photoBox.parentElement.clientWidth || 360), scale = Math.min(1, maxW / img.width);
    photoCanvas.width = Math.max(1, Math.round(img.width * scale)); photoCanvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = photoCanvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, photoCanvas.width, photoCanvas.height);
    ctx.drawImage(img, 0, 0, photoCanvas.width, photoCanvas.height);
    imageData = ctx.getImageData(0, 0, photoCanvas.width, photoCanvas.height);
  }
  photoCanvas.addEventListener('click', event => {
    if (!imageData) return;
    const rect = photoCanvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(photoCanvas.width - 1, Math.floor((event.clientX - rect.left) / rect.width * photoCanvas.width)));
    const y = Math.max(0, Math.min(photoCanvas.height - 1, Math.floor((event.clientY - rect.top) / rect.height * photoCanvas.height)));
    // Берём среднее по маленькому окну, чтобы шум и блики не портили цвет.
    let r = 0, g = 0, b = 0, n = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= photoCanvas.width || yy >= photoCanvas.height) continue;
      const i = (yy * photoCanvas.width + xx) * 4; r += imageData.data[i]; g += imageData.data[i + 1]; b += imageData.data[i + 2]; n++;
    }
    const hex = '#' + [r, g, b].map(v => Math.round(v / n).toString(16).padStart(2, '0')).join('');
    brandState().colors[pickSlot] = hex; pickSlot = (pickSlot + 1) % 3; rebuild();
    status.textContent = 'Цвет взят из изображения. Остальные цвета пересчитаны.';
  });
  section.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { brandState().mode = b.dataset.mode; rebuild(); }));
  section.querySelectorAll('[data-adjust]').forEach(input => input.addEventListener('input', () => { brandState()[input.dataset.adjust] = Number(input.value); rebuild(); }));
  section.querySelector('[data-regenerate]').addEventListener('click', () => { if (imageData) analyse(); });
  function analyse() {
    const result = extractBrand(imageData);
    value.brand = { colors: result.colors, mode: result.avgL < .5 ? 'dark' : 'light', saturation: 0, lightness: 0 };
    pickSlot = 0; rebuild();
    paletteBox.hidden = false; auditBox.hidden = false;
    status.textContent = 'Готово: цвета бренда подобраны, четыре палитры проверены на читаемость.';
  }
  section.querySelector('[data-image]').addEventListener('change', async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { status.textContent = 'Выбери файл изображения.'; return; }
    status.textContent = 'Анализируем цвета изображения…';
    try {
      const url = URL.createObjectURL(file);
      const img = await new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = url; });
      photoBox.hidden = false; drawPhoto(img); URL.revokeObjectURL(url);
      analyse();
    } catch (error) {
      console.error('ClipsVi photo palette analysis failed:', error);
      status.textContent = 'Не удалось проанализировать изображение: ' + (error?.message || 'неизвестная ошибка');
    }
  });
  function renderAudit() {
    if (!value.palettes) { auditBox.hidden = true; return; }
    const audit = auditPalettes(value.palettes);
    auditBox.innerHTML = '<b>Проверка читаемости</b>' + audit.contrast.map(r => `<div class="settings-audit-row ${r.ok ? 'ok' : 'bad'}"><span>${r.label}</span><em>${r.ratio.toFixed(1)}:1</em><i>${r.ok ? '✓' : '!'}</i></div>`).join('')
      + audit.distinct.map(r => `<div class="settings-audit-row ${r.ok ? 'ok' : 'bad'}"><span>Отличие: ${r.label}</span><em>${r.delta.toFixed(0)}</em><i>${r.ok ? '✓' : '!'}</i></div>`).join('');
    auditBox.hidden = false;
  }
  function renderGeneratedPalettes() {
    const groups = [
      ['backgrounds', 'Фоны', ['base', 'deep', 'soft', 'glow', 'light']],
      ['icons', 'Иконки', ['primary', 'secondary', 'accent', 'outline', 'contrast']],
      ['subtitles', 'Субтитры', ['text', 'accent', 'outline', 'highlight', 'background']],
      ['infographic', 'Инфографика', ['surface', 'surfaceAlt', 'title', 'text', 'accent', 'data', 'line', 'muted']]
    ];
    paletteBox.innerHTML = groups.map(([key, label, roles]) => '<div class="settings-palette-group"><b>' + label + '</b><div class="settings-palette-swatches">' + roles.map(role => '<label class="settings-role-swatch"><i style="background:' + value.palettes[key][role] + '"></i><small>' + (roleNames[role] || role) + '</small><input type="color" data-palette-color="' + key + '.' + role + '" value="' + value.palettes[key][role] + '" aria-label="' + label + ' ' + (roleNames[role] || role) + '"></label>').join('') + '</div></div>').join('');
    paletteBox.querySelectorAll('[data-palette-color]').forEach(input => input.addEventListener('input', () => {
      const [group, role] = input.dataset.paletteColor.split('.');
      value.palettes[group][role] = input.value.toLowerCase();
      input.previousElementSibling.previousElementSibling.style.background = input.value;
      saveSettings(value); renderAudit();
    }));
    renderAudit();
  }
  applyPalette.addEventListener('click', () => {
    if (!value.palettes) return;
    value.accent = value.palettes.subtitles.accent;
    value.secondary = value.palettes.icons.secondary;
    value.highlight = value.palettes.infographic.data;
    sync(); renderGeneratedPalettes();
    status.textContent = 'Палитра применена к видео. Цвета темы обновлены.';
  });
  section.querySelector('[data-reset]').addEventListener('click', () => {
    value = { ...value, accent: DEFAULTS.accent, secondary: DEFAULTS.secondary, highlight: DEFAULTS.highlight, font: DEFAULTS.font, accentFont: DEFAULTS.accentFont, fontMode: DEFAULTS.fontMode, palettes: null, brand: null };
    sync();
    paletteBox.hidden = true; auditBox.hidden = true; photoBox.hidden = true; applyPalette.disabled = true; imageData = null;
    status.textContent = 'Исходные цвета и шрифты ClipsVi восстановлены.';
  });
  // Если палитра уже сохранена, показываем её сразу, чтобы её можно было подправить.
  if (value.palettes && value.brand) { paletteBox.hidden = false; renderBrand(); renderGeneratedPalettes(); applyPalette.disabled = false; }
  sync();
  return section;
}

function colorDistance(a,b) {
  const x=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16));
  const y=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));
  return Math.sqrt(x.reduce((sum,n,i)=>sum+(n-y[i])**2,0));
}
function rgbHex(p){return '#'+[p.r,p.g,p.b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');}
function contrastColor(hex){const n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;return (r*.299+g*.587+b*.114)>150?'#111722':'#f7f9fc';}
function shadeColor(hex,amount){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,v+amount)).toString(16).padStart(2,'0');return '#'+f(n>>16)+f((n>>8)&255)+f(n&255);}
function shiftHue(hex, degrees) {
  const n=parseInt(hex.slice(1),16), r=(n>>16)/255, g=((n>>8)&255)/255, b=(n&255)/255;
  const max=Math.max(r,g,b), min=Math.min(r,g,b), d=max-min;
  let h=0, s=max===0?0:d/max, l=(max+min)/2;
  if(d){if(max===r)h=((g-b)/d+(g<b?6:0))/6;else if(max===g)h=((b-r)/d+2)/6;else h=((r-g)/d+4)/6;}
  h=(h+degrees/360)%1;
  const hue=(p,q,t)=>{if(t<0)t++;if(t>1)t--;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};
  const q=l<.5?l*(1+s):l+s-l*s, p=2*l-q;
  const rgb=s?[hue(p,q,h+1/3),hue(p,q,h),hue(p,q,h-1/3)]:[l,l,l];
  return '#'+rgb.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
}
