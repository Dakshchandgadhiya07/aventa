import React, { useState, useRef } from 'react';
import { MessageCircle, Eye } from 'lucide-react';

export default function ProductCard({ product, collection, onOpenModal }) {
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const figureRef = useRef(null);
  const imgRef = useRef(null);

  // Available variants for this product
  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [
        {
          finishCode: 'C',
          finishName: 'Chrome',
          finishColor: '#d5d8dc',
          image: product.defaultImage
        }
      ];

  const currentVariant = variants[selectedFinishIdx] || variants[0];

  // 3D subtle tilt interaction for card figure
  const handlePointerMove = (e) => {
    if (!figureRef.current || !imgRef.current) return;
    const r = figureRef.current.getBoundingClientRect();
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const rx = (0.5 - (e.clientY - r.top) / r.height) * 8;
    imgRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
  };

  const handlePointerLeave = () => {
    if (!imgRef.current) return;
    imgRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  };

  // WhatsApp enquiry strictly using Product Name, Collection and Finish (NO CODE, NO PRICE)
  const waMessage = `Hello Aventa, I’d like to enquire about ${product.collectionName} ${product.name} in ${currentVariant.finishName} finish.`;
  const waLink = `https://wa.me/919737247396?text=${encodeURIComponent(waMessage)}`;

  return (
    <article 
      className="product-card"
      onClick={() => onOpenModal && onOpenModal(product, currentVariant)}
      style={{ cursor: 'pointer' }}
    >
      <figure 
        ref={figureRef}
        className="card-figure"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <img 
          ref={imgRef}
          src={currentVariant.image || product.defaultImage} 
          alt={`${product.name}, ${product.collectionName} collection`}
          width="800" 
          height="800" 
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = product.defaultImage;
          }}
        />

        {/* Quick view details pill */}
        <div 
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '999px',
            padding: '5px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--brass-dark)',
            border: '1px solid var(--brass-border)',
            boxShadow: '0 4px 12px rgba(163, 122, 54, 0.12)'
          }}
        >
          <Eye size={13} />
          <span>Details</span>
        </div>
      </figure>

      <div className="card-body">
        <h3 className="card-title">
          {product.name}
        </h3>

        {/* Finish Color Swatches */}
        <div 
          className="swatches" 
          role="group" 
          aria-label="Available Colors & Finishes"
          onClick={(e) => e.stopPropagation()}
          style={{ marginTop: '10px' }}
        >
          {variants.map((v, i) => (
            <button
              key={v.finishCode || i}
              type="button"
              className={`swatch-btn ${i === selectedFinishIdx ? 'active' : ''}`}
              style={{ backgroundColor: v.finishColor }}
              aria-label={v.finishName}
              title={v.finishName}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFinishIdx(i);
              }}
            />
          ))}
        </div>

        {/* Color / Finish Name */}
        <div className="finish-label" style={{ marginTop: '6px', fontWeight: 600 }}>
          Color: <span style={{ color: 'var(--brass-dark)' }}>{currentVariant.finishName}</span>
        </div>

        {/* Direct WhatsApp Enquiry */}
        <a 
          className="btn" 
          href={waLink} 
          target="_blank" 
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{ marginTop: 'auto', width: '100%', minHeight: '44px' }}
        >
          <MessageCircle size={15} />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
