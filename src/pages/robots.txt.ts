export const prerender = true;
export function GET(){return new Response('User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /thank-you/\nSitemap: https://hirecarnairobi.co.ke/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})}
