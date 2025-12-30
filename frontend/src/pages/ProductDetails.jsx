import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';
import { api } from '../lib/api.js';
import { formatMoney } from '../lib/format.js';
import { useCart } from '../store/cart.jsx';

export function ProductDetails() {
  const { slug } = useParams();
  const cart = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');
    api
      .product(slug)
      .then((r) => mounted && setProduct(r.product))
      .catch((e) => mounted && setError(e.message || 'Failed to load'))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [slug]);

  const img = useMemo(() => product?.images?.[0], [product]);

  return (
    <Container>
      <div className="mb-5">
        <Link to="/shop" className="text-sm text-ink-700 hover:text-ink-900">
          Back to shop
        </Link>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">Loading…</div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-white/60 p-6 text-sm text-red-700">{error}</div>
      ) : !product ? (
        <div className="rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">Not found.</div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white/70 shadow-soft">
            <div className="aspect-[4/3] bg-ink-50">
              {img ? <img src={img} alt={product.name} className="h-full w-full object-cover" /> : null}
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-ink-900">{product.name}</h1>
              <div className="mt-3 flex items-baseline gap-3">
                <div className="text-xl font-semibold text-ink-900">{formatMoney(product.price, product.currency)}</div>
                {product.compareAtPrice ? (
                  <div className="text-sm text-ink-500 line-through">{formatMoney(product.compareAtPrice, product.currency)}</div>
                ) : null}
              </div>
              <div className="mt-2 text-sm text-ink-600">In stock: {product.inventory}</div>
            </div>

            <div className="rounded-2xl border border-ink-100 bg-white/60 p-5 text-sm leading-relaxed text-ink-700">
              {product.description}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button className="w-full sm:w-auto" onClick={() => cart.add(product.id, 1)} disabled={product.inventory <= 0}>
                Add to cart
              </Button>
              <Link to="/cart" className="w-full sm:w-auto">
                <Button variant="soft" className="w-full sm:w-auto">
                  Go to cart
                </Button>
              </Link>
            </div>

            <div className="rounded-2xl border border-ink-100 bg-white/60 p-5">
              <div className="text-sm font-semibold text-ink-900">Why Molayo</div>
              <div className="mt-1 text-sm text-ink-700">Minimal, premium imports with transparent pricing and quick confirmations.</div>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}
