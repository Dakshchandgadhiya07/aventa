import localCollections from '../data/collections.json';
import localProducts from '../data/products.json';

const API_BASE = '/api';

export const api = {
  // Collections
  async getCollections() {
    try {
      const res = await fetch(`${API_BASE}/collections`);
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Falling back to local collections dataset:', err.message);
      return localCollections;
    }
  },

  async getCollectionById(id) {
    try {
      const res = await fetch(`${API_BASE}/collections/${id}`);
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Falling back to local collection detail:', err.message);
      const col = localCollections.find(c => c.id === id);
      const products = localProducts.filter(p => p.collectionId === id);
      return { ...col, products };
    }
  },

  // Products
  async getProducts(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE}/products?${query}`);
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Falling back to local products dataset:', err.message);
      let list = [...localProducts];
      if (params.collection) {
        list = list.filter(p => p.collectionId === params.collection.toLowerCase());
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        list = list.filter(p => 
          p.name.toLowerCase().includes(q) ||
          p.baseCode.toLowerCase().includes(q) ||
          p.collectionName.toLowerCase().includes(q)
        );
      }
      return list;
    }
  },

  async getProductById(id) {
    try {
      const res = await fetch(`${API_BASE}/products/${id}`);
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Falling back to local product lookup:', err.message);
      return localProducts.find(p => p.id === id || p.baseCode === id);
    }
  },

  // Inquiries
  async submitInquiry(payload) {
    try {
      const res = await fetch(`${API_BASE}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to submit enquiry');
      return await res.json();
    } catch (err) {
      console.error('Enquiry submission error:', err);
      // Construct fallback WhatsApp link directly
      const text = `Hello Aventa, I'm ${payload.name || 'a customer'}${payload.city ? ' from ' + payload.city : ''}. I'd like to enquire about ${payload.product || 'bathroom accessories'}${payload.finish ? ', Finish: ' + payload.finish : ''}. Note: ${payload.message || ''}`;
      return {
        success: true,
        whatsAppLink: `https://wa.me/919737247396?text=${encodeURIComponent(text)}`,
        message: 'Direct WhatsApp link generated.'
      };
    }
  },

  // Dealer Inquiries
  async submitDealerInquiry(payload) {
    try {
      const res = await fetch(`${API_BASE}/dealers/inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to submit dealer inquiry');
      return await res.json();
    } catch (err) {
      console.error('Dealer inquiry error:', err);
      const text = `Hello Aventa, I'm ${payload.contactPerson} from ${payload.businessName} (${payload.city || 'India'}). We would like to request the dealer price list and catalog.`;
      return {
        success: true,
        whatsAppLink: `https://wa.me/919737247396?text=${encodeURIComponent(text)}`,
        message: 'Dealer WhatsApp enquiry link generated.'
      };
    }
  },

  // Admin Inquiries List
  async getInquiries() {
    try {
      const res = await fetch(`${API_BASE}/inquiries`);
      if (!res.ok) throw new Error('Failed to fetch inquiries');
      const data = await res.json();
      return data.data;
    } catch (err) {
      return [];
    }
  },

  // Company Profile
  async getCompanyProfile() {
    try {
      const res = await fetch(`${API_BASE}/company`);
      if (!res.ok) throw new Error('Failed to fetch company profile');
      const data = await res.json();
      return data.data;
    } catch (err) {
      return null;
    }
  }
};
