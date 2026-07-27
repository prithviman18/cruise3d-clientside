# Cruise3D Frontend — Architecture & Setup Guide

This document describes how to bootstrap, structure, and build the **Cruise3D** frontend from scratch, so it plugs cleanly into the existing **.NET 10 / PostgreSQL** backend described in `project_documentation.md`.

**Stack chosen:** React 18 + TypeScript + Vite + Tailwind CSS + React Router + TanStack Query + Axios + Zustand + React Hook Form + Zod.

> Why this stack: Vite gives near-instant HMR and a simpler config than CRA/Next for a pure SPA consuming a REST API. TanStack Query removes the need for manual loading/error/caching state for every API call (maps 1:1 to the backend's `ApiResponse<T>` wrapper). Zustand handles small global state (auth user, cart count) without Redux boilerplate. If you later need SSR/SEO (e.g. product pages indexed by Google), this can be migrated to Next.js — the `features/` structure below ports over largely unchanged.

---

## 1. Prerequisites

- Node.js 20 LTS or newer (`node -v`)
- npm 10+ (ships with Node) or pnpm/yarn if preferred
- The Cruise3D backend running locally (default assumed at `https://localhost:5001` or whatever port your `launchSettings.json` uses)
- Git

---

## 2. Project Bootstrap (from scratch)

```bash
# 1. Scaffold with Vite's React + TypeScript template
npm create vite@latest cruise3d-frontend -- --template react-ts
cd cruise3d-frontend

# 2. Install base dependencies
npm install

# 3. Install runtime dependencies
npm install axios react-router-dom @tanstack/react-query zustand \
  react-hook-form zod @hookform/resolvers clsx

# 4. Install Tailwind CSS (v4 uses the new Vite plugin — no separate postcss/autoprefixer setup needed)
npm install tailwindcss @tailwindcss/vite

# 5. Install dev/quality tooling
npm install -D eslint prettier eslint-config-prettier eslint-plugin-react-hooks \
  eslint-plugin-react-refresh @types/node
```

### 2.1 Wire up Tailwind in Vite config

`vite.config.ts`:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      // Forward /api calls to the backend during dev to avoid CORS pain
      '/api': {
        target: 'https://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
```

### 2.2 Global CSS entry

`src/index.css`:
```css
@import "tailwindcss";

/* Design tokens (extend as needed) */
@theme {
  --color-brand: #1d4ed8;
  --color-brand-dark: #1e3a8a;
  --font-sans: "Inter", ui-sans-serif, system-ui;
}
```

### 2.3 TypeScript path aliases

`tsconfig.json` (add under `compilerOptions`):
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

---

## 3. Startup / Build Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server (default `http://localhost:5173`), with API proxy to backend |
| `npm run build` | Type-check + produce optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally to sanity-check before deploy |
| `npm run lint` | Run ESLint across the project |
| `npm run format` | Run Prettier (add this script — see below) |

`package.json` scripts block:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx",
    "format": "prettier --write ."
  }
}
```

---

## 4. Folder Structure

The structure is **feature-based** (a.k.a. "vertical slice"), mirroring the backend's domain areas (`auth`, `products`, `cart`, `orders`, `categories`, `admin`) rather than a flat `components/`, `pages/`, `hooks/` split. This keeps everything related to one domain co-located, which scales much better once the app grows past a handful of screens — and maps cleanly to how the backend controllers are organized, so cross-referencing API behavior while building the UI is straightforward.

```text
cruise3d-frontend/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind config lives inside src/index.css (Tailwind v4 CSS-first config)
├── package.json
├── .env.development
├── .env.production
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx                     # App entry point, mounts <App /> + providers
    ├── App.tsx                      # Top-level router + layout shell
    ├── index.css                    # Tailwind import + design tokens
    │
    ├── api/                         # Low-level API client setup
    │   ├── axiosClient.ts           # Axios instance: baseURL, interceptors, JWT attach
    │   └── endpoints.ts             # Central map of route strings (mirrors backend routes table)
    │
    ├── app/                         # App-wide setup (not feature-specific)
    │   ├── providers/
    │   │   ├── QueryProvider.tsx    # TanStack Query client provider
    │   │   └── AuthProvider.tsx     # Bootstraps auth state on load (calls /api/auth/me)
    │   ├── router/
    │   │   ├── AppRouter.tsx        # react-router route tree
    │   │   ├── ProtectedRoute.tsx   # Guards customer-only routes
    │   │   └── AdminRoute.tsx       # Guards admin-only routes
    │   └── store/
    │       └── authStore.ts         # Zustand store: current user, token, role
    │
    ├── features/                    # One folder per backend domain area
    │   ├── auth/
    │   │   ├── api.ts               # register(), login(), getMe()
    │   │   ├── types.ts             # LoginDto, RegisterDto, UserDto
    │   │   ├── hooks/
    │   │   │   ├── useLogin.ts
    │   │   │   └── useRegister.ts
    │   │   └── pages/
    │   │       ├── LoginPage.tsx
    │   │       └── RegisterPage.tsx
    │   │
    │   ├── products/
    │   │   ├── api.ts               # getProducts(), getProductById(), createProduct(), etc.
    │   │   ├── types.ts             # ProductDto, ProductColorDto, ProductSpecDto
    │   │   ├── hooks/
    │   │   │   ├── useProducts.ts       # list + filters/pagination
    │   │   │   ├── useProduct.ts        # single product detail
    │   │   │   ├── useFeaturedProducts.ts
    │   │   │   └── useBestsellers.ts
    │   │   ├── components/
    │   │   │   ├── ProductCard.tsx
    │   │   │   ├── ProductGrid.tsx
    │   │   │   ├── ProductFilters.tsx   # search, min/max price, category
    │   │   │   ├── ColorSwatchPicker.tsx
    │   │   │   └── ProductGallery.tsx
    │   │   └── pages/
    │   │       ├── ProductListPage.tsx
    │   │       └── ProductDetailPage.tsx
    │   │
    │   ├── cart/
    │   │   ├── api.ts
    │   │   ├── types.ts             # CartItemDto
    │   │   ├── hooks/
    │   │   │   └── useCart.ts       # get/add/update/remove/clear, optimistic updates
    │   │   ├── components/
    │   │   │   ├── CartDrawer.tsx
    │   │   │   ├── CartItemRow.tsx
    │   │   │   └── CartSummary.tsx
    │   │   └── pages/
    │   │       └── CartPage.tsx
    │   │
    │   ├── orders/
    │   │   ├── api.ts               # placeOrder(), getMyOrders(), getOrderById(), admin list/update
    │   │   ├── types.ts             # OrderDto, OrderItemDto, OrderStatus union
    │   │   ├── hooks/
    │   │   │   ├── useCheckout.ts
    │   │   │   ├── useMyOrders.ts
    │   │   │   └── useOrderDetail.ts
    │   │   ├── components/
    │   │   │   ├── OrderStatusBadge.tsx   # maps to pending/confirmed/printing/shipped/delivered/cancelled
    │   │   │   ├── OrderTimeline.tsx
    │   │   │   └── CheckoutSummary.tsx
    │   │   └── pages/
    │   │       ├── CheckoutPage.tsx
    │   │       ├── MyOrdersPage.tsx
    │   │       └── OrderDetailPage.tsx
    │   │
    │   ├── categories/
    │   │   ├── api.ts
    │   │   ├── types.ts
    │   │   ├── hooks/
    │   │   │   └── useCategories.ts
    │   │   └── components/
    │   │       └── CategoryNav.tsx
    │   │
    │   └── admin/
    │       ├── api.ts               # dashboard stats + reuses products/orders/categories admin endpoints
    │       ├── types.ts
    │       ├── hooks/
    │       │   └── useDashboardStats.ts
    │       ├── components/
    │       │   ├── StatsCard.tsx
    │       │   ├── LowStockTable.tsx
    │       │   ├── ProductForm.tsx      # create/edit product (SKU, colors, specs, images)
    │       │   ├── OrderStatusUpdater.tsx
    │       │   └── CategoryForm.tsx
    │       └── pages/
    │           ├── AdminDashboardPage.tsx
    │           ├── AdminProductsPage.tsx
    │           ├── AdminOrdersPage.tsx
    │           └── AdminCategoriesPage.tsx
    │
    ├── components/                  # Truly shared, generic UI (not tied to a feature)
    │   ├── ui/
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Spinner.tsx
    │   │   ├── Pagination.tsx
    │   │   └── Toast.tsx
    │   └── layout/
    │       ├── Header.tsx
    │       ├── Footer.tsx
    │       ├── AdminSidebar.tsx
    │       └── MainLayout.tsx
    │
    ├── lib/                         # Framework-agnostic helpers
    │   ├── formatCurrency.ts        # ₹ formatting helper
    │   ├── formatDate.ts
    │   └── validators/              # Zod schemas shared by forms
    │       ├── authSchemas.ts
    │       └── productSchemas.ts
    │
    └── types/
        └── api.ts                   # Generic ApiResponse<T> wrapper type, matches backend's shape
