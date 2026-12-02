/**
 * AVENTA ENTERPRISE · WHITE ARCHITECTURAL LUXURY APP
 * Dynamic application logic engineered for maximum product visual contrast
 */

// Categories definition matching original website
const productCategories = [
  {
    id: 'towel-hardware',
    name: 'Towel Racks & Multi-Bars',
    hindiName: 'तौलिया स्टैंड',
    subtitle: 'Folding Racks · Multi-Rods · Curved Rails',
    material: 'SS 304 Grade',
    description: 'Heavy 24” folding racks, multi-rods, and curved towel bars crafted for luxury master baths and hotels.',
    image: '/images/products/r_TOWEL_RACK_EDIT.webp',
    keywords: ['towel rack', 'towel rod', 'folding towel rack', 'multi rod'],
    finishes: ['PVD Rose Gold', 'PVD Brush Gold', 'Jet Black', 'Mirror Chrome'],
    tag: 'Flagship Range'
  },
  {
    id: 'glass-shelves',
    name: 'Glass Shelves & Corner Racks',
    hindiName: 'कांच की शेल्फ',
    subtitle: '8mm Toughened Beveled Glass',
    material: 'Tempered Glass & SS 304',
    description: '8mm heavy beveled toughened glass with stainless steel safety guard rails and solid brass wall brackets.',
    image: '/images/products/comm_GLASS_CORNER_VZ_01_GLASS_CORNER_8MM_BLACK.webp',
    keywords: ['glass shelf', 'glass corner'],
    finishes: ['Jet Black', 'Mirror Chrome', 'PVD Gold'],
    tag: 'Architectural'
  },
  {
    id: 'soap-dispensers',
    name: 'Soap Dishes & Dispensers',
    hindiName: 'साबुन दानी एवं डिस्पेंसर',
    subtitle: 'Single · Double · Frosted Glass',
    material: 'SS 304 & Brass Pumps',
    description: 'Single, double, and frosted glass soap dishes with leak-proof heavy brass liquid soap pump dispensers.',
    image: '/images/products/r_LIQUID_DISPENSER_EDIT.webp',
    keywords: ['soap dish', 'liquid dispenser', 'liquid soap'],
    finishes: ['PVD Brush Gold', 'PVD Rose Gold', 'Jet Black', 'Chrome'],
    tag: 'Best Seller'
  },
  {
    id: 'toothbrush-holders',
    name: 'Toothbrush & Tumbler Holders',
    hindiName: 'टूथब्रश होल्डर',
    subtitle: 'Single & Combination Wall Units',
    material: 'SS 304 & Frosted Glass',
    description: 'Single and dual cup combination wall-mounted fixtures with anti-rattle silicone dampeners.',
    image: '/images/products/r_GLASS_TOOTH_BRUSH_HOLDER_EDIT.webp',
    keywords: ['tooth brush', 'toothbrush'],
    finishes: ['Mirror Chrome', 'Rose Gold', 'Jet Black'],
    tag: 'Essential'
  },
  {
    id: 'robe-hooks',
    name: 'Robe Hooks & 4-in-1 Khuti',
    hindiName: 'हुक एवं खूंटी',
    subtitle: 'Square Hooks · Strips · Napkin Rings',
    material: 'Solid Brass & SS 304',
    description: 'Architectural square khuti, napkin stands, rings, and heavy 4-in-1 multipurpose strip hardware.',
    image: '/images/products/comm_MULTI_COLLECTION_VZ_5409_4_IN_1_KHOOTI_EDIT.webp',
    keywords: ['robe hook', 'khuti', 'napkin ring', 'napkin stand'],
    finishes: ['PVD Gold', 'Jet Black', 'Mirror Chrome'],
    tag: 'Heavy Duty'
  },
  {
    id: 'commercial-hygiene',
    name: 'Commercial & Safety Fixtures',
    hindiName: 'कमर्शियल ग्रैब बार',
    subtitle: '18” Safety Grab Bars · Hygiene Sets',
    material: 'Heavy Anti-Slip SS 304',
    description: '18” Safety grab bars, toilet paper dispensers, and stainless sanitary brush sets for homes & hospitality.',
    image: '/images/products/comm_MULTI_COLLECTION_VZ_5408_GRAB_BAR_REVISE_EDIT.webp',
    keywords: ['grab bar', 'toilet paper', 'toilet brush'],
    finishes: ['Anti-Slip Texture', 'Jet Black', 'Chrome'],
    tag: 'Hospitality Grade'
  }
];

