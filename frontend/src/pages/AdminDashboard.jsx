import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';
import { Field, Input, Select, Textarea } from '../components/Field.jsx';
import { api } from '../lib/api.js';
import { formatMoney } from '../lib/format.js';
import { useAdmin } from '../store/admin.jsx';

export function AdminDashboard() {
  const admin = useAdmin();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [newCategory, setNewCategory] = useState('');

  const [productDraft, setProductDraft] = useState({
    name: '',
    description: '',
    categoryId: '',
    price: 0,
    compareAtPrice: 0,
    inventory: 0,
    imageUrl: '',
    featured: false
  });

  useEffect(() => {
    if (!admin.isAuthed) {
      navigate('/admin');
      return;
    }

    let mounted = true;
    setLoading(true);
    setError('');

    Promise.all([api.adminMe(admin.token), api.adminCategories(admin.token), api.adminProducts(admin.token), api.adminOrders(admin.token)])
      .then(([, c, p, o]) => {
        if (!mounted) return;
        setCategories(c.categories || []);
        setProducts(p.products || []);
        setOrders(o.orders || []);
        setProductDraft((d) => ({ ...d, categoryId: c.categories?.[0]?.id || '' }));
      })
      .catch((e) => {
        if (!mounted) return;
        setError(e.message || 'Failed to load');
        if (e.status === 401) admin.logout();
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [admin, navigate]);

  const productMap = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  async function refresh() {
    if (!admin.token) return;
    const [c, p, o] = await Promise.all([api.adminCategories(admin.token), api.adminProducts(admin.token), api.adminOrders(admin.token)]);
    setCategories(c.categories || []);
    setProducts(p.products || []);
    setOrders(o.orders || []);
  }

  async function createCategory() {
    setError('');
    if (!newCategory.trim()) return;
    try {
      await api.adminCreateCategory(admin.token, newCategory.trim());
      setNewCategory('');
      await refresh();
    } catch (e) {
      setError(e.message || 'Failed to create category');
    }
  }

  async function createProduct() {
    setError('');
    if (!productDraft.name.trim() || !productDraft.description.trim() || !productDraft.categoryId) {
      setError('Please provide name, description, and category.');
      return;
    }

    try {
      const payload = {
        name: productDraft.name.trim(),
        description: productDraft.description.trim(),
        categoryId: productDraft.categoryId,
        price: Number(productDraft.price) || 0,
        compareAtPrice: productDraft.compareAtPrice ? Number(productDraft.compareAtPrice) : undefined,
        currency: 'NGN',
        inventory: Number(productDraft.inventory) || 0,
        images: productDraft.imageUrl ? [productDraft.imageUrl] : [],
        featured: Boolean(productDraft.featured)
      };

      await api.adminCreateProduct(admin.token, payload);
      setProductDraft({ name: '', description: '', categoryId: categories[0]?.id || '', price: 0, compareAtPrice: 0, inventory: 0, imageUrl: '', featured: false });
      await refresh();
    } catch (e) {
      setError(e.message || 'Failed to create product');
    }
  }

  async function deleteProduct(id) {
    setError('');
    try {
      await api.adminDeleteProduct(admin.token, id);
      await refresh();
    } catch (e) {
      setError(e.message || 'Failed to delete');
    }
  }

  async function updateOrderStatus(id, status) {
    setError('');
    try {
      await api.adminUpdateOrderStatus(admin.token, id, status);
      await refresh();
    } catch (e) {
      setError(e.message || 'Failed to update order');
    }
  }

  if (!admin.isAuthed) return null;

  return (
    <Container>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">Admin Dashboard</h2>
          <div className="text-sm text-ink-700">Manage products, inventory, categories, and orders.</div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/shop">
            <Button variant="soft">View store</Button>
          </Link>
          <Button variant="ghost" onClick={admin.logout}>
            Logout
          </Button>
        </div>
      </div>

      {error ? <div className="mt-5 rounded-2xl border border-red-200 bg-white/60 p-3 text-sm text-red-700">{error}</div> : null}

      {loading ? (
        <div className="mt-6 rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">Loading…</div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-ink-100 bg-white/70 p-5 shadow-sm">
            <div className="text-sm font-semibold text-ink-900">Categories</div>
            <div className="mt-3 space-y-2">
              {categories.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-2xl border border-ink-100 bg-white/60 px-3 py-2">
                  <div className="text-sm font-medium text-ink-900">{c.name}</div>
                  <div className="text-xs text-ink-600">{c.slug}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <Input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="New category name" />
              <Button onClick={createCategory}>Add</Button>
            </div>
          </div>

          <div className="rounded-3xl border border-ink-100 bg-white/70 p-5 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-ink-900">Products</div>
              <div className="text-xs text-ink-600">{products.length} items</div>
            </div>

            <div className="mt-4 grid gap-4 rounded-3xl border border-ink-100 bg-white/60 p-4 md:grid-cols-2">
              <Field label="Name">
                <Input value={productDraft.name} onChange={(e) => setProductDraft({ ...productDraft, name: e.target.value })} />
              </Field>
              <Field label="Category">
                <Select
                  value={productDraft.categoryId}
                  onChange={(e) => setProductDraft({ ...productDraft, categoryId: e.target.value })}
                >
                  <option value="">Select</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <div className="md:col-span-2">
                <Field label="Description">
                  <Textarea value={productDraft.description} onChange={(e) => setProductDraft({ ...productDraft, description: e.target.value })} />
                </Field>
              </div>
              <Field label="Price (NGN)">
                <Input type="number" value={productDraft.price} onChange={(e) => setProductDraft({ ...productDraft, price: e.target.value })} />
              </Field>
              <Field label="Compare-at (optional)">
                <Input
                  type="number"
                  value={productDraft.compareAtPrice}
                  onChange={(e) => setProductDraft({ ...productDraft, compareAtPrice: e.target.value })}
                />
              </Field>
              <Field label="Inventory">
                <Input
                  type="number"
                  value={productDraft.inventory}
                  onChange={(e) => setProductDraft({ ...productDraft, inventory: e.target.value })}
                />
              </Field>
              <Field label="Image URL">
                <Input value={productDraft.imageUrl} onChange={(e) => setProductDraft({ ...productDraft, imageUrl: e.target.value })} />
              </Field>
              <div className="flex items-center justify-between rounded-2xl border border-ink-100 bg-white/60 px-3 py-2 md:col-span-2">
                <div className="text-sm font-medium text-ink-900">Featured</div>
                <input
                  type="checkbox"
                  checked={productDraft.featured}
                  onChange={(e) => setProductDraft({ ...productDraft, featured: e.target.checked })}
                  className="h-5 w-5 accent-ink-900"
                />
              </div>
              <Button className="md:col-span-2" onClick={createProduct}>
                Create product
              </Button>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {products.slice(0, 12).map((p) => (
                <div key={p.id} className="rounded-2xl border border-ink-100 bg-white/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-ink-900">{p.name}</div>
                      <div className="mt-1 text-xs text-ink-600">
                        {formatMoney(p.price, p.currency)} · Stock {p.inventory}
                      </div>
                    </div>
                    <Button variant="danger" onClick={() => deleteProduct(p.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            {products.length > 12 ? <div className="mt-3 text-xs text-ink-600">Showing first 12 products.</div> : null}
          </div>

          <div className="rounded-3xl border border-ink-100 bg-white/70 p-5 shadow-sm lg:col-span-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-ink-900">Orders</div>
              <div className="text-xs text-ink-600">{orders.length} total</div>
            </div>

            {orders.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">No orders yet.</div>
            ) : (
              <div className="mt-4 space-y-3">
                {orders.slice(0, 10).map((o) => (
                  <div key={o.id} className="rounded-2xl border border-ink-100 bg-white/60 p-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-ink-900">{o.id}</div>
                        <div className="mt-1 text-xs text-ink-600">{o.customer?.fullName} · {o.customer?.email}</div>
                        <div className="mt-1 text-xs text-ink-600">Total {formatMoney(o.totals?.total || 0, o.totals?.currency || 'NGN')}</div>
                        <div className="mt-2 grid gap-1 text-xs text-ink-700">
                          {(o.items || []).slice(0, 3).map((it) => (
                            <div key={it.productId} className="truncate">
                              {it.qty} × {productMap.get(it.productId)?.name || it.name}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>
                          <option value="confirmed">confirmed</option>
                          <option value="processing">processing</option>
                          <option value="shipped">shipped</option>
                          <option value="delivered">delivered</option>
                          <option value="cancelled">cancelled</option>
                        </Select>
                      </div>
                    </div>
                  </div>
                ))}
                {orders.length > 10 ? <div className="text-xs text-ink-600">Showing latest 10 orders.</div> : null}
              </div>
            )}
          </div>
        </div>
      )}
    </Container>
  );
}
