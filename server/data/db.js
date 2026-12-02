import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'database.json');

const initialData = {
  inquiries: [],
  dealerInquiries: [],
  brochureDownloads: []
};

// Initialize database file if not exists
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
}

export const readDB = () => {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database file:', err);
    return initialData;
  }
};

export const writeDB = (data) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing to database file:', err);
    return false;
  }
};

export const saveInquiry = (inquiry) => {
  const db = readDB();
  const newInquiry = {
    id: 'INQ-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(Math.random() * 1000),
    ...inquiry,
    createdAt: new Date().toISOString(),
    status: 'new'
  };
  db.inquiries.unshift(newInquiry);
  writeDB(db);
  return newInquiry;
};

export const saveDealerInquiry = (dealerData) => {
  const db = readDB();
  const newDealer = {
    id: 'DLR-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(Math.random() * 1000),
    ...dealerData,
    createdAt: new Date().toISOString(),
    status: 'pending_review'
  };
  db.dealerInquiries.unshift(newDealer);
  writeDB(db);
  return newDealer;
};
