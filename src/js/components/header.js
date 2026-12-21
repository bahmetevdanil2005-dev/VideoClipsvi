export function renderHeader() {
  const root = document.createElement('header');
  root.className = 'app-header';
  root.innerHTML = `<button type="button" class="shell-toggle" aria-label="Свернуть меню" title="Свернуть меню">☰</button><a class="brand" href="./" aria-label="ClipsVi — главная"><span class="brand-name">CLIPSVI</span><span class="brand-dot"></span></a><button type="button" class="shell-settings" aria-label="Настройки" title="Настройки">⚙</button><span class="header-section-title" data-header-title hidden></span>`;
  root.querySelector('.shell-toggle').addEventListener('click', () => { const collapsed = document.body.classList.toggle('sidebar-collapsed'); root.querySelector('.shell-toggle').setAttribute('aria-label', collapsed ? 'Развернуть меню' : 'Свернуть меню'); });
  root.querySelector('.shell-settings').addEventListener('click', () => window.dispatchEvent(new CustomEvent('clipsvi:navigate', {detail:{view:'settings'}})));
  return root;
}
