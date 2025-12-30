import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Container } from '../components/Container.jsx';
import { Button } from '../components/Button.jsx';
import { Field, Input } from '../components/Field.jsx';
import { api } from '../lib/api.js';
import { useAdmin } from '../store/admin.jsx';

export function AdminLogin() {
  const admin = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  const next = useMemo(() => {
    const sp = new URLSearchParams(location.search);
    return sp.get('next') || '/admin/dashboard';
  }, [location.search]);

  const [email, setEmail] = useState('admin@molayo.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function login() {
    setError('');
    setLoading(true);
    try {
      const res = await api.adminLogin(email, password);
      admin.setToken(res.token);
      navigate(next);
    } catch (e) {
      setError(e.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container>
      <div className="mx-auto max-w-lg">
        <div className="rounded-3xl border border-ink-100 bg-white/70 p-6 shadow-soft">
          <div className="text-2xl font-semibold tracking-tight text-ink-900">Admin</div>
          <div className="mt-2 text-sm text-ink-700">Secure access to manage products, inventory, and orders.</div>

          {next && next !== '/admin/dashboard' ? (
            <div className="mt-4 rounded-2xl border border-ink-100 bg-ink-50 p-3 text-sm text-ink-800">
              Please login to continue.
            </div>
          ) : null}

          <div className="mt-6 space-y-4">
            <Field label="Email">
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@molayo.com" />
            </Field>
            <Field label="Password" hint="Default comes from backend .env">
              <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" />
            </Field>

            {error ? <div className="rounded-2xl border border-red-200 bg-white/60 p-3 text-sm text-red-700">{error}</div> : null}

            <Button className="w-full" onClick={login} disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
