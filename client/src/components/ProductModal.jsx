import React, { useState } from 'react';
import { X, MessageCircle, Shield, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

export default function ProductModal({ product, initialVariant, onClose }) {
  if (!product) return null;

  const variants = product.variants || [];
  const [selectedVariant, setSelectedVariant] = useState(initialVariant || variants[0] || {});
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerMessage, setCustomerMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const finish = selectedVariant.finishName || 'Standard';

  // WhatsApp enquiry strictly using Product Name, Collection and Finish (NO CODE, NO PRICE)
  const waMessage = `Hello Aventa, I’m interested in ${product.collectionName} ${product.name}, Finish: ${finish}.${customerName ? " Name: " + customerName : ""}${customerCity ? " from " + customerCity : ""}. Please share catalogue details and availability.`;
  const waLink = `https://wa.me/919737247396?text=${encodeURIComponent(waMessage)}`;

  const handleSubmitEnquiry = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.submitInquiry({
        name: customerName,
        city: customerCity,
        message: customerMessage,
        product: product.name,
        collection: product.collectionName,
        finish: finish
      });
      setSubmitted(true);
      if (res.whatsAppLink) {
        window.open(res.whatsAppLink, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      console.error(err);
      window.open(waLink, '_blank', 'noopener,noreferrer');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay active" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '820px' }}>
        {/* Header bar */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 24px',
            borderBottom: '1px solid var(--line)'
          }}
        >
          <div>
            <span className="eyebrow" style={{ fontSize: '11px' }}>{product.collectionName} Collection</span>
            <h3 style={{ fontSize: '24px', marginTop: '4px' }}>{product.name}</h3>
          </div>
          <button 
            type="button" 
            className="btn ghost sm"
            onClick={onClose}
            style={{ width: '36px', height: '36px', padding: 0, borderRadius: '50%' }}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {/* Image & Finish selector */}
          <div>
            <div 
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                background: 'radial-gradient(ellipse at 50% 38%, #ffffff 20%, #fbf9f4 60%, #eee6d8 100%)',
                border: '1px solid rgba(163, 122, 54, 0.22)',
                aspectRatio: '1/1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '26px',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.95)'
              }}
            >
              <img 
                src={selectedVariant.image || product.defaultImage} 
                alt={`${product.name} - ${finish}`}
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%', 
                  width: 'auto', 
                  height: 'auto', 
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 20px 32px rgba(20, 22, 28, 0.16)) drop-shadow(0 6px 14px rgba(163, 122, 54, 0.15))'
                }}
              />
            </div>

            {/* Finish / Color swatches */}
            <div style={{ marginTop: '20px' }}>
              <label style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '8px', display: 'block' }}>
                Select Color: <span style={{ color: 'var(--brass)', fontWeight: 700 }}>{finish}</span>
              </label>
              <div className="swatches" style={{ gap: '12px' }}>
                {variants.map((v, i) => (
                  <button
                    key={v.finishCode || i}
                    type="button"
                    className={`swatch-btn ${v.finishName === finish ? 'active' : ''}`}
                    style={{ backgroundColor: v.finishColor, width: '34px', height: '34px' }}
                    onClick={() => setSelectedVariant(v)}
                    title={v.finishName}
                  />
                ))}
              </div>
            </div>

            {/* Specifications - No Codes, No Prices */}
            <div 
              style={{
                marginTop: '20px',
                padding: '16px',
                borderRadius: '14px',
                background: 'var(--champagne-100)',
                border: '1px solid rgba(163, 122, 54, 0.2)',
                display: 'grid',
                gap: '8px',
                fontSize: '13px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Collection:</span>
                <span style={{ color: 'var(--brass-dark)', fontWeight: 600 }}>{product.collectionName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Grade:</span>
                <span>{product.material || 'SS 304 High Grade Stainless Steel'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Color / Finish:</span>
                <span style={{ fontWeight: 600 }}>{finish}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--muted)' }}>Coating Type:</span>
                <span>Advanced Vacuum PVD / High Mirror Chrome</span>
              </div>
            </div>
          </div>

          {/* Direct Factory Inquiry Form */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ paddingBottom: '16px', borderBottom: '1px solid var(--line)' }}>
              <div style={{ fontSize: '12px', color: 'var(--brass)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
                Factory Direct Enquiry
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--ink)', margin: '4px 0' }}>
                {product.name} ({finish})
              </div>
              <small style={{ color: 'var(--muted)' }}>
                Direct supply from Aventa manufacturing facility, Rajkot, Gujarat.
              </small>
            </div>

            {/* Direct Enquiry Form */}
            <form onSubmit={handleSubmitEnquiry} style={{ marginTop: '18px', display: 'grid', gap: '14px', flex: 1 }}>
              <div>
                <label htmlFor="modal-name">Your Name</label>
                <input 
                  id="modal-name"
                  type="text" 
                  placeholder="e.g. Rajesh Patel" 
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="modal-city">City / State</label>
                <input 
                  id="modal-city"
                  type="text" 
                  placeholder="e.g. Rajkot, Ahmedabad, Mumbai" 
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="modal-msg">Enquiry / Quantity</label>
                <textarea 
                  id="modal-msg"
                  rows="2"
                  placeholder="e.g. Looking for bathroom sets for home / hotel project."
                  value={customerMessage}
                  onChange={(e) => setCustomerMessage(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gap: '10px', marginTop: 'auto' }}>
                <button type="submit" className="btn" disabled={submitting}>
                  <MessageCircle size={16} />
                  <span>{submitting ? 'Connecting...' : 'Enquire on WhatsApp'}</span>
                </button>

                <a 
                  className="btn ghost sm" 
                  href={waLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ textAlign: 'center' }}
                >
                  Direct Factory WhatsApp Desk
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