// Hero Slides
const heroSlides = [
  {
    image: '/images/hero/hero-slide-1.webp',
    title: 'Rachnam Collection',
    finish: 'PVD Rose Gold · SS 304 Towel Rack',
    alt: 'Aventa Rachnam Towel Rack in PVD Rose Gold mounted on luxury wooden slat wall',
    collectionId: 'rachnam'
  },
  {
    image: '/images/hero/hero-slide-2.webp',
    title: 'Architectural Series',
    finish: 'PVD Gold · 8mm Toughened Glass Corner',
    alt: 'Aventa 8mm Beveled Toughened Glass Corner Shelf in PVD Gold',
    collectionId: 'commercial'
  },
  {
    image: '/images/hero/hero-slide-3.webp',
    title: 'Commercial Deluxe',
    finish: 'Jet Black · Double SS Folding Rack',
    alt: 'Aventa Commercial Double Deluxe Folding Towel Rack in Jet Black',
    collectionId: 'commercial'
  },
  {
    image: '/images/hero/hero-slide-4.webp',
    title: 'Luxury Glass Shelves',
    finish: 'PVD Rose Gold · 8mm Tempered Glass Shelf',
    alt: 'Aventa 8mm Tempered Glass Shelf in PVD Rose Gold with Stainless Railing',
    collectionId: 'commercial'
  },
  {
    image: '/images/hero/hero-slide-5.webp',
    title: 'Divyam Collection',
    finish: 'Mirror Chrome · Ergonomic Curved Towel Rack',
    alt: 'Aventa Divyam Ergonomic Curved Towel Rack in Mirror Chrome',
    collectionId: 'divyam'
  }
];

// Image URL resolution helper (supports web server, local network, and file:// protocol)
function resolveImgUrl(url) {
  if (!url) return '';
  if (window.location.protocol === 'file:') {
    return url.startsWith('/') ? '..' + url : url;
  }
  return url;
}

// App State (Pre-populated from bundled white-data.js)
const state = {
  collections: (typeof window !== 'undefined' && window.AVENTA_COLLECTIONS && window.AVENTA_COLLECTIONS.length) 
    ? window.AVENTA_COLLECTIONS 
    : [],
  products: (typeof window !== 'undefined' && window.AVENTA_PRODUCTS && window.AVENTA_PRODUCTS.length) 
    ? window.AVENTA_PRODUCTS 
    : [],
  selectedCollectionId: 'rachnam',
  selectedCategoryId: 'all',
  selectedFinishFilter: '',
  searchQuery: '',
  activeModalProduct: null,
  activeModalVariant: null,
  currentSlide: 0,
  isSlidePaused: false,
  slideTimer: null
};

// Main Initialization
document.addEventListener('DOMContentLoaded', async () => {
  // Check if bundled data is already present
  if ((!state.products || state.products.length === 0) && window.AVENTA_PRODUCTS) {
    state.products = window.AVENTA_PRODUCTS;
  }
  if ((!state.collections || state.collections.length === 0) && window.AVENTA_COLLECTIONS) {
    state.collections = window.AVENTA_COLLECTIONS;
  }

  initHeroCarousel();
  await loadData();
  renderCollections();
  renderCategoryShowcase();
  renderCatalogTabs();
  renderProducts();
  setupEventListeners();
});

// Load Products & Collections from API with fallback
async function loadData() {
  try {
    const [colsRes, prodsRes] = await Promise.all([
      fetch('/api/collections'),
      fetch('/api/products')
    ]);
    if (colsRes.ok && prodsRes.ok) {
      const cols = await colsRes.json();
      const prods = await prodsRes.json();
      if (Array.isArray(cols) && cols.length > 0) state.collections = cols;
      if (Array.isArray(prods) && prods.length > 0) state.products = prods;
    }
  } catch (err) {
    console.warn('API fetch background sync skipped:', err);
  }

  // Fallback if empty
  if (!state.products || state.products.length === 0) {
    if (window.AVENTA_PRODUCTS && window.AVENTA_PRODUCTS.length > 0) {
      state.products = window.AVENTA_PRODUCTS;
    }
  }
  if (!state.collections || state.collections.length === 0) {
    if (window.AVENTA_COLLECTIONS && window.AVENTA_COLLECTIONS.length > 0) {
      state.collections = window.AVENTA_COLLECTIONS;
    }
  }
}

