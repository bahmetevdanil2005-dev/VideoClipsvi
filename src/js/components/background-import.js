function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('clipsvi-backgrounds', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('videos', { keyPath: 'id', autoIncrement: true });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function transaction(mode, action) {
  const db = await openDb();
  try { return await new Promise((resolve, reject) => {
    const tx = db.transaction('videos', mode), request = action(tx.objectStore('videos'));
    tx.oncomplete = () => resolve(request.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }); } finally { db.close(); }
}
export function createBackgroundImport() {
  const panel = document.createElement('div');
  panel.hidden = true;
  panel.innerHTML = '<div class="background-import"><label class="background-import-button">＋ Добавить MP4<input type="file" accept="video/mp4,.mp4" multiple hidden></label><span>Файлы сохраняются в этом браузере</span></div><p class="background-import-status" role="status"></p><div class="background-import-grid"></div>';
  const input = panel.querySelector('input'), status = panel.querySelector('[role=status]'), grid = panel.querySelector('.background-import-grid');
  let urls = [];
  async function refresh() {
    const items = await transaction('readonly', store => store.getAll());
    urls.forEach(url => URL.revokeObjectURL(url)); urls = []; grid.replaceChildren();
    items.reverse().forEach(item => {
      const card = document.createElement('article'); card.className = 'background-import-card';
      const video = document.createElement('video'); const url = URL.createObjectURL(item.file); urls.push(url);
      video.src = url; video.controls = true; video.loop = true; video.playsInline = true; video.preload = 'metadata';
      const footer = document.createElement('div'), label = document.createElement('span'), remove = document.createElement('button');
      label.textContent = item.name; label.title = item.name; remove.type = 'button'; remove.textContent = 'Удалить';
      remove.addEventListener('click', async () => { try { await transaction('readwrite', store => store.delete(item.id)); await refresh(); } catch (_) { status.textContent = 'Не удалось удалить файл.'; } });
      footer.append(label, remove); card.append(video, footer); grid.appendChild(card);
    });
  }
  input.addEventListener('change', async () => {
    const files = Array.from(input.files); let added = 0, rejected = 0;
    try {
      for (const file of files) {
        if (!(file.type === 'video/mp4' || (!file.type && /\.mp4$/i.test(file.name)))) { rejected++; continue; }
        await transaction('readwrite', store => store.add({ name: file.name, file, created: Date.now() })); added++;
      }
      await refresh(); status.textContent = `Добавлено: ${added}` + (rejected ? ` · неподдерживаемых файлов: ${rejected}` : '');
    } catch (_) { status.textContent = 'Не удалось сохранить файл. Проверьте доступное место в браузере.'; }
    finally { input.value = ''; }
  });
  refresh().catch(() => { status.textContent = 'Не удалось открыть хранилище браузера.'; });
  return { panel, destroy() { urls.forEach(url => URL.revokeObjectURL(url)); urls = []; } };
}
