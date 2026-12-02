import React from 'react';
import { ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react';
import { productCategories } from '../data/categories';

export default function CollectionOverview({ 
  collections, 
  selectedCollection, 
  onSelectCollection,
  products = [],
  selectedCategoryId = 'all',
  onSelectCategory
}) {
  return (
    <section id="collections" className="alt">
      <div className="wrap">
        <p className="eyebrow">Design Heritage</p>
        <h2>Our collections</h2>
        <p className="sub" style={{ maxWidth: '640px' }}>
          Four signature accessory collections in premium SS 304 and SS 304 + J4 grade stainless steel with advanced multi-layer PVD coatings. Direct supply from our Rajkot manufacturing facility.
        </p>

        {/* Collections Cards Grid */}
        <div className="cols-grid">
          {collections.filter(c => ['rachnam', 'smarnam', 'satyam', 'divyam'].includes(c.id)).map((col) => {
            const isSelected = selectedCollection === col.id;
            return (
              <div 
                key={col.id} 
                className="col-card"
                onClick={() => onSelectCollection(col.id)}
                style={{
                  borderColor: isSelected ? 'var(--brass)' : 'var(--line)',
                  background: isSelected ? 'var(--surface-hover)' : 'var(--surface)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span className="dev-text" lang="hi">{col.hindiName}</span>
                  <ArrowUpRight size={18} color="var(--brass)" />
                </div>
                <h3>{col.name}</h3>
                <small>{col.material}</small>
                
                <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                  {col.finishes.slice(0, 4).map((f) => (
                    <span 
                      key={f.code || f.name}
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: f.color,
                        boxShadow: '0 0 0 1px rgba(255,255,255,0.2)'
                      }}
                      title={f.name}
                    />
                  ))}
                  {col.finishes.length > 4 && (
                    <span style={{ fontSize: '11px', color: 'var(--muted)', marginLeft: '4px' }}>
                      +{col.finishes.length - 4}
                    </span>
                  )}
                </div>

                <div className={`col-tag ${isSelected ? 'active' : ''}`}>
                  <span>{isSelected ? 'Currently Viewing' : 'View Collection'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* UNIQUE LUXURY SHOWCASE: Product Categories Available */}
        <div className="category-showcase-section" id="categories-showcase">
          <div className="cat-section-header">
            <div>
              <p className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={14} color="var(--brass)" />
                <span>Functional Directory · Rajkot Manufacturing</span>
              </p>
              <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', margin: '4px 0 12px' }}>
                Product Categories Available
              </h2>
              <p className="sub" style={{ maxWidth: '680px', margin: 0 }}>
                Six specialized bathroom fixture categories precision-engineered in high-grade stainless steel and 8mm toughened glass. Select any category card to view matching models and enquire directly for factory pricing.
              </p>
            </div>
          </div>

          {/* Quick Filter Ribbon */}
          <div className="cat-filter-ribbon" role="tablist" aria-label="Product categories tabs">
            <button
              type="button"
              className={`cat-pill-btn ${selectedCategoryId === 'all' ? 'active' : ''}`}
              onClick={() => onSelectCategory && onSelectCategory('all')}
            >
              <span>All Products</span>
              <span className="pill-count">{products.length || 73}</span>
            </button>
            {productCategories.map((cat) => {
              const matched = products.filter(p => cat.keywords.some(kw => p.name.toLowerCase().includes(kw)));
              const count = matched.length;
              const isCatActive = selectedCategoryId === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-pill-btn ${isCatActive ? 'active' : ''}`}
                  onClick={() => onSelectCategory && onSelectCategory(cat.id)}
                >
                  <span>{cat.name.split('&')[0].trim()}</span>
                  <span className="pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Unique 3D Luxury Category Cards Grid */}
          <div className="category-matrix-grid">
            {productCategories.map((cat) => {
              const matched = products.filter(p => cat.keywords.some(kw => p.name.toLowerCase().includes(kw)));
              const count = matched.length;
              const isSelected = selectedCategoryId === cat.id;

              return (
                <div 
                  key={cat.id}
                  className={`category-feature-card ${isSelected ? 'active-cat' : ''}`}
                  onClick={() => onSelectCategory && onSelectCategory(cat.id)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Explore ${cat.name} category`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCategory && onSelectCategory(cat.id);
                    }
                  }}
                >
                  {/* Image Pedestal Box with Radial Illumination */}
                  <div className="cat-pedestal-box">
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      loading="lazy"
                      className="cat-product-img"
                    />
                    <span className="cat-tag-pill">{cat.tag}</span>
                    <span className="cat-mrp-pill">
                      SS 304 High Grade
                    </span>
                  </div>

                  {/* Card Content Body */}
                  <div className="cat-card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--brass)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                        {cat.subtitle || 'Architectural Range'}
                      </span>
                      <span className="cat-item-count">
                        {count} Models
                      </span>
                    </div>

                    <h3 className="cat-title">{cat.name}</h3>
                    <p className="cat-material-badge">{cat.material}</p>
                    <p className="cat-description">{cat.description}</p>

                    {/* Finishes Available */}
                    <div className="cat-finishes-preview">
                      <span style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Finishes:
                      </span>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                        {cat.finishes.map((f, i) => (
                          <span key={i} className="cat-finish-badge">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Action Bar */}
                    <div className="cat-action-bar">
                      <span className="cat-action-text">
                        {isSelected ? 'Viewing in Catalog' : `Explore ${count} Models`}
                      </span>
                      <div className="cat-action-arrow">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
