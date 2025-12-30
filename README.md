# Molayo Store

A modern, responsive e-commerce website for **Molayo** (imported household & lifestyle goods).

## Structure
- `backend/` Express API (products, categories, orders, admin auth, uploads)
- `frontend/` React + Tailwind storefront + admin dashboard

## Run (Localhost)

### 1) Backend (API)
1. Open a terminal in `backend/`
2. Install dependencies:
   - `npm install`
3. Start the server:
   - `npm run dev`

Backend will run on:
- `http://localhost:4000`

Health check:
- `GET http://localhost:4000/api/health`

Admin login endpoint:
- `POST http://localhost:4000/api/admin/login`

Default admin creds are in `backend/.env`:
- `ADMIN_EMAIL=admin@molayo.com`
- `ADMIN_PASSWORD=ChangeThisPassword123!`

### 2) Frontend (UI)
1. Open a terminal in `frontend/`
2. Install dependencies:
   - `npm install`
3. Start the dev server:
   - `npm run dev`

Frontend will run on:
- `http://localhost:5173`

It connects to the backend using `frontend/.env`:
- `VITE_API_BASE_URL=http://localhost:4000/api`

## Pages
- `/` Home
- `/shop` Shop
- `/product/:slug` Product Details
- `/cart` Cart
- `/checkout` Checkout (dummy payment)
- `/admin` Admin Login
- `/admin/dashboard` Admin Dashboard

## Notes
- Checkout uses a **dummy payment** simulation (`paid`) and creates an order + decrements inventory.
- Admin auth is JWT-based.
- Product images can be URLs (default seed uses Unsplash). Upload endpoint exists at `POST /api/admin/upload`.
