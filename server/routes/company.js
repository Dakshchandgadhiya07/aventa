import express from 'express';

const router = express.Router();

const companyProfile = {
  name: "Aventa Enterprise",
  tagline: "Born from contrast, designed for harmony.",
  subtext: "Premium stainless steel bathroom accessories manufactured in Rajkot, Gujarat. Direct supply to homeowners, contractors, architects, and dealer networks pan-India.",
  address: {
    street: "Rameshwar Chowk, Opp. Kesav Hardware, Bol Bala Main Road",
    city: "Rajkot",
    state: "Gujarat",
    pincode: "360 002",
    country: "India",
    formatted: "Rameshwar Chowk, Opp. Kesav Hardware, Bol Bala Main Road, Rajkot, Gujarat - 360 002."
  },
  contacts: {
    primaryPhone: "+91 97372 47396",
    secondaryPhone: "+91 93139 09504",
    email: "aventaenterprise101@gmail.com",
    website: "https://www.aventabath.com",
    whatsapp: "https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%27d%20like%20to%20enquire%20about%20your%20bathroom%20accessories."
  },
  keyHighlights: [
    {
      title: "Own Brand, Own Manufacturing",
      desc: "Direct from our precision manufacturing unit in Rajkot without middleman markups."
    },
    {
      title: "PVD Coating Technology",
      desc: "Vacuum-deposited titanium nitride coatings in PVD Brush Gold, Rose Gold, and Jet Black."
    },
    {
      title: "SS 304 High Corrosion Resistance",
      desc: "Forged with superior nickel-chromium alloys ensuring decades of rust-free brilliance."
    },
    {
      title: "Pan-India Express Dispatch",
      desc: "Swift courier and freight delivery across all tier-1, tier-2, and tier-3 towns in India."
    }
  ],
  finishesAvailable: [
    { name: "PVD Brush Gold", code: "BG", hex: "#c8a971" },
    { name: "PVD Rose Gold", code: "RG", hex: "#c98a7b" },
    { name: "PVD Gold", code: "G", hex: "#d1b15e" },
    { name: "Jet Black", code: "ZB", hex: "#1b1b1d" },
    { name: "Chrome Mirror", code: "C", hex: "#d5d8dc" },
    { name: "Antique Brass", code: "AQ", hex: "#8d7a3f" },
    { name: "Satin Brush", code: "ST", hex: "#c9c6bf" }
  ]
};

router.get('/', (req, res) => {
  res.json({ success: true, data: companyProfile });
});

export default router;
