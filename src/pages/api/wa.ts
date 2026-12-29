export const prerender = false;
export async function GET({ request }: { request: Request }) {
  const number = process.env.WHATSAPP_NUMBER?.replace(/\D/g, '');
  if (!number) return new Response('WhatsApp contact is not configured. Please use the quote form.', { status: 503 });
  const url = new URL(request.url);
  const message = (url.searchParams.get('message') || 'Hello, I would like a car hire quote.').slice(0, 1200);
  return Response.redirect(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, 302);
}
