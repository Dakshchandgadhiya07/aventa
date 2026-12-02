import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer({ onOpenInquiriesModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ padding: '44px 0 100px', borderTop: '1px solid var(--line)', color: 'var(--muted)', fontSize: '14px' }}>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a href="#top" style={{ display: 'inline-block' }}>
            <img 
              src="/logo-dark.png" 
              srcSet="/logo-dark@2x.png 2x, /logo-dark.png 1x"
              alt="Aventa Enterprise" 
              style={{ height: '38px', width: 'auto', objectFit: 'contain' }} 
            />
          </a>
          <div>
            © {new Date().getFullYear()} Aventa Enterprise · Rameshwar Chowk, Opp. Kesav Hardware, Bol Bala Main Road, Rajkot, Gujarat - 360 002.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            type="button" 
            onClick={onOpenInquiriesModal}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--muted)', 
              fontSize: '13px', 
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Admin Inquiries
          </button>

          <button 
            type="button" 
            onClick={scrollToTop} 
            className="btn ghost sm"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 14px' }}
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
