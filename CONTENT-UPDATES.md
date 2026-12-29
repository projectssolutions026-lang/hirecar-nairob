# Content update guide

1. Edit `src/config.ts` to change the brand, domain, USD reference rate, desk persona or disclosure.
2. Edit `src/data/vehicles.json` for vehicle models, specs, requirements, indicative price bands, related links and rate-check dates.
3. Edit `src/data/locations.json` for pickup points, delivery notes, popular vehicles and local FAQs.
4. Edit `src/data/services.json` for service requirements, suitable vehicles and FAQs.
5. Edit `src/data/routes.json` for route references and transfer estimates.
6. Edit `src/data/combos.json` to publish or unpublish curated landing pages. Keep each page's angle distinct; do not publish thin near-duplicates.
7. Confirm every rate with an operator and update `rateChecked` / checked date.
8. Replace photo placeholders only with real licensed photographs and record source and licence in `IMAGES.md`.
9. Run `npm test`, `npm run build`, and `npm run check:photos` before merging.