// Hero Carousel Logic (Continuous 3.5s auto-play with 3D tilt interaction)
function initHeroCarousel() {
  const stageFrame = document.getElementById('hero-stage-frame');
  const slideContainer = document.getElementById('carousel-slide-container');
  const dotsContainer = document.getElementById('carousel-dots');
  const tagTitle = document.getElementById('carousel-tag-title');
  const tagFinish = document.getElementById('carousel-tag-finish');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (!stageFrame || !slideContainer) return;

  // Render slides
  slideContainer.innerHTML = heroSlides.map((slide, i) => `
    <div class="carousel-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      <img src="${resolveImgUrl(slide.image)}" alt="${slide.alt}" loading="${i === 0 ? 'eager' : 'lazy'}">
    </div>
  `).join('');

  // Render dots
  dotsContainer.innerHTML = heroSlides.map((_, i) => `
    <button class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>
  `).join('');

  function updateSlide(index) {
    state.currentSlide = (index + heroSlides.length) % heroSlides.length;
    const slides = slideContainer.querySelectorAll('.carousel-slide');
    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    slides.forEach((sl, idx) => {
      sl.classList.toggle('active', idx === state.currentSlide);
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === state.currentSlide);
    });

    const activeSlide = heroSlides[state.currentSlide];
    if (tagTitle) tagTitle.textContent = activeSlide.title;
    if (tagFinish) tagFinish.textContent = activeSlide.finish;
  }

  function startAutoPlay() {
    stopAutoPlay();
    state.slideTimer = setInterval(() => {
      if (!state.isSlidePaused) {
        updateSlide(state.currentSlide + 1);
      }
    }, 3500);
  }

  function stopAutoPlay() {
    if (state.slideTimer) clearInterval(state.slideTimer);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateSlide(state.currentSlide - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateSlide(state.currentSlide + 1);
      startAutoPlay();
    });
  }

  dotsContainer.addEventListener('click', (e) => {
    const dot = e.target.closest('.carousel-dot');
    if (!dot) return;
    const idx = parseInt(dot.dataset.index, 10);
    updateSlide(idx);
    startAutoPlay();
  });

  // Hover pauses auto-play
  stageFrame.addEventListener('mouseenter', () => { state.isSlidePaused = true; });
  stageFrame.addEventListener('mouseleave', () => {
    state.isSlidePaused = false;
    stageFrame.style.transform = 'perspective(1000px) rotateY(-6deg) rotateX(3deg)';
  });

  // 3D Tilt Interaction
  stageFrame.addEventListener('mousemove', (e) => {
    const rect = stageFrame.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -12;
    const ry = ((x / rect.width) - 0.5) * 12;
    stageFrame.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  startAutoPlay();
}

// Render Collections Grid
function renderCollections() {
  const container = document.getElementById('collections-grid');
  if (!container) return;

  container.innerHTML = state.collections.map((col) => {
    const isSelected = state.selectedCollectionId === col.id;
    const finishes = col.finishes || [];
    return `
      <div 
        class="col-card ${isSelected ? 'active' : ''}" 
        data-collection-id="${col.id}"
      >
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <span class="dev-text" lang="hi">${col.hindiName || ''}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brass)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </div>
        <h3 style="margin-top: 10px;">${col.name}</h3>
        <small style="color: var(--muted); font-size: 13px;">${col.material}</small>
        
        <div style="display: flex; gap: 6px; margin-top: 14px; align-items: center;">
          ${finishes.slice(0, 4).map(f => `
            <span style="width: 14px; height: 14px; border-radius: 50%; background-color: ${f.color}; box-shadow: 0 0 0 1px rgba(0,0,0,0.15);" title="${f.name}"></span>
          `).join('')}
          ${finishes.length > 4 ? `
            <span style="font-size: 11px; color: var(--muted); font-weight: 600;">+${finishes.length - 4}</span>
          ` : ''}
        </div>

        <div class="col-tag">
          <span>${isSelected ? 'Currently Viewing' : 'View Collection'}</span>
        </div>
      </div>
    `;
  }).join('');

  // Add click handlers
  container.querySelectorAll('.col-card').forEach(card => {
    card.addEventListener('click', () => {
      const colId = card.dataset.collectionId;
      selectCollection(colId);
      scrollToSection('products');
    });
  });
}

// Render Category Showcase (Pedestals designed to make photos pop)
function renderCategoryShowcase() {
  const ribbonContainer = document.getElementById('category-ribbon');
  const matrixContainer = document.getElementById('category-matrix-grid');
  if (!ribbonContainer || !matrixContainer) return;

  // Ribbon Tabs
  ribbonContainer.innerHTML = `
    <button 
      type="button" 
      class="cat-pill-btn ${state.selectedCategoryId === 'all' ? 'active' : ''}"
      data-category-id="all"
    >
      <span>All Products</span>
      <span class="pill-count">${state.products.length || 73}</span>
    </button>
    ${productCategories.map(cat => {
      const count = state.products.filter(p => cat.keywords.some(kw => p.name.toLowerCase().includes(kw))).length;
      const isAct = state.selectedCategoryId === cat.id;
      return `
        <button 
          type="button" 
          class="cat-pill-btn ${isAct ? 'active' : ''}" 
          data-category-id="${cat.id}"
        >
          <span>${cat.name}</span>
          <span class="pill-count">${count || '·'}</span>
        </button>
      `;
    }).join('')}
  `;

  // Matrix Feature Cards
  matrixContainer.innerHTML = productCategories.map(cat => {
    const count = state.products.filter(p => cat.keywords.some(kw => p.name.toLowerCase().includes(kw))).length;
    return `
      <article class="category-feature-card" data-category-id="${cat.id}">
        <div class="cat-pedestal-box">
          <span class="cat-tag-pill">${cat.tag}</span>
          <span class="cat-mrp-pill">Price on Enquiry</span>
          <img 
            src="${resolveImgUrl(cat.image)}" 
            alt="${cat.name}" 
            class="cat-product-img" 
            loading="lazy"
            onerror="this.onerror=null; this.src='${resolveImgUrl('/images/products/r_TOWEL_RACK_EDIT.webp')}';"
          />
        </div>

        <div class="cat-card-body">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span class="cat-item-count">${count} Models Available</span>
            <span style="font-size: 13px; color: var(--brass); font-family: 'Tiro Devanagari Hindi', serif;">${cat.hindiName}</span>
          </div>

          <h3 class="cat-title">${cat.name}</h3>
          <div class="cat-material-badge">${cat.material} · ${cat.subtitle}</div>
          <p class="cat-description">${cat.description}</p>

          <div class="cat-action-bar">
            <span class="cat-action-text">Explore ${cat.name}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brass)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Click handlers
  ribbonContainer.querySelectorAll('.cat-pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const catId = btn.dataset.categoryId;
      selectCategory(catId);
      scrollToSection('products');
    });
  });

  matrixContainer.querySelectorAll('.category-feature-card').forEach(card => {
    card.addEventListener('click', () => {
      const catId = card.dataset.categoryId;
      selectCategory(catId);
      scrollToSection('products');
    });
  });
}

// Render Catalog Tabs
function renderCatalogTabs() {
  const tabsContainer = document.getElementById('catalog-tabs');
  if (!tabsContainer) return;

  tabsContainer.innerHTML = `
    ${state.collections.map(col => `
      <button 
        type="button" 
        class="tab-btn ${state.selectedCollectionId === col.id ? 'active' : ''}" 
        data-collection-id="${col.id}"
      >
        ${col.name}
      </button>
    `).join('')}
    <button 
      type="button" 
      class="tab-btn ${state.selectedCollectionId === 'all' ? 'active' : ''}" 
      data-collection-id="all"
    >
      All Products (${state.products.length})
    </button>
  `;

  tabsContainer.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectCollection(btn.dataset.collectionId);
    });
  });
}

// Render Products Grid (Pure white card with soft radial pedestal)
function renderProducts() {
  const gridContainer = document.getElementById('products-grid');
  const countBadge = document.getElementById('catalog-count-badge');
  const headerContainer = document.getElementById('catalog-dynamic-header');
  const activeCategoryBanner = document.getElementById('active-category-banner');

  if (!gridContainer) return;

  // Active category object
  const activeCatObj = productCategories.find(c => c.id === state.selectedCategoryId);

  // Active collection object
  const activeCol = state.collections.find(c => c.id === state.selectedCollectionId) || state.collections[0];

  // Update header
  if (headerContainer && activeCol) {
    if (state.selectedCollectionId === 'all') {
      headerContainer.innerHTML = `
        <p class="eyebrow">Aventa Comprehensive Portfolio</p>
        <h2>All Aventa Accessories</h2>
        <p class="sub" style="max-width: 680px;">
          Precision stainless steel and toughened glass fixtures across all designer collections. Pick a finish to see its code and enquire on WhatsApp.
        </p>
      `;
    } else {
      headerContainer.innerHTML = `
        <p class="eyebrow">
          <span lang="hi" class="dev-text" style="font-size: 15px;">${activeCol.hindiName || ''}</span> · ${activeCol.name}
        </p>
        <h2>${activeCol.name} collection</h2>
        <p class="sub" style="max-width: 680px;">
          ${activeCol.material} accessories in ${activeCol.finishes ? activeCol.finishes.length : 4} finishes. Pick a finish to see its code and enquire on WhatsApp.
        </p>
      `;
    }
  }

  // Active Category Banner
  if (activeCategoryBanner) {
    if (state.selectedCategoryId && state.selectedCategoryId !== 'all' && activeCatObj) {
      activeCategoryBanner.style.display = 'flex';
      activeCategoryBanner.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <strong style="color: var(--brass);">Active Category Filter:</strong>
          <span>${activeCatObj.name}</span>
        </div>
        <button type="button" id="clear-cat-filter" style="color: var(--ink); font-weight: 600; text-decoration: underline; font-size: 13px; cursor: pointer;">
          Clear Filter ×
        </button>
      `;
      const clrBtn = document.getElementById('clear-cat-filter');
      if (clrBtn) {
        clrBtn.addEventListener('click', () => {
          selectCategory('all');
        });
      }
    } else {
      activeCategoryBanner.style.display = 'none';
    }
  }

  // Filter products
  const filtered = state.products.filter(p => {
    // Collection
    if (state.selectedCollectionId && state.selectedCollectionId !== 'all') {
      if (p.collectionId !== state.selectedCollectionId) return false;
    }

    // Category
    if (state.selectedCategoryId && state.selectedCategoryId !== 'all' && activeCatObj) {
      const match = activeCatObj.keywords.some(kw => p.name.toLowerCase().includes(kw));
      if (!match) return false;
    }

    // Search query
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim();
      const nMatch = p.name.toLowerCase().includes(q);
      const cMatch = p.baseCode.toLowerCase().includes(q);
      const colMatch = (p.collectionName || '').toLowerCase().includes(q);
      if (!nMatch && !cMatch && !colMatch) return false;
    }

    // Finish filter
    if (state.selectedFinishFilter) {
      const fq = state.selectedFinishFilter.toLowerCase();
      const hasFinish = (p.variants || []).some(v => 
        (v.finishCode && v.finishCode.toLowerCase() === fq) ||
        (v.finishName && v.finishName.toLowerCase().includes(fq))
      );
      if (!hasFinish) return false;
    }

    return true;
  });

  if (countBadge) {
    countBadge.textContent = `${filtered.length} products`;
  }

  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 60px 20px; text-align: center; background: #ffffff; border: 1px dashed var(--line-strong); border-radius: 20px;">
        <h3 style="font-size: 22px; margin-bottom: 8px;">No matching accessories found</h3>
        <p style="color: var(--muted); font-size: 15px; margin-bottom: 20px;">Try adjusting your search criteria or resetting filters.</p>
        <button type="button" class="btn sm" id="reset-catalog-btn">Reset All Filters</button>
      </div>
    `;
    const rst = document.getElementById('reset-catalog-btn');
    if (rst) {
      rst.addEventListener('click', () => {
        state.selectedCollectionId = 'rachnam';
        state.selectedCategoryId = 'all';
        state.selectedFinishFilter = '';
        state.searchQuery = '';
        const sInput = document.getElementById('catalog-search-input');
        const fSelect = document.getElementById('catalog-finish-filter');
        const cSelect = document.getElementById('catalog-cat-dropdown');
        if (sInput) sInput.value = '';
        if (fSelect) fSelect.value = '';
        if (cSelect) cSelect.value = 'all';
        renderCatalogTabs();
        renderCategoryShowcase();
        renderProducts();
      });
    }
    return;
  }

  // Render cards
  gridContainer.innerHTML = filtered.map(product => {
    const variants = product.variants && product.variants.length > 0
      ? product.variants
      : [{
          finishCode: 'C',
          finishName: 'Chrome',
          finishColor: '#d5d8dc',
          code: product.baseCode,
          image: product.defaultImage
        }];

    const activeVar = variants[0];
    const waText = encodeURIComponent(`Hello Aventa, I’d like to enquire about the price and availability of ${product.collectionName} ${product.name} (${activeVar.code}), ${activeVar.finishName}.`);
    const waLink = `https://wa.me/919737247396?text=${waText}`;

    return `
      <article class="product-card" data-product-id="${product.id}">
        <figure class="card-figure" data-action="open-modal">
          <img 
            src="${resolveImgUrl(activeVar.image || product.defaultImage)}" 
            alt="${product.name}, ${product.collectionName} collection"
            class="product-card-img"
            loading="lazy"
            onerror="this.onerror=null; this.src='${resolveImgUrl(product.defaultImage)}';"
          />
          <div style="position: absolute; top: 12px; right: 12px; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-radius: 999px; padding: 4px 12px; display: flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; color: var(--brass-dark); border: 1px solid var(--brass-border); box-shadow: 0 4px 12px rgba(163, 122, 54, 0.1);">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>View Spec</span>
          </div>
        </figure>

        <div class="card-body">
          <h3 class="card-title" data-action="open-modal">${product.name}</h3>
          
          ${product.note ? `<div style="font-size: 12px; color: var(--brass-dark); margin: 2px 0 6px; font-weight: 500;">${product.note}</div>` : ''}

          <div class="card-code">${activeVar.code}</div>

          <div class="card-price">
            <small>Price:</small>
            <span>On Enquiry</span>
          </div>

          <!-- Swatches -->
          <div class="swatches" role="group" aria-label="Select Finish">
            ${variants.map((v, i) => `
              <button
                type="button"
                class="swatch-btn ${i === 0 ? 'active' : ''}"
                style="background-color: ${v.finishColor};"
                data-idx="${i}"
                title="${v.finishName}"
                aria-label="${v.finishName}"
              ></button>
            `).join('')}
          </div>

          <div class="finish-label">${activeVar.finishName}</div>

          <a 
            class="btn wa-enquire-btn" 
            href="${waLink}" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.587 1.874.887 2.796.887 3.182 0 5.767-2.587 5.767-5.766.001-3.181-2.585-5.774-5.767-5.774zm3.393 8.358c-.147.415-.852.798-1.189.85-.337.05-.776.08-2.226-.523-1.854-.772-3.047-2.656-3.14-2.779-.093-.124-.754-.997-.754-1.902 0-.906.477-1.35.646-1.534.17-.185.37-.231.493-.231.123 0 .247 0 .354.006.115.006.27-.044.423.324.155.369.531 1.292.577 1.385.046.092.077.2.015.324-.061.123-.092.2-.185.308-.092.108-.194.241-.277.324-.093.092-.19.192-.082.377.108.185.479.79 1.028 1.28.709.632 1.307.828 1.492.92.185.093.293.078.4-.046.108-.123.462-.538.585-.723.123-.185.246-.154.415-.092.169.061 1.077.508 1.262.6.185.093.308.139.354.216.046.077.046.446-.101.861z"/></svg>
            <span>Enquire Price on WhatsApp</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  // Attach card interaction listeners (swatches, 3D tilt, modals)
  gridContainer.querySelectorAll('.product-card').forEach(card => {
    const productId = card.dataset.productId;
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const variants = product.variants && product.variants.length > 0 ? product.variants : [];
    const imgEl = card.querySelector('.product-card-img');
    const codeEl = card.querySelector('.card-code');
    const finishLabelEl = card.querySelector('.finish-label');
    const waBtn = card.querySelector('.wa-enquire-btn');
    const swatches = card.querySelectorAll('.swatch-btn');
    const figureEl = card.querySelector('.card-figure');

    // 3D Tilt on card figure
    if (figureEl && imgEl) {
      figureEl.addEventListener('mousemove', (e) => {
        const r = figureEl.getBoundingClientRect();
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const rx = (0.5 - (e.clientY - r.top) / r.height) * 8;
        imgEl.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.08)`;
      });
      figureEl.addEventListener('mouseleave', () => {
        imgEl.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      });
    }

    // Swatches switching
    swatches.forEach(swatch => {
      swatch.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(swatch.dataset.idx, 10);
        const variant = variants[idx];
        if (!variant) return;

        // Active class
        swatches.forEach((s, i) => s.classList.toggle('active', i === idx));

        // Update image, code, finish label
        if (imgEl && (variant.image || product.defaultImage)) {
          imgEl.src = resolveImgUrl(variant.image || product.defaultImage);
        }
        if (codeEl) codeEl.textContent = variant.code;
        if (finishLabelEl) finishLabelEl.textContent = variant.finishName;

        // Update WhatsApp message
        const waMsg = encodeURIComponent(`Hello Aventa, I’d like to enquire about the price and availability of ${product.collectionName} ${product.name} (${variant.code}), ${variant.finishName}.`);
        if (waBtn) waBtn.href = `https://wa.me/919737247396?text=${waMsg}`;
      });
    });

    // Open Modal
    card.querySelectorAll('[data-action="open-modal"]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const activeSwatch = card.querySelector('.swatch-btn.active');
        const activeIdx = activeSwatch ? parseInt(activeSwatch.dataset.idx, 10) : 0;
        openProductModal(product, variants[activeIdx] || variants[0]);
      });
    });
  });
}

