# Call Me Drake — Zohaib Qaiser

A responsive, single-page portfolio built with **Next.js App Router**, TypeScript, and custom CSS. It follows the maritime/Ottoman chart visual direction in the supplied brief, uses your supplied PSG locker-room image as the Home hero, adds CV-verified professional details, and includes an installable Progressive Web App shell for Android Chrome.

## Run locally

Requirements: Node.js 20.11+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The website works without environment variables. Without email settings, submitting the contact form opens a pre-filled email draft in the visitor's mail app. `npm run check` runs a TypeScript check; `npm run build` creates the production build.

## Deploy to `callmedrake.vercel.app`

1. Create a GitHub repository and upload/push the contents of this folder (the files should be at the repository root).
2. Import that GitHub repository into Vercel and deploy using the detected Next.js preset. Vercel assigns a `*.vercel.app` URL; if `callmedrake.vercel.app` is available, add it in **Project → Settings → Domains**. Availability and ownership cannot be assumed.
3. In Vercel **Project → Settings → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO`, and `CONTACT_FROM` from `.env.example`; redeploy after saving. Configure a verified sending domain with Resend for reliable production mail. Never commit `.env.local` or API keys.

## Install on Android Chrome

Serve the deployed site over HTTPS, open it in Chrome, then use Chrome's **Install app** / **Add to Home screen** option. The web manifest includes 192px and 512px icons; the service worker caches the site shell and core assets for limited offline access. Chrome controls when its install prompt is available. Contact form delivery requires a network connection.

## Edit your profile and sections

All portfolio copy and structured records are in `lib/content.ts`:

- `profile`: name, public email, metrics, external links, and tagline.
- `locations`: 11 map pins drawn from the cities listed in the CV's 2025–26 conference/seminar record. Coordinates are `[latitude, longitude]`.
- `credentials`: selected UN, UNICEF, UNITAR, and Amnesty training entries.
- `societies`: Tadarak, esports, and football cards.
- `papers`: research index entries. Add the direct Tadarak repository URL in `profile.links.github` when ready.

Bonn/MMUNS 2026 is shown with the Secretary-General & Patron responsibilities documented in the CV. Other cities are labeled as city-level conference/seminar records until a specific event or contribution is verified; no extra roles are invented. The displayed 26+, 10-country, and 4-continent counts come from the CV.

## Publish research PDFs

1. Add the PDF to `public/papers/`, e.g. `public/papers/maritime-law-review.pdf`.
2. Add an entry to the `papers` array in `lib/content.ts`:

```ts
{
  title: "Your paper title",
  category: "#MaritimeLaw",
  date: "2026",
  summary: "A short, accurate overview of the argument.",
  pdf: "/papers/maritime-law-review.pdf",
  featured: true
}
```

Categories such as `#DisasterReduction`, `#HumanRights`, and `#MaritimeLaw` create filters automatically. PDFs are directly viewable from the research list.

## Contact delivery

The serverless `POST /api/contact` endpoint validates input, ignores a honeypot field, and uses a best-effort per-instance rate limit. With `RESEND_API_KEY` and `CONTACT_FROM` configured it sends through Resend to `CONTACT_TO` (defaults to `czarzohaib@gmail.com`) and sets the visitor as `reply_to`. Without provider configuration, the UI opens a pre-filled `mailto:` draft. Rate limiting in memory is best-effort on serverless instances; for high-volume public use, replace it with a shared store/provider rate limiter.

## Repository notes

- Main UI: `components/portfolio.tsx`
- Styling: `app/globals.css`
- Contact API: `app/api/contact/route.ts`
- PWA metadata and service worker: `public/manifest.webmanifest`, `public/sw.js`
- Brand / install icons: `public/icon.svg`, `public/icon-192.png`, `public/icon-512.png`
- Reis illustration: `public/reis.webp` (optimized navigator owl illustration)
- Primary supplied Home image: `public/zohaib-matchday.webp`

CV-derived details exclude your birth date and phone number; the PDF CV itself is not copied into this public repository.
