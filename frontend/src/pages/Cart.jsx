import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';
import { Input } from '../components/Field.jsx';
import { api } from '../lib/api.js';
import { formatMoney } from '../lib/format.js';
import { useCart } from '../store/cart.jsx';

export function Cart() {
  const cart = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api
      .products()
      .then((r) => mounted && setProducts(r.products || []))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const lines = useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p]));
    return Object.entries(cart.items)
      .map(([productId, qty]) => {
        const p = map.get(productId);
        if (!p) return null;
        return {
          productId,
          qty,
          product: p,
          lineTotal: p.price * qty
        };
      })
      .filter(Boolean);
  }, [cart.items, products]);

  const subtotal = useMemo(() => lines.reduce((a, l) => a + l.lineTotal, 0), [lines]);

  return (
    <Container>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">Cart</h2>
          <div className="text-sm text-ink-700">Review items before checkout.</div>
        </div>
        <Button variant="ghost" onClick={() => cart.clear()} disabled={Object.keys(cart.items).length === 0}>
          Clear
        </Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {loading ? (
            <div className="rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">Loading…</div>
          ) : lines.length === 0 ? (
            <div className="rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">
              Your cart is empty. <Link to="/shop" className="font-medium text-ink-900">Shop now</Link>.
            </div>
          ) : (
            <div className="space-y-3">
              {lines.map((l) => (
                <div key={l.productId} className="flex gap-4 rounded-2xl border border-ink-100 bg-white/70 p-4">
                  <div className="h-16 w-20 overflow-hidden rounded-xl bg-ink-50">
                    {l.product.images?.[0] ? (
                      <img src={l.product.images[0]} alt={l.product.name} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-ink-900">{l.product.name}</div>
                        <div className="mt-1 text-xs text-ink-600">{formatMoney(l.product.price, l.product.currency)} each</div>
                      </div>
                      <div className="text-sm font-semibold text-ink-900">{formatMoney(l.lineTotal, l.product.currency)}</div>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="w-28">
                        <Input
                          type="number"
                          min={1}
                          value={l.qty}
                          onChange={(e) => cart.setQty(l.productId, Number(e.target.value || 1))}
                        />
                      </div>
                      <Button variant="soft" onClick={() => cart.setQty(l.productId, 0)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-ink-100 bg-white/70 p-5 shadow-sm">
          <div className="text-sm font-semibold text-ink-900">Summary</div>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between text-ink-700">
              <span>Subtotal</span>
              <span className="font-semibold text-ink-900">{formatMoney(subtotal, 'NGN')}</span>
            </div>
            <div className="flex items-center justify-between text-ink-700">
              <span>Shipping</span>
              <span className="font-semibold text-ink-900">{formatMoney(0, 'NGN')}</span>
            </div>
            <div className="h-px bg-ink-100" />
            <div className="flex items-center justify-between text-ink-700">
              <span>Total</span>
              <span className="text-base font-semibold text-ink-900">{formatMoney(subtotal, 'NGN')}</span>
            </div>
          </div>

          <Button
            className="mt-5 w-full"
            disabled={lines.length === 0}
            onClick={() => navigate('/checkout')}
          >
            Checkout
          </Button>
          <div className="mt-3 text-xs text-ink-600">Payment is simulated for now. You’ll still get an order confirmation.</div>
        </div>
      </div>
    </Container>
  );
}
