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
  let activeView = 'all';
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
    const largerSrc = viewerFallbackSrc;
    viewerImage.hidden = false;
    viewerImage.alt = image.alt || 'Enlarged Pyrex collection image';
    viewerImage.onerror = () => { viewerImage.hidden = true; };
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

  let imageSwipeStart = null;
  imageViewer.addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    imageSwipeStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  imageViewer.addEventListener('touchend', event => {
    if (!imageSwipeStart) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - imageSwipeStart.x;
    const deltaY = touch.clientY - imageSwipeStart.y;
    imageSwipeStart = null;
    if (deltaY > 90 && deltaY > Math.abs(deltaX) * 1.25) imageViewer.close();
  }, { passive: true });
  imageViewer.addEventListener('touchcancel', () => { imageSwipeStart = null; }, { passive: true });

  function normalizePatternId(id) {
    return /^primary-colors-(yellow|green|red|blue)$/.test(String(id || '')) ? 'primary-colors' : id;
  }
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        pieces: Array.isArray(saved.pieces) ? saved.pieces.map(piece => ({ ...piece, patternId: normalizePatternId(piece.patternId) })) : [],
        wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : []
      };
    } catch { return { pieces: [], wishlist: [] }; }
  }
  function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function piecesFor(id) { return state.pieces.filter(piece => piece.patternId === id); }
  function isOwned(id) { return piecesFor(id).length > 0; }
  function objectIdsFor(patternId) { return CATALOG_GALLERIES.patterns[patternId] || []; }
  function isObjectOwned(objectId) { return state.pieces.some(piece => String(piece.objectId) === String(objectId)); }
  function isObjectWishlisted(objectId) { return state.wishlist.some(id => String(id) === String(objectId)); }
  function objectImageUrl(image) { return image.startsWith('https://') || image.startsWith('http://') ? image : `https://pyrex.cmog.org/sites/pyrex.cmog.org/files/styles/medium/public/cmog_objects/${image}`; }
  function countWishlistedObjects() {
    const allObjectIds = new Set(Object.values(CATALOG_GALLERIES.patterns).flat().map(String));
    return state.wishlist.filter(id => allObjectIds.has(String(id))).length;
  }
  function showToast(message) {
    const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function updateStats() {
    $('#stat-pieces').textContent = state.pieces.length;
    $('#stat-wishlist').textContent = countWishlistedObjects();
    document.querySelectorAll('[data-summary-filter]').forEach(button => {
      button.setAttribute('aria-pressed', String(activeView === button.dataset.summaryFilter));
    });
  }

  function normalizeTag(tag) {
    const normalized = String(tag || '').trim().toLowerCase();
    return normalized === 'flower' ? 'flowers' : normalized;
  }

  function updateTagFilters() {
    const counts = new Map();
    CATALOG.forEach(pattern => pattern.tags.forEach(tag => {
      const normalized = normalizeTag(tag);
      counts.set(normalized, (counts.get(normalized) || 0) + 1);
    }));
    const popular = [...counts].filter(([, count]) => count > 2).sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 11).map(([tag]) => tag);
    $('#tag-filters').innerHTML = popular.map(tag => {
      const selected = activeTag === tag;
      return `<button type="button" class="tag-chip ${selected ? 'active' : ''}" data-tag="${escapeHtml(tag)}" aria-pressed="${selected}" title="${selected ? 'Tap again to clear this color filter' : `Filter by ${escapeHtml(tag)}`}">${escapeHtml(tag)}</button>`;
    }).join('');
    $('#tag-filters').querySelectorAll('[data-tag]').forEach(button => button.addEventListener('click', () => {
      const selectedTag = button.dataset.tag;
      activeTag = activeTag === selectedTag ? '' : selectedTag;
      updateTagFilters();
      render();
    }));
  }

  function updatePatternJump() {
    const select = $('#pattern-jump');
    const options = CATALOG.slice().sort((a,b) => a.name.localeCompare(b.name)).map(pattern => `<option value="${escapeHtml(pattern.id)}">${escapeHtml(pattern.name)}</option>`).join('');
    select.innerHTML = '<option value="">Choose a pattern</option>' + options;
  }

  function visiblePatterns() {
    const query = $('#search-input').value.trim().toLowerCase();
    const filter = activeView;
    let list = CATALOG.filter(pattern => {
      const patternPieces = piecesFor(pattern.id);
      const objectNames = (CATALOG_GALLERIES.patterns[pattern.id] || []).map(id => CATALOG_OBJECT_NAMES[id] || "");
      const searchable = [pattern.name, pattern.years, ...pattern.tags, ...objectNames, ...patternPieces.flatMap(piece => [piece.name, piece.type, piece.notes])].join(" ").toLowerCase();
      if (query && !searchable.includes(query)) return false;
      if (activeTag && !pattern.tags.some(tag => normalizeTag(tag) === activeTag)) return false;
      if (filter === 'owned' && !patternPieces.length) return false;
      if (filter === 'wishlist' && !objectIdsFor(pattern.id).some(id => isObjectWishlisted(id))) return false;
      if (filter === 'unowned' && patternPieces.length) return false;
      return true;
    });
    list.sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }

  function render() {
    updateStats();
    const list = visiblePatterns();
    $("#results-count").textContent = `${list.length} pattern${list.length === 1 ? "" : "s"}`;
    $("#empty-state").hidden = list.length !== 0;
    grid.innerHTML = list.map(pattern => {
      const pieces = piecesFor(pattern.id);
      const listedPieceCount = (CATALOG_GALLERIES.patterns[pattern.id] || []).filter(id => CATALOG_GALLERIES.objects[id]).length;
      const pieceCountLabel = listedPieceCount === 0 ? "No pieces listed" : `${listedPieceCount} ${listedPieceCount === 1 ? "piece" : "pieces"} listed`;
      const years = pattern.years || "Date not listed";
      const images = pattern.images || [pattern.image];
      return `<article class="pattern-card" data-pattern="${escapeHtml(pattern.id)}">
        <div class="card-image"><img loading="lazy" src="${escapeHtml(images[0])}" alt="${escapeHtml(pattern.name)} reference image">
          ${pieces.length ? `<span class="collection-pill">In collection · ${pieces.length}</span>` : ""}
        </div><div class="card-body card-expand-area" data-card-toggle role="button" tabindex="0" aria-expanded="false" aria-label="Expand ${escapeHtml(pattern.name)} card"><h3 class="card-name">${escapeHtml(pattern.name)}</h3><div class="card-piece-count">${pieceCountLabel}</div></div>
        <div class="card-actions"><span class="pattern-date card-expand-area" data-card-toggle role="button" tabindex="0" aria-expanded="false" aria-label="Expand ${escapeHtml(pattern.name)} card">${escapeHtml(years)}</span><button type="button" class="detail-button" data-details="${escapeHtml(pattern.id)}">View pattern pieces</button></div>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-details]").forEach(button => button.addEventListener("click", () => openPatternDetails(button.dataset.details)));
    prepareImageZoomTargets(grid);
  }
  function expandedCardName(card) {
    return card.querySelector(".card-name, .object-gallery-label")?.textContent.trim() || "Collection";
  }
  function setCardExpanded(card, expanded) {
    document.querySelectorAll(".pattern-card.is-expanded, .object-gallery-card.is-expanded").forEach(openCard => {
      if (openCard !== card) {
        openCard.classList.remove("is-expanded");
        openCard.querySelectorAll("[data-card-toggle]").forEach(target => {
          target.setAttribute("aria-expanded", "false");
          target.setAttribute("aria-label", `Expand ${expandedCardName(openCard)} card`);
        });
      }
    });
    card.classList.toggle("is-expanded", expanded);
    document.body.classList.toggle("has-expanded-card", expanded);
    card.querySelectorAll("[data-card-toggle]").forEach(target => {
      target.setAttribute("aria-expanded", String(expanded));
      target.setAttribute("aria-label", `${expanded ? "Return" : "Expand"} ${expandedCardName(card)} card`);
    });
  }
  // Delegate card interactions so they keep working after the gallery is rebuilt.
  document.addEventListener("click", event => {
    const toggleArea = event.target.closest?.("[data-card-toggle]");
    if (toggleArea) {
      const card = toggleArea.closest(".pattern-card, .object-gallery-card");
      if (card) {
        event.preventDefault();
        setCardExpanded(card, !card.classList.contains("is-expanded"));
        return;
      }
    }
    const objectCard = event.target.closest?.(".object-gallery-card");
    if (!objectCard) return;
    if (event.target.closest("button, a, input, select, textarea, img")) return;
    setCardExpanded(objectCard, !objectCard.classList.contains("is-expanded"));
  }, true);
  document.addEventListener("keydown", event => {
    const toggleArea = event.target.closest?.("[data-card-toggle]");
    if (!toggleArea || (event.key !== "Enter" && event.key !== " ")) return;
    const card = toggleArea.closest(".pattern-card, .object-gallery-card");
    if (!card) return;
    event.preventDefault();
    setCardExpanded(card, !card.classList.contains("is-expanded"));
  }, true);

  function familyName(name) {
    return name.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  }

  function openPatternDetails(patternId) {
    const pattern = CATALOG.find(item => item.id === patternId);
    const record = CATALOG_DETAILS[patternId] || (patternId === 'primary-colors' ? { ...CATALOG_DETAILS['primary-colors-yellow'], accession: '' } : {});
    if (!pattern) return;
    const family = familyName(pattern.name).toLowerCase();
    const related = CATALOG.filter(item => item.id !== patternId && familyName(item.name).toLowerCase() === family);
    const images = [...new Set(pattern.images || [pattern.image])].filter(Boolean);
    const years = record.manufacturedDates || pattern.years || 'Date not listed';
    const facts = (record.facts || '').split('\n').filter(Boolean);
    const paragraphs = (record.description || '').split('\n').filter(Boolean);
    const tags = [...new Set([...(record.tags || '').split(',').map(tag => tag.trim()), ...pattern.tags])].filter(Boolean);
    const galleryIds = CATALOG_GALLERIES.patterns[pattern.id] || [];
    const allMuseumObjects = galleryIds.map(id => ({ id, name: CATALOG_OBJECT_NAMES[id] || 'Pyrex piece', image: CATALOG_GALLERIES.objects[id] })).filter(item => item.image);
    const itemFilter = activeView;
    const museumObjects = allMuseumObjects.filter(item => {
      if (itemFilter === 'owned') return isObjectOwned(item.id);
      if (itemFilter === 'wishlist') return isObjectWishlisted(item.id);
      return true;
    });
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
        </div>
      </div>
      <section class="record-section object-gallery-section">
        <div class="gallery-section-head"><div><p class="eyebrow">Corning Museum of Glass</p><h3>Pattern pieces</h3></div><span class="gallery-count">${museumObjects.length} ${museumObjects.length === 1 ? 'piece' : 'pieces'}</span></div>
        ${museumObjects.length ? `<div class="object-gallery-grid">${museumObjects.map(item => {
          const ownedPiece = state.pieces.find(piece => piece.objectId === item.id);
          const museumDetailsUrl = CATALOG_GALLERIES.links?.[item.id] || `https://glasscollection.cmog.org/objects/${encodeURIComponent(item.id)}`;
          return `<article class="object-gallery-card">
            <img src="${escapeHtml(objectImageUrl(item.image))}" alt="${escapeHtml(item.name)}" loading="lazy">
            <button type="button" class="piece-wishlist-button ${isObjectWishlisted(item.id) ? "active" : ""}" data-wish-object="${escapeHtml(item.id)}" aria-label="${isObjectWishlisted(item.id) ? "Remove from" : "Add to"} wish list" aria-pressed="${isObjectWishlisted(item.id)}">${isObjectWishlisted(item.id) ? "♥" : "♡"}</button>
            <span class="object-gallery-label card-expand-area" data-card-toggle role="button" tabindex="0" aria-expanded="false" aria-label="Expand ${escapeHtml(item.name)} card">${escapeHtml(item.name)}</span>
            ${(ownedPiece || isObjectWishlisted(item.id)) ? `<div class="piece-state-labels" aria-label="Piece status">${ownedPiece ? '<span class="piece-state-label">In collection</span>' : ''}${isObjectWishlisted(item.id) ? '<span class="piece-state-label wish-state">On wish list</span>' : ''}</div>` : ''}
            <div class="object-card-actions">
              <button type="button" class="object-collect-button ${ownedPiece ? "is-owned" : ""}" data-collect-object="${escapeHtml(item.id)}" aria-pressed="${Boolean(ownedPiece)}" aria-label="${ownedPiece ? "Edit collection entry for" : "Add to collection"}: ${escapeHtml(item.name)}">${ownedPiece ? "Edit collection entry" : "Add to collection"}</button>
              <a class="museum-details-button" href="${escapeHtml(museumDetailsUrl)}" target="_blank" rel="noopener">Museum details ↗</a>
            </div></article>`;
        }).join("")}</div>` : allMuseumObjects.length ? '<p class="gallery-empty">No pieces match this view.</p>' : '<p class="gallery-empty">No collection object images are listed for this pattern yet.</p>'}
        <p class="gallery-credit">Images and object records from the <a href="https://pyrex.cmog.org/pattern-library" target="_blank" rel="noopener">Corning Museum of Glass Pyrex Pattern Library</a>.</p>
      </section>
      ${related.length ? `<section class="record-section"><h3>Other colors and variations</h3><div class="variation-list">${related.map(item => `<button type="button" data-related-pattern="${escapeHtml(item.id)}"><img src="${escapeHtml((item.images || [item.image])[0])}" alt="" loading="lazy"><span>${escapeHtml(item.name)}</span></button>`).join('')}</div></section>` : ''}
      ${facts.length ? `<section class="record-section"><h3>Interesting facts</h3><ul class="record-facts">${facts.map(fact => `<li>${escapeHtml(fact)}</li>`).join('')}</ul></section>` : ''}
      ${paragraphs.length ? `<section class="record-section"><h3>About this pattern</h3><div class="record-copy">${paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div></section>` : ''}
      <section class="record-section record-tags"><h3>Tags</h3><div>${tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div></section>
    `;
    prepareImageZoomTargets($('#pattern-details-content'));
    $('#close-pattern-dialog').addEventListener('click', () => detailsDialog.close());
    $("#pattern-details-content").querySelectorAll("[data-collect-object]").forEach(button => button.addEventListener("click", event => {
      const objectId = event.currentTarget.dataset.collectObject;
      const item = museumObjects.find(object => object.id === objectId);
      if (item) openDialog(pattern.id, item);
    }));
    $("#pattern-details-content").querySelectorAll("[data-wish-object]").forEach(button => button.addEventListener("click", event => toggleWish(event.currentTarget.dataset.wishObject, event.currentTarget, pattern.id)));
    $('#pattern-details-content').querySelectorAll('[data-related-pattern]').forEach(button => button.addEventListener('click', () => openPatternDetails(button.dataset.relatedPattern)));
    detailsDialog.showModal();
  }

  function toggleWish(id, button, patternId) {
    const index = state.wishlist.findIndex(item => String(item) === String(id));
    if (index >= 0) state.wishlist.splice(index, 1); else state.wishlist.push(String(id));
    if (button) {
      const active = index < 0;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
      button.setAttribute('aria-label', active ? 'Remove from wish list' : 'Add to wish list');
      button.textContent = active ? '♥' : '♡';
    }
    const refreshDetails = detailsDialog.open && patternId;
    if (refreshDetails) detailsDialog.close();
    saveState(); render(); showToast(index >= 0 ? 'Removed from wish list' : 'Added to wish list');
    if (refreshDetails) openPatternDetails(patternId);
  }

  function resetForm() {
    $("#piece-form").reset();
    $("#piece-id").value = "";
    $("#piece-pattern-id").value = "";
    $("#piece-object-id").value = "";
    $("#piece-name").value = "";
    $("#delete-piece").hidden = true;
    $("#save-piece-button").textContent = "Add piece";
  }

  function openDialog(patternId, museumObject) {
    resetForm();
    const pattern = CATALOG.find(item => item.id === patternId);
    if (!pattern || !museumObject) return;
    const existing = state.pieces.find(piece => piece.objectId === museumObject.id);
    $("#dialog-title").textContent = existing ? "Collection details" : "Add a piece";
    $("#dialog-pattern").textContent = museumObject.name;
    $("#piece-pattern-id").value = patternId;
    $("#piece-object-id").value = museumObject.id;
    $("#piece-name").value = museumObject.name;
    if (existing) {
      $("#piece-id").value = existing.id;
      $("#piece-date").value = existing.date || "";
      $("#piece-condition").value = existing.condition || "";
      $("#piece-complete").value = existing.complete || "";
      $("#piece-notes").value = existing.notes || "";
      $("#delete-piece").hidden = false;
      $("#save-piece-button").textContent = "Save changes";
    }
    dialog.showModal();
  }
  $("#piece-form").addEventListener("submit", event => {
    event.preventDefault();
    const objectId = $("#piece-object-id").value;
    const existingIndex = state.pieces.findIndex(piece => piece.objectId === objectId);
    const oldPiece = existingIndex >= 0 ? state.pieces[existingIndex] : null;
    const piece = {
      id: oldPiece?.id || `cmog-${objectId}`, objectId, patternId: $("#piece-pattern-id").value, name: $("#piece-name").value,
      condition: $("#piece-condition").value, date: $("#piece-date").value, complete: $("#piece-complete").value, notes: $("#piece-notes").value.trim()
    };
    if (existingIndex >= 0) state.pieces[existingIndex] = { ...oldPiece, ...piece };
    else state.pieces.push(piece);
    saveState(); dialog.close(); render(); showToast(oldPiece ? "Collection details saved" : "Piece added to the collection");
  });
  $('#delete-piece').addEventListener('click', () => {
    const id = $('#piece-id').value; const index = state.pieces.findIndex(piece => piece.id === id);
    if (index >= 0) { state.pieces.splice(index, 1); saveState(); dialog.close(); render(); showToast('Piece removed from collection'); }
  });
  $('#close-dialog').addEventListener('click', () => dialog.close()); $('#cancel-dialog').addEventListener('click', () => dialog.close());
  document.querySelectorAll('[data-summary-filter]').forEach(button => button.addEventListener('click', () => {
    activeView = activeView === button.dataset.summaryFilter ? 'all' : button.dataset.summaryFilter;
    render();
    $('.catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  $('#pattern-jump').addEventListener('change', event => {
    const patternId = event.currentTarget.value;
    event.currentTarget.value = '';
    if (patternId) openPatternDetails(patternId);
  });
  $('#search-input').addEventListener('input', render);
  $('#clear-filters').addEventListener('click', () => { $('#search-input').value = ''; activeView = 'all'; activeTag = ''; updateTagFilters(); render(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const expanded = document.querySelector('.pattern-card.is-expanded, .object-gallery-card.is-expanded');
      if (expanded) setCardExpanded(expanded, false);
    }
    if (event.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) { event.preventDefault(); $('#search-input').focus(); }
  });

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
      state.pieces.splice(0, state.pieces.length, ...data.pieces.map(piece => ({ ...piece, patternId: normalizePatternId(piece.patternId) })).filter(piece => CATALOG.some(pattern => pattern.id === piece.patternId)));
      state.wishlist.splice(0, state.wishlist.length, ...data.wishlist.filter(id => CATALOG.some(pattern => pattern.id === id)));
      saveState(); render(); showToast('Backup imported');
    } catch { showToast('Could not read that backup file'); }
    event.target.value = '';
  });

  updatePatternJump(); updateTagFilters(); render();
})();

