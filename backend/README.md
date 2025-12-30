# Molayo Backend

## Setup
1. Copy `.env.example` to `.env` and edit values.
2. Install deps:
   - `npm install`
3. Run:
   - `npm run dev`

Backend runs on `http://localhost:4000` by default.

## API
- `GET /api/health`
- `GET /api/categories`
- `GET /api/products?featured=true&category=cleaning-organization&q=hook`
- `GET /api/products/:slug`
- `POST /api/checkout` (dummy payment + order creation)

### Admin
- `POST /api/admin/login`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `PUT /api/admin/products/:id`
- `DELETE /api/admin/products/:id`
- `GET /api/admin/orders`
- `PUT /api/admin/orders/:id/status`
- `POST /api/admin/upload` (multipart form field `file`)
