import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import DealerModal from './DealerModal';
import ContactSection from './ContactSection';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import { 
  ArrowLeft, 
  ArrowRight, 
  Download, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck,
  Building2,
  ChevronRight
} from 'lucide-react';

export default function CollectionPage({ 
  collectionId = 'rachnam',
  collections,
  products,
  onNavigateHome,
  onNavigateCollection
}) {
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [activeModalVariant, setActiveModalVariant] = useState(null);
  const [dealerModalOpen, setDealerModalOpen] = useState(false);

  // Find the active collection
  const activeCollection = collections.find(c => c.id === collectionId) || collections[0];
  
  // Signature collections list for top switcher
  const signatureCollections = collections.filter(c => 
    ['rachnam', 'smarnam', 'satyam', 'divyam'].includes(c.id)
  );

  // Other collections (excluding the current one) for bottom recommendation
  const otherCollections = signatureCollections.filter(c => c.id !== activeCollection.id);

  // Products belonging to this specific collection
  const collectionProducts = products.filter(p => p.collectionId === activeCollection.id);

  // Update document title for this dedicated page
  useEffect(() => {
    if (activeCollection) {
      document.title = `Aventa Enterprise | ${activeCollection.name} Collection (${activeCollection.hindiName})`;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeCollection]);

  const handleOpenProductModal = (product, variant) => {
    setActiveModalProduct(product);
    setActiveModalVariant(variant);
  };

  const handleSwitchCollection = (newColId) => {
    if (onNavigateCollection) {
      onNavigateCollection(newColId);
    } else {
      window.location.href = `/collections/${newColId}`;
    }
  };

  const handleGoHome = (e) => {
    if (e) e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="collection-page-wrap" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg)' }}>
      {/* ====================================================================
          TOP DEDICATED HEADER FOR MULTI-PAGE COLLECTION VIEW
          ==================================================================== */}
      <header className="main-header" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="wrap bar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          {/* Logo & Back to Home */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a 
              href="/" 
              onClick={handleGoHome}
              className="brand-logo-wrap" 
              aria-label="Aventa Enterprise Home"
              style={{ display: 'flex', alignItems: 'center' }}
            >
              <img 
                src="/logo-dark.png" 
                srcSet="/logo-dark@2x.png 2x, /logo-dark.png 1x" 
                alt="Aventa Enterprise" 
                height="42" 
                style={{ height: '42px', width: 'auto' }} 
              />
            </a>

            {/* Back to Home Button */}
            <a 
              href="/"
              onClick={handleGoHome}
              className="btn ghost sm"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                fontSize: '13px',
                fontWeight: 600,
                borderRadius: '999px',
                border: '1px solid var(--line)'
              }}
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </a>
          </div>

          {/* Quick Collection Switcher Pills */}
          <div className="collection-top-switcher" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {signatureCollections.map((col) => {
              const isActive = col.id === activeCollection.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => handleSwitchCollection(col.id)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '999px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    border: isActive ? '1px solid var(--ink)' : '1px solid var(--line)',
                    backgroundColor: isActive ? 'var(--ink)' : 'var(--surface)',
                    color: isActive ? '#ffffff' : 'var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span lang="hi" style={{ opacity: isActive ? 0.9 : 0.7 }}>{col.hindiName}</span>
                  <span>{col.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              className="btn sm"
              onClick={() => setDealerModalOpen(true)}
              style={{ display: 'none' }} // Shown via CSS on wider screens
            >
              Dealer Enquiry
            </button>
            <a 
              href={`https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%20am%20viewing%20the%20${encodeURIComponent(activeCollection.name)}%20Collection%20and%20would%20like%20to%20enquire.`}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn ghost sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#16a34a' }}
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN DEDICATED COLLECTION CONTENT (DAZZLE BATH ARCHITECTURE)
          ==================================================================== */}
      <main style={{ flex: 1, paddingBottom: '60px' }}>
        <div className="wrap" style={{ paddingTop: '28px' }}>
          {/* Collection Hero Banner with uncropped authentic photo */}
          <div className="collection-dazzle-hero-banner">
            <div className="collection-banner-img-wrap">
              {/* Ambient backdrop */}
              <div 
                className="collection-banner-ambient"
                style={{ backgroundImage: `url(${activeCollection.heroImage || `/images/hero/${activeCollection.id}-hero.webp`})` }}
              />

              {/* Complete authentic photo - uncropped, NO text overlay */}
              <img 
                src={activeCollection.heroImage || `/images/hero/${activeCollection.id}-hero.webp`}
                alt={`${activeCollection.name} collection hero`}
                className="collection-banner-img"
              />
            </div>

            {/* Breadcrumbs & Collection Intro Sub-bar (Modeled on Dazzle Bath) */}
            <div className="collection-dazzle-subbar">
              <div className="collection-dazzle-breadcrumb">
                <a href="/" onClick={handleGoHome}>Home</a>
                <span className="bc-sep">/</span>
                <span style={{ color: 'var(--muted)' }}>Collections</span>
                <span className="bc-sep">/</span>
                <span className="bc-current">{activeCollection.name}</span>
              </div>

              <div className="collection-dazzle-meta-grid">
                <div className="collection-dazzle-left">
                  <div className="collection-brand-mark">
                    <span lang="hi" className="mark-hindi">{activeCollection.hindiName}</span>
                    <h1 className="mark-english" style={{ fontSize: '32px', margin: 0 }}>{activeCollection.name}</h1>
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

          {/* Direct 4-Column Product Grid (NO search bar, NO tabs, NO code, NO price) */}
          <div style={{ marginTop: '36px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px', borderBottom: '1px solid var(--line)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--brass-dark)', fontWeight: 700 }}>
                  Catalog Products ({collectionProducts.length} models)
                </span>
              </div>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
                Direct Supply from Rajkot Factory Desk
              </span>
            </div>

            <div className="products-grid">
              {collectionProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  collection={activeCollection}
                  onOpenModal={handleOpenProductModal}
                />
              ))}
            </div>
          </div>

          {/* ====================================================================
              EXPLORE OTHER SIGNATURE COLLECTIONS BANNER
              ==================================================================== */}
          <section style={{ marginTop: '70px', padding: '36px 30px', background: 'var(--surface)', borderRadius: '24px', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '24px' }}>
              <div>
                <p className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={14} color="var(--brass)" />
                  <span>Signature Series</span>
                </p>
                <h3 style={{ fontSize: '24px', margin: '4px 0 0' }}>Explore other signature collections</h3>
              </div>
              <a href="/" onClick={handleGoHome} className="btn ghost sm">
                <span>View All on Homepage</span>
                <ArrowRight size={14} />
              </a>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px' }}>
              {otherCollections.map((col) => (
                <div 
                  key={col.id}
                  onClick={() => handleSwitchCollection(col.id)}
                  style={{
                    padding: '20px',
                    borderRadius: '16px',
                    border: '1px solid var(--line)',
                    backgroundColor: '#ffffff',
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                  className="col-other-card"
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span lang="hi" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--brass)' }}>{col.hindiName}</span>
                      <ArrowRight size={16} color="var(--muted)" />
                    </div>
                    <h4 style={{ margin: '0 0 6px', fontSize: '18px' }}>{col.name}</h4>
                    <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block' }}>{col.material}</span>
                  </div>
                  <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--brass-dark)' }}>
                      Explore Collection →
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
                      {products.filter(p => p.collectionId === col.id).length} models
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Contact Us Details & Direct Factory Enquiry */}
      <ContactSection collectionName={`${activeCollection.name} Collection`} />

      {/* Floating WhatsApp button */}
      <FloatingWhatsApp />

      {/* Footer */}
      <Footer onOpenInquiriesModal={() => {}} />

      {/* Product Quick View Modal */}
      {activeModalProduct && (
        <ProductModal 
          product={activeModalProduct}
          initialVariant={activeModalVariant}
          collection={collections.find(c => c.id === activeModalProduct.collectionId)}
          onClose={() => {
            setActiveModalProduct(null);
            setActiveModalVariant(null);
          }}
          onOpenDealerModal={() => {
            setActiveModalProduct(null);
            setDealerModalOpen(true);
          }}
        />
      )}

      {/* Dealer Pricing Enquiry Modal */}
      {dealerModalOpen && (
        <DealerModal onClose={() => setDealerModalOpen(false)} />
      )}
    </div>
  );
}