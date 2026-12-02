import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

export default function Navbar({ 
  collections = [], 
  products = [], 
  onSelectCollection, 
  onSelectCategory, 
  onOpenProductModal, 
  onOpenDealerModal, 
  onOpenInquiriesModal 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Collections', href: '#collections', subtitle: '4 Signature SS 304 Series' },
    { name: 'Products', href: '#products', subtitle: 'Catalog & Available Finishes' },
    { name: 'Commercial', href: '#commercial', subtitle: 'Hospitality & Project Line' },
    { name: 'Dealers', href: '#dealers', subtitle: 'B2B Wholesale & Network' },
    { name: 'About', href: '#about', subtitle: 'Rajkot Manufacturing' },
    { name: 'Contact', href: '#contact', subtitle: 'Factory Address & WhatsApp' },
  ];

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavLinkClick = (e, link) => {
    setMobileMenuOpen(false);
    const targetId = link.href.replace('#', '');
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className="main-header">
        <div className="wrap bar">
          <a href="#top" className="brand-logo-wrap" aria-label="Aventa Enterprise Home">
            {/* Main Brand Logo */}
            <img 
              src="/logo-dark.png"
              srcSet="/logo-dark@2x.png 2x, /logo-dark.png 1x"
              alt="Aventa Enterprise" 
              height="48"
              width="254"
              className="header-brand-img"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/logo.svg';
              }}
            />
          </a>

          {/* Desktop Navigation - Normal Clean Links */}
          <nav className="main-nav" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link)}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="header-actions-wrap" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a 
              className="btn header-wa-btn" 
              href="https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%27d%20like%20to%20enquire%20about%20your%20bathroom%20accessories." 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>

            {/* Mobile 3-line hamburger menu button */}
            <button 
              type="button" 
              className="mobile-menu-trigger" 
              onClick={() => setMobileMenuOpen(true)}
              onTouchEnd={(e) => {
                e.preventDefault();
                setMobileMenuOpen(true);
              }}
              aria-label="Open navigation menu"
              title="Navigation Menu"
            >
              <Menu size={22} color="var(--ink)" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered via createPortal into document.body - Full Screen with NO empty space */}
      {mobileMenuOpen && typeof document !== 'undefined' && createPortal(
        <div 
          className="mobile-drawer-fullscreen"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 9999999,
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            animation: 'fadeInDrawer 0.2s ease-out'
          }}
        >
          {/* Drawer Top Header - Full Width */}
          <div 
            style={{
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--line)',
              backgroundColor: '#ffffff',
              position: 'sticky',
              top: 0,
              zIndex: 10
            }}
          >
            <img 
              src="/logo-dark.png"
              srcSet="/logo-dark@2x.png 2x, /logo-dark.png 1x"
              alt="Aventa Enterprise" 
              height="38"
              style={{ height: '38px', width: 'auto', display: 'block' }}
            />
            <button 
              type="button" 
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: '1px solid var(--line)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                padding: 0
              }}
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation links - Full Screen Layout */}
          <nav style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--brass)', fontWeight: 700, paddingLeft: '6px', marginBottom: '4px' }}>
              Navigation Menu
            </div>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 20px',
                  borderRadius: '16px',
                  textDecoration: 'none',
                  backgroundColor: 'var(--champagne-50, #fbf9f4)',
                  border: '1px solid var(--line)',
                  transition: 'all 0.2s'
                }}
              >
                <div>
                  <span style={{ fontSize: '17px', fontWeight: 700, color: 'var(--ink)', display: 'block', letterSpacing: '0.02em' }}>
                    {link.name}
                  </span>
                  <span style={{ fontSize: '12.5px', color: 'var(--muted)', display: 'block', marginTop: '2px' }}>
                    {link.subtitle}
                  </span>
                </div>
                <ArrowRight size={20} color="var(--brass)" />
              </a>
            ))}
          </nav>

          {/* Drawer Bottom Actions */}
          <div style={{ padding: '20px', borderTop: '1px solid var(--line)', backgroundColor: '#ffffff', marginTop: 'auto' }}>
            <button 
              type="button" 
              className="btn"
              style={{ width: '100%', justifyContent: 'center', minHeight: '48px', fontSize: '15px' }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDealerModal();
              }}
            >
              Dealer Pricing Request
            </button>

            <a 
              href="https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%20would%20like%20to%20enquire%20about%20your%20products." 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn ghost"
              style={{ width: '100%', justifyContent: 'center', marginTop: '10px', minHeight: '48px', fontSize: '15px' }}
            >
              <MessageCircle size={18} />
              <span>WhatsApp Factory Desk</span>
            </a>

            <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '12px', color: 'var(--muted)' }}>
              <p style={{ fontWeight: 600, color: 'var(--ink)', margin: 0, fontSize: '13px' }}>Aventa Enterprise</p>
              <p style={{ margin: '3px 0 0', lineHeight: 1.45 }}>Rameshwar Chowk, Opp. Kesav Hardware, Bol Bala Main Road, Rajkot, Gujarat - 360 002.</p>
              <p style={{ margin: '4px 0 0', color: 'var(--brass-dark)', fontWeight: 600 }}>+91 97372 47396</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
