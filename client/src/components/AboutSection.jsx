import React from 'react';
import { Factory, ShieldCheck, Truck, Palette, Compass, Hammer } from 'lucide-react';

export default function AboutSection() {
  const highlights = [
    {
      title: 'Own Brand, Own Manufacturing',
      desc: 'Enquire directly with the maker in Rajkot. No middle distributors or inflated catalog commissions.',
      icon: Factory
    },
    {
      title: 'Delivery Across India',
      desc: 'Tell us your city and quantity. We dispatch via verified transport networks with safe bubble-foam packaging.',
      icon: Truck
    },
    {
      title: 'Finishes to Match Your Design',
      desc: 'PVD Brush Gold, PVD Rose Gold, Jet Black, Satin & Chrome. Perfect harmony for any bathroom architecture.',
      icon: Palette
    },
    {
      title: 'SS 304 Grade Quality Guarantee',
      desc: 'Engineered with genuine Austenitic stainless steel alloy providing supreme rust resistance in humid bath zones.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="about">
      <div className="wrap two-cols">
        <div>
          <p className="eyebrow">Crafted in Rajkot</p>
          <h2>About Aventa</h2>
          <p className="sub" style={{ margin: '14px 0 20px', fontSize: '17px' }}>
            Aventa Enterprise makes bathroom accessories under its own brand, Aventa. Homeowners, contractors, interior designers, and dealers across India can order directly from us.
          </p>
          <p className="sub" style={{ marginBottom: '28px' }}>
            Prefer to see the products first? Meet us at our manufacturing unit or request our sample collection box.
          </p>

          <div style={{ display: 'flex', gap: '14px' }}>
            <a 
              className="btn" 
              href="https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%20would%20like%20to%20visit%20your%20manufacturing%20unit%20in%20Rajkot." 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Visit Our Factory
            </a>
            <a className="btn ghost" href="#contact">
              Contact Us
            </a>
          </div>
        </div>

        <div>
          <ul className="feature-list">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <li key={i}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <Icon size={18} color="var(--brass)" />
                    <strong style={{ fontSize: '18px', color: 'var(--ink)' }}>{h.title}</strong>
                  </div>
                  <span className="sub" style={{ fontSize: '14px' }}>{h.desc}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
