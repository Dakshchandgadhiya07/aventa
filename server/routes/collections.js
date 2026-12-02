import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const collectionsPath = path.join(__dirname, '../data/collections.json');
const productsPath = path.join(__dirname, '../data/products.json');

const getCollections = () => JSON.parse(fs.readFileSync(collectionsPath, 'utf-8'));
const getProducts = () => JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

// GET /api/collections - List all collections with product counts
router.get('/', (req, res) => {
  try {
    const collections = getCollections();
    const products = getProducts();

    const result = collections.map(col => {
      const colProducts = products.filter(p => p.collectionId === col.id);
      return {
        ...col,
        productCount: colProducts.length,
        startingPrice: colProducts.length > 0 ? Math.min(...colProducts.map(p => p.startingMrp)) : 0
      };
    });

    res.json({ success: true, count: result.length, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to load collections', error: err.message });
  }
});

// GET /api/collections/:id - Get specific collection with all its products
router.get('/:id', (req, res) => {
  try {
    const collections = getCollections();
    const products = getProducts();
    const colId = req.params.id.toLowerCase();

    const collection = collections.find(c => c.id === colId);
    if (!collection) {
      return res.status(404).json({ success: false, message: `Collection '${colId}' not found` });
    }

    const colProducts = products.filter(p => p.collectionId === colId);

    res.json({
      success: true,
      data: {
        ...collection,
        productCount: colProducts.length,
        products: colProducts
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to load collection details', error: err.message });
  }
});

export default router;
