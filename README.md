# VIP Bike Rentals — Coimbatore

Mobile-first frontend website for **VIP Bike Rentals** in Coimbatore, backed by **VIP Auto Garage**.

## Features

- Local fleet showcase using real bike, scooter, and garage photos in `public/assets/`
- Category filtering (`All`, `Motorcycles`, `Scooters`) with `Daily` / `Weekly` / `Monthly` duration selectors
- Highlighted **VIP Auto Garage** section (`Your Ride, Our Responsibility.`)
- Frontend-only WhatsApp Click-to-Chat booking flow with configurable business numbers (`79043 27469` and `99526 89436`)

## Configuration

- **Business details, phone/WhatsApp numbers, pickup suggestions, and Maps link:** `src/config/business.js`
- **Bike fleet names, categories, editable tariffs, and availability placeholders:** `src/data/bikes.js`

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Configured for zero-config Vercel deployment via `vercel.json` (`framework: "vite"`, `outputDirectory: "dist"`). Connect this GitHub repository in Vercel and deploy directly.
