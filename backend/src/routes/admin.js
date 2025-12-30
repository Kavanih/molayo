const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');

const { config } = require('../config');
const { getDb, saveDb } = require('../db');
const { uid, slugify } = require('../utils/ids');
const { requireAdmin } = require('../middleware/auth');
const { validateBody } = require('../middleware/validate');

const router = express.Router();

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

router.post('/admin/login', validateBody(LoginSchema), async (req, res) => {
  const db = getDb();
  const isSameEmail = String(req.body.email).toLowerCase() === String(db.admin.email).toLowerCase();
  if (!isSameEmail) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(req.body.password, db.admin.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ role: 'admin', email: db.admin.email }, config.jwtSecret, { expiresIn: '8h' });
  res.json({ token });
});

router.get('/admin/me', requireAdmin, (req, res) => {
  res.json({ admin: { email: req.admin.email } });
});

router.get('/admin/products', requireAdmin, (req, res) => {
  const db = getDb();
  res.json({ products: db.products });
});

const UpsertProductSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  categoryId: z.string().min(1),
  price: z.number().int().min(0),
  compareAtPrice: z.number().int().min(0).optional(),
  currency: z.string().default('NGN'),
  inventory: z.number().int().min(0),
  images: z.array(z.string().url()).default([]),
  featured: z.boolean().default(false)
});

router.post('/admin/products', requireAdmin, validateBody(UpsertProductSchema), (req, res) => {
  const db = getDb();
  const category = db.categories.find((c) => c.id === req.body.categoryId);
  if (!category) return res.status(400).json({ error: 'Invalid categoryId' });

  const product = {
    id: uid('prd'),
    name: req.body.name,
    slug: slugify(req.body.name),
    description: req.body.description,
    categoryId: req.body.categoryId,
    price: req.body.price,
    compareAtPrice: req.body.compareAtPrice,
    currency: req.body.currency,
    inventory: req.body.inventory,
    images: req.body.images,
    featured: req.body.featured,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.products.unshift(product);
  saveDb(db);
  res.status(201).json({ product });
});

router.put('/admin/products/:id', requireAdmin, validateBody(UpsertProductSchema), (req, res) => {
  const db = getDb();
  const idx = db.products.findIndex((p) => p.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: 'Product not found' });

  const category = db.categories.find((c) => c.id === req.body.categoryId);
  if (!category) return res.status(400).json({ error: 'Invalid categoryId' });

  db.products[idx] = {
    ...db.products[idx],
    ...req.body,
    slug: slugify(req.body.name),
    updatedAt: new Date().toISOString()
  };

  saveDb(db);
  res.json({ product: db.products[idx] });
});

router.delete('/admin/products/:id', requireAdmin, (req, res) => {
  const db = getDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== req.params.id);
  if (db.products.length === before) return res.status(404).json({ error: 'Product not found' });
  saveDb(db);
  res.json({ ok: true });
});

router.get('/admin/categories', requireAdmin, (req, res) => {
  const db = getDb();
  res.json({ categories: db.categories });
});

const CreateCategorySchema = z.object({
  name: z.string().min(2)
});

router.post('/admin/categories', requireAdmin, validateBody(CreateCategorySchema), (req, res) => {
  const db = getDb();
  const slug = slugify(req.body.name);
  if (db.categories.some((c) => c.slug === slug)) return res.status(409).json({ error: 'Category exists' });

  const category = { id: uid('cat'), name: req.body.name, slug };
  db.categories.push(category);
  saveDb(db);
  res.status(201).json({ category });
});

router.get('/admin/orders', requireAdmin, (req, res) => {
  const db = getDb();
  res.json({ orders: db.orders });
});

router.get('/admin/site', requireAdmin, (req, res) => {
  const db = getDb();
  res.json({ site: db.site || null });
});

const UpdateSiteSchema = z.object({
  site: z.any()
});

router.put('/admin/site', requireAdmin, validateBody(UpdateSiteSchema), (req, res) => {
  const db = getDb();
  db.site = req.body.site;
  saveDb(db);
  res.json({ site: db.site });
});

const UpdateOrderStatusSchema = z.object({
  status: z.enum(['confirmed', 'processing', 'shipped', 'delivered', 'cancelled'])
});

router.put('/admin/orders/:id/status', requireAdmin, validateBody(UpdateOrderStatusSchema), (req, res) => {
  const db = getDb();
  const order = db.orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  order.status = req.body.status;
  order.updatedAt = new Date().toISOString();
  saveDb(db);
  res.json({ order });
});

module.exports = { adminRouter: router };
