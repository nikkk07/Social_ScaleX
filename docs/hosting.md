# Hosting (since 30 Nov 2026)

Vercel's free plan paused the whole account on 30 Nov 2026 (4 CPU-hours a month, shared by every project; the CRM's
scheduled jobs used them up). The website moved to Cloudflare's free plan; the CRM stays on Vercel.

| Part | Where | Free allowance that matters |
|---|---|---|
| www.socialscalex.in | Cloudflare Worker `social-scalex` (OpenNext), built by Workers Builds from `main` | 100,000 requests/day; 10 ms CPU per request (pages are pre-built and served from static assets); 3,000 build minutes/month |
| Daily refresh | Cloudflare Worker `social-scalex-daily-refresh`, cron 00:30 UTC (06:00 IST) | Rebuilds the site (job openings from the CRM) and touches Supabase so the free project never looks inactive |
| DNS | Cloudflare zone `socialscalex.in` (nameservers jason/meg.ns.cloudflare.com; domain registered at Hostinger, expires 1 Oct 2029) | Email stays on Hostinger (MX, SPF, DKIM, DMARC copied). `crm` and `studio` are DNS-only |
| crm.socialscalex.in | Vercel project `crm-socialscalex` | 4 CPU-hours/month for the whole Vercel account. Scheduled calls cut from ~4,850 to ~600 a day (supabase/migrations 20261130*) |
| Database | Supabase `Social_ScaleX_CRM` | 500 MB database; free projects pause after a week without activity |

Rules
- Nothing calls the CRM on a timer more often than every 10 minutes, and only when there is work.
- The website sends no per-visit data to the CRM (`COLLECT_ON` is Vercel-production only).
- Website data the CRM needs (Search Console, GA4) is pulled once a day.
- The Vercel copy of the website skips builds (`exit 0` ignore step); Cloudflare is the live one.
- A push is live only when the site itself shows the change. The Vercel tick on GitHub means nothing (its build is skipped), and a
  Cloudflare build can lag or fail: see Workers & Pages > social-scalex > Deployments, and push again to start a new build.
- Build for Cloudflare locally: `npm run cf:build`; preview: `npm run cf:preview`.
