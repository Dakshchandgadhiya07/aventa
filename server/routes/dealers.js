import express from 'express';
import { saveDealerInquiry, readDB } from '../data/db.js';

const router = express.Router();
const WHATSAPP_PHONE = '919737247396';

// POST /api/dealers/inquiry - Submit dealer / wholesale request
router.post('/inquiry', (req, res) => {
  try {
    const { businessName, contactPerson, phone, email, city, state, gstNumber, estimatedVolume, message } = req.body;

    if (!businessName || !contactPerson || (!phone && !email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide business name, contact person name, and phone number or email.'
      });
    }

    const record = saveDealerInquiry({
      businessName: businessName.trim(),
      contactPerson: contactPerson.trim(),
      phone: phone?.trim() || '',
      email: email?.trim() || '',
      city: city?.trim() || '',
      state: state?.trim() || '',
      gstNumber: gstNumber?.trim() || '',
      estimatedVolume: estimatedVolume || 'Not specified',
      message: message?.trim() || ''
    });

    const waMsg = `Hello Aventa, I'm ${contactPerson} from ${businessName} (${city || 'India'}). We are interested in becoming an authorized dealer / stockist for Aventa Bathroom Accessories. Please share the dealer price list and wholesale catalog.`;
    const waLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waMsg)}`;

    res.status(201).json({
      success: true,
      message: 'Dealer application submitted! Our wholesale manager will contact you with dealer margins and catalog.',
      dealerId: record.id,
      whatsAppLink: waLink,
      data: record
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to process dealer application', error: err.message });
  }
});

// GET /api/dealers/inquiries - List dealer inquiries
router.get('/inquiries', (req, res) => {
  try {
    const db = readDB();
    res.json({
      success: true,
      count: db.dealerInquiries.length,
      data: db.dealerInquiries
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to list dealer requests', error: err.message });
  }
});

export default router;
