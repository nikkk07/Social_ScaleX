// One value per build. Data fetched at build time (job openings, creator briefs) carries it in a header, so the build
// cache Cloudflare keeps between builds never hands a new build last time's list (10 Dec 2026: a new job stayed off
// the site through a rebuild because the cached feed was reused). Within one build the value is fixed, so pages share
// one fetch.
export const BUILD_STAMP = String(Date.now());
