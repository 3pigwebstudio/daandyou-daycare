(() => {
  const type = document.body.dataset.contentType;
  const labels = { news: '센터소식', meal: '식단', gallery: '활동갤러리' };
  const cards = document.getElementById('content-cards');
  const count = document.getElementById('content-count');
  const escape = (value) => String(value || '').replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
  const dateLabel = (value) => new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${value}T00:00:00`));
  const image = (url, alt) => url ? `<div class="card-image"><img alt="${escape(alt)}" loading="lazy" src="${escape(url)}"></div>` : '';
  const render = (item) => {
    const meal = item.type === 'meal' ? `<div class="meal-menu"><div><b>점심</b>${escape(item.data?.lunch || '메뉴 준비 중')}</div><div><b>간식</b>${escape(item.data?.snack || '메뉴 준비 중')}</div></div>` : '';
    const galleryImages = item.type === 'gallery' && Array.isArray(item.data?.images) ? `<div class="gallery-grid">${item.data.images.slice(0, 4).map((url, index) => `<img alt="${escape(item.title)} 활동 사진 ${index + 1}" loading="lazy" src="${escape(url)}">`).join('')}</div>` : '';
    return `<article class="card">${image(item.coverImage, item.title)}<div class="card-body"><span class="card-date">${dateLabel(item.eventDate)}</span><h3>${escape(item.title)}</h3><p>${escape(item.summary)}</p>${meal}${galleryImages}${item.body ? `<div class="card-detail">${escape(item.body)}</div>` : ''}</div></article>`;
  };
  fetch(`/api/content?type=${encodeURIComponent(type)}`)
    .then((response) => response.ok ? response.json() : Promise.reject())
    .then((data) => { const items = data.items || []; count.textContent = `${items.length}개의 ${labels[type]}`; cards.innerHTML = items.length ? items.map(render).join('') : `<div class="empty">아직 등록된 ${labels[type]}이 없습니다.<br>새로운 소식을 준비하고 있습니다.</div>`; })
    .catch(() => { cards.innerHTML = '<div class="empty">내용을 불러오지 못했습니다.<br>잠시 후 다시 확인해 주세요.</div>'; });
})();

