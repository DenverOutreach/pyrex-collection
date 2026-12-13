(() => {
  const STORAGE_KEY = 'pyrex-collection-v1';
  const state = loadState();
  const $ = selector => document.querySelector(selector);
  const grid = $('#pattern-grid');
  const dialog = $('#piece-dialog');
  const detailsDialog = $('#pattern-details-dialog');
  const imageViewer = $('#image-viewer-dialog');
  const viewerImage = $('#image-viewer-image');
  const viewerCaption = $('#image-viewer-caption');
  const zoomImageSelector = '#pattern-grid .card-image img, #pattern-details-content .record-images img, #pattern-details-content .object-gallery-card img, #pattern-details-content .variation-list img, #photo-preview img';
  let lastZoomTrigger = null;
  let viewerFallbackSrc = '';
  let activeTag = '';
  let toastTimer;
  let pendingPhoto = '';

  function prepareImageZoomTargets(root = document) {
    root.querySelectorAll(zoomImageSelector).forEach(image => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      image.setAttribute('aria-label', `Enlarge ${image.alt || 'Pyrex image'}`);
      image.title = 'Tap to enlarge';
    });
  }

  function openImageViewer(image) {
    lastZoomTrigger = image;
    viewerFallbackSrc = image.currentSrc || image.src;
    const largerSrc = viewerFallbackSrc.replace('/styles/medium/', '/styles/large/');
    viewerImage.hidden = false;
    viewerImage.alt = image.alt || 'Enlarged Pyrex collection image';
    viewerImage.onerror = () => {
      if (viewerImage.src !== viewerFallbackSrc) viewerImage.src = viewerFallbackSrc;
      else viewerImage.hidden = true;
    };
    viewerImage.onload = () => { viewerImage.hidden = false; };
    viewerImage.src = largerSrc;
    viewerCaption.textContent = image.alt || 'Collection image';
    imageViewer.showModal();
    $('#image-viewer-close').focus();
  }

  document.addEventListener('click', event => {
    const image = event.target.closest?.(zoomImageSelector);
    if (!image) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openImageViewer(image);
  }, true);

  document.addEventListener('keydown', event => {
    const image = event.target.closest?.(zoomImageSelector);
    if (!image || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openImageViewer(image);
  }, true);

  $('#image-viewer-close').addEventListener('click', () => imageViewer.close());
  imageViewer.addEventListener('click', event => {
    if (event.target === imageViewer) imageViewer.close();
  });
  imageViewer.addEventListener('close', () => {
    if (lastZoomTrigger?.isConnected) lastZoomTrigger.focus();
  });

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { pieces: Array.isArray(saved.pieces) ? saved.pieces : [], wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : [] };
    } catch { return { pieces: [], wishlist: [] }; }
  }
  function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function piecesFor(id) { return state.pieces.filter(piece => piece.patternId === id); }
  function isOwned(id) { return piecesFor(id).length > 0; }
  function countOwned() { return new Set(state.pieces.map(piece => piece.patternId)).size; }
  function showToast(message) {
    const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function updateStats() {
    $('#stat-patterns').textContent = countOwned();
    $('#stat-pieces').textContent = state.pieces.reduce((sum, piece) => sum + (Number(piece.quantity) || 1), 0);
    $('#stat-lids').textContent = state.pieces.reduce((sum, piece) => sum + (piece.lidOwned === 'yes' ? Number(piece.quantity || 1) : 0), 0);
    $('#stat-wishlist').textContent = state.wishlist.length;
  }

  function updateTagFilters() {
    const counts = new Map();
    CATALOG.forEach(pattern => pattern.tags.forEach(tag => counts.set(tag.toLowerCase(), (counts.get(tag.toLowerCase()) || 0) + 1)));
    const popular = [...counts].filter(([, count]) => count > 2).sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 11).map(([tag]) => tag);
    $('#tag-filters').innerHTML = popular.map(tag => `<button class="tag-chip ${activeTag === tag ? 'active' : ''}" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`).join('');
    $('#tag-filters').querySelectorAll('[data-tag]').forEach(button => button.addEventListener('click', () => {
      activeTag = activeTag === button.dataset.tag ? '' : button.dataset.tag; updateTagFilters(); render();
    }));
  }

  function visiblePatterns() {
    const query = $('#search-input').value.trim().toLowerCase();
    const filter = $('#view-filter').value;
    const sort = $('#sort-select').value;
    let list = CATALOG.filter(pattern => {
      const patternPieces = piecesFor(pattern.id);
      const searchable = [pattern.name, pattern.years, ...pattern.tags, ...patternPieces.flatMap(piece => [piece.name, piece.type, piece.notes])].join(' ').toLowerCase();
      if (query && !searchable.includes(query)) return false;
      if (activeTag && !pattern.tags.some(tag => tag.toLowerCase() === activeTag)) return false;
      if (filter === 'owned' && !patternPieces.length) return false;
      if (filter === 'wishlist' && !state.wishlist.includes(pattern.id)) return false;
      if (filter === 'unowned' && patternPieces.length) return false;
      if (filter === 'missing-lids' && !patternPieces.some(piece => piece.lidOriginal === 'yes' && piece.lidOwned === 'no')) return false;
      return true;
    });
    if (sort === 'year') list.sort((a,b) => (a.year || 9999) - (b.year || 9999) || a.name.localeCompare(b.name));
    else if (sort === 'owned') list.sort((a,b) => Number(isOwned(b.id)) - Number(isOwned(a.id)) || a.name.localeCompare(b.name));
    else list.sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }

  function render() {
    updateStats();
    const list = visiblePatterns();
    $('#results-count').textContent = `${list.length} pattern${list.length === 1 ? '' : 's'}`;
    $('#empty-state').hidden = list.length !== 0;
    grid.innerHTML = list.map(pattern => {
      const pieces = piecesFor(pattern.id);
      const count = pieces.reduce((sum, piece) => sum + Number(piece.quantity || 1), 0);
      const missingLids = pieces.filter(piece => piece.lidOriginal === 'yes' && piece.lidOwned === 'no').length;
      const tags = pattern.tags.slice(0, 3).map(tag => `<span>${escapeHtml(tag)}</span>`).join('');
      const years = pattern.years || 'Date not listed';
      const images = pattern.images || [pattern.image];
      return `<article class="pattern-card" data-pattern="${escapeHtml(pattern.id)}">
        <div class="card-image"><img loading="lazy" src="${escapeHtml(images[0])}" alt="${escapeHtml(pattern.name)} reference image" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="image-placeholder" style="display:none">${escapeHtml(pattern.name.slice(0,1))}</span>
          <span class="year-pill">${escapeHtml(years)}</span>${pieces.length ? `<span class="collection-pill">In collection � ${count}</span>` : ''}
          <button class="wishlist-button ${state.wishlist.includes(pattern.id) ? 'active' : ''}" data-wish="${escapeHtml(pattern.id)}" aria-label="${state.wishlist.includes(pattern.id) ? 'Remove from' : 'Add to'} wish list">${state.wishlist.includes(pattern.id) ? '' : '?'}</button>
        </div>
        <div class="card-body"><h3 class="card-name">${escapeHtml(pattern.name)}</h3><div class="card-tags">${tags}</div>
          ${pieces.length ? `<div class="piece-list">${pieces.map(piece => `<button class="piece-chip" data-edit="${escapeHtml(piece.id)}">${escapeHtml(piece.name)}${piece.lidOriginal === 'yes' && piece.lidOwned === 'no' ? ' � lid missing' : ''}</button>`).join('')}</div>` : ''}
        </div>
        <div class="card-actions"><button class="detail-button" data-details="${escapeHtml(pattern.id)}">View pattern details</button><button data-add="${escapeHtml(pattern.id)}">${pieces.length ? 'Add piece +' : 'Add to collection +'}</button></div>
      </article>`;
    }).join('');
    grid.querySelectorAll('[data-details]').forEach(button => button.addEventListener('click', () => openPatternDetails(button.dataset.details)));
    grid.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => openDialog(button.dataset.add)));
    grid.querySelectorAll('[data-edit]').forEach(button => button.addEventListener('click', () => editPiece(button.dataset.edit)));
    grid.querySelectorAll('[data-wish]').forEach(button => button.addEventListener('click', () => toggleWish(button.dataset.wish)));
    prepareImageZoomTargets(grid);
  }

  function familyName(name) {
    return name.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  }

  function openPatternDetails(patternId) {
    const pattern = CATALOG.find(item => item.id === patternId);
    const record = CATALOG_DETAILS[patternId] || {};
    if (!pattern) return;
    const family = familyName(pattern.name).toLowerCase();
    const related = CATALOG.filter(item => item.id !== patternId && familyName(item.name).toLowerCase() === family);
    const images = [...new Set(pattern.images || [pattern.image])].filter(Boolean);
    const years = record.manufacturedDates || pattern.years || 'Date not listed';
    const facts = (record.facts || '').split('\n').filter(Boolean);
    const paragraphs = (record.description || '').split('\n').filter(Boolean);
    const tags = [...new Set([...(record.tags || '').split(',').map(tag => tag.trim()), ...pattern.tags])].filter(Boolean);
    const galleryIds = CATALOG_GALLERIES.patterns[pattern.id] || [];
    const museumObjects = galleryIds.map(id => ({ id, image: CATALOG_GALLERIES.objects[id] })).filter(item => item.image);
    $('#pattern-details-content').innerHTML = `
      <div class="record-heading">
        <div><p class="eyebrow">Pattern record</p><h2>${escapeHtml(pattern.name)}</h2><p class="record-date">${escapeHtml(years)}${record.dateIntroduced ? ` · Introduced ${escapeHtml(record.dateIntroduced)}` : ''}</p></div>
        <button type="button" class="icon-button" id="close-pattern-dialog" aria-label="Close pattern details">×</button>
      </div>
      <div class="record-layout">
        <div class="record-images">${images.map((src,index) => `<figure><img src="${escapeHtml(src)}" alt="${escapeHtml(pattern.name)} reference view ${index+1}" loading="lazy"></figure>`).join('')}</div>
        <div class="record-summary">
          <div class="record-meta">${record.accession ? `<span><b>Accession</b>${escapeHtml(record.accession)}</span>` : ''}${record.dateIntroduced ? `<span><b>Date introduced</b>${escapeHtml(record.dateIntroduced)}</span>` : ''}<span><b>Manufactured</b>${escapeHtml(years)}</span></div>
          <div class="museum-record-link"><p>The museum record may include individual collection pieces, additional photos, sizes, and related advertisements.</p><a href="${escapeHtml(record.source || pattern.source)}" target="_blank" rel="noopener">Open the full museum record ↗</a></div>
          <button type="button" class="primary-button" data-add-from-detail="${escapeHtml(pattern.id)}">Add a piece to the collection</button>
        </div>
      </div>
      <section class="record-section object-gallery-section">
        <div class="gallery-section-head"><div><p class="eyebrow">Corning Museum of Glass</p><h3>Collection pieces</h3></div><span class="gallery-count">${museumObjects.length} ${museumObjects.length === 1 ? 'piece' : 'pieces'}</span></div>
        ${museumObjects.length ? `<div class="object-gallery-grid">${museumObjects.map(item => `
          <a class="object-gallery-card" href="https://glasscollection.cmog.org/objects/${encodeURIComponent(item.id)}" target="_blank" rel="noopener" aria-label="Open Corning Museum object ${escapeHtml(item.id)}">
            <img src="https://pyrex.cmog.org/sites/pyrex.cmog.org/files/styles/medium/public/cmog_objects/${escapeHtml(item.image)}" alt="${escapeHtml(pattern.name)} collection piece" loading="lazy">
            <span class="object-gallery-label">Museum object #${escapeHtml(item.id)}</span>
            <span class="gallery-card-link">View object record ↗</span>
          </a>`).join('')}</div>` : '<p class="gallery-empty">No collection object images are listed for this pattern yet.</p>'}
        <p class="gallery-credit">Images and object records from the <a href="https://pyrex.cmog.org/pattern-library" target="_blank" rel="noopener">Corning Museum of Glass Pyrex Pattern Library</a>.</p>
      </section>
      ${related.length ? `<section class="record-section"><h3>Other colors and variations</h3><div class="variation-list">${related.map(item => `<button type="button" data-related-pattern="${escapeHtml(item.id)}"><img src="${escapeHtml((item.images || [item.image])[0])}" alt="" loading="lazy"><span>${escapeHtml(item.name)}</span></button>`).join('')}</div></section>` : ''}
      ${facts.length ? `<section class="record-section"><h3>Interesting facts</h3><ul class="record-facts">${facts.map(fact => `<li>${escapeHtml(fact)}</li>`).join('')}</ul></section>` : ''}
      ${paragraphs.length ? `<section class="record-section"><h3>About this pattern</h3><div class="record-copy">${paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div></section>` : ''}
      <section class="record-section record-tags"><h3>Tags</h3><div>${tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div></section>
    `;
    prepareImageZoomTargets($('#pattern-details-content'));
    $('#close-pattern-dialog').addEventListener('click', () => detailsDialog.close());
    $('#pattern-details-content').querySelector('[data-add-from-detail]').addEventListener('click', event => { const id=event.currentTarget.dataset.addFromDetail; detailsDialog.close(); openDialog(id); });
    $('#pattern-details-content').querySelectorAll('[data-related-pattern]').forEach(button => button.addEventListener('click', () => openPatternDetails(button.dataset.relatedPattern)));
    detailsDialog.showModal();
  }

  function toggleWish(id) {
    const index = state.wishlist.indexOf(id);
    if (index >= 0) state.wishlist.splice(index, 1); else state.wishlist.push(id);
    saveState(); render(); showToast(index >= 0 ? 'Removed from wish list' : 'Added to wish list');
  }

  function resetForm() {
    $('#piece-form').reset(); $('#piece-id').value = ''; pendingPhoto = ''; $('#piece-photo').value = ''; $('#photo-preview').innerHTML = '';
    $('#piece-quantity').value = 1; $('#lid-original').value = 'unknown'; $('#lid-owned').value = 'na'; $('#delete-piece').hidden = true;
  }
  function openDialog(patternId) {
    resetForm();
    const pattern = CATALOG.find(item => item.id === patternId); if (!pattern) return;
    $('#dialog-title').textContent = 'Add a piece'; $('#dialog-pattern').textContent = pattern.name; $('#piece-pattern-id').value = patternId;
    $('#piece-name').value = pattern.name; dialog.showModal();
  }
  function editPiece(pieceId) {
    const piece = state.pieces.find(item => item.id === pieceId); if (!piece) return;
    resetForm(); const pattern = CATALOG.find(item => item.id === piece.patternId);
    $('#dialog-title').textContent = 'Edit this piece'; $('#dialog-pattern').textContent = pattern?.name || ''; $('#piece-pattern-id').value = piece.patternId; $('#piece-id').value = piece.id;
    $('#piece-name').value = piece.name || ''; $('#piece-type').value = piece.type || 'Other'; $('#piece-quantity').value = piece.quantity || 1;
    $('#lid-original').value = piece.lidOriginal || 'unknown'; $('#lid-owned').value = piece.lidOwned || 'na'; $('#piece-condition').value = piece.condition || 'Good';
    $('#piece-date').value = piece.date || ''; $('#piece-price').value = piece.price || ''; $('#piece-notes').value = piece.notes || ''; pendingPhoto = piece.photo || '';
    if (pendingPhoto) $('#photo-preview').innerHTML = `<img src="${pendingPhoto}" alt="Saved photo of this piece">`;
    $('#delete-piece').hidden = false; dialog.showModal();
  }

  $('#piece-form').addEventListener('submit', event => {
    event.preventDefault();
    const id = $('#piece-id').value || `piece-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
    const piece = { id, patternId: $('#piece-pattern-id').value, name: $('#piece-name').value.trim(), type: $('#piece-type').value, quantity: Math.max(1, Number($('#piece-quantity').value) || 1), lidOriginal: $('#lid-original').value, lidOwned: $('#lid-owned').value, condition: $('#piece-condition').value, date: $('#piece-date').value, price: $('#piece-price').value, notes: $('#piece-notes').value.trim(), photo: pendingPhoto };
    const existing = state.pieces.findIndex(item => item.id === id);
    if (existing >= 0) state.pieces[existing] = piece; else state.pieces.push(piece);
    saveState(); dialog.close(); render(); showToast(existing >= 0 ? 'Piece updated' : 'Piece added to the collection');
  });

  $('#delete-piece').addEventListener('click', () => {
    const id = $('#piece-id').value; const index = state.pieces.findIndex(piece => piece.id === id);
    if (index >= 0) { state.pieces.splice(index, 1); saveState(); dialog.close(); render(); showToast('Piece removed from collection'); }
  });
  $('#piece-photo').addEventListener('change', event => {
    const file = event.target.files?.[0]; if (!file) return;
    if (file.size > 2_500_000) { showToast('Choose a photo under 2.5 MB for a reliable backup'); event.target.value = ''; return; }
    const reader = new FileReader(); reader.onload = () => { pendingPhoto = reader.result; $('#photo-preview').innerHTML = `<img src="${pendingPhoto}" alt="Preview of collection piece">`; prepareImageZoomTargets($('#photo-preview')); }; reader.readAsDataURL(file);
  });
  $('#lid-original').addEventListener('change', () => {
    if ($('#lid-original').value === 'no') $('#lid-owned').value = 'na';
    else if ($('#lid-original').value === 'yes' && $('#lid-owned').value === 'na') $('#lid-owned').value = 'no';
  });
  $('#close-dialog').addEventListener('click', () => dialog.close()); $('#cancel-dialog').addEventListener('click', () => dialog.close());
  $('#search-input').addEventListener('input', render); $('#view-filter').addEventListener('change', render); $('#sort-select').addEventListener('change', render);
  $('#clear-filters').addEventListener('click', () => { $('#search-input').value = ''; $('#view-filter').value = 'all'; activeTag = ''; updateTagFilters(); render(); });
  document.addEventListener('keydown', event => { if (event.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) { event.preventDefault(); $('#search-input').focus(); } });

  $('#export-button').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), pieces: state.pieces, wishlist: state.wishlist }, null, 2)], { type: 'application/json' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'pyrex-collection-backup.json'; link.click(); URL.revokeObjectURL(link.href); showToast('Collection backup downloaded');
  });
  $('#import-file').addEventListener('change', async event => {
    const file = event.target.files?.[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.pieces) || !Array.isArray(data.wishlist)) throw new Error('Backup file format not recognized');
      if (!confirm('Import this backup and replace the collection currently saved in this browser?')) { event.target.value = ''; return; }
      state.pieces.splice(0, state.pieces.length, ...data.pieces.filter(piece => CATALOG.some(pattern => pattern.id === piece.patternId)));
      state.wishlist.splice(0, state.wishlist.length, ...data.wishlist.filter(id => CATALOG.some(pattern => pattern.id === id)));
      saveState(); render(); showToast('Backup imported');
    } catch { showToast('Could not read that backup file'); }
    event.target.value = '';
  });

  updateTagFilters(); render();
})();

