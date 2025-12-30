import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';

export function NotFound() {
  return (
    <Container>
      <div className="mx-auto max-w-lg rounded-3xl border border-ink-100 bg-white/70 p-8 text-center shadow-soft">
        <div className="text-2xl font-semibold tracking-tight text-ink-900">Page not found</div>
        <div className="mt-2 text-sm text-ink-700">The page you’re looking for doesn’t exist.</div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/">
            <Button>Go home</Button>
          </Link>
          <Link to="/shop">
            <Button variant="soft">Shop</Button>
          </Link>
        </div>
      </div>
    </Container>
  );
}
