# Call Me Drake — Zohaib Qaiser

A responsive, single-page Next.js App Router portfolio and installable PWA. The visual direction combines Ottoman maritime chartmaking, a gold Tughra-inspired mark, moving ocean-current lines, and the supplied PSG locker-room image.

## Run locally

Requirements: Node.js 20.11+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The site works without environment variables. Without email settings, submitting the contact form opens a pre-filled email draft in the visitor's mail app. `npm run check` runs a TypeScript check; `npm run build` creates the production build.

## Deploy

1. Push the **contents** of this project to the repository root; keep the folders (`app/`, `components/`, `lib/`, and `public/`) in place.
2. Import the repository into Vercel and use the detected Next.js framework with root directory `./`.
3. The generated Tughra PWA icons and the site's images are included in `public/`. No image upload or environment variable is required to display them.
4. For contact-message delivery by email, add `RESEND_API_KEY`, `CONTACT_TO`, and `CONTACT_FROM` in Vercel Environment Variables. Configure a verified sending domain with Resend. Never commit `.env.local` or API keys.

## Edit profile and sections

Portfolio copy and structured records are in `lib/content.ts`:

- `profile`: name, public email, metrics, external links, and tagline.
- `locations`: city-centre WGS84 coordinates (`[latitude, longitude]`) and conference notes. Only Bonn/MMUNS 2026 has a specific Secretariat role recorded; the other notes stay at the level supported by the supplied conference/seminar record.
- `credentials`: selected UN, UNICEF, UNITAR, and Amnesty training entries.
- `footballMilestones`: the supplied club, academy, trial, and call-up milestones.
- `reconLoadout` and `reconHighlights`: the VS Recon esports build and its stated characteristics.
- `historicalFigures` and `drakeNarrative`: Hall of Fame references and the story behind the Drake moniker.
- `papers`: published research library entries.

## Publish a research PDF

1. Add the PDF file to `public/papers/`, for example `public/papers/maritime-law-review.pdf`.
2. Add an entry to the `papers` array in `lib/content.ts` with a title, date, one category, a two-sentence summary, and the matching public path:

```ts
{
  title: "Your paper title",
  category: "#MaritimeLaw",
  date: "2026",
  summary: "Sentence one summarises the question and argument. Sentence two states the paper's principal finding or policy implication.",
  pdf: "/papers/maritime-law-review.pdf",
  featured: true
}
```

Use `#DisasterReduction`, `#HumanRights`, or `#MaritimeLaw` for the category. The public research library is read-only: visitors can filter entries and open the PDF in an in-page reader; it has no client-side editing controls.

## Install on Android Chrome

Serve the deployed site over HTTPS, open it in Chrome, then use Chrome's **Install app** / **Add to Home screen** option. The web manifest includes 192px and 512px Tughra icons; the service worker caches the site shell, logo, hero image, and owl image for limited offline access. Chrome controls when its install prompt is available. Contact form delivery requires a network connection.

## Project map

- Main interactive interface: `components/portfolio.tsx`
- Styling and ocean-current motion: `app/globals.css`
- Structured content and PDF index: `lib/content.ts`
- Contact endpoint: `app/api/contact/route.ts`
- PWA manifest and service worker: `public/manifest.webmanifest`, `public/sw.js`
- Tughra logo and install icons: `public/icon.svg`, `public/icon-192.png`, `public/icon-512.png`
- Navigator owl: `public/reis.webp`
- Supplied Home image: `public/zohaib-matchday.webp`

CV-derived profile content excludes the birth date and phone number; the CV PDF itself is not copied into the repository.
