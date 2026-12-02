# Jan Dexter Diaz — Portfolio

Personal portfolio SPA for Jan Dexter N. Diaz. Built with React, Vite, and Tailwind CSS. Deployed on GitHub Pages with a Vercel fallback for SPA routing.

## Commands

```bash
npm run dev       # Start dev server (Vite, localhost:5173)
npm run build     # Production build to dist/
npm run preview   # Preview production build locally
```

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx          # Fixed nav with active section tracking + contact modal trigger
│   ├── ContactModal.jsx    # Web3Forms-powered inquiry modal with draft caching
│   ├── Hero.jsx            # Landing section with stats and social links
│   ├── About.jsx           # Instagram-style photo slideshow + bio
│   ├── Experience.jsx
│   ├── Insights.jsx        # Speaking engagements
│   ├── Projects.jsx        # Filterable project grid
│   ├── Skills.jsx
│   ├── Education.jsx
│   └── ScrollToTopButton.jsx
├── utils/
│   └── scrollToSection.js  # Anchor-based smooth scroll with 110px header offset
├── App.jsx
├── main.jsx
└── index.css
public/
└── img/
    ├── slideshow/          # About section photos
    └── project images/     # Project cover images
```

## Architecture

Single-page app — all sections render sequentially in `App.jsx`. Navigation uses anchor-based smooth scrolling (not React Router). The `Header` uses Intersection Observer to highlight the active section.

**Color palette** (defined in `tailwind.config.js`):

- `primary-blue` #5883EF — `dark-blue` #221F8C — `primary-yellow` #F7CC47
- `text-dark` #161F39 — `bg-cream` #FFFCDF

**Fonts:** Poppins (headings) + Montserrat (body) via Google Fonts CDN

**Icons:** Font Awesome 6.5.1 via CDN in `index.html`

## Contact Form

The "Let's Connect" button opens a modal backed by [Web3Forms](https://web3forms.com). Submissions are sent directly to email without redirecting the user. Features:

- Inline success/error feedback
- Draft auto-saved to `localStorage`, restored on next open
- Honeypot spam protection

## Deployment

This repository produces three independent static sites from a single codebase.

### jandexter.me (Portfolio)

| Item | Value |
|------|-------|
| Hosting | GitHub Pages |
| Build command | `npm run build:portfolio` |
| Output directory | `dist/` |
| Custom domain | Configured via `CNAME` file in `dist/` |

Deployed automatically by GitHub Actions (`.github/workflows/node.js.yml`) on push to `main`.

### read.jandexter.me (Reading)

| Item | Value |
|------|-------|
| Hosting | Cloudflare Pages |
| Pages project name | `read-jandexter` |
| Build command | `npm run build:read` then `tsx scripts/prerender.ts reading` |
| Output directory | `dist-read/` |
| DNS record type | CNAME |
| DNS host | `read` |
| DNS target | `read-jandexter.pages.dev` |

### projects.jandexter.me (Projects)

| Item | Value |
|------|-------|
| Hosting | Cloudflare Pages |
| Pages project name | `projects-jandexter` |
| Build command | `npm run build:projects` then `tsx scripts/prerender.ts projects` |
| Output directory | `dist-projects/` |
| DNS record type | CNAME |
| DNS host | `projects` |
| DNS target | `projects-jandexter.pages.dev` |

### Environment Variables / Secrets

The GitHub Actions workflow requires the following secrets for Cloudflare Pages deployment:

| Name | Purpose |
|------|---------|
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with Pages deploy permission |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `VITE_WEB3FORMS_KEY` | API key for the portfolio contact form (Web3Forms) |

### Build Order (`build:all`)

The `npm run build:all` script builds all three sites sequentially. If any step fails, subsequent steps are skipped.

1. Portfolio — `vite build --config vite.config.portfolio.ts`
2. Reading — `vite build --config vite.config.read.ts`
3. Prerender Reading — `tsx scripts/prerender.ts reading`
4. Projects — `vite build --config vite.config.projects.ts`
5. Prerender Projects — `tsx scripts/prerender.ts projects`

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server (localhost:5173) |
| `npm run build` | Build portfolio site (alias for `build:portfolio`) |
| `npm run build:portfolio` | Build portfolio site to `dist/` |
| `npm run build:read` | Build reading site to `dist-read/` |
| `npm run build:projects` | Build projects site to `dist-projects/` |
| `npm run build:all` | Build all three sites sequentially (halts on failure) |

## License

© 2025 Jan Dexter N. Diaz. All rights reserved.
