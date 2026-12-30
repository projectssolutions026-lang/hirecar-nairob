# HireCar Nairobi — V1

Astro + Netlify car-hire inquiry website built against `Nairobi-Car-Hire-Dev-Brief.pdf`.

## Local development

- Node.js 22+
- `npm install`
- `npm run dev`
- `npm run build`

## Netlify settings

- Import the Git repository (dragging a folder or zip onto Netlify will not run the build or deploy the `/api` functions)
- Build command `npm run build`, publish directory `dist` (both set in `netlify.toml`)
- Base directory: the folder containing `package.json`
- Node.js 22

`/api/leads` and `/api/wa` run as Netlify Functions; other pages are prerendered.

## Netlify environment variables

- `LEADS_WEBHOOK_URL`: deployed Google Apps Script web app URL. Optional: the quote form always opens WhatsApp, and also logs the lead to the Sheet when this is set.
- `LEADS_WEBHOOK_SECRET`: optional shared secret.

The WhatsApp number is set in `src/config.ts`.

## Google Sheets lead pipeline

1. Create a Google Sheet and a tab named `Leads` (the script creates it if missing).
2. Open Extensions → Apps Script and paste `scripts/leads-webhook.gs`.
3. If using a secret, add Script Property `LEADS_WEBHOOK_SECRET`.
4. Deploy as a web app, execute as the sheet owner, allow access as required for your operational setup.
5. Add the web app URL and matching secret to Netlify environment variables.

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
- The quote form opens WhatsApp and sends a copy to Apps Script in the background; confirm the webhook response and sheet permissions in the deployed environment.
