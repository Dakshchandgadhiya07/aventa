import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const productsPath = path.join(__dirname, '../data/products.json');
const getProducts = () => JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

// GET /api/products - Get all products with filters (collection, search, finish, min/max price)
router.get('/', (req, res) => {
  try {
    let products = getProducts();
    const { collection, search, finish, minPrice, maxPrice, limit, sort } = req.query;

    if (collection) {
      const colFilter = collection.toLowerCase();
      products = products.filter(p => p.collectionId === colFilter);
    }

    if (search) {
      const q = search.toLowerCase().trim();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.baseCode.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.collectionName.toLowerCase().includes(q)
      );
    }

    if (finish) {
      const fCode = finish.toUpperCase();
      products = products.filter(p => 
        p.variants.some(v => v.finishCode.toUpperCase() === fCode || v.finishName.toUpperCase().includes(fCode))
      );
    }

    if (minPrice) {
      products = products.filter(p => p.startingMrp >= Number(minPrice));
    }
    if (maxPrice) {
      products = products.filter(p => p.startingMrp <= Number(maxPrice));
    }

    if (sort === 'price_asc') {
      products.sort((a, b) => a.startingMrp - b.startingMrp);
    } else if (sort === 'price_desc') {
      products.sort((a, b) => b.startingMrp - a.startingMrp);
    } else if (sort === 'name') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (limit) {
      products = products.slice(0, Number(limit));
    }

    res.json({
      success: true,
      total: products.length,
      data: products
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to retrieve products', error: err.message });
  }
});

// GET /api/products/featured - Top highlight products for hero showcase
router.get('/featured', (req, res) => {
  try {
    const products = getProducts();
    // Select flagship items across collections
    const featuredCodes = ['RCH-06', 'RCH-04', 'SMR-06', 'SAT-06', 'DIV-06', 'VZ-5408', 'VZ-01'];
    let featured = products.filter(p => featuredCodes.includes(p.baseCode));
    if (featured.length === 0) {
      featured = products.slice(0, 6);
    }
    res.json({ success: true, count: featured.length, data: featured });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to load featured products', error: err.message });
  }
});

// GET /api/products/:id - Single product by ID or baseCode
router.get('/:id', (req, res) => {
  try {
    const products = getProducts();
    const id = req.params.id.toLowerCase();
    const product = products.find(p => p.id.toLowerCase() === id || p.baseCode.toLowerCase() === id);

    if (!product) {
      return res.status(404).json({ success: false, message: `Product '${id}' not found` });
    }

    // Related products from same collection
    const related = products
      .filter(p => p.collectionId === product.collectionId && p.id !== product.id)
      .slice(0, 4);

    res.json({
      success: true,
      data: {
        ...product,
        related
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to retrieve product details', error: err.message });
  }
});

export default router;
