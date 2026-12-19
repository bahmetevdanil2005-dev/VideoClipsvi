export function renderHeader() {
  const root = document.createElement('header');
  root.className = 'app-header';
  root.innerHTML = `
    <a class="brand" href="./" aria-label="ClipsVi — главная">
      <span class="brand-symbol">C</span><span class="brand-name">ClipsVi</span>
    </a>
    <div class="header-section-title" data-header-title>Проекты</div>
    <span class="header-quota" title="Остаток квоты Gemini недоступен" aria-label="Остаток квоты Gemini недоступен">—</span>
  `;
  return root;
}