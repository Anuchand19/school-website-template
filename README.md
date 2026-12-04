# School Website Template

A modern, elegant school website starter — React 19 + Vite + Tailwind CSS v4, with dark mode, a preloader, and pages for Home, About, Academics, Campus, Sports, Student Life, Events, Gallery, Admissions and Contact.

This template is a de-branded starter: every photo, video, logo, name and address is a clearly-marked placeholder. Replace them with your school's own content and the site is yours.

## Quick start

```bash
npm install
npm run dev      # local development
npm run build    # production build (outputs to dist/)
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages). The included `vercel.json` adds the SPA rewrite so client-side routes work on Vercel.

## Make it yours

Start with `src/data/schoolData.js` — it holds almost everything that identifies the school:

| What | Where |
| --- | --- |
| School name, tagline, address, phone, email, hours, founded year | `SCHOOL_CONFIG` in `src/data/schoolData.js` |
| Stats, values, academic divisions, campus areas, events, FAQs, leadership | Same file, further down |
| All photos | `src/data/images.js` — every slot points at `public/images/placeholder.svg` |
| Logo | `src/assets/placeholder-logo.svg` (header/footer) and `public/placeholder-logo.svg` (favicon) |

Then, page by page:

- **Gallery (`src/pages/GalleryPage.jsx`)** — the Videos and Reels sections are placeholder cards. Replace each `VideoPlaceholder` with your school's YouTube embed, and each reel card with your own reel video and Instagram link.
- **Contact (`src/pages/ContactPage.jsx`)** — the map block is a placeholder. In Google Maps, search your school → Share → Embed a map, and paste the iframe where the placeholder sits. The small map card links to a Google Maps search — point it at your school.
- **Footer (`src/components/Footer.jsx`)** — update the Instagram and YouTube links to your school's accounts.
- **Preloader (`src/components/LogoJourneyPreloader.jsx`)** — the monogram watermark and "SCHOOL NAME" heading pick up your logo and name automatically once `SCHOOL_CONFIG` is updated.

## What's inside

- 13 pages with a shared `PageIntro` hero, `Header` (transparent, theme-aware) and `Footer`
- Dark mode with a remembered preference (`school-theme` in localStorage, falls back to the device setting)
- Animated preloader that plays once per browser session
- Uniform card grids, an image gallery with lightbox, animated FAQ accordion, academic division switcher
- Beige accent (`#C9A876`) on a cream (`#FAF8F5`) / dark-green (`#131E18`) editorial palette — change the accent in `src/index.css` (`--color-brand-gold`)

## Notes

- The enquiry forms are front-end demos: submitting shows a confirmation, but no message is sent anywhere. Wire them to your own form backend or email service.
- All placeholder text is written to be replaced, not shipped — search the project for "Your", "placeholder" and "Add your" to find every spot.
