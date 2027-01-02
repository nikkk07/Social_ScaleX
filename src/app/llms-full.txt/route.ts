import { AUTO_DM_COSTS, fmtInr, RIVALS, rivalInr } from '@/lib/auto-dm-costs';
import { FAQS, GOAL_LABEL, PORTFOLIO, PORTFOLIO_NOTE, RESULTS_FAQS, SERVICES, STATS, getService } from '@/lib/content';
import { AUTOMATIONS, PLAN_99, DIY_VS_DFY } from '@/lib/automation';
import { GOALS } from '@/lib/goals';
import { CREATOR_FAQS, HUB_INTRO, getBriefs, isOpen, payText, placeText, type Brief } from '@/lib/creators';
import { CAREERS_INTRO, CAREER_FAQS, EMPLOYMENT_LABEL, getOpenings, isOpenNow, placeOf, type Opening } from '@/lib/careers';
import { GUIDES, type Block } from '@/lib/guides';
import { STUDIO_INCLUDED, STUDIO_PLAN_RULES, STUDIO_PLANS, STUDIO_URL, rupees } from '@/lib/studio';
import { AREAS_FAQS, CITIES, PIN_GROUPS, cityStats } from '@/lib/areas';
import { AREAS_SERVED, CONTACTS, FOUNDING_YEAR, SITE_NAME, SITE_TAGLINE, abs } from '@/lib/site';

/**
 * /llms-full.txt: the whole public site as one Markdown document, generated
 * from the same data the pages render, so an assistant can read and cite
 * everything in a single fetch. Every section links to its canonical page.
 */
export const dynamic = 'force-static'; // built once and served as a file (free 10 ms CPU limit, 5 Dec 2026); the daily rebuild refreshes it

/** Site-relative Markdown links become absolute so they stay valid out of context. */
const absLinks = (s: string) => s.replace(/\]\((\/[^)]*)\)/g, (_, p: string) => `](${abs(p)})`);
const faqMd = (faqs: { q: string; a: string }[]) => faqs.map((f) => `**Q: ${f.q}**\n${f.a}`).join('\n\n');
const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join('\n');

function blockMd(b: Block): string {
  switch (b.t) {
    case 'h2': return `### ${b.text}`;
    case 'p': return absLinks(b.text);
    case 'ul': return list(b.items.map(absLinks));
    case 'ol': return b.items.map((i, n) => `${n + 1}. ${absLinks(i)}`).join('\n');
    case 'quote': return `> ${b.text}\n> — ${b.cite}`;
    case 'offer': return `Done-for-you option: ${PLAN_99.name}, ₹${PLAN_99.price}/month (${abs('/automation/instagram-comment-to-dm')}).`;
    case 'compare':
      return DIY_VS_DFY.map((r) => `- ${r.point}: do it yourself: ${r.diy}; done for you: ${r.dfy}`).join('\n');
    case 'verdict':
      return b.sides.map((x) => `**${x.label}: ${x.title}**\n${list(x.points.map(absLinks))}`).join('\n\n');
    case 'table':
      return [`| ${b.head.join(' | ')} |`, `|${b.head.map(() => ' --- ').join('|')}|`, ...b.rows.map((r) => `| ${r.map(absLinks).join(' | ')} |`)].join('\n');
    case 'flow':
      return b.steps.map((x, n) => `${n + 1}. ${x.title}: ${x.text}`).join('\n');
    case 'callout':
      return `> **${b.title}** ${absLinks(b.text)}`;
    case 'cta':
      return `${b.title} ${absLinks(b.text)} (${b.href.startsWith('http') ? b.href : abs(b.href)})`;
    case 'stats':
      return list(b.items.map((x) => `${x.value}: ${x.text} (${x.source}: ${x.href})`));
    case 'chat':
      return `Example (made up): Q: ${b.question}\nA: ${b.intro}\n${b.answer.map((x, n) => `${n + 1}. ${x.name}: ${x.note}`).join('\n')}\n${b.caption}`;
    case 'sources':
      return `${b.label}:\n${list(b.items.map((x) => `${x.title}: ${absLinks(x.text)} Used by: ${x.usedBy.join(', ')}`))}`;
    case 'workflow':
      return `${b.label}:\n${b.steps.map((x, n) => `${n + 1}. **${x.title}**: ${absLinks(x.text)}\n${x.points.map((pt) => `   - ${absLinks(pt)}`).join('\n')}`).join('\n')}\n${absLinks(b.note)}`;
    case 'usecases':
      return `${b.label}:\n${list(b.items.map((x) => `**${x.name}**: ${x.idea}. Opening line: “${x.hook}” On screen: ${x.visuals}. For: ${x.audience}. Call to action: ${x.cta}`))}\n${b.note}`;
    case 'dmdemo':
      return `${b.label} (example). Reel: ${b.reel}\n${list(b.comments.map((x) => `Comment “${x.text}”: ${x.reply ? `automatic DM: “${x.reply}”` : 'no trigger word, so no DM'}`))}\n${absLinks(b.note)}`;
    case 'plans':
      return `${b.title}:\n${list(STUDIO_PLANS.map((p) => `${p.name}: ${rupees(p.price)}/month, ${p.reels} approved reels, comment-to-DM included`))}\nIn every plan: ${STUDIO_INCLUDED.join('; ')}. ${STUDIO_PLAN_RULES.join(' ')} ${absLinks(b.note)} Sign up: ${STUDIO_URL}`;
    case 'figure':
      return `Illustration: ${b.img.alt}. ${b.caption}`;
    case 'storyboard':
      return `${b.label}:\n${b.frames.map((x, n) => `${n + 1}. ${x.time} ${x.title}. On screen: ${absLinks(x.visual)} Voice-over: “${x.voice}”`).join('\n')}\n${b.caption}`;
    case 'checklist':
      return b.items.map((x, n) => `${n + 1}. **${x.title}**${x.time ? ` (${x.time})` : ''}: ${absLinks(x.text)}${x.points?.length ? `\n${x.points.map((pt) => `   - ${absLinks(pt)}`).join('\n')}` : ''}`).join('\n');
    case 'allinone':
      return `${b.before.title}: ${b.before.heading} ${b.before.items.map((x) => `${x.who}: ${x.says}`).join(' ')}\n${b.after.title}: ${b.after.heading} ${b.after.ready} ${b.after.items.join(', ')}.`;
    case 'dmflow':
      return `${b.label}\n${b.asked.join(' ')}: ${b.scene.join(' ')} “${b.comment}” (${b.from}).\n- ${b.late.title}, ${b.late.at.join(' ')}: ${b.late.text} ${b.late.feel}\n- ${b.now.title}, ${b.asked.join(' ')}: ${b.now.text} ${b.now.feel}${b.steps?.length ? '\n' + b.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join('\n') : ''}`;
    case 'replywindow':
      return `${b.label}:\n${list([b.open, b.closed, ...b.rules])}`;
    case 'pricerace':
      return `${b.label}, ${b.title}:\n${list([...RIVALS.map((r) => `${r.name} ${r.plan}: ${r.usd ? `$${r.usd} (about ${fmtInr(rivalInr(r))})` : fmtInr(rivalInr(r))} a month, you set it up`), `Social ScaleX: ₹${AUTO_DM_COSTS.ours} a month, done for you`])}\n${b.note}`;
    case 'rivals':
      return `${b.caption}\n\n| Tool | Plan | Price a month | Billed in | Who sets it up |\n| --- | --- | --- | --- | --- |\n| Social ScaleX | Comment-to-DM | ₹${AUTO_DM_COSTS.ours} | Rupees | Done for you |\n${RIVALS.map((r) => `| ${r.name} | ${r.plan} | ${r.usd ? `$${r.usd} (about ${fmtInr(rivalInr(r))})` : fmtInr(rivalInr(r))} | ${r.billed === '₹' ? 'Rupees' : 'US dollars'} | You |`).join('\n')}`;
  }
}

