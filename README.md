# SUBsCRIBE — Liquid Glass eBay-Style OTT Marketplace (React + Supabase)

A modern React + Vite eBay-inspired OTT subscription marketplace featuring a **Liquid Glass UI**, **multipage routing** (`react-router-dom`), **Supabase** database integration, **ImageKit** image transforms, **Resend** email confirmations via Netlify Functions, and **WhatsApp** order checkout.

## Features
- **Liquid Glass eBay UI:** Full-width sticky glass utility bar, search header, category strip, ambient mesh gradients, and responsive listing cards
- **Multipage Routing (`HashRouter`):** `/`, `/browse`, `/item/:id`, `/watchlist`, `/cart`, `/orders`, `/support`, `/terms`
- **Supabase BaaS:** Fetches `plans` and saves `orders` (`supabase/schema.sql`), with automatic `localStorage` fallback
- **ImageKit Integration (`src/lib/imagekit.js`):** Responsive CDN transforms (`?tr=w-...,q-85,f-auto`) when `VITE_IMAGEKIT_URL_ENDPOINT` is configured
- **Resend Email Service (`netlify/functions/send-order-email.js`):** Sends order confirmation & support ticket emails via Resend (`RESEND_API_KEY`)
- **WhatsApp Checkout:** Primary order placement flow via pre-filled `wa.me` links

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```
