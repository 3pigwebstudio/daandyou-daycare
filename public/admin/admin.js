(() => {
  const types = {
    news: { title: '센터소식', eyebrow: 'CENTER NEWS', button: '새 소식 작성', titleLabel: '소식 제목', bodyLabel: '소식 내용' },
    meal: { title: '식단', eyebrow: 'MEAL PLAN', button: '새 식단 등록', titleLabel: '식단 제목', bodyLabel: '안내 또는 원산지 정보' },
    gallery: { title: '활동갤러리', eyebrow: 'ACTIVITY GALLERY', button: '새 활동 등록', titleLabel: '활동 제목', bodyLabel: '활동 설명' },
  };
  const state = { key: sessionStorage.getItem('dnucare-admin-key') || '', items: [], type: 'news', editingId: '', coverImage: '', galleryImages: [] };
  const $ = (selector) => document.querySelector(selector);
  const login = $('#login');
  const admin = $('#admin');
  const editor = $('#editor');
  const form = $('#content-form');

  const request = async (url, options = {}) => {
    const headers = new Headers(options.headers || {});
    if (!(options.body instanceof FormData)) headers.set('content-type', 'application/json');
    headers.set('x-admin-key', state.key);
    const response = await fetch(url, { ...options, headers });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || '요청을 처리하지 못했습니다.');
    return data;
  };

  const dateLabel = (value) => new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${value}T00:00:00`));
  const escape = (value) => String(value || '').replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);

  const updateCounts = () => Object.keys(types).forEach((type) => { $(`#count-${type}`).textContent = state.items.filter((item) => item.type === type).length; });
  const renderList = () => {
    const config = types[state.type];
    $('#list-title').textContent = config.title;
    $('#list-eyebrow').textContent = config.eyebrow;
    $('#new-item').textContent = config.button;
    document.querySelectorAll('[data-type]').forEach((button) => button.classList.toggle('is-active', button.dataset.type === state.type));
    const items = state.items.filter((item) => item.type === state.type);
    $('#item-list').innerHTML = items.length ? items.map((item) => `<button class="list-item ${item.id === state.editingId ? 'is-active' : ''}" data-edit-id="${item.id}" type="button"><small>${dateLabel(item.eventDate)} <span class="status ${item.status}">${item.status === 'published' ? '공개' : '임시저장'}</span></small><strong>${escape(item.title)}</strong><p>${escape(item.summary || item.body || '내용 없음')}</p></button>`).join('') : '<div class="list-empty">등록된 내용이 없습니다.<br>새 항목을 작성해 주세요.</div>';
    updateCounts();
  };

  const resetEditor = (item = null) => {
    const config = types[state.type];
    state.editingId = item?.id || '';
    state.coverImage = item?.coverImage || '';
    state.galleryImages = Array.isArray(item?.data?.images) ? item.data.images : [];
    $('#content-id').value = state.editingId;
    $('#event-date').value = item?.eventDate || new Date().toISOString().slice(0, 10);
    $('#status').value = item?.status || 'draft';
    $('#title').value = item?.title || '';
    $('#summary').value = item?.summary || '';
    $('#body').value = item?.body || '';
    $('#lunch-menu').value = item?.data?.lunch || '';
    $('#snack-menu').value = item?.data?.snack || '';
    $('#title-label').textContent = config.titleLabel;
    $('#body-label').textContent = config.bodyLabel;
    $('#editor-title').textContent = item ? `${config.title} 수정` : config.button;
    $('#meal-fields').hidden = state.type !== 'meal';
    $('#gallery-fields').hidden = state.type !== 'gallery';
    $('#image-legend').textContent = state.type === 'meal' ? '식단 사진' : '대표 사진';
    $('#delete-item').hidden = !item;
    $('#save-state').textContent = '';
    renderImage();
    renderGallery();
    editor.hidden = false;
    renderList();
  };

  const renderImage = () => { $('#image-preview').innerHTML = state.coverImage ? `<img alt="선택한 대표 사진" src="${escape(state.coverImage)}">` : '<span>선택한 사진이 여기에 표시됩니다.</span>'; };
  const renderGallery = () => { $('#gallery-preview').innerHTML = state.galleryImages.map((url, index) => `<div class="gallery-thumb"><img alt="활동 사진 ${index + 1}" src="${escape(url)}"><button data-remove-image="${index}" type="button" aria-label="사진 삭제">×</button></div>`).join(''); };
  const upload = async (file) => { const data = new FormData(); data.append('file', file); return request('/api/admin/upload', { method: 'POST', body: data }); };

  const loadItems = async () => { const data = await request('/api/admin/content'); state.items = data.items || []; renderList(); };
  const authenticate = async () => { await request('/api/admin/session'); login.hidden = true; admin.hidden = false; await loadItems(); };

  $('#login-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    state.key = $('#admin-key').value;
    $('#login-error').textContent = '';
    try { await authenticate(); sessionStorage.setItem('dnucare-admin-key', state.key); } catch (error) { $('#login-error').textContent = error.message; }
  });
  $('#logout').addEventListener('click', () => { sessionStorage.removeItem('dnucare-admin-key'); location.reload(); });
  document.querySelectorAll('[data-type]').forEach((button) => button.addEventListener('click', () => { state.type = button.dataset.type; state.editingId = ''; editor.hidden = true; renderList(); }));
  $('#new-item').addEventListener('click', () => resetEditor());
  $('#editor-close').addEventListener('click', () => { editor.hidden = true; state.editingId = ''; renderList(); });
  $('#item-list').addEventListener('click', (event) => { const button = event.target.closest('[data-edit-id]'); if (!button) return; const item = state.items.find((entry) => entry.id === button.dataset.editId); if (item) resetEditor(item); });

  $('#cover-upload').addEventListener('change', async (event) => {
    const file = event.target.files?.[0]; if (!file) return;
    $('#save-state').textContent = '사진 업로드 중…';
    try { const result = await upload(file); state.coverImage = result.url; renderImage(); $('#save-state').textContent = '사진 업로드 완료'; } catch (error) { $('#save-state').textContent = error.message; }
  });
  $('#gallery-upload').addEventListener('change', async (event) => {
    const files = Array.from(event.target.files || []); if (!files.length) return;
    $('#save-state').textContent = `${files.length}장 업로드 중…`;
    try { for (const file of files) { const result = await upload(file); state.galleryImages.push(result.url); renderGallery(); } $('#save-state').textContent = '사진 업로드 완료'; } catch (error) { $('#save-state').textContent = error.message; }
  });
  $('#gallery-preview').addEventListener('click', (event) => { const button = event.target.closest('[data-remove-image]'); if (!button) return; state.galleryImages.splice(Number(button.dataset.removeImage), 1); renderGallery(); });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const payload = {
      type: state.type, title: $('#title').value, summary: $('#summary').value, body: $('#body').value,
      eventDate: $('#event-date').value, status: $('#status').value, coverImage: state.coverImage || null,
      data: state.type === 'meal' ? { lunch: $('#lunch-menu').value, snack: $('#snack-menu').value } : state.type === 'gallery' ? { images: state.galleryImages } : {},
    };
    $('#save-state').textContent = '저장 중…';
    try {
      await request(state.editingId ? `/api/admin/content/${state.editingId}` : '/api/admin/content', { method: state.editingId ? 'PUT' : 'POST', body: JSON.stringify(payload) });
      $('#save-state').textContent = '저장했습니다.'; await loadItems(); editor.hidden = true; state.editingId = '';
    } catch (error) { $('#save-state').textContent = error.message; }
  });
  $('#delete-item').addEventListener('click', async () => { if (!state.editingId || !confirm('이 항목을 삭제할까요?')) return; await request(`/api/admin/content/${state.editingId}`, { method: 'DELETE' }); editor.hidden = true; state.editingId = ''; await loadItems(); });

  if (state.key) authenticate().catch(() => { sessionStorage.removeItem('dnucare-admin-key'); state.key = ''; });
})();
