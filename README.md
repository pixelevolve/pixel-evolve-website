# PixelEvolve Website

The company website for PixelEvolve AB, an independent software company in Stockholm. It features our products **PermitNav** and the **IB to K4 Converter**.

## Overview

PixelEvolve builds practical software and AI-powered products. The site has:

- **Homepage** (`/`): company positioning, products (PermitNav, IB to K4 Converter), areas of work
- **Products** (`/products/`): PermitNav and IB to K4 Converter (active), SmartLang (discontinued, archived)
- **Legal pages** (`/privacy/`, `/terms/`)

`/translate/` used to be the SmartLang landing page and now redirects to `/products/#smartlang`.
Shared company and product facts live in `src/data/site.ts`. To add a product, add it to `products` there.

**Live Site**: [https://pixel-evolve.com](https://pixel-evolve.com)

## Tech Stack

- **[Astro](https://astro.build/)** - Static site generator
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[@fontsource/inter](https://fontsource.org/fonts/inter)** - Modern sans-serif font
- **[Sharp](https://sharp.pixelplumbing.com/)** - Image processing

## Project Structure

```
pixel-evolve-web/
├── src/
│   ├── components/       # Reusable Astro components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── ProductFeature.astro
│   │   ├── WhatWeBuild.astro
│   │   └── ...
│   ├── layouts/          # Page layouts
│   │   ├── BaseLayout.astro
│   │   └── LegalLayout.astro
│   ├── data/site.ts      # Company and product facts
│   ├── pages/            # Routes
│   │   ├── index.astro
│   │   ├── products.astro
│   │   ├── privacy.astro
│   │   └── terms.astro
│   ├── content/          # Markdown content
│   │   └── legal/
│   └── styles/
│       └── global.css
├── public/               # Static assets
│   ├── favicon.svg
│   ├── og-image.png
│   ├── logo-full.svg
│   └── robots.txt
├── astro.config.mjs
├── tailwind.config.cjs
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd pixel-evolve-web

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:4321`

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run generate:images` | Generate PNG assets from SVGs |

## Features

### SEO Optimized

- Automatic XML sitemap generation
- JSON-LD structured data (Organization)
- Open Graph and Twitter Card meta tags
- Semantic HTML structure

### Performance

- Static site generation for fastest load times
- Optimized fonts with @fontsource
- Responsive images
- Minimal JavaScript

### GDPR Compliant

- No cookies, analytics or tracking
- Privacy policy and terms of service


## Pages

- **Homepage** (`/`)
- **Products** (`/products/`)
- **Privacy Policy** (`/privacy/`) and **Terms of Service** (`/terms/`)
- `/translate/` redirects to `/products/#smartlang`

## Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Primary Blue | `#3b82f6` | Buttons, links |
| Evolve Teal | `#10b981` | Accents, success states |
| Neutral 900 | `#111827` | Dark text |
| Neutral 50 | `#f8fafc` | Light backgrounds |

### Typography

- **Display**: Inter, 3rem, bold
- **Headings**: Inter, semibold
- **Body**: Inter, regular
- **Code**: JetBrains Mono

## Deployment

The site builds to static HTML and can be deployed to any static hosting provider:

```bash
# Build the site
npm run build

# Output directory: dist/
```

Compatible with:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 / CloudFront
- Any static file server

## Configuration

### Environment Variables

Environment variables are optional and primarily used for task management tooling. See `.env.example` for available options.

### Astro Config

Key settings in `astro.config.mjs`:

```javascript
{
  site: 'https://pixel-evolve.com',
  output: 'static',
  integrations: [tailwind(), sitemap()]
}
```

## Company Information

**PixelEvolve AB**
Org.nr: 559493-7418
Stockholm, Sweden

Contact: [hello@pixel-evolve.com](mailto:hello@pixel-evolve.com)

## License

This project is proprietary software. All rights reserved.
