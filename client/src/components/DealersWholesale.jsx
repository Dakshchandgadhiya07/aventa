import React, { useState } from 'react';
import { MessageCircle, Mail, Building, TrendingUp, Truck, Award } from 'lucide-react';
import { api } from '../services/api';

export default function DealersWholesale({ onOpenDealerModal }) {
  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.submitDealerInquiry({
        businessName,
        contactPerson,
        phone,
        city,
        message: 'Quick dealer price list request from website banner'
      });
      setSubmitted(true);
      if (res.whatsAppLink) {
        window.open(res.whatsAppLink, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      console.error(err);
      const text = `Hello Aventa, I'm ${contactPerson} from ${businessName} in ${city}. Please share dealer pricing and catalog.`;
      window.open(`https://wa.me/919737247396?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="dealers" className="alt">
      <div className="wrap">
        <div className="dealer-box">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <p className="eyebrow" style={{ color: 'var(--brass)' }}>B2B Partnerships</p>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: '14px' }}>
                Dealers & Wholesale
              </h2>
              <p className="sub" style={{ fontSize: '17px', marginBottom: '24px' }}>
                Stocking bathroom hardware? Ask for the dealer price list and bulk terms. We reply promptly on WhatsApp or email.
              </p>

              {/* Wholesale Perks */}
              <div style={{ display: 'grid', gap: '14px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <TrendingUp size={20} color="var(--brass)" />
                  <span style={{ fontSize: '15px' }}>High dealer margins with consistent stock availability</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Truck size={20} color="var(--brass)" />
                  <span style={{ fontSize: '15px' }}>Direct factory dispatch to transport hubs across India</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Award size={20} color="var(--brass)" />
                  <span style={{ fontSize: '15px' }}>Printed dealer catalogs & luxury sample boards provided</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <a 
                  className="btn" 
                  href="https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%27m%20a%20dealer%20and%20would%20like%20the%20dealer%20price%20list." 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                  <span>Request Dealer Prices</span>
                </a>
                <a 
                  className="btn ghost" 
                  href="mailto:aventaenterprise101@gmail.com?subject=Dealer%20enquiry"
                >
                  <Mail size={16} />
                  <span>Email Us</span>
                </a>
              </div>
            </div>

            {/* Quick Dealer Application Card */}
            <div 
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '28px',
                border: '1px solid var(--line)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.04)'
              }}
            >
              <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Request Wholesale Price List</h3>
              
              {submitted ? (
                <div style={{ padding: '24px 0', textAlign: 'center' }}>
                  <div style={{ color: 'var(--brass)', fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
                    Request Sent!
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
                    Thank you. Opening WhatsApp with our wholesale desk...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="form-grid">
                  <div>
                    <label htmlFor="dealer-biz">Shop / Business Name</label>
                    <input 
                      id="dealer-biz" 
                      type="text" 
                      placeholder="e.g. Royal Sanitary & Hardware" 
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      required 
                    />
                  </div>

                  <div>
                    <label htmlFor="dealer-person">Contact Person</label>
                    <input 
                      id="dealer-person" 
                      type="text" 
                      placeholder="Your Name" 
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      required 
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label htmlFor="dealer-phone">Phone / WhatsApp</label>
                      <input 
                        id="dealer-phone" 
                        type="tel" 
                        placeholder="+91 98765 43210" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required 
                      />
                    </div>
                    <div>
                      <label htmlFor="dealer-city">City</label>
                      <input 
                        id="dealer-city" 
                        type="text" 
                        placeholder="e.g. Surat" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required 
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn" 
                    style={{ width: '100%', marginTop: '6px' }}
                    disabled={submitting}
                  >
                    {submitting ? 'Sending Request...' : 'Get Dealer Price List'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