// Select Collection
function selectCollection(colId) {
  state.selectedCollectionId = colId;
  renderCollections();
  renderCatalogTabs();
  renderProducts();
}

// Select Category
function selectCategory(catId) {
  state.selectedCategoryId = catId;
  state.selectedCollectionId = 'all';
  renderCategoryShowcase();
  renderCatalogTabs();
  renderProducts();
}

// Smooth Scroll Helper
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

// Product Modal Logic
function openProductModal(product, initialVariant) {
  state.activeModalProduct = product;
  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ finishCode: 'C', finishName: 'Chrome', finishColor: '#d5d8dc', code: product.baseCode, image: product.defaultImage }];

  let currentVariant = initialVariant || variants[0];

  const modalOverlay = document.getElementById('product-modal-overlay');
  const modalBox = document.getElementById('product-modal-box');
  if (!modalOverlay || !modalBox) return;

  function renderModalContent() {
    const code = currentVariant.code || product.baseCode;
    const finish = currentVariant.finishName || 'Standard';
    const waText = encodeURIComponent(`Hello Aventa, I’m interested in ${product.collectionName} ${product.name} (${code}), Finish: ${finish}. Please share pricing and availability.`);
    const waLink = `https://wa.me/919737247396?text=${waText}`;

    modalBox.innerHTML = `
      <button type="button" class="modal-close-btn" id="modal-close-x" aria-label="Close modal">×</button>
      
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--line);">
        <div>
          <span class="eyebrow" style="margin-bottom: 4px;">${product.collectionName} Collection</span>
          <h2 style="font-size: 28px; line-height: 1.2;">${product.name}</h2>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px;">
        <!-- Left Column: Image on soft studio pedestal -->
        <div>
          <div style="width: 100%; aspect-ratio: 1/1; background: radial-gradient(ellipse at 50% 38%, #ffffff 20%, #fbf9f4 60%, #eee6d8 100%); border-radius: 18px; border: 1px solid rgba(163, 122, 54, 0.22); display: flex; align-items: center; justify-content: center; padding: 26px; overflow: hidden; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95);">
            <img 
              id="modal-preview-img"
              src="${resolveImgUrl(currentVariant.image || product.defaultImage)}" 
              alt="${product.name} - ${finish}"
              style="width: 88%; height: 88%; object-fit: contain; filter: drop-shadow(0 20px 32px rgba(20,22,28,0.16)) drop-shadow(0 6px 14px rgba(163,122,54,0.15));"
            />
          </div>

          <!-- Finishes -->
          <div style="margin-top: 18px;">
            <div style="font-size: 13.5px; font-weight: 600; color: var(--ink); margin-bottom: 8px;">
              Finish: <span style="color: var(--brass);">${finish}</span>
            </div>
            <div class="swatches" style="gap: 10px;">
              ${variants.map((v, i) => `
                <button
                  type="button"
                  class="swatch-btn ${v.finishCode === currentVariant.finishCode ? 'active' : ''}"
                  style="background-color: ${v.finishColor}; width: 28px; height: 28px;"
                  data-idx="${i}"
                  title="${v.finishName}"
                ></button>
              `).join('')}
            </div>
          </div>

          <!-- Specs -->
          <div style="margin-top: 20px; padding: 16px; border-radius: 14px; background: var(--champagne-100); border: 1px solid rgba(163, 122, 54, 0.2); display: grid; gap: 8px; font-size: 13px;">
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--muted);">Product Code:</span>
              <span style="font-family: monospace; color: var(--brass); font-weight: 600;">${code}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--muted);">Grade:</span>
              <span>${product.material || 'SS 304 Grade Stainless Steel'}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--muted);">Coating Type:</span>
              <span>Vacuum PVD / High Gloss Mirror</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Enquiry Form -->
        <div style="display: flex; flex-direction: column;">
          <div style="padding-bottom: 16px; border-bottom: 1px solid var(--line); margin-bottom: 18px;">
            <div style="font-size: 11.5px; color: var(--brass); letter-spacing: 0.12em; text-transform: uppercase; font-weight: 700;">
              Pricing & Quotation
            </div>
            <div style="font-size: 26px; font-weight: 700; color: var(--ink); margin: 4px 0;">
              Price on Enquiry
            </div>
            <p style="color: var(--muted); font-size: 13.5px; line-height: 1.5;">
              Direct manufacturer pricing and dealer trade discounts are provided upon WhatsApp enquiry.
            </p>
          </div>

          <form id="modal-enquiry-form" style="display: grid; gap: 14px; flex: 1;">
            <div style="font-size: 14px; font-weight: 600; color: var(--ink);">
              Send Direct Enquiry to Factory:
            </div>

            <div>
              <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">Your Name</label>
              <input type="text" id="m-name" placeholder="e.g. Ramesh Patel" required style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px; background: #ffffff; color: var(--ink);">
            </div>

            <div>
              <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">City / State</label>
              <input type="text" id="m-city" placeholder="e.g. Ahmedabad, Mumbai, Bangalore" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px; background: #ffffff; color: var(--ink);">
            </div>

            <div>
              <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">Quantity / Requirements</label>
              <textarea id="m-msg" rows="2" placeholder="e.g. Need 15 sets for apartment project, please send dealer rate." style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px; background: #ffffff; color: var(--ink); resize: none;"></textarea>
            </div>

            <div style="display: grid; gap: 10px; margin-top: auto; padding-top: 12px;">
              <button type="submit" class="btn" style="width: 100%;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.587 1.874.887 2.796.887 3.182 0 5.767-2.587 5.767-5.766.001-3.181-2.585-5.774-5.767-5.774zm3.393 8.358c-.147.415-.852.798-1.189.85-.337.05-.776.08-2.226-.523-1.854-.772-3.047-2.656-3.14-2.779-.093-.124-.754-.997-.754-1.902 0-.906.477-1.35.646-1.534.17-.185.37-.231.493-.231.123 0 .247 0 .354.006.115.006.27-.044.423.324.155.369.531 1.292.577 1.385.046.092.077.2.015.324-.061.123-.092.2-.185.308-.092.108-.194.241-.277.324-.093.092-.19.192-.082.377.108.185.479.79 1.028 1.28.709.632 1.307.828 1.492.92.185.093.293.078.4-.046.108-.123.462-.538.585-.723.123-.185.246-.154.415-.092.169.061 1.077.508 1.262.6.185.093.308.139.354.216.046.077.046.446-.101.861z"/></svg>
                <span>Send Enquiry on WhatsApp</span>
              </button>
              <a class="btn ghost sm" href="${waLink}" target="_blank" rel="noopener noreferrer" style="text-align: center;">
                Instant Direct WhatsApp Chat
              </a>
            </div>
          </form>
        </div>
      </div>
    `;

    // Swatches within modal
    modalBox.querySelectorAll('.swatch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        currentVariant = variants[idx];
        renderModalContent();
      });
    });

    // Close button
    const closeX = document.getElementById('modal-close-x');
    if (closeX) closeX.addEventListener('click', closeModal);

    // Form submit
    const form = document.getElementById('modal-enquiry-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('m-name').value;
        const city = document.getElementById('m-city').value;
        const msg = document.getElementById('m-msg').value;
        const customWa = `Hello Aventa, I’m interested in ${product.collectionName} ${product.name} (${code}), Finish: ${finish}. Please share pricing and availability. Name: ${name}${city ? " from " + city : ""}. Requirements: ${msg}`;
        window.open(`https://wa.me/919737247396?text=${encodeURIComponent(customWa)}`, '_blank', 'noopener,noreferrer');
        closeModal();
      });
    }
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  renderModalContent();
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  modalOverlay.onclick = (e) => {
    if (e.target === modalOverlay) closeModal();
  };
}

