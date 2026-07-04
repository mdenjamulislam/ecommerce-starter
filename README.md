# E-Commerce Storefront (Portfolio Project)

Next.js 14 (App Router) + TypeScript + Tailwind + Prisma + Stripe + NextAuth.

## Included in this starter
- Prisma schema: Product, User, Order, OrderItem
- Seed script with sample products
- Zustand cart store (persisted to localStorage)
- Product listing page (ISR, server-side filtering/sorting/pagination via searchParams)
- ProductCard and ProductFilters components

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in DATABASE_URL, Stripe keys, NextAuth secret
3. `npx prisma migrate dev --name init`
4. `npm run seed`
5. `npm run dev`

## Next steps to build (in suggested order)
1. Product detail page: `src/app/products/[slug]/page.tsx`
2. Cart drawer UI wired to `useCartStore`
3. NextAuth config (`src/lib/auth.ts`) + login/register pages
4. Checkout: `/api/checkout` route creating a Stripe Checkout Session
5. Stripe webhook (`/api/webhooks/stripe`) to mark orders as PAID
6. Admin CRUD for products and orders
7. Loading/error/empty states everywhere (use the `AsyncState<T>` type in `src/types`)

## Architecture notes worth putting in your own README
- Product listing uses server components + searchParams for filters instead of
  client-side fetching — better SEO, no loading spinners for the initial view.
- Cart state lives in Zustand (client-only, persisted) since it doesn't need
  to be server-rendered.
- OrderItem stores price at time of purchase so historical orders stay
  accurate even if product prices change later.
