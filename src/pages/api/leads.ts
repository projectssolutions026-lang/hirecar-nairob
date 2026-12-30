export const prerender = false;
import { site } from '../../config';
const recent = new Map<string, number[]>();
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
export async function POST({ request }: { request: Request }) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now(); const hits = (recent.get(ip) || []).filter(t => now - t < 10 * 60 * 1000);
  if (hits.length >= 8) return json({ error: 'Too many requests. Please try again later.' }, 429);
  hits.push(now); recent.set(ip, hits);
  let data: Record<string, unknown>;
  try { data = await request.json(); if (!data || typeof data !== 'object') throw new Error(); } catch { return json({ error: 'Invalid request.' }, 400); }
  if (String(data.website || '').trim()) return json({ ok: true }); // honeypot
  const name = String(data.name || '').trim(); const phone = String(data.phone || '').trim();
  const consent = data.consent === true || data.consent === 'true' || data.consent === 'on';
  if (!name || name.length > 100 || !/^\+?[0-9\s().-]{8,24}$/.test(phone) || !consent) return json({ error: 'Please provide a valid name and phone number and accept the privacy consent.' }, 400);
  const allowed = ['name','phone','vehicle','service','pickup','pickupOther','start','end','duration','driver','type','company','notes','source_page','utm_source','utm_medium','utm_campaign','utm_content','estimate_low','estimate_high'];
  const payload: Record<string, string> = {};
  for (const key of allowed) payload[key] = String(data[key] ?? '').slice(0, key === 'notes' ? 1500 : 200);
  payload.consent = 'true'; payload.submitted_at = new Date().toISOString();
  const date = new Date(); const stamp = `${String(date.getFullYear()).slice(-2)}${String(date.getMonth()+1).padStart(2,'0')}${String(date.getDate()).padStart(2,'0')}`;
  payload.booking_ref = `${site.bookingRefPrefix}-${stamp}-${crypto.randomUUID().slice(0,4).toUpperCase()}`;
  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (!webhook) return json({ error: 'The quote form is temporarily unavailable. Please contact the hire desk on WhatsApp.' }, 503);
  try {
    const target = new URL(webhook); if (process.env.LEADS_WEBHOOK_SECRET) target.searchParams.set('secret', process.env.LEADS_WEBHOOK_SECRET);
    const response = await fetch(target, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) return json({ error: 'We could not forward your enquiry. Please try WhatsApp.' }, 502);
    const saved = await response.json();
    if (!saved?.ok) return json({ error: 'We could not forward your enquiry. Please try WhatsApp.' }, 502);
    return json({ ok: true, booking_ref: payload.booking_ref });
  } catch { return json({ error: 'We could not forward your enquiry. Please try WhatsApp.' }, 502); }
}
