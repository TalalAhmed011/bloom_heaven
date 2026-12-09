# Blooms Heaven

Premium luxury florist storefront with a no-code admin studio and **WhatsApp as the primary checkout**.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Admin (no coding):** [http://localhost:3000/admin](http://localhost:3000/admin)  
Default password: `bloomsheaven`  
Change it under Admin → Settings.

## What the owner can edit (clicks & forms)

- Products: add / edit / remove, prices, images (upload or URL), stock, variants, bestsellers
- Homepage hero, banners, weekly/seasonal/limited offers
- Love quotes, reviews (including image & video URL), blog posts
- Discount coupons
- Orders from web checkout
- Instagram gallery images
- WhatsApp number, phone, address, delivery charges
- SEO title & description

## WhatsApp ordering

Every product has **Order Now on WhatsApp** / **Buy via WhatsApp**. A pre-filled message opens in WhatsApp (mobile app or WhatsApp Web) with product, price, quantity, and blank name/address fields, sent to the number in Settings.

Also: floating WhatsApp + Call buttons, “Chat Before Ordering”, and homepage WhatsApp CTAs.

## Production

```bash
npm run build
npm start
```

Deploy on Vercel, Netlify, or any Node host. After deploy, set your real domain in `app/layout.tsx` (metadataBase), `app/sitemap.ts`, `app/robots.ts`, and product page `origin`.

Put your real WhatsApp number (country code, digits only, e.g. `923001234567`) in Admin → Settings.

Content lives in the `data/` JSON files so it can be backed up with the project. Uploaded photos go to `public/uploads/`.

## Coupons (seeded)

- `BLOOM10` — 10%
- `LOVE500` — Rs. 500 off over Rs. 4,000
- `WEDDING15` — 15% over Rs. 10,000
