import React from 'react';
import { Container } from '../components/Container.jsx';

export function MyProfile() {
  return (
    <Container>
      <div className="mx-auto max-w-2xl rounded-3xl border border-ink-100 bg-white/70 p-8 shadow-soft">
        <div className="text-2xl font-semibold tracking-tight text-ink-900">My Profile</div>
        <div className="mt-2 text-sm text-ink-700">This page is a placeholder for a customer profile.</div>
      </div>
    </Container>
  );
}