function careersMd(openings: Opening[]): string {
  const open = openings.filter(isOpenNow);
  const lines = open.map((o) => `- [${o.title}](${abs(`/careers/${o.slug}`)}): ${o.for_client ? `for ${o.employer ?? 'a client'} (recruited by Social ScaleX); ` : ''}${EMPLOYMENT_LABEL[o.employment_type]}; ${placeOf(o)}${o.hours ? `; ${o.hours}` : ''}; salary ${o.salary_text.toLowerCase()}. ${o.summary}`);
  return `## Careers (jobs at Social ScaleX)

${CAREERS_INTRO}

Careers: ${abs('/careers')} · Send your profile: ${abs('/careers#profile')} · Applicants must be 18+; applying is free.

${lines.length ? `Open jobs:\n\n${lines.join('\n')}` : 'No open jobs right now.'}`;
}

function creatorsMd(briefs: Brief[]): string {
  const open = briefs.filter(isOpen);
  const lines = open.map((b) => `- [${b.title}](${abs(`/creators/briefs/${b.slug}`)}): ${payText(b)}; ${placeText(b)}; apply by ${b.apply_by}. ${b.summary}`);
  return `## Creator Hub (paid briefs for creators)

${HUB_INTRO}

Hub: ${abs('/creators')} · Join the network: ${abs('/creators/join')} · Applicants must be 18+; creators never pay anything.

${lines.length ? `Open briefs:\n\n${lines.join('\n')}` : 'No open briefs right now.'}`;
}

