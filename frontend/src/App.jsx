import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import { CartProvider } from './store/cart.jsx';
import { AdminProvider } from './store/admin.jsx';
import { useAdmin } from './store/admin.jsx';

import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';

import { Home } from './pages/Home.jsx';
import { Shop } from './pages/Shop.jsx';
import { ProductDetails } from './pages/ProductDetails.jsx';
import { Cart } from './pages/Cart.jsx';
import { Checkout } from './pages/Checkout.jsx';
import { AdminLogin } from './pages/AdminLogin.jsx';
import { AdminDashboard } from './pages/AdminDashboard.jsx';
import { Contact } from './pages/Contact.jsx';
import { MyOrders } from './pages/MyOrders.jsx';
import { MyProfile } from './pages/MyProfile.jsx';
import { NotFound } from './pages/NotFound.jsx';

function RequireAdmin({ children }) {
  const admin = useAdmin();
  const location = useLocation();
  if (!admin.isAuthed) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/admin?next=${next}`} replace />;
  }
  return children;
}

function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="min-h-[calc(100vh-64px)]"
    >
      {children}
    </motion.div>
  );
}

function Shell() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-6 pb-12">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <Page>
                  <Home />
                </Page>
              }
            />
            <Route
              path="/shop"
              element={
                <Page>
                  <Shop />
                </Page>
              }
            />
            <Route
              path="/product/:slug"
              element={
                <Page>
                  <ProductDetails />
                </Page>
              }
            />
            <Route
              path="/cart"
              element={
                <RequireAdmin>
                  <Page>
                    <Cart />
                  </Page>
                </RequireAdmin>
              }
            />
            <Route
              path="/checkout"
              element={
                <RequireAdmin>
                  <Page>
                    <Checkout />
                  </Page>
                </RequireAdmin>
              }
            />
            <Route
              path="/admin"
              element={
                <Page>
                  <AdminLogin />
                </Page>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <RequireAdmin>
                  <Page>
                    <AdminDashboard />
                  </Page>
                </RequireAdmin>
              }
            />
            <Route
              path="/contact"
              element={
                <Page>
                  <Contact />
                </Page>
              }
            />
            <Route
              path="/my-orders"
              element={
                <Page>
                  <MyOrders />
                </Page>
              }
            />
            <Route
              path="/my-profile"
              element={
                <Page>
                  <MyProfile />
                </Page>
              }
            />
            <Route
              path="*"
              element={
                <Page>
                  <NotFound />
                </Page>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <CartProvider>
          <Shell />
        </CartProvider>
      </AdminProvider>
    </BrowserRouter>
  );
}
