# Arifa Shop

A responsive Bengali multi-category e-commerce storefront.

## Included
- Multi-category catalogue: fashion, baby products, electronics, beauty, footwear, home, toys, groceries, care, accessories and stationery
- Product search, category filters and sorting
- Shopping cart with quantity controls (saved in the browser)
- Checkout form and order-summary copy action
- Responsive mobile-first layout

## Important setup before accepting real orders
This repository currently contains a front-end demonstration. Product data is sample data. The cart is stored in the visitor's browser only. Checkout does not yet submit orders to a server, send WhatsApp messages, process payments, or provide a secure admin dashboard.

Before launch, configure:
1. Real product catalogue, images, prices and stock.
2. Shop phone/WhatsApp number and delivery policy.
3. Supabase database and secure order-submission endpoint (or another backend).
4. Admin authentication and protected product/order management.
5. Payment provider credentials, if online payments are required.

Do not put private payment credentials or admin secrets in front-end JavaScript.
