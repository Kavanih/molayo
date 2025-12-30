import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from './Container.jsx';

export function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-white/40">
      <Container className="py-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="text-sm font-semibold text-ink-900">Your Everyday Store</div>
            <div className="text-sm text-ink-700">Premium imported household & lifestyle essentials.</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold text-ink-900">My account</div>
            <div className="grid gap-1 text-sm">
              <Link className="text-ink-700 hover:text-ink-900" to="/my-orders">
                My Orders
              </Link>
              <Link className="text-ink-700 hover:text-ink-900" to="/my-profile">
                My Profile
              </Link>
              <a
                className="text-ink-700 hover:text-ink-900"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold text-ink-900">Quick links</div>
            <div className="grid gap-1 text-sm">
              <Link className="text-ink-700 hover:text-ink-900" to="/cart">
                Cart
              </Link>
              <Link className="text-ink-700 hover:text-ink-900" to="/contact">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold text-ink-900">Store</div>
            <div className="grid gap-1 text-sm">
              <Link className="text-ink-700 hover:text-ink-900" to="/shop">
                Shop
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 text-xs text-ink-600">© {new Date().getFullYear()} Molayo. All rights reserved.</div>
      </Container>
    </footer>
  );
}
