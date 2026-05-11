# Personal Web — Partson Yang

A soft, clean personal portfolio with two moods:

- **Daylight Studio** (light) — warm, calm, human.
- **Midnight Lab** (dark) — focused, quiet, experimental.

Built with Next.js (App Router), React, JavaScript, Tailwind CSS, and Framer Motion. No backend, no database — all content lives in the repo.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/)
- JavaScript (`.js` / `.jsx`)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/postcss`
- [Framer Motion](https://www.framer.com/motion/) for subtle motion
- [next-themes](https://github.com/pacocoursey/next-themes) for theme persistence

## Getting started

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local dev server (Turbopack). |
| `npm run build` | Production build. |
| `npm start` | Run the production build. |
| `npm run lint` | ESLint with the Next.js config. |

## Project structure

```
PersonalWeb/
├─ public/
│  └─ images/                 Placeholder SVGs for project covers
├─ content/
│  └─ notes/                  Reserved for future MDX notes
├─ src/
│  ├─ app/
│  │  ├─ layout.js            Root layout, Providers, Navbar, Footer
│  │  ├─ page.js              Home (Hero + Featured + About + Contact)
│  │  ├─ globals.css          Theme tokens (Daylight Studio / Midnight Lab)
│  │  ├─ about/page.js
│  │  ├─ contact/page.js
│  │  ├─ notes/page.js        MDX placeholder
│  │  └─ projects/
│  │     ├─ page.js
│  │     └─ [slug]/page.js    Static project detail pages
│  ├─ components/             Navbar, ThemeToggle, Hero, ProjectCard, ...
│  ├─ data/projects.js        Project list + theme-aware helpers
│  └─ lib/motion.js           Soft easing helpers
└─ package.json
```

## Theming

Two moods are defined as CSS variables in `src/app/globals.css`:

- `:root` — Daylight Studio (warm off-white, soft gray text, muted blue accent).
- `.dark` — Midnight Lab (dark blue-gray surfaces, soft text contrast, muted purple-blue accent).

`next-themes` toggles the `.dark` class on `<html>` from `src/components/Providers.jsx`. The toggle lives in `src/components/ThemeToggle.jsx` and labels the active mood for clarity and accessibility.

## Project content

Add or edit projects in [`src/data/projects.js`](src/data/projects.js). Each project has:

```js
{
  title, slug, shortDescription,
  summaryLight, summaryDark, fullDescription,
  image, tags, stack,
  githubUrl, demoUrl,
  mode: "light" | "dark" | "both",
  featured, year,
}
```

Helpers in the same file:

- `getProjectsForTheme(theme)` — show projects matching `mode`.
- `getProjectSummary(project, theme)` — pick `summaryLight` vs `summaryDark`.
- `getFeaturedProjectsForTheme(theme)` — featured + theme filter.
- `getProjectBySlug(slug)`.

Drop cover images under `public/images/` and reference them as `/images/your-file.svg` (or `.png`, `.jpg`).

## Pages

| Route | Notes |
| --- | --- |
| `/` | Hero, featured projects, building/learning/exploring, about preview, contact |
| `/projects` | Theme-filtered grid |
| `/projects/[slug]` | Static detail page with theme-aware summary |
| `/notes` | Placeholder, ready for MDX later |
| `/about` | Longer about narrative |
| `/contact` | Email + GitHub links (no form) |

## Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<section>`)
- Skip link to `#main`
- Visible focus rings using the theme accent color
- Respects `prefers-reduced-motion` (stagger and entrances are skipped)
- Alt text on every project image

## Motion

Entrances use a soft cubic ease (`[0.22, 1, 0.36, 1]`) at 0.5–0.65s. Cards lift slightly on hover. Theme switches transition `background-color` and `color` softly via CSS so the toggle does not feel jarring.

## Customize before publishing

- Update name and copy in `src/components/Hero.jsx` and `src/app/about/page.js`.
- Set your email and links in `src/components/ContactSection.jsx`.
- Update `metadata` in `src/app/layout.js` (title, description, OpenGraph, optional `metadataBase`).
- Replace placeholder SVGs in `public/images/`.

## Deployment

The app is a static-friendly Next.js project. Deploy to Vercel, Netlify, Cloudflare Pages, or any Node host:

```bash
npm run build
npm start
```

For a fully static export, set `output: "export"` in `next.config.mjs` and run `npm run build`.

## License

Personal project. All content © Partson Yang.
