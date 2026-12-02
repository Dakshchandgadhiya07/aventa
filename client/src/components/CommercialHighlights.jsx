import React from 'react';
import { ShieldCheck, Sparkles, Building2, Layers } from 'lucide-react';

export default function CommercialHighlights({ onExploreCommercial }) {
  const features = [
    {
      title: "Heavy-Duty Grab Bars",
      desc: "Architectural 18” & 24” grab bars in SS 304 with knurled non-slip grip, engineered to withstand over 150 kg loading for elderly and accessible bathrooms.",
      code: "VZ-5408",
      image: "/images/products/comm_MULTI_COLLECTION_VZ_5408_GRAB_BAR_REVISE_EDIT.webp"
    },
    {
      title: "Multi-Rod & 3-in-1 Swivels",
      desc: "Space-maximizing multi-tier towel rods and folding racks ideal for master bathrooms and boutique hotel suites.",
      code: "VZ-5406",
      image: "/images/products/comm_MULTI_COLLECTION_VZ_5406_MULTI_ROD_EDIT.webp"
    },
    {
      title: "8mm Toughened Glass Corners",
      desc: "Precision bevel-edged 8mm tempered safety glass with heavy brass wall clamps in Black, Gold, Rose Gold & Chrome.",
      code: "VZ-01",
      image: "/images/products/comm_GLASS_CORNER_VZ_01_GLASS_CORNER_8MM_GOLDEN.webp"
    },
    {
      title: "Architectural Robe Khutis",
      desc: "Solid CNC machined square hooks and 4-in-1 heavy strips that combine modern aesthetics with rugged durability.",
      code: "VZ-60",
      image: "/images/products/comm_KHUTI_COLLECTION_VZ_60_SQUARE_KHUTI_GOLD.webp"
    }
  ];

  return (
    <section id="commercial" className="alt" style={{ borderTop: '1px solid var(--line)' }}>
      <div className="wrap">
        <div style={{ maxWidth: '680px', marginBottom: '40px' }}>
          <p className="eyebrow">Projects & Hospitality</p>
          <h2>Commercial & Specialty Hardware</h2>
          <p className="sub">
            Engineered for high-traffic environments, luxury residential developments, and commercial hospitality spaces.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {features.map((item, idx) => (
            <div 
              key={idx}
              style={{
                background: 'var(--surface)',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}
            >
              <div 
                style={{
                  width: '100%',
                  aspectRatio: '16/10',
                  borderRadius: '14px',
                  background: 'radial-gradient(ellipse at 50% 40%, #ffffff 20%, #fbf9f4 60%, #eee7d9 100%)',
                  border: '1px solid rgba(163, 122, 54, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.9)'
                }}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 14px 22px rgba(20, 22, 28, 0.14)) drop-shadow(0 4px 8px rgba(163, 122, 54, 0.1))' }}
                />
              </div>

              <h3 style={{ fontSize: '20px' }}>{item.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.6, flex: 1 }}>
                {item.desc}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', paddingTop: '12px', borderTop: '1px solid var(--line)' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--brass-dark)' }}>
                  SS 304 High Grade
                </span>
                <button
                  type="button"
                  className="btn ghost sm"
                  style={{ padding: '4px 12px', minHeight: '32px', fontSize: '12px' }}
                  onClick={() => onExploreCommercial()}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
