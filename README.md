# Arifa Shop

A Bengali, mobile-friendly multi-category e-commerce storefront hosted from the repository root.

## Live features

- Live catalogue and categories read from Supabase
- Search, category filtering, sorting and browser-persisted cart
- Server-side order creation: prices are read from the database, not trusted from the browser
- Guest checkout with customer delivery details
- Cash on delivery
- Delivery fee configured in the store settings
- Stock quantity decrement and insufficient-stock validation when inventory is tracked
- Product image storage in the public `arifa-products` bucket
- Admin dashboard at `/admin.html`
- Admin product/category management, image uploads, order status updates and store settings
- Supabase Auth for admin login and a one-time first-admin bootstrap code

## Supabase project

The store currently uses the existing Supabase project `ljqggnqvtnomzrxpapfo` in `ap-south-1`. That project also contains legacy PIXORUN tables and Edge Functions; they have not been deleted.

Public frontend configuration uses only the Supabase publishable key. Never put a service-role or secret key in browser code.

### First admin setup

1. Open `/admin.html`.
2. Create an account with an email address you control.
3. If email confirmation is enabled, confirm the email, then log in.
4. Enter the one-time setup code supplied privately by the store owner.
5. After the first admin is activated, the setup code cannot be reused.

The setup token expires after 14 days. Do not publish it or commit it to this repository.

### Products and orders

- Add real products, prices, categories, images and stock through the admin dashboard.
- The sample catalogue was intentionally not seeded as real inventory; the shop starts empty until real stock is entered.
- Orders are stored in `shop_orders` and `shop_order_items`.
- Order creation runs through the `arifa-place-order` Edge Function and the restricted `arifa_create_order` database function.
- Only cash on delivery is enabled. bKash/Nagad online collection requires verified merchant credentials and payment gateway integration.

## Deployment

GitHub Pages must serve the `main` branch from the repository root. The repository currently retains the existing `CNAME` value `pixorun.xyz`; update it only when the intended Arifa Shop domain is confirmed.

## Important

This repository's root site has been repurposed as Arifa Shop. Existing PIXORUN Supabase data/functions and non-root repository files are retained unless separately removed.
