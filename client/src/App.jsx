import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CollectionOverview from './components/CollectionOverview';
import ProductCatalog from './components/ProductCatalog';
import CollectionPage from './components/CollectionPage';
import CommercialHighlights from './components/CommercialHighlights';
import DealersWholesale from './components/DealersWholesale';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ProductModal from './components/ProductModal';
import DealerModal from './components/DealerModal';
import InquiriesAdminModal from './components/InquiriesAdminModal';

import { api } from './services/api';
import localCollections from './data/collections.json';
import localProducts from './data/products.json';

function getRouteInfo() {
  if (typeof window === 'undefined') return { isCollectionPage: false, collectionId: 'rachnam' };
  const pathname = window.location.pathname.toLowerCase();
  const searchParams = new URLSearchParams(window.location.search);
  
  // Match path like /collections/rachnam or /collection/rachnam
  const match = pathname.match(/^\/collections?\/([a-z0-9_-]+)/);
  if (match && match[1]) {
    return { isCollectionPage: true, collectionId: match[1] };
  }
  
  // Match query param like ?collection=rachnam
  const queryCol = searchParams.get('collection');
  if (queryCol) {
    return { isCollectionPage: true, collectionId: queryCol.toLowerCase() };
  }
  
  return { isCollectionPage: false, collectionId: null };
}

export default function App() {
  const [route, setRoute] = useState(getRouteInfo);
  const [collections, setCollections] = useState(localCollections);
  const [products, setProducts] = useState(localProducts);
  const [selectedCollectionId, setSelectedCollectionId] = useState('rachnam');
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [activeModalVariant, setActiveModalVariant] = useState(null);
  const [dealerModalOpen, setDealerModalOpen] = useState(false);
  const [inquiriesModalOpen, setInquiriesModalOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteInfo());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    // Attempt fetching live updates from Express backend
    async function loadData() {
      try {
        const [cols, prods] = await Promise.all([
          api.getCollections(),
          api.getProducts()
        ]);
        if (cols && cols.length > 0) setCollections(cols);
        if (prods && prods.length > 0) setProducts(prods);
      } catch (err) {
        console.warn('Backend server not connected yet, using bundled local data.');
      }
    }
    loadData();
  }, []);

  const handleSelectCollection = (colId) => {
    setSelectedCollectionId(colId);
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Multi-page navigation in the same tab
  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    setRoute(getRouteInfo());
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleExploreCollection = (colId) => {
    navigateTo(`/collections/${colId}`);
  };

  const handleNavigateHome = () => {
    navigateTo('/');
  };

  const handleSelectCategory = (catId) => {
    setSelectedCategoryId(catId);
    setSelectedCollectionId('all');
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToCollections = () => {
    const element = document.getElementById('collections');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenProductModal = (product, variant) => {
    setActiveModalProduct(product);
    setActiveModalVariant(variant);
  };

  // If user is on a dedicated collection page (e.g. /collections/rachnam)
  if (route.isCollectionPage) {
    return (
      <CollectionPage 
        collectionId={route.collectionId}
        collections={collections}
        products={products}
        onNavigateHome={handleNavigateHome}
        onNavigateCollection={handleExploreCollection}
      />
    );
  }

  return (
    <div className="app-container">
      {/* Top sticky luxury navbar with Mega Menu */}
      <Navbar 
        collections={collections}
        products={products}
        onSelectCollection={handleExploreCollection}
        onSelectCategory={handleSelectCategory}
        onOpenProductModal={handleOpenProductModal}
        onOpenDealerModal={() => setDealerModalOpen(true)}
        onOpenInquiriesModal={() => setInquiriesModalOpen(true)}
      />

      {/* Hero with 3D perspective stage card */}
      <Hero 
        onExploreClick={handleScrollToCollections}
        onExploreCollection={handleExploreCollection}
        onDealerClick={() => setDealerModalOpen(true)}
      />

      {/* Overview of 6 Collections & Luxury Categories Showcase */}
      <CollectionOverview 
        collections={collections}
        selectedCollection={selectedCollectionId}
        onSelectCollection={handleExploreCollection}
        products={products}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      {/* Interactive Products Catalog with Finish Swatches & WhatsApp Enquiry */}
      <ProductCatalog 
        collections={collections}
        products={products}
        selectedCollectionId={selectedCollectionId}
        onSelectCollectionId={setSelectedCollectionId}
        onOpenProductModal={handleOpenProductModal}
        selectedCategoryId={selectedCategoryId}
        onSelectCategoryId={setSelectedCategoryId}
      />

      {/* Commercial & Hospitality Highlights */}
      <CommercialHighlights 
        onExploreCommercial={() => handleSelectCollection('commercial')}
      />

      {/* B2B Wholesale / Dealer Pricing Request */}
      <DealersWholesale 
        onOpenDealerModal={() => setDealerModalOpen(true)}
      />

      {/* About Aventa & Manufacturing Quality */}
      <AboutSection />

      {/* Factory Address & Direct Enquiry Form */}
      <ContactSection />

      {/* Footer */}
      <Footer 
        onOpenInquiriesModal={() => setInquiriesModalOpen(true)}
      />

      {/* Persistent WhatsApp FAB */}
      <FloatingWhatsApp />

      {/* Modals */}
      {activeModalProduct && (
        <ProductModal 
          product={activeModalProduct}
          initialVariant={activeModalVariant}
          onClose={() => setActiveModalProduct(null)}
        />
      )}

      {dealerModalOpen && (
        <DealerModal 
          onClose={() => setDealerModalOpen(false)}
        />
      )}

      {inquiriesModalOpen && (
        <InquiriesAdminModal 
          onClose={() => setInquiriesModalOpen(false)}
        />
      )}
    </div>
  );
}
