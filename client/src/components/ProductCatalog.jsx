import React from 'react';
import ProductCard from './ProductCard';
import { Sparkles, X, Download } from 'lucide-react';
import { productCategories } from '../data/categories';

export default function ProductCatalog({ 
  collections, 
  products, 
  selectedCollectionId, 
  onSelectCollectionId, 
  onOpenProductModal,
  selectedCategoryId = 'all',
  onSelectCategoryId
}) {
  // Find active collection & category objects
  const activeCollection = collections.find(c => c.id === selectedCollectionId) || collections[0];
  const activeCategoryObj = productCategories.find(c => c.id === selectedCategoryId);

  // Directly show all authentic products in the selected collection
  const filteredProducts = products.filter((p) => {
    if (selectedCollectionId && selectedCollectionId !== 'all') {
      return p.collectionId === selectedCollectionId;
    }
    if (selectedCategoryId && selectedCategoryId !== 'all' && activeCategoryObj) {
      return activeCategoryObj.keywords.some(kw => p.name.toLowerCase().includes(kw));
    }
    return true;
  });

  return (
    <section id="products" style={{ paddingTop: '40px' }}>
      <div className="wrap">
        {/* ================================================================
            DAZZLE BATH STYLE HERO BANNER FOR ACTIVE COLLECTION
            ================================================================ */}
        {activeCollection && selectedCollectionId !== 'all' ? (
          <div className="collection-dazzle-hero-banner">
            <div className="collection-banner-img-wrap">
              {/* Ambient backdrop that mirrors the photo's rich tones on any wide screen edges */}
              <div 
                className="collection-banner-ambient"
                style={{ backgroundImage: `url(${activeCollection.heroImage || `/images/hero/${activeCollection.id}-hero.webp`})` }}
              />

              {/* Complete, 100% uncropped authentic photo - Clean with NO overlay text */}
              <img 
                src={activeCollection.heroImage || `/images/hero/${activeCollection.id}-hero.webp`}
                alt={`${activeCollection.name} collection hero`}
                className="collection-banner-img"
              />
            </div>

            {/* Breadcrumbs & Collection Intro Sub-bar (Modeled on Dazzle Bath) */}
            <div className="collection-dazzle-subbar">
              <div className="collection-dazzle-breadcrumb">
                <a href="#top">Home</a>
                <span className="bc-sep">/</span>
                <a href="#collections">Collections</a>
                <span className="bc-sep">/</span>
                <span className="bc-current">{activeCollection.name}</span>
              </div>

              <div className="collection-dazzle-meta-grid">
                <div className="collection-dazzle-left">
                  <div className="collection-brand-mark">
                    <span lang="hi" className="mark-hindi">{activeCollection.hindiName}</span>
                    <h2 className="mark-english">{activeCollection.name}</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginTop: '4px' }}>
                    <span className="collection-grade-tag">{activeCollection.material}</span>
                    {activeCollection.finishesSummary && (
                      <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>
                        Finishes: <strong style={{ color: 'var(--brass-dark)' }}>{activeCollection.finishesSummary}</strong>
                      </span>
                    )}
                  </div>
                </div>

                <div className="collection-dazzle-right">
                  <div className="collection-action-row">
                    <a 
                      href={`https://wa.me/919737247396?text=Hello%20Aventa%2C%20please%20share%20the%20complete%20PDF%20catalogue%20and%20finish%20swatches%20for%20the%20${encodeURIComponent(activeCollection.name)}%20Collection.`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn sm catalogue-btn"
                    >
                      <Download size={15} />
                      <span>Catalogue</span>
                    </a>
                  </div>
                  <p className="collection-lead-desc">
                    {activeCollection.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: '32px' }}>
            <p className="eyebrow">Aventa Enterprise · Complete Range</p>
            <h2>All Bathroom Accessories</h2>
            <p className="sub" style={{ maxWidth: '680px' }}>
              Precision stainless steel fixtures engineered across our designer collections. Direct supply from our Rajkot factory desk.
            </p>
          </div>
        )}

        {/* Active Category Filter Banner (Only shown if filtering by category in All Products mode) */}
        {selectedCollectionId === 'all' && selectedCategoryId && selectedCategoryId !== 'all' && activeCategoryObj && (
          <div className="active-cat-banner" style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} color="var(--brass)" />
              <span>
                Filtered by Category: <strong style={{ color: 'var(--brass)' }}>{activeCategoryObj.name}</strong> ({filteredProducts.length} models)
              </span>
            </div>
            <button
              type="button"
              className="cat-clear-btn"
              onClick={() => onSelectCategoryId && onSelectCategoryId('all')}
              title="Remove category filter"
            >
              <span>Clear Category</span>
              <X size={14} />
            </button>
          </div>
        )}

        {/* Results count & Grid - Direct display like Dazzle Bath */}
        {filteredProducts.length === 0 ? (
          <div 
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              background: 'var(--surface)',
              borderRadius: '16px',
              border: '1px solid var(--line)'
            }}
          >
            <h3>No products found</h3>
            <p className="sub" style={{ marginTop: '8px' }}>
              No accessories found in this collection.
            </p>
            <button
              type="button"
              className="btn sm"
              style={{ marginTop: '16px' }}
              onClick={() => onSelectCollectionId && onSelectCollectionId('rachnam')}
            >
              Show Rachnam Collection
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                collection={collections.find(c => c.id === product.collectionId)}
                onOpenModal={onOpenProductModal}
              />
            ))}
          </div>
        )}

        <p className="note" style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '36px' }}>
          * Photos are precision catalog renders. All products are manufactured in Rajkot, Gujarat in SS 304 and SS 304+J4 grades with multi-layer PVD and mirror chrome coatings.
        </p>
      </div>
    </section>
  );
}
