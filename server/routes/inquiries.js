import express from 'express';
import { saveInquiry, readDB } from '../data/db.js';

const router = express.Router();

const WHATSAPP_PHONE = '919737247396';

// Helper to generate WhatsApp deep link
const createWhatsAppLink = ({ name, city, message, product, finish, code, mrp }) => {
  let text = `Hello Aventa, I'm ${name || 'a customer'}`;
  if (city) text += ` from ${city}`;
  text += `.`;

  if (product) {
    text += ` I'd like to enquire about ${product}`;
    if (finish) text += `, Finish: ${finish}`;
    text += `.`;
  }

  if (message) {
    text += ` Note: ${message}`;
  }

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
};

// POST /api/inquiries - Submit an inquiry
router.post('/', (req, res) => {
  try {
    const { name, phone, email, city, message, product, finish, code, mrp, collection } = req.body;

    if (!name && !phone && !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least your name or contact details to submit an enquiry.'
      });
    }

    const inquiryRecord = saveInquiry({
      name: name?.trim() || 'Anonymous',
      phone: phone?.trim() || '',
      email: email?.trim() || '',
      city: city?.trim() || '',
      message: message?.trim() || '',
      product: product || null,
      finish: finish || null,
      code: code || null,
      mrp: mrp || null,
      collection: collection || null
    });

    const waLink = createWhatsAppLink({
      name,
      city,
      message,
      product,
      finish,
      code,
      mrp
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry received successfully! Our sales team will get in touch shortly.',
      inquiryId: inquiryRecord.id,
      whatsAppLink: waLink,
      data: inquiryRecord
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to record enquiry',
      error: err.message
    });
  }
});

// GET /api/inquiries - List inquiries for admin
router.get('/', (req, res) => {
  try {
    const db = readDB();
    res.json({
      success: true,
      count: db.inquiries.length,
      data: db.inquiries
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to retrieve enquiries', error: err.message });
  }
});

// GET /api/inquiries/stats - Summary statistics
router.get('/stats', (req, res) => {
  try {
    const db = readDB();
    const inquiries = db.inquiries;

    const byCollection = {};
    const byCity = {};

    inquiries.forEach(inq => {
      const col = inq.collection || 'General';
      byCollection[col] = (byCollection[col] || 0) + 1;
      if (inq.city) {
        byCity[inq.city] = (byCity[inq.city] || 0) + 1;
      }
    });

    res.json({
      success: true,
      stats: {
        totalInquiries: inquiries.length,
        totalDealers: db.dealerInquiries.length,
        byCollection,
        topCities: Object.entries(byCity).sort((a,b) => b[1] - a[1]).slice(0, 5)
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to generate stats', error: err.message });
  }
});

export default router;
