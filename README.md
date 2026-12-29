# HireCar Nairobi — V1

Astro + Vercel car-hire inquiry website built against `Nairobi-Car-Hire-Dev-Brief.pdf`.

## Local development

- Node.js 22+
- `npm install`
- `npm run dev`
- `npm run build`

## Vercel settings

- Framework: Astro
- Build command: `npm run build`
- Output directory: `.vercel/output` (managed by the Vercel adapter; leave default)
- Node.js: 22.x
- Root directory: repository root

Astro uses `output: 'server'` with the Vercel adapter because `/api/leads` and `/api/wa` are serverless endpoints. Marketing pages, data-driven detail pages, sitemap and robots are prerendered at build time. Do not set the removed `output: 'hybrid'` option.

## Required Vercel environment variables

- `WHATSAPP_NUMBER`: digits only, international format without `+` (e.g. country code + number). Never place this in browser code.
- `LEADS_WEBHOOK_URL`: deployed Google Apps Script web app URL.
- `LEADS_WEBHOOK_SECRET`: optional shared secret; configure the same Script Property in Apps Script.

No payment fields or checkout flows are included in V1.

## Google Sheets lead pipeline

1. Create a Google Sheet and a tab named `Leads` (the script creates it if missing).
2. Open Extensions → Apps Script and paste `scripts/leads-webhook.gs`.
3. If using a secret, add Script Property `LEADS_WEBHOOK_SECRET`.
4. Deploy as a web app, execute as the sheet owner, allow access as required for your operational setup.
5. Add the web app URL and matching secret to Vercel environment variables.

Test with a real form submission after deployment. The Apps Script endpoint should append the lead to the `Leads` tab.

## Photo policy — launch blocker

The project deliberately uses clearly labelled placeholders rather than AI-generated imagery. The brief requires genuine local photography. Add licensed real images under `src/assets/photos/`, update `src/components/Photo.astro` to map photo keys to local assets, and document each file/source/licence in `IMAGES.md`. Run `npm run check:photos` before launch. Do not publish until all required photo placeholders are replaced.

## Content and rate updates

- Vehicle rates and specs: `src/data/vehicles.json`
- Locations: `src/data/locations.json`
- Services: `src/data/services.json`
- Route references: `src/data/routes.json`
- Curated landing combinations: `src/data/combos.json`
- Brand, USD display rate, desk persona, retention and disclosure: `src/config.ts`

All prices are indicative seed bands from the supplied brief and must be verified with operators before public promotion. `rateChecked` fields must be updated whenever rates are reviewed.

## V1 scope

49 indexable pages: home; fleet hub + 10 vehicle pages; locations hub + 9 location pages; services hub + 7 service pages; 4 curated combinations; corporate and price guides; tools hub + 2 calculators; guides hub + 5 guides; quote, about, privacy and terms. Thank-you pages and 404 are noindex.

## Important implementation notes

- API rate limiting uses an in-memory per-instance limiter as a basic safeguard; production-grade distributed rate limiting should be added if traffic requires it.
- The Apps Script secret is passed as a query parameter because Apps Script web apps do not reliably expose custom request headers. Protect the deployment URL and rotate secrets if exposed.
- The current quote form forwards to Apps Script; confirm the webhook response and sheet permissions in the deployed environment.
