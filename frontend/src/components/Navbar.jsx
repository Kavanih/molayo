import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Container } from './Container.jsx';
import { Logo } from './Logo.jsx';
import { Icon } from './Icon.jsx';
import { useCart } from '../store/cart.jsx';
import { useAdmin } from '../store/admin.jsx';

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-full px-3 py-2 text-sm transition ${
          isActive ? 'bg-ink-900 text-white' : 'text-ink-800 hover:bg-ink-50'
        }`
      }
      end
    >
      {children}
    </NavLink>
  );
}

export function Navbar() {
  const cart = useCart();
  const admin = useAdmin();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [loginHint, setLoginHint] = useState(false);

  function goCart(e) {
    if (!admin.isAuthed) {
      e.preventDefault();
      setLoginHint(true);
      setTimeout(() => setLoginHint(false), 1800);
      navigate('/admin?next=%2Fcart');
      return;
    }
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/70 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Logo className="h-8 w-auto" />
          <span className="text-sm font-semibold tracking-[0.28em] text-ink-900">MOLAYO</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/shop">Shop</NavItem>
          <NavItem to="/contact">Contact</NavItem>
          {admin.isAuthed ? <NavItem to="/admin/dashboard">Admin</NavItem> : null}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/cart" onClick={goCart} className="relative rounded-full p-2 text-ink-900 hover:bg-ink-50">
            <Icon name="cart" className="h-6 w-6" />
            {cart.count > 0 ? (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink-900 px-1 text-[11px] font-semibold text-white"
              >
                {cart.count}
              </motion.span>
            ) : null}
          </Link>

          {loginHint ? (
            <div className="hidden rounded-full bg-ink-900 px-3 py-2 text-xs font-semibold text-white md:block">
              Please login to view cart
            </div>
          ) : null}

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full px-3 py-2 text-ink-900 hover:bg-ink-50 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-ink-100 bg-white/80 backdrop-blur md:hidden">
          <Container className="py-3">
            <div className="grid gap-2">
              <NavLink
                to="/"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-ink-900 hover:bg-ink-50"
                end
              >
                Home
              </NavLink>
              <NavLink
                to="/shop"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-ink-900 hover:bg-ink-50"
              >
                Shop
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-ink-900 hover:bg-ink-50"
              >
                Contact Us
              </NavLink>
              {admin.isAuthed ? (
                <NavLink
                  to="/admin/dashboard"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-ink-900 hover:bg-ink-50"
                >
                  Admin
                </NavLink>
              ) : null}
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