// Dealer Modal Logic
function openDealerModal() {
  const modalOverlay = document.getElementById('dealer-modal-overlay');
  const modalBox = document.getElementById('dealer-modal-box');
  if (!modalOverlay || !modalBox) return;

  modalBox.innerHTML = `
    <button type="button" class="modal-close-btn" id="dealer-close-x" aria-label="Close modal">×</button>
    
    <div style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--line);">
      <span class="eyebrow">B2B Distribution Program</span>
      <h2 style="font-size: 28px;">Dealer Partnership Application</h2>
      <p style="color: var(--muted); font-size: 14.5px; margin-top: 6px;">
        Direct manufacturer wholesale pricing, printed catalogs, and luxury display sample boards for retail hardware showrooms across India.
      </p>
    </div>

    <form id="dealer-full-form" style="display: grid; gap: 16px;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
        <div>
          <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">Firm / Business Name *</label>
          <input type="text" id="df-biz" required placeholder="e.g. Shreenathji Sanitary & Hardware" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px;">
        </div>
        <div>
          <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">Contact Person *</label>
          <input type="text" id="df-contact" required placeholder="e.g. Haresh Bhai" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px;">
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
        <div>
          <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">WhatsApp Number *</label>
          <input type="tel" id="df-phone" required placeholder="e.g. +91 98765 43210" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px;">
        </div>
        <div>
          <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">City / Region *</label>
          <input type="text" id="df-city" required placeholder="e.g. Rajkot, Surat, Pune" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px;">
        </div>
      </div>

      <div>
        <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">Nature of Business</label>
        <select id="df-type" style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px; background: #ffffff;">
          <option value="Retail Showroom">Retail Sanitary / Hardware Showroom</option>
          <option value="Wholesaler / Distributor">Wholesaler / Regional Distributor</option>
          <option value="Builder / Contractor">Builder / Project Contractor</option>
          <option value="Interior Designer / Architect">Interior Designer / Architect</option>
        </select>
      </div>

      <div>
        <label style="font-size: 12.5px; font-weight: 600; color: var(--muted); display: block; margin-bottom: 4px;">Message or Expected Monthly Volume</label>
        <textarea id="df-msg" rows="2" placeholder="e.g. Operating 2 showrooms in Surat, need complete dealer price list and sample board terms." style="width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--line-strong); font-size: 14px; resize: none;"></textarea>
      </div>

      <div style="display: flex; gap: 12px; margin-top: 10px;">
        <button type="submit" class="btn" style="flex: 1;">
          <span>Submit Dealer Request</span>
        </button>
        <button type="button" class="btn ghost" id="dealer-cancel-btn">
          <span>Cancel</span>
        </button>
      </div>
    </form>
  `;

  function closeDealer() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('dealer-close-x');
  const cancelBtn = document.getElementById('dealer-cancel-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeDealer);
  if (cancelBtn) cancelBtn.addEventListener('click', closeDealer);

  modalOverlay.onclick = (e) => {
    if (e.target === modalOverlay) closeDealer();
  };

  const form = document.getElementById('dealer-full-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const biz = document.getElementById('df-biz').value;
      const contact = document.getElementById('df-contact').value;
      const phone = document.getElementById('df-phone').value;
      const city = document.getElementById('df-city').value;
      const type = document.getElementById('df-type').value;
      const msg = document.getElementById('df-msg').value;

      const waText = `Hello Aventa, I am applying for Dealer Partnership.%0A%0ABusiness: ${biz}%0AContact Person: ${contact}%0APhone: ${phone}%0ACity: ${city}%0AType: ${type}%0ANotes: ${msg}`;
      window.open(`https://wa.me/919737247396?text=${waText}`, '_blank', 'noopener,noreferrer');
      closeDealer();
    });
  }
}

