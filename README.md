# Call Me Drake — Zohaib Qaiser

A responsive Next.js App Router portfolio and installable PWA for Zohaib Qaiser, known as Drake Qaiser, Drake, and Call Me Drake. The design combines Ottoman maritime chartmaking, a custom turban SVG/favicon inspired by Sultan Mehmed II's costume, animated ocean currents, an original Ottoman corsair fleet background, and the supplied PSG locker-room image.

## Run locally

Requirements: Node.js 20.11+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The site works without email settings. Without an email provider configured, the contact form opens a pre-filled email draft in the visitor's mail app. `npm run check` runs the TypeScript check; `npm run build` creates the production build.

## Routes and search indexing

The site has crawlable, server-rendered section routes:

- `/` — portfolio home and command center
- `/experience` — international MUN and conference map
- `/societies` — technology, football, and esports
- `/research` — read-only policy library
- `/hall-of-fame` — maritime inspirations and the Drake narrative
- `/contact` — contact form and public profiles
- `/research/<pdf-filename>` — one standalone reader page for each published paper

Each route has a canonical URL, route-specific title and description, Open Graph/Twitter metadata, and server-rendered Person/ProfilePage JSON-LD. The root metadata includes Zohaib Qaiser's requested name variations, professional description, Lahore location, and sameAs links. `app/robots.ts` allows public crawlers and advertises the sitemap; `app/sitemap.ts` lists all section URLs, each published reader page, and its direct PDF when the corresponding file exists. This makes pages discoverable; Google decides independently whether and how to index them, and structured data cannot guarantee a ranking or Knowledge Panel.

The canonical origin defaults to `https://callmedrake.vercel.app`. If the production domain changes, set `NEXT_PUBLIC_SITE_URL` in the deployment environment to the preferred HTTPS origin.

## Deploy on Vercel's free plan

1. Push the project contents to the root of the GitHub repository.
2. In Vercel, import `Tadarak-app/callmedrake-portfolio` and use the detected Next.js framework with root directory `./`.
3. Keep the project on Vercel's Hobby/free tier if the account and project are eligible; Vercel may ask you to accept its current plan terms.
4. The site already targets `https://callmedrake.vercel.app`. If Vercel assigns a different hostname, set `NEXT_PUBLIC_SITE_URL` to the actual public HTTPS URL and redeploy.
5. For delivered contact messages, configure `RESEND_API_KEY`, `CONTACT_TO`, and `CONTACT_FROM` in Vercel Environment Variables and verify the sender domain with Resend. Never commit `.env.local` or API keys.

## Edit profile and sections

Portfolio copy and structured records are in `lib/content.ts`:

- `profile`: visible bio, roles, contact details, and public social links.
- `locations`: city-centre WGS84 coordinates (`[latitude, longitude]`) and conference notes.
- `credentials`: selected UN, UNICEF, UNITAR, and Amnesty training entries.
- `footballMilestones`: academy, trial, club, and call-up milestones.
- `reconLoadout` / `reconHighlights`: the VS Recon esports build and listed characteristics.
- `historicalFigures` / `drakeNarrative`: maritime inspirations and the story behind Drake.
- `papers`: public research-library records.

## Publish a research PDF

1. Add the PDF to `public/papers/`, using a simple lowercase filename such as `maritime-law-review.pdf`.
2. Add a record to the `papers` array in `lib/content.ts`:

```ts
{
  title: "Your paper title",
  category: "#MaritimeLaw",
  date: "2026-10-14",
  summary: "Sentence one introduces the research question and argument. Sentence two states the main finding or policy implication.",
  pdf: "/papers/maritime-law-review.pdf",
  author: "Zohaib Qaiser",
  featured: true
}
```

Use `#DisasterReduction`, `#HumanRights`, `#MaritimeLaw`, or `#ModelUN`. Only set `author` when the source identifies its author; otherwise omit it and optionally add `source` for the issuing event or organization. On build, the filename creates `/research/maritime-law-review`, which displays unique metadata, article/profile structured data, a direct PDF reader, and a download link. The sitemap lists both that reader route and `/papers/maritime-law-review.pdf`. The public library is read-only; visitors cannot edit or publish papers through the site.

## Install on Android Chrome

Serve the site over HTTPS, open it in Chrome, then use Chrome's **Install app** or **Add to Home screen** option. The manifest includes 192px and 512px turban icons; the service worker caches the primary section routes, the logos, the hero portrait, and the optimized fleet background for limited offline access. Chrome controls when its install prompt is available. Contact delivery and PDFs require a network connection unless previously cached by the browser.

## Main files

- Route metadata, keywords, canonicals: `lib/seo.ts`
- Person/ProfilePage and paper JSON-LD: `components/structured-data.tsx`
- Shared site and social footer: `components/site-footer.tsx`
- Portfolio interaction and section UI: `components/portfolio.tsx`
- Global styles and ocean motion: `app/globals.css`
- Public crawler routes: `app/robots.ts`, `app/sitemap.ts`
- Profile, MUN, society, and PDF content: `lib/content.ts`
- Turban brand vector and app icons: `public/icon.svg`, `public/icon-192.png`, `public/icon-512.png`, `public/favicon.ico`
- Fleet backdrop: `public/ottoman-fleet.webp`
- PWA manifest and offline service worker: `public/manifest.webmanifest`, `public/sw.js`
- Contact API: `app/api/contact/route.ts`

CV-derived profile content excludes the birth date and private phone number; the CV itself is not included in the public repository.