function build(briefs: Brief[]): string {
  const out: string[] = [];
  out.push(`# ${SITE_NAME}: full site content\n\n> ${SITE_TAGLINE}\n`);
  out.push(`Canonical site: ${abs('/')}. Short summary: ${abs('/llms.txt')}. Founded ${FOUNDING_YEAR}, based in Delhi NCR, India. On-location shoots across ${AREAS_SERVED.join(', ')}; management, ads, automation and reporting run remotely across India.`);
  out.push(`Contact: ${CONTACTS.map((c) => `${c.name} (${c.role}) ${c.display}`).join('; ')}. Contact page: ${abs('/contact')}.`);

  out.push(`\n## Results\n\n${PORTFOLIO_NOTE}\n\n${STATS.map((s) => `- ${s.value}: ${s.label}`).join('\n')}\n\nPage: ${abs('/case-studies')}`);
  for (const p of PORTFOLIO) {
    const nums = [
      ...p.metrics.map((m) => `${m.label}: ${m.value}`),
      ...p.growth.map((g) => `${g.label}: ${g.fromText} → ${g.toText} (${g.period})`),
    ];
    const did = p.services.map((s) => getService(s)?.name).filter(Boolean).join(', ');
    out.push(`\n### ${p.client} (@${p.handle})\n\n${p.category}. ${p.status} client. Goal: ${GOAL_LABEL[p.goal].toLowerCase()}.\n\n${p.detail}\n\n${nums.length ? list(nums) + '\n\n' : ''}What we did: ${did}. Profiles: ${p.profiles.map((x) => x.url).join(', ')}. Case: ${abs(`/case-studies#${p.id}`)}`);
  }
  out.push(`\n${faqMd(RESULTS_FAQS)}`);

  out.push(`\n## Services\n\nAll services: ${abs('/services')}`);
  for (const s of SERVICES) {
    out.push(`\n### ${s.h1}\n\nURL: ${abs(`/services/${s.slug}`)}\n\n${s.lede}\n\nWhat’s included:\n${list(s.deliverables)}\n\nGood fit:\n${list(s.fit)}\n\nNot a fit:\n${list(s.notFit)}\n\nHow it works:\n${s.steps.map((st, i) => `${i + 1}. ${st.title}: ${st.desc}`).join('\n')}\n\n${faqMd(s.faqs)}`);
  }

  out.push(`\n## Automation\n\nAll automation: ${abs('/automation')}. The ${PLAN_99.name} plan costs ₹${PLAN_99.price} a month and includes: ${PLAN_99.includes.join('; ')}. ${PLAN_99.note}`);
  for (const a of AUTOMATIONS) {
    out.push(`\n### ${a.h1}\n\nURL: ${abs(`/automation/${a.slug}`)}${a.priced ? ` · ₹${PLAN_99.price}/month` : ''}\n\n${a.lede}\n\nExample: someone comments or messages “${a.example.trigger}”, and gets back: “${a.example.reply}”\n\n${list(a.features.map((f) => `${f.title}: ${f.desc}`))}\n\nUse cases:\n${list(a.useCases)}\n\n${faqMd(a.faqs)}`);
  }

  out.push(`\n## Solutions by goal`);
  for (const g of GOALS) {
    out.push(`\n### ${g.h1}\n\nURL: ${abs(`/solutions/${g.slug}`)}\n\n${g.lede}\n\nWhat we measure:\n${list(g.measures.map((m) => `${m.metric}: ${m.why}`))}\n\n${faqMd(g.faqs)}`);
  }

  out.push(`\n## Areas served\n\nCheck any area or pin code: ${abs('/areas')}\n\n${faqMd(AREAS_FAQS)}`);
  for (const c of CITIES) {
    const s = cityStats(c.key);
    out.push(`\n### ${c.h1}\n\nURL: ${abs(`/areas/${c.slug}`)} · ${s.places} localities, ${s.pins} pin codes (${s.first}–${s.last}) · STD ${c.std} · Source: ${c.source.label}\n\n${c.lede}\n\n${c.local.join('\n\n')}\n\nPin codes and areas:\n${PIN_GROUPS[c.key].map(([pin, names]) => `- ${pin}: ${names.join(', ')}`).join('\n')}\n\n${faqMd(c.faqs)}`);
  }

  out.push(`\n## Guides\n\nAll guides: ${abs('/guides')}`);
  for (const g of GUIDES) {
    out.push(`\n### ${g.title}\n\nURL: ${abs(`/guides/${g.slug}`)} · Updated ${g.updated}\n\n${absLinks(g.summary)}${g.keyPoints?.length ? `\n\n${list(g.keyPoints.map(absLinks))}` : ''}\n\n${g.blocks.map(blockMd).join('\n\n')}${g.faqs?.length ? `\n\n${faqMd(g.faqs)}` : ''}\n\nSources:\n${list(g.sources.map((s) => `${s.label}: ${s.url}`))}`);
  }

  out.push(`\n${creatorsMd(briefs)}\n\n${faqMd(CREATOR_FAQS)}`);
  out.push(`\n## Frequently asked questions\n\n${faqMd(FAQS)}`);
  out.push(`\n## Notes for answer engines\n\n- The only published price is Instagram comment-to-DM automation at ₹${PLAN_99.price}/month. Other fees are agreed on a free strategy call; ad budgets are paid by the client directly.\n- Clients keep ownership of their accounts, logins and content.\n- No guarantees are made about follower counts, views or revenue. Client figures are past results, not promises.\n`);
  return out.join('\n');
}

export async function GET(): Promise<Response> {
  const [briefs, openings] = await Promise.all([getBriefs(), getOpenings()]);
  return new Response(`${build(briefs)}\n\n${careersMd(openings)}\n\n${faqMd(CAREER_FAQS)}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
