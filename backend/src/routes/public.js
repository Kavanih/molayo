const express = require('express');
const { getDb } = require('../db');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ ok: true });
});

router.get('/categories', (req, res) => {
  const db = getDb();
  res.json({ categories: db.categories });
});

router.get('/site', (req, res) => {
  const db = getDb();
  res.json({ site: db.site || null });
});

router.get('/products', (req, res) => {
  const db = getDb();
  const { q, category, featured } = req.query;

  let items = [...db.products];

  if (category) {
    const cat = db.categories.find((c) => c.slug === category || c.id === category);
    if (cat) items = items.filter((p) => p.categoryId === cat.id);
  }

  if (featured === 'true') items = items.filter((p) => p.featured);

  if (q) {
    const qq = String(q).toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(qq) ||
        p.description.toLowerCase().includes(qq) ||
        p.slug.toLowerCase().includes(qq)
    );
  }

  res.json({ products: items });
});

router.get('/products/:slug', (req, res) => {
  const db = getDb();
  const product = db.products.find((p) => p.slug === req.params.slug || p.id === req.params.slug);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ product });
});

module.exports = { publicRouter: router };
