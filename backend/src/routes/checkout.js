const express = require('express');
const { z } = require('zod');
const { getDb, saveDb } = require('../db');
const { uid } = require('../utils/ids');
const { validateBody } = require('../middleware/validate');

const router = express.Router();

const CheckoutSchema = z.object({
  customer: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(6),
    addressLine1: z.string().min(5),
    city: z.string().min(2),
    state: z.string().min(2),
    country: z.string().min(2).default('Nigeria')
  }),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        qty: z.number().int().min(1)
      })
    )
    .min(1)
});

router.post('/checkout', validateBody(CheckoutSchema), (req, res) => {
  const db = getDb();

  const orderItems = [];
  let subtotal = 0;

  for (const item of req.body.items) {
    const product = db.products.find((p) => p.id === item.productId);
    if (!product) return res.status(400).json({ error: 'Invalid product in cart' });
    if (product.inventory < item.qty) {
      return res.status(400).json({ error: `Insufficient inventory for ${product.name}` });
    }

    const lineTotal = product.price * item.qty;
    subtotal += lineTotal;

    orderItems.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      qty: item.qty,
      image: product.images?.[0] || null,
      lineTotal
    });
  }

  const paymentReference = uid('pay');
  const payment = {
    provider: 'dummy',
    status: 'paid',
    reference: paymentReference
  };

  for (const item of req.body.items) {
    const product = db.products.find((p) => p.id === item.productId);
    product.inventory -= item.qty;
    product.updatedAt = new Date().toISOString();
  }

  const shipping = 0;
  const total = subtotal + shipping;

  const order = {
    id: uid('ord'),
    status: 'confirmed',
    customer: req.body.customer,
    items: orderItems,
    totals: { subtotal, shipping, total, currency: 'NGN' },
    payment,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.orders.unshift(order);
  saveDb(db);

  res.json({
    ok: true,
    order: {
      id: order.id,
      status: order.status,
      totals: order.totals,
      payment: order.payment,
      createdAt: order.createdAt
    }
  });
});

module.exports = { checkoutRouter: router };
