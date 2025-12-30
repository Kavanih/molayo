const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function request(path, { method = 'GET', body, token, headers } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const payload = isJson ? await res.json() : null;

  if (!res.ok) {
    const msg = payload?.error || `Request failed (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export const api = {
  health: () => request('/health'),
  site: () => request('/site'),
  categories: () => request('/categories'),
  products: (params = {}) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v === undefined || v === null || v === '') continue;
      sp.set(k, String(v));
    }
    const qs = sp.toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  product: (slug) => request(`/products/${encodeURIComponent(slug)}`),
  checkout: (payload) => request('/checkout', { method: 'POST', body: payload }),
  adminLogin: (email, password) => request('/admin/login', { method: 'POST', body: { email, password } }),
  adminMe: (token) => request('/admin/me', { token }),
  adminProducts: (token) => request('/admin/products', { token }),
  adminCategories: (token) => request('/admin/categories', { token }),
  adminOrders: (token) => request('/admin/orders', { token }),
  adminCreateProduct: (token, payload) => request('/admin/products', { method: 'POST', token, body: payload }),
  adminUpdateProduct: (token, id, payload) =>
    request(`/admin/products/${encodeURIComponent(id)}`, { method: 'PUT', token, body: payload }),
  adminDeleteProduct: (token, id) => request(`/admin/products/${encodeURIComponent(id)}`, { method: 'DELETE', token }),
  adminCreateCategory: (token, name) => request('/admin/categories', { method: 'POST', token, body: { name } }),
  adminUpdateOrderStatus: (token, id, status) =>
    request(`/admin/orders/${encodeURIComponent(id)}/status`, { method: 'PUT', token, body: { status } })
};

export const apiBaseUrl = API_BASE;
