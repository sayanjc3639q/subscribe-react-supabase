# SUBsCRIBE — Digital OTT & Subscription Storefront (React + Supabase)

A clean React + Vite e-commerce storefront for OTT, music, and gaming subscriptions featuring **Zustand** state management, **Sonner** toast notifications, **multipage routing** (`react-router-dom`), **Supabase** database integration, **ImageKit** image transforms, **Resend** email confirmations via Netlify Functions, and **WhatsApp** order checkout.

## Features
- **E-Commerce Storefront UI:** Full-width sticky navigation bar, search header, category strip, discount badges, ratings, and responsive product cards
- **State & Notifications:** Persistent cart and watchlist with `zustand`, toast notifications with `sonner`, and class composition with `clsx`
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
