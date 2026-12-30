import { site } from '../config';
export const organizationSchema = { '@context':'https://schema.org', '@type':'Organization', name:site.name, url:site.domain, logo:`${site.domain}/icon-512.png`, description:site.tagline };
export function breadcrumbSchema(items: {name:string,url:string}[]) { return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,item:x.url}))}; }
export function faqSchema(faqs: {q:string,a:string}[]) { return {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(x=>({'@type':'Question',name:x.q,acceptedAnswer:{'@type':'Answer',text:x.a}}))}; }
