# Jharokha Fine Dine Restaurant — Burhanpur

Website for **Jharokha Fine Dine Restaurant** in Sindhi Basti, Burhanpur, Madhya Pradesh — 100% Pure-Vegetarian rooftop fine dining, online delivery on Zomato & Swiggy, and a fully air-conditioned banquet hall for 200–250 guests.

## Features

- Interactive 3-slide Hero Showcase with generative canvas mandala, 3D tilt arch framing, progress indicator, and touch-swipe support
- About & Culinary Philosophy with animated vector signature reveal
- Filterable Pure-Vegetarian & Jain Menu (`All Courses`, `Tandoor & Starters`, `Sizzlers & Continental`, `Royal Rice & Biryani`, `Soups, Chaat & Desserts`)
- Responsive Gallery Masonry with keyboard-accessible lightbox modal
- Services & Air-Conditioned Banquet Hall showcase (200–250 guests)
- Guest Testimonials marquee
- Validated Reservation & Banquet Request form with WhatsApp dispatch and direct fallback link

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploying to GitHub Pages

This project is pre-configured with `base: './'` in `vite.config.ts`, `public/.nojekyll`, and a GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Push the repository to GitHub (`main` branch).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` will automatically build and deploy `dist/` to GitHub Pages.
