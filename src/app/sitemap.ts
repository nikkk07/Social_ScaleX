import type { MetadataRoute } from 'next';
import { SERVICES, serviceUpdated } from '@/lib/content';
import { GUIDES } from '@/lib/guides';
import { AUTOMATIONS } from '@/lib/automation';
import { GOALS } from '@/lib/goals';
import { CITIES } from '@/lib/areas';
import { abs } from '@/lib/site';
import { getBriefs, isOpen } from '@/lib/creators';
import { getOpenings, isOpenNow } from '@/lib/careers';

export const dynamic = 'force-static'; // built once and served as a file (free 10 ms CPU limit, 5 Dec 2026); the daily rebuild refreshes it

/** Public pages only. /crm and /login are disallowed in robots.ts and must never appear here. */
/**
 * Pages whose main content changed after the 30 Sep 2026 baseline. Google uses
 * <lastmod> only when it is consistently accurate, so add a path here when its
 * visible content changes; guides use their own `updated` date.
 */
const UPDATED: Record<string, string> = {
  '/': '2026-11-19',
  '/automation': '2026-10-15',
  '/automation/instagram-comment-to-dm': '2026-10-15',
  '/automation/whatsapp-automation': '2026-10-15',
  '/automation/youtube-comment-management': '2026-10-15',
  '/case-studies': '2026-11-19',
  '/about': '2026-10-15',
  '/privacy': '2026-11-19',
  '/creators/join': '2026-11-19',
  '/creators': '2026-11-19',
  '/areas': '2026-11-04',
  '/areas/delhi': '2026-11-04',
  '/areas/noida': '2026-11-04',
  '/areas/gurugram': '2026-11-04',
  '/areas/ghaziabad': '2026-11-04',
  '/areas/faridabad': '2026-11-04',
  '/solutions/increase-sales': '2026-11-04',
  '/solutions/brand-awareness': '2026-11-04',
  '/solutions/product-launch': '2026-11-04',
  // Same date the service page shows.
  ...Object.fromEntries(SERVICES.map((s) => [`/services/${s.slug}`, serviceUpdated(s)])),
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const mod = (path: string) => new Date(UPDATED[path] ?? '2026-09-30');
  // Open briefs only: closed ones lose their job markup and are noindex, so they leave the sitemap too.
  const briefs = (await getBriefs()).filter(isOpen);
  const newest = briefs.reduce((d, b) => (b.updated_at > d ? b.updated_at : d), '2026-11-19');
  // Open jobs only, for the same reason; /careers itself changes whenever one does.
  const jobs = (await getOpenings()).filter(isOpenNow);
  const jobsNewest = jobs.reduce((d, o) => (o.updated_at > d ? o.updated_at : d), '2026-11-19');
  return [
    { url: abs('/'), lastModified: mod('/'), changeFrequency: 'weekly', priority: 1 },
    { url: abs('/services'), lastModified: mod('/services'), changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICES.map((s) => ({ url: abs(`/services/${s.slug}`), lastModified: mod(`/services/${s.slug}`), changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: abs('/automation'), lastModified: mod('/automation'), changeFrequency: 'monthly', priority: 0.9 },
    ...AUTOMATIONS.map((a) => ({ url: abs(`/automation/${a.slug}`), lastModified: mod(`/automation/${a.slug}`), changeFrequency: 'monthly' as const, priority: a.priced ? 0.9 : 0.8 })),
    ...GOALS.map((g) => ({ url: abs(`/solutions/${g.slug}`), lastModified: mod(`/solutions/${g.slug}`), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: abs('/areas'), lastModified: mod('/areas'), changeFrequency: 'monthly', priority: 0.8 },
    ...CITIES.map((c) => ({ url: abs(`/areas/${c.slug}`), lastModified: mod(`/areas/${c.slug}`), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: abs('/case-studies'), lastModified: mod('/case-studies'), changeFrequency: 'monthly', priority: 0.8 },
    { url: abs('/about'), lastModified: mod('/about'), changeFrequency: 'monthly', priority: 0.6 },
    { url: abs('/contact'), lastModified: mod('/contact'), changeFrequency: 'yearly', priority: 0.7 },
    // The index lists every guide, so it changes when the newest one does.
    { url: abs('/guides'), lastModified: new Date(GUIDES.reduce((d, g) => (g.updated > d ? g.updated : d), '2026-09-30')), changeFrequency: 'weekly', priority: 0.7 },
    ...GUIDES.map((g) => ({ url: abs(`/guides/${g.slug}`), lastModified: new Date(g.updated), changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: abs('/creators'), lastModified: new Date(newest), changeFrequency: 'daily', priority: 0.7 },
    { url: abs('/creators/join'), lastModified: mod('/creators/join'), changeFrequency: 'monthly', priority: 0.5 },
    ...briefs.map((b) => ({ url: abs(`/creators/briefs/${b.slug}`), lastModified: new Date(b.updated_at), changeFrequency: 'daily' as const, priority: 0.6 })),
    { url: abs('/careers'), lastModified: new Date(jobsNewest), changeFrequency: 'weekly', priority: 0.6 },
    ...jobs.map((o) => ({ url: abs(`/careers/${o.slug}`), lastModified: new Date(o.updated_at), changeFrequency: 'weekly' as const, priority: 0.6 })),
    { url: abs('/privacy'), lastModified: mod('/privacy'), changeFrequency: 'yearly', priority: 0.2 },
    { url: abs('/terms'), lastModified: new Date('2026-07-01'), changeFrequency: 'yearly', priority: 0.2 },
  ];
}
