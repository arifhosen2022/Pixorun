# PIXORUN Shop

Separate multi-category storefront source for **shop.pixorun.xyz**.

## Current implementation
- Responsive storefront landing page
- Category navigation and product search/sorting
- Supabase-backed public product catalogue
- Local shopping cart UI
- Currency formatting in BDT
- Separate CSS and JavaScript; no changes to the existing PIXORUN landing page or Launchpad

## Supabase configuration
Edit `shop.js`:
- `SUPABASE_URL`: PIXORUN Supabase project URL
- `SUPABASE_PUBLISHABLE_KEY`: project publishable key (legacy anon key is accepted for compatibility)

Never put a Supabase service-role or secret key in browser code.

The database foundation is created by migration `20261209161533_create_pixorun_shop_foundation`. Public catalogue reads are protected by RLS. Customer-owned cart/address/order reads are scoped to the authenticated user. Checkout/order creation and the admin dashboard are the next implementation phase; do not expose direct client-side order creation until server-side price and stock validation is in place.

## Deployment note
The existing repository's GitHub Pages custom domain is `pixorun.xyz`. GitHub Pages assigns one custom domain to a Pages site, so `shop.pixorun.xyz` needs its own Pages site/deployment. Keep this source in the PIXORUN monorepo; deploy the `shop/` directory as a separate Pages site/repository and configure its custom domain as `shop.pixorun.xyz`. Do not replace the root `CNAME` file.
