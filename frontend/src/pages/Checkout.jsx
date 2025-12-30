import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';
import { Field, Input } from '../components/Field.jsx';
import { api } from '../lib/api.js';
import { formatMoney } from '../lib/format.js';
import { useCart } from '../store/cart.jsx';

export function Checkout() {
  const cart = useCart();

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    addressLine1: '',
    city: '',
    state: ''
  });

  useEffect(() => {
    let mounted = true;
    setLoadingProducts(true);
    api
      .products()
      .then((r) => mounted && setProducts(r.products || []))
      .finally(() => mounted && setLoadingProducts(false));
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
        return { productId, qty, product: p, lineTotal: p.price * qty };
      })
      .filter(Boolean);
  }, [cart.items, products]);

  const subtotal = useMemo(() => lines.reduce((a, l) => a + l.lineTotal, 0), [lines]);

  async function submit() {
    setError('');

    if (lines.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    if (!form.fullName || !form.email || !form.phone || !form.addressLine1 || !form.city || !form.state) {
      setError('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customer: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          addressLine1: form.addressLine1,
          city: form.city,
          state: form.state,
          country: 'Nigeria'
        },
        items: lines.map((l) => ({ productId: l.productId, qty: l.qty }))
      };

      const res = await api.checkout(payload);
      setConfirmation(res.order);
      cart.clear();
    } catch (e) {
      setError(e.message || 'Checkout failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Container>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">Checkout</h2>
          <div className="text-sm text-ink-700">Secure checkout flow (dummy payment for now).</div>
        </div>
        <Link to="/cart" className="text-sm text-ink-700 hover:text-ink-900">
          Back to cart
        </Link>
      </div>

      {confirmation ? (
        <div className="mt-6 rounded-3xl border border-ink-100 bg-white/70 p-6 shadow-soft">
          <div className="text-sm font-semibold text-ink-900">Order confirmed</div>
          <div className="mt-2 text-sm text-ink-700">Order ID: {confirmation.id}</div>
          <div className="mt-2 text-sm text-ink-700">Payment: {confirmation.payment?.status}</div>
          <div className="mt-4 text-base font-semibold text-ink-900">Total: {formatMoney(confirmation.totals?.total || 0, 'NGN')}</div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/shop">
              <Button>Continue shopping</Button>
            </Link>
            <Link to="/admin">
              <Button variant="soft">Admin dashboard</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-ink-100 bg-white/70 p-6 shadow-sm">
              <div className="text-sm font-semibold text-ink-900">Customer details</div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Full name">
                  <Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Your name" />
                </Field>
                <Field label="Email">
                  <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
                </Field>
                <Field label="Phone">
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" />
                </Field>
                <Field label="State">
                  <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="State" />
                </Field>
                <Field label="City">
                  <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" />
                </Field>
                <Field label="Address" hint="We’ll use this for delivery (dummy shipping for now).">
                  <Input
                    value={form.addressLine1}
                    onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
                    placeholder="Street address"
                  />
                </Field>
              </div>

              {error ? <div className="mt-4 rounded-2xl border border-red-200 bg-white/60 p-3 text-sm text-red-700">{error}</div> : null}

              <Button className="mt-5 w-full sm:w-auto" onClick={submit} disabled={submitting || loadingProducts}>
                {submitting ? 'Processing…' : 'Confirm order'}
              </Button>
              <div className="mt-3 text-xs text-ink-600">This is a simulated payment flow designed to be replaced by a real gateway later.</div>
            </div>
          </div>

          <div className="rounded-3xl border border-ink-100 bg-white/70 p-6 shadow-sm">
            <div className="text-sm font-semibold text-ink-900">Your order</div>
            {loadingProducts ? (
              <div className="mt-3 text-sm text-ink-600">Loading…</div>
            ) : lines.length === 0 ? (
              <div className="mt-3 text-sm text-ink-600">Cart is empty.</div>
            ) : (
              <div className="mt-4 space-y-3">
                {lines.map((l) => (
                  <div key={l.productId} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-ink-900">{l.product.name}</div>
                      <div className="text-xs text-ink-600">Qty {l.qty}</div>
                    </div>
                    <div className="text-sm font-semibold text-ink-900">{formatMoney(l.lineTotal, 'NGN')}</div>
                  </div>
                ))}
                <div className="h-px bg-ink-100" />
                <div className="flex items-center justify-between text-sm text-ink-700">
                  <span>Total</span>
                  <span className="text-base font-semibold text-ink-900">{formatMoney(subtotal, 'NGN')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Container>
  );
}
