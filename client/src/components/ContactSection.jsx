import React, { useState } from 'react';
import { Phone, Mail, Globe, MapPin, Send, MessageCircle, CheckCircle } from 'lucide-react';
import { api } from '../services/api';

export default function ContactSection({ collectionName }) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    collectionName ? `Hello Aventa, I would like to enquire about the ${collectionName}.` : ''
  );
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.submitInquiry({
        name,
        city,
        phone,
        message,
        collection: collectionName || 'General Contact Form'
      });
      setSuccess(true);
      if (res.whatsAppLink) {
        window.open(res.whatsAppLink, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      console.error(err);
      const text = `Hello Aventa, I'm ${name}${city ? " from " + city : ""}. ${message}`;
      window.open(`https://wa.me/919737247396?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="alt">
      <div className="wrap two-cols">
        {/* Contact Info */}
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2>Contact us</h2>
          
          <address style={{ fontStyle: 'normal', color: 'var(--ink)', fontSize: '16px', lineHeight: 1.7, margin: '20px 0' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <MapPin size={20} color="var(--brass)" style={{ marginTop: '4px', flexShrink: 0 }} />
              <div>
                <strong>Aventa Enterprise</strong><br />
                Rameshwar Chowk, Opp. Kesav Hardware,<br />
                Bol Bala Main Road, Rajkot, Gujarat - 360 002.
              </div>
            </div>
          </address>

          <ul style={{ listStyle: 'none', display: 'grid', gap: '14px', marginTop: '24px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Phone size={18} color="var(--brass)" />
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href="tel:+919737247396" style={{ color: 'var(--ink)', textDecoration: 'underline' }}>
                  +91 97372 47396
                </a>
                <span>·</span>
                <a href="tel:+919313909504" style={{ color: 'var(--ink)', textDecoration: 'underline' }}>
                  +91 93139 09504
                </a>
              </div>
            </li>

            <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Mail size={18} color="var(--brass)" />
              <a href="mailto:aventaenterprise101@gmail.com" style={{ color: 'var(--ink)', textDecoration: 'underline' }}>
                aventaenterprise101@gmail.com
              </a>
            </li>

            <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Globe size={18} color="var(--brass)" />
              <a href="https://www.aventabath.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)' }}>
                www.aventabath.com
              </a>
            </li>
          </ul>

          <div style={{ marginTop: '32px' }}>
            <a 
              className="btn" 
              href="https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%20have%20an%20enquiry%20regarding%20your%20bathroom%20fittings." 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              <span>Direct WhatsApp Chat</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div 
          style={{
            background: 'var(--surface)',
            borderRadius: '20px',
            padding: '32px',
            border: '1px solid var(--line)'
          }}
        >
          <h3 style={{ fontSize: '22px', marginBottom: '18px' }}>Send Direct Enquiry</h3>

          {success ? (
            <div style={{ padding: '36px 0', textAlign: 'center' }}>
              <CheckCircle size={48} color="var(--brass)" style={{ margin: '0 auto 16px' }} />
              <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>Thank you!</h4>
              <p style={{ color: 'var(--muted)', fontSize: '15px', marginBottom: '20px' }}>
                Your enquiry has been received by our sales team. We are also redirecting you to WhatsApp for immediate assistance.
              </p>
              <button 
                type="button" 
                className="btn ghost sm" 
                onClick={() => {
                  setSuccess(false);
                  setName('');
                  setCity('');
                  setPhone('');
                  setMessage('');
                }}
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form-grid">
              <div>
                <label htmlFor="contact-n">Your name</label>
                <input 
                  id="contact-n" 
                  type="text"
                  placeholder="e.g. Anand Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                  autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="contact-phone">Phone / WhatsApp Number</label>
                <input 
                  id="contact-phone" 
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                />
              </div>

              <div>
                <label htmlFor="contact-c">City</label>
                <input 
                  id="contact-c" 
                  type="text"
                  placeholder="e.g. Rajkot, Delhi, Mumbai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  autoComplete="address-level2"
                />
              </div>

              <div>
                <label htmlFor="contact-m">What are you looking for?</label>
                <textarea 
                  id="contact-m" 
                  rows="3"
                  placeholder="Tell us about the collections or products you are interested in..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn" 
                style={{ width: '100%', marginTop: '6px' }}
                disabled={loading}
              >
                <Send size={15} />
                <span>{loading ? 'Submitting...' : 'Send Enquiry on WhatsApp'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
