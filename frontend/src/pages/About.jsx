import React from 'react';
import { Container } from '../components/Container.jsx';

export function About() {
  return (
    <Container>
      <div className="mx-auto max-w-3xl rounded-3xl border border-ink-100 bg-white/70 p-8 shadow-soft">
        <div className="text-xs font-semibold tracking-[0.25em] text-ink-700">ABOUT</div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900">Molayo</h1>
        <div className="mt-3 text-sm leading-relaxed text-ink-700">
          Molayo is focused on premium imported household and lifestyle goods. We curate essentials that help you keep a calm, clean, and elevated space—without the clutter.
        </div>
      </div>
    </Container>
  );
}
