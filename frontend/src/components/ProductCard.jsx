import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatMoney } from '../lib/format.js';
import { Button } from './Button.jsx';
import { useCart } from '../store/cart.jsx';

export function ProductCard({ product }) {
  const cart = useCart();
  const img = product.images?.[0];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="group overflow-hidden rounded-2xl border border-ink-100 bg-white/70 shadow-sm"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-50">
          {img ? (
            <img
              src={img}
              alt={product.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : null}
          {product.featured ? (
            <div className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-ink-900 backdrop-blur">
              Featured
            </div>
          ) : null}
        </div>

        <div className="space-y-2 p-4">
          <div className="text-sm font-semibold text-ink-900 line-clamp-2">{product.name}</div>
          <div className="flex items-baseline gap-2">
            <div className="text-sm font-semibold text-ink-900">{formatMoney(product.price, product.currency)}</div>
            {product.compareAtPrice ? (
              <div className="text-xs text-ink-500 line-through">{formatMoney(product.compareAtPrice, product.currency)}</div>
            ) : null}
          </div>
          <div className="text-xs text-ink-600 line-clamp-2">{product.description}</div>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <Button className="w-full" onClick={() => cart.add(product.id, 1)}>
          Add to cart
        </Button>
      </div>
    </motion.div>
  );
}
