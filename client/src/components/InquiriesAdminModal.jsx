import React, { useEffect, useState } from 'react';
import { X, RefreshCw, MessageSquare, Briefcase, Calendar, MapPin, Hash } from 'lucide-react';
import { api } from '../services/api';

export default function InquiriesAdminModal({ onClose }) {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('inquiries');

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await api.getInquiries();
      setInquiries(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="modal-overlay active" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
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
            <h3 style={{ fontSize: '22px' }}>Enquiry Management Dashboard</h3>
            <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
              Live submissions recorded in Express backend database
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button 
              type="button" 
              className="btn ghost sm" 
              onClick={loadData}
              title="Refresh entries"
              style={{ padding: '6px 12px' }}
            >
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
              <span>Refresh</span>
            </button>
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
        </div>

        <div style={{ padding: '24px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--muted)' }}>
              Loading inquiries from server...
            </div>
          ) : inquiries.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--muted)' }}>
              <MessageSquare size={36} color="var(--brass)" style={{ margin: '0 auto 12px', opacity: 0.7 }} />
              <h4>No Customer Inquiries Yet</h4>
              <p style={{ fontSize: '14px', marginTop: '6px' }}>
                When customers submit the inquiry forms or click WhatsApp, records are saved here in Express database.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '14px', maxHeight: '60vh', overflowY: 'auto' }}>
              {inquiries.map((inq) => (
                <div 
                  key={inq.id}
                  style={{
                    background: 'var(--bg2)',
                    borderRadius: '12px',
                    padding: '16px 20px',
                    border: '1px solid var(--line)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <strong style={{ fontSize: '16px', color: 'var(--ink)' }}>{inq.name}</strong>
                        {inq.city && (
                          <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <MapPin size={12} /> {inq.city}
                          </span>
                        )}
                      </div>
                      {inq.phone && (
                        <div style={{ fontSize: '13px', color: 'var(--brass)', marginTop: '2px' }}>
                          Phone: {inq.phone}
                        </div>
                      )}
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--brass)', background: 'rgba(205,176,122,0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                        {inq.id}
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '4px' }}>
                        {new Date(inq.createdAt).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {inq.product && (
                    <div style={{ marginTop: '10px', fontSize: '13px', color: 'var(--ink)', padding: '8px 12px', background: 'var(--surface)', borderRadius: '8px' }}>
                      Product: <strong>{inq.product}</strong> · Finish: {inq.finish || 'Standard'}
                    </div>
                  )}

                  {inq.message && (
                    <div style={{ marginTop: '8px', fontSize: '13px', color: 'var(--muted)', fontStyle: 'italic' }}>
                      "{inq.message}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
