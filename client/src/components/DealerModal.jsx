import React, { useState } from 'react';
import { X, MessageCircle, Building2, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

export default function DealerModal({ onClose }) {
  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [estimatedVolume, setEstimatedVolume] = useState('50k - 1 Lakh/month');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.submitDealerInquiry({
        businessName,
        contactPerson,
        phone,
        email,
        city,
        state,
        estimatedVolume,
        message
      });
      setSubmitted(true);
      if (res.whatsAppLink) {
        window.open(res.whatsAppLink, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      console.error(err);
      const text = `Hello Aventa, I'm ${contactPerson} from ${businessName} in ${city}. We are applying for authorized dealer pricing.`;
      window.open(`https://wa.me/919737247396?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay active" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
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
            <span className="eyebrow" style={{ fontSize: '11px' }}>Authorized Distribution</span>
            <h3 style={{ fontSize: '22px' }}>Dealer & Trade Pricing Application</h3>
          </div>
          <button 
            type="button" 
            className="btn ghost sm" 
            onClick={onClose}
            style={{ width: '36px', height: '36px', padding: 0, borderRadius: '50%' }}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '36px 0' }}>
              <CheckCircle2 size={48} color="var(--brass)" style={{ margin: '0 auto 16px' }} />
              <h4>Application Submitted!</h4>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: '8px 0 24px' }}>
                Our wholesale sales manager will contact you with wholesale catalog and margin slabs.
              </p>
              <button type="button" className="btn" onClick={onClose}>
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form-grid">
              <div>
                <label htmlFor="modal-biz">Business / Hardware Store Name</label>
                <input 
                  id="modal-biz" 
                  type="text" 
                  placeholder="e.g. Metro Ceramics & Sanitary" 
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  required 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label htmlFor="modal-contact">Contact Person</label>
                  <input 
                    id="modal-contact" 
                    type="text" 
                    placeholder="Owner / Buyer Name" 
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone">Mobile / WhatsApp</label>
                  <input 
                    id="modal-phone" 
                    type="tel" 
                    placeholder="+91 98765 43210" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label htmlFor="modal-city">City</label>
                  <input 
                    id="modal-city" 
                    type="text" 
                    placeholder="e.g. Pune, Rajkot, Nagpur" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="modal-state">State</label>
                  <input 
                    id="modal-state" 
                    type="text" 
                    placeholder="e.g. Gujarat, Maharashtra" 
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-volume">Estimated Monthly Procurement</label>
                <select 
                  id="modal-volume"
                  value={estimatedVolume}
                  onChange={(e) => setEstimatedVolume(e.target.value)}
                >
                  <option value="Under 50,000/month">Under ₹50,000 / month</option>
                  <option value="50k - 1 Lakh/month">₹50,000 - ₹1,00,000 / month</option>
                  <option value="1 Lakh - 3 Lakh/month">₹1,00,000 - ₹3,00,000 / month</option>
                  <option value="Above 3 Lakh/month">₹3,00,000+ / month (Major Stockist)</option>
                </select>
              </div>

              <div>
                <label htmlFor="modal-notes">Additional Requirements</label>
                <textarea 
                  id="modal-notes" 
                  rows="2"
                  placeholder="Need sample board, catalog, or specific finish availability..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn" style={{ width: '100%', marginTop: '6px' }} disabled={submitting}>
                <MessageCircle size={16} />
                <span>{submitting ? 'Submitting...' : 'Submit Application & Open WhatsApp'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
