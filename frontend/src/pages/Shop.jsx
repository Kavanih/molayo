import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { Container } from '../components/Container.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { Input, Select } from '../components/Field.jsx';
import { api } from '../lib/api.js';

function useQuery() {
  const location = useLocation();
  return useMemo(() => new URLSearchParams(location.search), [location.search]);
}

export function Shop() {
  const query = useQuery();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(query.get('q') || '');
  const [category, setCategory] = useState(query.get('category') || '');
  const [featuredOnly, setFeaturedOnly] = useState(query.get('featured') === 'true');

  useEffect(() => {
    let mounted = true;
    api.categories().then((c) => mounted && setCategories(c.categories || []));
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api
      .products({ q: search, category, featured: featuredOnly ? true : undefined })
      .then((p) => mounted && setProducts(p.products || []))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [search, category, featuredOnly]);

  return (
    <Container>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">Shop</h2>
          <div className="text-sm text-ink-700">Imported household and lifestyle essentials.</div>
        </div>

        <div className="grid w-full gap-3 md:max-w-xl md:grid-cols-2">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products…" />
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink-200 bg-white/70 px-3 py-2 text-sm text-ink-900">
          <input
            type="checkbox"
            className="h-4 w-4 accent-ink-900"
            checked={featuredOnly}
            onChange={(e) => setFeaturedOnly(e.target.checked)}
          />
          Featured only
        </label>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">Loading…</div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">No products found.</div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