// Setup Event Listeners for Filters, Search, Contact Form & Dealer Quick Form
function setupEventListeners() {
  // Global Dealer Modal Triggers
  document.querySelectorAll('[data-action="open-dealer-modal"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDealerModal();
    });
  });

  // Search Input
  const searchInput = document.getElementById('catalog-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Finish Filter Dropdown
  const finishSelect = document.getElementById('catalog-finish-filter');
  if (finishSelect) {
    finishSelect.addEventListener('change', (e) => {
      state.selectedFinishFilter = e.target.value;
      renderProducts();
    });
  }

  // Category Dropdown
  const catDropdown = document.getElementById('catalog-cat-dropdown');
  if (catDropdown) {
    catDropdown.addEventListener('change', (e) => {
      selectCategory(e.target.value);
    });
  }

  // Quick Dealer Form on page
  const dealerQuickForm = document.getElementById('dealer-quick-form');
  if (dealerQuickForm) {
    dealerQuickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const biz = document.getElementById('dq-biz').value;
      const person = document.getElementById('dq-person').value;
      const phone = document.getElementById('dq-phone').value;
      const city = document.getElementById('dq-city').value;

      const waText = `Hello Aventa, I am ${person} from ${biz} in ${city} (Phone: ${phone}). Please send the dealer price list and wholesale terms.`;
      window.open(`https://wa.me/919737247396?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer');
      dealerQuickForm.reset();
      alert('Thank you! Redirecting to WhatsApp to send your dealer enquiry.');
    });
  }

  // General Contact Form
  const contactForm = document.getElementById('general-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value;
      const city = document.getElementById('cf-city').value;
      const phone = document.getElementById('cf-phone').value;
      const message = document.getElementById('cf-message').value;

      const waText = `Hello Aventa, my name is ${name}${city ? " from " + city : ""}. Phone: ${phone}. Inquiry: ${message}`;
      window.open(`https://wa.me/919737247396?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer');
      contactForm.reset();
      alert('Thank you! Connecting you to Aventa sales on WhatsApp.');
    });
  }
}
