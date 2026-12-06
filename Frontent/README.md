# ShopNest

ShopNest is a complete e-commerce storefront built with **Next.js 16 (App Router)**,
**Supabase** (auth, database and RLS) and **Redux Toolkit + RTK Query**.
It uses the free **DummyJSON** catalogue during development and switches to a real
Supabase catalogue for production.

## Features

- Responsive storefront: home, product listing with search/filter/sort/pagination,
  product detail with image gallery, cart and checkout.
- Supabase email/password authentication with cookie-based SSR sessions.
- Customer account area with profile editing and full order history.
- Admin dashboard with store stats, product CRUD and order status management.
- Server-validated, atomic order creation (price and stock are never trusted from
  the browser). Cash on delivery only — no fake payment flow.
- Prices are displayed in **PKR**.
- SQL schema, RLS policies, triggers and a 24-product seed catalogue in `supabase/`.

## Getting started (demo catalogue)

```bash
npm install
npm run dev
```

Open http://localhost:3000. No credentials are required for the demo storefront:
the product APIs read from the public DummyJSON API.

## Full setup with Supabase

1. Create a project at https://supabase.com.
2. Open the **SQL Editor** and run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Copy `.env.example` to `.env.local` and fill in your project URL and
   publishable (or legacy anon) key.
4. Set `DATA_PROVIDER=supabase` in `.env.local`.
5. Restart the dev server.
6. Sign up in the app, then promote yourself to admin in the SQL editor:

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'you@example.com');
```

After that, checkout, account orders and the `/admin` area become available.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key (or use `NEXT_PUBLIC_SUPABASE_ANON_KEY`) |
| `DATA_PROVIDER` | `dummyjson` (demo) or `supabase` (real database) |

## Scripts

```bash
npm run dev     # start the dev server
npm run lint    # run ESLint (Next 16 + React Compiler rules)
npm run build   # production build
npm start       # run the production build
```

## API routes

| Route | Description |
| --- | --- |
| `GET /api/products` | Paginated search, category filter and sorting |
| `GET /api/products/[id]` | Single product |
| `GET /api/categories` | Catalogue categories |
| `POST /api/orders` | Create an order for the signed-in user (Supabase only) |
| `GET /api/orders` | Signed-in user's orders with items |
| `GET/PATCH /api/profile` | Read or update the signed-in profile |
| `GET /api/admin/stats` | Admin dashboard counters |
| `GET/POST /api/admin/products` | Admin product list and creation |
| `PATCH/DELETE /api/admin/products/[id]` | Admin product update / deactivate |
| `GET /api/admin/orders` | Admin order list |
| `PATCH /api/admin/orders/[id]` | Admin order status update |

## Project structure

```
app/                 Pages, layout and route handlers
components/          Storefront, cart, auth and admin UI
lib/
  data/              DummyJSON + Supabase catalogue adapters
  features/cart/     Redux cart slice
  services/          RTK Query APIs
  supabase/          Browser, server and proxy clients
supabase/
  schema.sql         Tables, RLS, triggers, create_order()
  seed.sql           PKR demo catalogue for Supabase
```

## Security notes

- Private APIs always verify the session with `supabase.auth.getUser()` and check
  the admin role in the database.
- Prices, stock and totals are computed inside the `create_order` Postgres
  function, guarded by row locks and stock checks.
- RLS policies prevent customers from reading other customers' orders or profiles.
- `proxy.js` refreshes the Supabase auth cookies on matched requests.
