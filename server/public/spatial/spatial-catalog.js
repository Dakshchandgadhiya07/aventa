/**
 * AVENTA SPATIAL CATALOG & INTERACTIVE CONTROLS
 */

(function () {
  let allProducts = [];
  let allCollections = [];
  let selectedCollection = 'all';
  let selectedCategory = 'all';
  let selectedFinish = '';
  let searchQuery = '';

  const categoryKeywords = {
    'towel-hardware': ['towel rack', 'towel rod', 'folding towel rack', 'multi rod'],
    'glass-shelves': ['glass shelf', 'glass corner'],
    'soap-dispensers': ['soap dish', 'liquid dispenser', 'liquid soap'],
    'toothbrush-holders': ['tooth brush', 'toothbrush'],
    'robe-hooks': ['robe hook', 'khuti', 'napkin ring', 'napkin stand'],
    'commercial-hygiene': ['grab bar', 'toilet paper', 'toilet brush']
  };

  // Fetch data from backend
  async function initCatalog() {
    try {
      const [pRes, cRes] = await Promise.all([
        fetch('/api/products').then(r => r.json()),
        fetch('/api/collections').then(r => r.json())
      ]);
      allProducts = pRes.data || [];
      allCollections = cRes.data || [];
    } catch (e) {
      console.warn('API error, using local fallback:', e);
    }

    renderProducts();
    setupListeners();
  }

  function renderProducts() {
    const grid = document.getElementById('spatial-products-grid');
    if (!grid) return;

    const filtered = allProducts.filter(p => {
      // Collection filter
      if (selectedCollection !== 'all' && p.collectionId !== selectedCollection) return false;

      // Category filter
      if (selectedCategory !== 'all') {
        const kws = categoryKeywords[selectedCategory] || [];
        const match = kws.some(kw => p.name.toLowerCase().includes(kw));
        if (!match) return false;
      }

      // Finish filter
      if (selectedFinish) {
        const hasF = (p.variants || []).some(v => 
          (v.finishCode || '').toLowerCase() === selectedFinish.toLowerCase() ||
          (v.finishName || '').toLowerCase().includes(selectedFinish.toLowerCase())
        );
        if (!hasF) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const nMatch = p.name.toLowerCase().includes(q);
        const cMatch = (p.baseCode || '').toLowerCase().includes(q);
        const colMatch = (p.collectionName || '').toLowerCase().includes(q);
        if (!nMatch && !cMatch && !colMatch) return false;
      }

      return true;
    });

    const countElem = document.getElementById('catalog-results-count');
    if (countElem) {
      countElem.innerText = `Showing ${filtered.length} Models`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--surface); border-radius: 20px; border: 1px solid var(--border);">
          <h3>No matching models found</h3>
          <p style="color: var(--muted); margin-top: 8px;">Try clearing your search filter or selecting "All Collections".</p>
          <button class="btn sm" style="margin-top: 16px;" onclick="window.clearSpatialFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const activeVariant = (p.variants && p.variants[0]) || {
        finishName: 'Standard',
        code: p.baseCode,
        image: p.defaultImage
      };

      const waMsg = `Hello Aventa, I’d like to enquire about the price and availability of ${p.collectionName} ${p.name} (${activeVariant.code}), ${activeVariant.finishName}.`;
      const waLink = `https://wa.me/919737247396?text=${encodeURIComponent(waMsg)}`;

      return `
        <article class="product-card-3d" data-product-id="${p.id}">
          <div class="product-pedestal" onclick="window.openSpatialModal('${p.id}')">
            <img src="${activeVariant.image || p.defaultImage}" alt="${p.name}" loading="lazy" id="prod-img-${p.id}" />
            <div style="position: absolute; top: 12px; right: 12px; background: rgba(28,29,34,0.8); backdrop-filter: blur(8px); padding: 4px 10px; border-radius: 999px; font-size: 11px; border: 1px solid var(--border); color: var(--brass);">
              3D Details
            </div>
          </div>
          <div class="card-body-3d">
            <h3 class="card-title-3d" onclick="window.openSpatialModal('${p.id}')">${p.name}</h3>
            <span class="card-code-3d">${p.collectionName} · ${activeVariant.code}</span>
            
            <div class="price-on-enquiry-badge">
              <small>Price:</small>
              <span>On Enquiry</span>
            </div>

            <!-- Finish Swatches -->
            <div class="swatches-row-3d">
              ${(p.variants || []).map((v, idx) => `
                <button 
                  type="button" 
                  class="swatch-dot ${idx === 0 ? 'active' : ''}" 
                  style="background-color: ${v.finishColor || '#d5d8dc'}" 
                  title="${v.finishName}"
                  onclick="window.switchCardVariant('${p.id}', ${idx}, this)"
                ></button>
              `).join('')}
            </div>

            <a class="btn" style="width: 100%; margin-top: auto;" href="${waLink}" target="_blank">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
              <span>Enquire Price on WhatsApp</span>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  // Variant switcher per card
  window.switchCardVariant = function(prodId, variantIdx, dotElem) {
    const product = allProducts.find(p => p.id === prodId);
    if (!product || !product.variants[variantIdx]) return;

    const v = product.variants[variantIdx];
    const card = document.querySelector(`[data-product-id="${prodId}"]`);
    if (!card) return;

    // Update active swatch
    card.querySelectorAll('.swatch-dot').forEach(d => d.classList.remove('active'));
    if (dotElem) dotElem.classList.add('active');

    // Update image
    const img = document.getElementById(`prod-img-${prodId}`);
    if (img && v.image) img.src = v.image;

    // Update code & WhatsApp link
    const codeSpan = card.querySelector('.card-code-3d');
    if (codeSpan) codeSpan.innerText = `${product.collectionName} · ${v.code}`;

    const waBtn = card.querySelector('a.btn');
    if (waBtn) {
      const waMsg = `Hello Aventa, I’d like to enquire about the price and availability of ${product.collectionName} ${product.name} (${v.code}), ${v.finishName}.`;
      waBtn.href = `https://wa.me/919737247396?text=${encodeURIComponent(waMsg)}`;
    }
  };

  // Open Product Modal
  window.openSpatialModal = function(prodId) {
    const p = allProducts.find(item => item.id === prodId);
    if (!p) return;

    const modal = document.getElementById('spatial-product-modal');
    const content = document.getElementById('spatial-modal-body');
    if (!modal || !content) return;

    const firstVar = (p.variants && p.variants[0]) || { code: p.baseCode, finishName: 'Standard', image: p.defaultImage };
    const waMsg = `Hello Aventa, I’m interested in ${p.collectionName} ${p.name} (${firstVar.code}), Finish: ${firstVar.finishName}. Please share pricing and availability.`;
    const waLink = `https://wa.me/919737247396?text=${encodeURIComponent(waMsg)}`;

    content.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: center;">
        <div style="background: radial-gradient(circle at center, #35373f 0%, #151619 85%); border-radius: 18px; padding: 24px; border: 1px solid var(--border);">
          <img src="${firstVar.image || p.defaultImage}" alt="${p.name}" style="width: 100%; height: auto; object-fit: contain; filter: drop-shadow(0 20px 30px rgba(0,0,0,0.7));" />
        </div>
        <div>
          <span class="eyebrow">${p.collectionName} Collection</span>
          <h2 style="font-size: 32px; margin-bottom: 8px;">${p.name}</h2>
          <p style="font-family: monospace; color: var(--brass); margin-bottom: 16px;">CODE: ${firstVar.code}</p>
          
          <div style="margin-bottom: 20px; padding: 16px; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid var(--border);">
            <div style="font-size: 11px; text-transform: uppercase; color: var(--brass); letter-spacing: 0.1em; font-weight: 600;">Pricing & Availability</div>
            <div style="font-size: 24px; font-weight: 700; color: #fff; margin: 4px 0;">Price on Enquiry</div>
            <small style="color: var(--muted);">Direct factory pricing and wholesale terms shared on WhatsApp.</small>
          </div>

          <div style="display: grid; gap: 8px; font-size: 13px; margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 6px;">
              <span style="color: var(--muted);">Material Grade:</span>
              <span>${p.material || 'SS 304 Grade'}</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 6px;">
              <span style="color: var(--muted);">Origin:</span>
              <span>Rajkot, Gujarat - 360 002</span>
            </div>
          </div>

          <a class="btn" style="width: 100%; font-size: 14px;" href="${waLink}" target="_blank">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
            <span>Enquire on WhatsApp Now</span>
          </a>
        </div>
      </div>
    `;

    modal.classList.add('active');
  };

  window.closeSpatialModal = function() {
    const modal = document.getElementById('spatial-product-modal');
    if (modal) modal.classList.remove('active');
  };

  window.clearSpatialFilters = function() {
    selectedCollection = 'all';
    selectedCategory = 'all';
    selectedFinish = '';
    searchQuery = '';

    const searchInput = document.getElementById('spatial-search-input');
    if (searchInput) searchInput.value = '';

    const finishSelect = document.getElementById('spatial-finish-select');
    if (finishSelect) finishSelect.value = '';

    document.querySelectorAll('.col-tab-pill').forEach(b => b.classList.remove('active'));
    const allColBtn = document.querySelector('[data-col-id="all"]');
    if (allColBtn) allColBtn.classList.add('active');

    renderProducts();
  };

  function setupListeners() {
    // Search input
    const searchInput = document.getElementById('spatial-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
      });
    }

    // Finish select
    const finishSelect = document.getElementById('spatial-finish-select');
    if (finishSelect) {
      finishSelect.addEventListener('change', (e) => {
        selectedFinish = e.target.value;
        renderProducts();
      });
    }

    // Category cards click to filter
    document.querySelectorAll('[data-cat-trigger]').forEach(elem => {
      elem.addEventListener('click', () => {
        const catId = elem.getAttribute('data-cat-trigger');
        selectedCategory = catId;
        selectedCollection = 'all';
        renderProducts();

        const catalogSection = document.getElementById('catalog');
        if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Collection tab pills
    document.querySelectorAll('.col-tab-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.col-tab-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedCollection = btn.getAttribute('data-col-id');
        renderProducts();
      });
    });
  }

  // Close modal on click outside
  window.addEventListener('click', (e) => {
    const modal = document.getElementById('spatial-product-modal');
    if (e.target === modal) window.closeSpatialModal();
  });

  // Init
  initCatalog();
})();
