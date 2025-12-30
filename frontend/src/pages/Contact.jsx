import React, { useMemo, useState } from 'react';

import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';
import { Field, Input, Textarea } from '../components/Field.jsx';
import { apiBaseUrl } from '../lib/api.js';

export function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const origin = apiBaseUrl.replace(/\/?api\/?$/, '');
  const heroBg = `${origin}/static/scrollimg.jpg`;

  const cards = useMemo(
    () => [
      { title: 'Sales', body: 'For product questions and bulk purchases.', accent: '1800 123 4567' },
      { title: 'Complaints', body: 'We’ll resolve issues quickly and fairly.', accent: '1900 223 8899' },
      { title: 'Returns', body: 'Simple return guidance and confirmations.', accent: 'returns@molayo.com' },
      { title: 'Marketing', body: 'Partnerships and collaborations.', accent: '1700 444 5578' }
    ],
    []
  );

  function submit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: '', subject: '', email: '', message: '' });
  }

  return (
    <div className="-mt-6">
      <div className="relative overflow-hidden border-b border-ink-100 bg-ink-900">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-ink-900/65" />
        <Container className="relative py-14 md:py-18">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-[0.25em] text-white/70">CONTACT US</div>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-6xl">Contact Us</h1>
            <div className="mt-3 text-sm leading-relaxed text-white/75">
              Have any queries? We’re here to help.
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-sand-100/80">
        <Container className="py-12 md:py-16">
          <div className="text-center">
            <div className="text-xs font-semibold text-ink-700">Have any queries?</div>
            <div className="mt-2 text-3xl font-bold tracking-tight text-ink-900 md:text-4xl">We’re here to help.</div>
            <div className="mx-auto mt-4 h-px w-12 bg-ink-300" />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-ink-100 bg-white/70 p-6 text-center shadow-soft"
              >
                <div className="text-base font-semibold text-ink-900">{c.title}</div>
                <div className="mt-2 text-sm text-ink-700">{c.body}</div>
                <div className="mt-4 text-sm font-semibold text-ink-900">{c.accent}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-ink-700">Don’t be a stranger!</div>
              <div className="text-3xl font-bold tracking-tight text-ink-900 md:text-4xl">You tell us. We listen.</div>
              <div className="max-w-md text-sm leading-relaxed text-ink-700">
                Send us a message and we’ll get back to you. This is a demo contact form (no emails are sent yet), built to be wired to your preferred provider later.
              </div>
            </div>

            <form onSubmit={submit} className="rounded-3xl border border-ink-100 bg-white/70 p-6 shadow-soft">
              <div className="grid gap-4">
                <Field label="Name">
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" />
                </Field>
                <Field label="Subject">
                  <Input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Subject"
                  />
                </Field>
                <Field label="Email">
                  <Input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email"
                  />
                </Field>
                <Field label="Message">
                  <Textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Message"
                  />
                </Field>

                {sent ? (
                  <div className="rounded-2xl border border-ink-100 bg-ink-50 p-3 text-sm text-ink-800">
                    Message sent (demo).
                  </div>
                ) : null}

                <Button type="submit" className="w-full sm:w-auto">
                  Send message
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </div>
    </div>
  );
}