```

---

## 5. Mapping Backend Concepts → Frontend Conventions

| Backend concept | Frontend handling |
| :--- | :--- |
| `ApiResponse<T>` wrapper (`success`, `message`, `data`) | A generic type in `types/api.ts`; the Axios response interceptor unwraps `.data.data` so hooks work with plain typed data, and surfaces `.data.message` on errors via a toast |
| JWT Bearer auth | Token stored in memory (Zustand) + `httpOnly`-safe fallback in `localStorage` for persistence; Axios request interceptor attaches `Authorization: Bearer <token>` |
| Roles (`customer`, `admin`) | `ProtectedRoute` / `AdminRoute` wrappers around `react-router` routes, driven by `authStore.role` |
| Soft-deleted products (`IsActive`) | Product list hooks simply trust the backend to exclude inactive items; no client-side filtering needed |
| Order status enum (`pending`→`cancelled`) | A single `OrderStatus` union type in `features/orders/types.ts`, consumed by `OrderStatusBadge` for consistent color-coding everywhere |
| Flat ₹60 shipping | Read from the order response, not hardcoded on the frontend, so it stays in sync if the backend rate changes |
| Global exception middleware (404/409/400 mapping) | Axios interceptor reads `error.response.data.message` and status code to drive consistent toast/error UI across all features |

---

## 6. Environment Variables

`.env.development`:
```
VITE_API_BASE_URL=/api
```

`.env.production`:
```
VITE_API_BASE_URL=https://api.cruise3d.example.com/api
```

Usage in `axiosClient.ts`:
```ts
import axios from 'axios'

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})
```

---

## 7. Suggested Build Order

1. **Scaffold + Tailwind + routing shell** — empty pages for each route, `MainLayout`, `Header`, `Footer`.
2. **Auth feature** — register/login pages, `authStore`, Axios interceptor, `ProtectedRoute`/`AdminRoute`.
3. **Categories + Products (public)** — listing, filters, pagination, product detail with color/image switching.
4. **Cart** — add/update/remove, cart drawer, persisted per logged-in user.
5. **Checkout & Orders** — place order, my orders, order detail/tracking.
6. **Admin** — dashboard stats, product CRUD, order status updates, category CRUD.
7. **Polish** — loading skeletons, toasts, empty states, responsive pass, error boundaries.

---

## 8. Deployment Notes

- `npm run build` outputs static files to `dist/` — deployable to any static host (Nginx, S3+CloudFront, Vercel, Netlify).
- In production, either reverse-proxy `/api` to the backend (same pattern as the dev proxy) or set `VITE_API_BASE_URL` to the full backend URL and ensure CORS is enabled on the .NET backend for your frontend's origin.
- Since JWTs are involved, serve the frontend over HTTPS in production.
