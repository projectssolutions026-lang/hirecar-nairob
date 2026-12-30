import vehicles from '../data/vehicles.json'; import locations from '../data/locations.json'; import services from '../data/services.json'; import combos from '../data/combos.json';
import { site } from '../config';
export const prerender = true;
export function GET() {
 const paths = ['/', '/cars/', ...vehicles.filter(x=>x.publish).map(x=>`/cars/${x.slug}/`), '/locations/', ...locations.filter(x=>x.publish).map(x=>`/locations/${x.slug}/`), '/services/', ...services.filter(x=>x.publish).map(x=>`/services/${x.slug}/`), ...combos.filter(x=>x.publish).map(x=>`/hire/${x.slug}/`), '/corporate-car-hire/','/prices/','/tools/','/tools/car-hire-cost-estimator/','/tools/jkia-transfer-quote/','/guides/','/guides/documents-needed/','/guides/self-drive-vs-driver/','/guides/deposits-insurance/','/guides/maasai-mara-naivasha/','/guides/jkia-arrival/','/get-quote/','/about/','/privacy/','/terms/'];
 const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p=>`<url><loc>${site.domain}${p}</loc></url>`).join('')}</urlset>`;
 return new Response(xml,{headers:{'content-type':'application/xml; charset=utf-8'}});
}
