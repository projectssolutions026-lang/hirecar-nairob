import { site } from '../config';
export const prerender = true;
export function GET(){return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /thank-you/\nSitemap: ${site.domain}/sitemap.xml\n`,{headers:{'content-type':'text/plain; charset=utf-8'}})}
