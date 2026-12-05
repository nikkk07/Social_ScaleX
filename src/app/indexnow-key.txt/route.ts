// IndexNow key (Bing, Yandex, Seznam …): the CRM keeps the key; search engines read it here before trusting a ping.
export const dynamic = 'force-static'; // built once and served as a file (free 10 ms CPU limit, 5 Dec 2026); the daily rebuild refreshes it

export async function GET() {
  const r = await fetch('https://crm.socialscalex.in/api/indexnow-key?domain=socialscalex.in', { cache: 'force-cache' }).catch(() => null);
  if (!r || !r.ok) return new Response('not configured', { status: 404 });
  return new Response((await r.text()).trim(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
