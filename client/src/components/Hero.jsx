import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const collectionsSlides = [
  {
    collectionId: 'rachnam',
    title: 'Rachnam Collection',
    hindiName: 'रचनम',
    material: 'SS 304 Grade Stainless Steel',
    finishes: 'PVD Brush Gold · PVD Rose Gold · Jet Black · Chrome',
    image: '/images/hero/rachnam-hero.webp',
    alt: 'Aventa Rachnam SS 304 Luxury Bathroom Accessories'
  },
  {
    collectionId: 'smarnam',
    title: 'Smarnam Collection',
    hindiName: 'स्मरणम',
    material: 'SS 304 + J4 Grade Stainless Steel',
    finishes: 'PVD Rose Gold · PVD Gold · Jet Black · Chrome',
    image: '/images/hero/smarnam-hero.webp',
    alt: 'Aventa Smarnam SS 304+J4 Architectural Bathroom Accessories'
  },
  {
    collectionId: 'satyam',
    title: 'Satyam Collection',
    hindiName: 'सत्यम',
    material: 'SS 304 + J4 Grade Stainless Steel',
    finishes: 'Antique · PVD Gold · Satin · Jet Black · Chrome',
    image: '/images/hero/satyam-hero.webp',
    alt: 'Aventa Satyam SS 304+J4 Contemporary Bathroom Accessories'
  },
  {
    collectionId: 'divyam',
    title: 'Divyam Collection',
    hindiName: 'दिव्यम',
    material: 'SS 304 + J4 Grade Stainless Steel',
    finishes: 'PVD Rose Gold · Jet Black · Chrome',
    image: '/images/hero/divyam-hero.webp',
    alt: 'Aventa Divyam SS 304+J4 Ergonomic Bathroom Accessories'
  }
];

export default function Hero({ onExploreClick, onExploreCollection, onDealerClick }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const frameRef = useRef(null);

  // Auto-advance carousel smoothly and quickly every 2.4 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % collectionsSlides.length);
    }, 2400);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Subtle 3D mouse interaction on desktop
  const handleMouseMove = (e) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -5;
    const ry = ((x / rect.width) - 0.5) * 5;
    frameRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.008, 1.008, 1.008)`;
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    if (!frameRef.current) return;
    frameRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % collectionsSlides.length);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + collectionsSlides.length) % collectionsSlides.length);
  };

  const handleExplore = (collectionId, e) => {
    if (e) e.stopPropagation();
    if (onExploreCollection) {
      onExploreCollection(collectionId);
    } else if (onExploreClick) {
      onExploreClick();
    }
  };

  const activeSlideData = collectionsSlides[currentSlide];

  return (
    <section className="hero hero-top-showcase" id="top">
      <div className="wrap">
        {/* ====================================================================
            1. CAROUSEL PHOTOS FIRST (STARTING OF WEBSITE)
            ==================================================================== */}
        <div className="hero-carousel-top-stage">
          <div 
            ref={frameRef}
            className="stage-frame hero-stage-full"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={handleMouseLeave}
            aria-label="Aventa 4 Signature Collections Slideshow"
            onClick={() => handleExplore(activeSlideData.collectionId)}
          >
            {/* Carousel Slides */}
            {collectionsSlides.map((slide, index) => {
              const isActive = index === currentSlide;
              return (
                <div 
                  key={slide.collectionId} 
                  className={`carousel-slide ${isActive ? 'active' : ''}`}
                >
                  {/* Ambient backdrop layer */}
                  <div 
                    className="carousel-slide-ambient" 
                    style={{ backgroundImage: `url(${slide.image})` }} 
                  />

                  {/* High-res uncropped hero photo */}
                  <img 
                    src={slide.image} 
                    alt={slide.alt} 
                    width="1565" 
                    height="1383"
                    loading={index === 0 ? "eager" : "lazy"}
                    className="hero-carousel-img"
                  />
                  <div className="carousel-vignette" />
                </div>
              );
            })}

            {/* Slide Details Overlay with Collection Name & Explore Now Button */}
            <div className="carousel-overlay-tag hero-overlay-card" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brass-dark)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                  <Sparkles size={14} color="var(--brass)" />
                  <span lang="hi">{activeSlideData.hindiName}</span>
                  <span>·</span>
                  <span>{activeSlideData.title}</span>
                </div>

                {/* Explore Now Button on Every Slide */}
                <button
                  type="button"
                  className="carousel-explore-btn"
                  onClick={(e) => handleExplore(activeSlideData.collectionId, e)}
                  aria-label={`Explore ${activeSlideData.title}`}
                >
                  <span>Explore Now</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* Left/Right Navigation Arrows */}
            <button 
              type="button" 
              className="carousel-nav-btn prev"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={22} />
            </button>
            <button 
              type="button" 
              className="carousel-nav-btn next"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Quick Collection Selection Chips */}
        <div className="hero-collection-chips" style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {collectionsSlides.map((col, idx) => (
            <button
              key={col.collectionId}
              type="button"
              className={`hero-chip ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
            >
              <span lang="hi" style={{ marginRight: '5px', opacity: 0.85 }}>{col.hindiName}</span>
              <span>{col.title.replace(' Collection', '')}</span>
            </button>
          ))}
        </div>

        {/* ====================================================================
            2. EDITORIAL BRAND PRESENTATION (FOLLOWS DIRECTLY BELOW CAROUSEL)
            ==================================================================== */}
        <div className="hero-editorial-below" style={{ marginTop: '36px', textAlign: 'center', maxWidth: '820px', marginLeft: 'auto', marginRight: 'auto' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>Aventa Enterprise · Rajkot, Gujarat</p>
          <h1 style={{ margin: '8px auto 14px' }}>Born from contrast, designed for harmony.</h1>
          <p className="lead" style={{ margin: '0 auto 26px', maxWidth: '640px' }}>
            Direct manufacturer of high-grade SS 304 bathroom fixtures. Discover our 4 signature collections in precision PVD finishes, and enquire directly with our Rajkot factory desk.
          </p>
          
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '28px' }}>
            <button 
              type="button" 
              className="btn"
              onClick={() => handleExplore(activeSlideData.collectionId)}
            >
              <span>Explore {activeSlideData.title}</span>
              <ArrowRight size={16} />
            </button>
            <button 
              type="button" 
              className="btn ghost"
              onClick={onDealerClick}
            >
              <span>Dealer Enquiry</span>
            </button>
          </div>

          {/* Credibility bullet points */}
          <div style={{ display: 'flex', gap: '22px', flexWrap: 'wrap', justifyContent: 'center', color: 'var(--muted)', fontSize: '13px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="var(--brass)" />
              SS 304 & SS 304 + J4 Grade
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="var(--brass)" />
              Advanced PVD Coating
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="var(--brass)" />
              Direct Manufacturer Supply
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
