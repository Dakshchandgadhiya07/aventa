import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import collectionsRouter from './routes/collections.js';
import productsRouter from './routes/products.js';
import inquiriesRouter from './routes/inquiries.js';
import dealersRouter from './routes/dealers.js';
import companyRouter from './routes/company.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static images & public root assets
app.use('/images', express.static(path.join(__dirname, 'public/images')));
app.use('/images', express.static(path.join(__dirname, '../client/dist/images')));
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/collections', collectionsRouter);
app.use('/api/products', productsRouter);
app.use('/api/inquiries', inquiriesRouter);
app.use('/api/dealers', dealersRouter);
app.use('/api/company', companyRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Aventa Enterprise API'
  });
});

// Serve frontend if client build exists
const clientDistPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientDistPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/images')) {
    return next();
  }
  res.sendFile(path.join(clientDistPath, 'index.html'), (err) => {
    if (err) {
      res.json({
        message: 'Aventa Enterprise Express API is live. React frontend client is running separately in development mode or can be built via npm run build.'
      });
    }
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ success: false, message: 'Internal server error', error: err.message });
});

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(` Aventa Enterprise API Server running on port ${PORT}`);
  console.log(` http://localhost:${PORT}/api/collections`);
  console.log(` http://localhost:${PORT}/api/products`);
  console.log(` http://localhost:${PORT}/api/company`);
  console.log(`===============================================`);
});
