# Shilo Travel (travelweb)

A polished travel discovery platform built with Next.js, TypeScript, and Tailwind CSS.

**Live site:** [https://test23780460.github.io/travelweb/](https://test23780460.github.io/travelweb/)

## Features

- Destination guides with detail pages
- Travel guides, stories, and resources
- Work Stays section with traveler and host interest forms
- No booking or payment processing — informational only

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## GitHub Pages

The site deploys automatically on push to `main` via GitHub Actions. In your repo settings, set **Pages → Source** to **GitHub Actions**.

To test a production build locally with the same base path as GitHub Pages:

```bash
# PowerShell
$env:BASE_PATH="/travelweb"; npm run build
npx serve out
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Static export build (set `BASE_PATH=/travelweb` for GitHub Pages)
- `npm run lint` — Run ESLint
