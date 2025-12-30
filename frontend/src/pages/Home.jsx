import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { Icon } from '../components/Icon.jsx';
import { api } from '../lib/api.js';

export function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    let mounted = true;
    Promise.all([api.products({ featured: true }), api.categories(), api.site()])
      .then(([p, c, s]) => {
        if (!mounted) return;
        setFeatured(p.products || []);
        setCategories(c.categories || []);
        setSite(s.site || null);
      })
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const heroImages = site?.home?.hero?.images || [];
  useEffect(() => {
    if (!heroImages.length) return;
    const t = setInterval(() => {
      setHeroIdx((i) => (i + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(t);
  }, [heroImages.length]);

  const categoryLinks = useMemo(() => {
    return categories.slice(0, 5).map((c) => ({ name: c.name, slug: c.slug }));
  }, [categories]);

  return (
    <Container>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="text-3xl font-semibold tracking-tight text-ink-900 md:text-5xl"
          >
            Quality imports for a calmer, better-looking home.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.05 }}
            className="max-w-xl text-base leading-relaxed text-ink-700"
          >
            Molayo curates premium household and lifestyle essentials — from smart organization to cookware and creator kits.
            Minimal design, reliable quality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.1 }}
            className="flex flex-wrap gap-2"
          >
            {categoryLinks.map((c) => (
              <Link
                key={c.slug}
                to={`/shop?category=${encodeURIComponent(c.slug)}`}
                className="rounded-full border border-ink-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-ink-800 hover:bg-white"
              >
                {c.name}
              </Link>
            ))}
          </motion.div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/shop">
              <Button className="w-full sm:w-auto">Shop now</Button>
            </Link>
            <Link to="/cart">
              <Button variant="soft" className="w-full sm:w-auto">
                View cart
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-ink-100 bg-white/70 p-4">
              <div className="text-xs font-semibold text-ink-900">Curated</div>
              <div className="mt-1 text-xs text-ink-600">Imported essentials only</div>
            </div>
            <div className="rounded-2xl border border-ink-100 bg-white/70 p-4">
              <div className="text-xs font-semibold text-ink-900">Fast</div>
              <div className="mt-1 text-xs text-ink-600">Quick confirmations</div>
            </div>
            <div className="rounded-2xl border border-ink-100 bg-white/70 p-4">
              <div className="text-xs font-semibold text-ink-900">Premium</div>
              <div className="mt-1 text-xs text-ink-600">Clean, minimal look</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[28px] bg-gradient-to-br from-ink-200/40 via-white/10 to-sand-200/40 blur-2xl" />
          <div className="overflow-hidden rounded-[28px] border border-ink-100 bg-white/65 shadow-soft">
            <div className="relative aspect-[16/11] bg-ink-50">
              {heroImages.length ? (
                <>
                  <motion.img
                    key={heroImages[heroIdx]}
                    src={heroImages[heroIdx]}
                    alt="Molayo cover"
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/65 via-ink-900/20 to-transparent" />
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-ink-200/60 via-white/20 to-sand-200/60" />
              )}

              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <div className="text-sm font-semibold text-white">Premium imports, minimal look</div>
                  <div className="mt-1 text-xs text-white/80">Appliances, organization, cookware, hydration, creator tools.</div>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <Link to="/shop" className="w-full sm:w-auto">
                      <Button className="w-full sm:w-auto">Shop now</Button>
                    </Link>
                    <Link to="/shop?featured=true" className="w-full sm:w-auto">
                      <Button variant="soft" className="w-full sm:w-auto">
                        Featured picks
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border border-ink-100 bg-white/60 p-6 shadow-sm md:p-8">
        <div className="grid gap-5 md:grid-cols-4">
          {(site?.home?.highlights || []).slice(0, 4).map((h) => (
            <div key={h.title} className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink-50 text-ink-900">
                <Icon name={h.icon} className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-ink-900">{h.title}</div>
                <div className="mt-1 text-xs leading-relaxed text-ink-700">{h.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {(site?.home?.tiles || []).slice(0, 2).map((t) => (
          <Link
            key={t.title}
            to={t.href || '/shop'}
            className="group relative min-h-[360px] overflow-hidden rounded-3xl border border-ink-100 bg-white/70 shadow-soft md:min-h-[540px]"
          >
            <div className="absolute inset-0">
              {t.image ? (
                <img
                  src={t.image}
                  alt={t.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-r from-ink-900/70 via-ink-900/25 to-transparent" />
            </div>
            <div className="relative p-6 md:p-8">
              <div className="max-w-sm space-y-2">
                <div className="text-xl font-semibold tracking-tight text-white md:text-2xl">{t.title}</div>
                <div className="text-sm text-white/85">{t.subtitle}</div>
                <div className="pt-2">
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    {t.ctaLabel || 'Shop now'}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-14 rounded-3xl border border-ink-100 bg-white/60 p-6 shadow-sm md:p-8">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div className="space-y-2">
            <div className="text-sm font-semibold text-ink-900">Built for everyday use</div>
            <div className="text-sm text-ink-700">
              Mops, nano hooks, bottles, non-stick cookware, shoe racks, and content creation accessories.
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link to="/shop">
              <Button className="w-full sm:w-auto">Browse products</Button>
            </Link>
            <Link to="/admin">
              <Button variant="ghost" className="w-full sm:w-auto">
                Admin dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between gap-3">
          <div className="text-lg font-semibold tracking-tight text-ink-900">Featured picks</div>
          <Link className="text-sm font-medium text-ink-700 hover:text-ink-900" to="/shop">
            Explore all
          </Link>
        </div>

        {loading ? (
          <div className="mt-4 rounded-2xl border border-ink-100 bg-white/60 p-6 text-sm text-ink-600">Loading…</div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
