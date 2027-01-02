import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideImage } from '@/components/site/GuideImage';
import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/site/SiteShell';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ServiceCard } from '@/components/site/Cards';
import { LeadSection } from '@/components/site/LeadSection';
import { Rich } from '@/components/site/Rich';
import { TocSpy, type TocItem } from '@/components/site/TocSpy';
import { FaqList } from '@/components/site/FaqList';
import { CompareTable, OfferBox } from '@/components/site/Offer';
import { Callout, ChatExample, Checklist, DataTable, Flow, GuideCta, Plans, SourceMap, Stats, Storyboard, Verdict } from '@/components/site/GuideBlocks';
import { DmDemo, UseCases, Workflow } from '@/components/site/GuideInteractive';
import { AllInOne, DmFlow, PriceRace, ReplyWindow, RivalsTable } from '@/components/site/GuideVisuals';
import { PLATFORM_LOGOS, PlatformLogo } from '@/components/icons/PlatformIcons';
import { QuickForm } from '@/components/site/QuickForm';
import { Check, ChevronDown } from 'lucide-react';
import { JsonLd } from '@/components/seo/JsonLd';
import { GUIDES, getGuide, guideWordCount, type Block } from '@/lib/guides';
import { getService } from '@/lib/content';
import { articleNode, breadcrumbNode, faqNode, graph, howToNode, webPageNode, type SchemaNode } from '@/lib/schema';
import { CONTACTS, socialMeta } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const path = `/guides/${g.slug}`;
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: { canonical: path },
    ...socialMeta({ title: g.metaTitle, description: g.description, path, article: { publishedTime: g.published, modifiedTime: g.updated }, ...(g.hero ? { image: { url: g.hero.og, alt: g.hero.alt } } : g.share ? { image: { url: g.share.og, alt: g.share.alt } } : {}) }),
  };
}

const fmt = (d: string) => new Date(`${d}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
const anchor = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'h2':
      return <h2 id={anchor(b.text)}>{b.text.split(/(all-in-one)/i).map((t, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{t}</span> : t))}</h2>;
    case 'p':
      return <p><Rich text={b.text} /></p>;
    case 'ul':
      return <ul>{b.items.map((it) => <li key={it}><Rich text={it} /></li>)}</ul>;
    case 'ol':
      return <ol>{b.items.map((it) => <li key={it}><Rich text={it} /></li>)}</ol>;
    case 'offer':
      return <OfferBox variant={b.variant} />;
    case 'compare':
      return <CompareTable />;
    case 'verdict':
      return <Verdict sides={b.sides} />;
    case 'table':
      return <DataTable b={b} />;
    case 'flow':
      return <Flow steps={b.steps} label={b.label} />;
    case 'callout':
      return <Callout tone={b.tone} title={b.title} text={b.text} />;
    case 'cta':
      return <GuideCta b={b} />;
    case 'stats':
      return <Stats b={b} />;
    case 'chat':
      return <ChatExample b={b} />;
    case 'sources':
      return <SourceMap b={b} />;
    case 'checklist':
      return <Checklist b={b} />;
    case 'workflow':
      return <Workflow b={b} />;
    case 'usecases':
      return <UseCases b={b} />;
    case 'dmdemo':
      return <DmDemo b={b} />;
    case 'plans':
      return <Plans title={b.title} note={b.note} />;
    case 'storyboard':
      return <Storyboard b={b} />;
    case 'dmflow':
      return <DmFlow b={b} />;
    case 'replywindow':
      return <ReplyWindow b={b} />;
    case 'pricerace':
      return <PriceRace label={b.label} title={b.title} note={b.note} />;
    case 'allinone':
      return <AllInOne b={b} />;
    case 'rivals':
      return <RivalsTable caption={b.caption} />;
    case 'figure':
      return (
        <figure className={`not-prose my-10 ${b.portrait ? 'mx-auto max-w-[16rem]' : ''}`}>
          <GuideImage img={b.img} sizes={b.portrait ? '16rem' : '(min-width: 1024px) 48rem, calc(100vw - 2rem)'} className="h-auto w-full rounded-card border border-line" />
          <figcaption className="mt-2 text-xs text-ink-3">{b.caption}</figcaption>
        </figure>
      );
    case 'quote':
      return (
        <figure>
          <blockquote><p>{b.text}</p></blockquote>
          <figcaption className="mt-2 text-sm text-ink-3">{b.cite}</figcaption>
        </figure>
      );
  }
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: g.metaTitle, path },
  ];
  const words = guideWordCount(g);
  const person = g.authorIndex !== undefined ? CONTACTS[g.authorIndex] : undefined;
  const toc: TocItem[] = [
    { id: 'short-answer', text: 'The short answer' },
    ...g.blocks.filter((b): b is Extract<Block, { t: 'h2' }> => b.t === 'h2').map((b) => ({ id: anchor(b.text), text: b.text })),
    ...(g.faqs?.length ? [{ id: 'faq', text: 'FAQ' }] : []),
    { id: 'sources', text: 'Sources' },
  ];
  const howTo = howToNode(g);
  const services = g.services.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const others = GUIDES.filter((o) => o.slug !== g.slug);

  return (
    <>
      <JsonLd
        data={graph([
          webPageNode({ path, name: g.metaTitle, description: g.description, hasBreadcrumb: true }),
          breadcrumbNode(crumbs, path),
          articleNode(g, words),
          ...(g.faqs?.length ? [faqNode(g.faqs, path)] : []),
          ...(howTo ? [howTo] : []),
        ] as SchemaNode[])}
      />
      <SiteShell callHref={g.quick ? '#start' : undefined}>
        <article className="guide-grid">
          {/* One grid for the whole guide: the headline stands alone across the top, the menu starts below it beside the short
              answer and follows the reader; its column grows with the screen, so the left edge meets the logo and the right edge meets the header button. */}
          <div className="wrap grid max-w-content grid-cols-1 lg:max-w-wide lg:grid-cols-[clamp(13rem,20vw,18rem)_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-20">
          <header className="min-w-0 pt-8 lg:col-span-2 lg:row-start-1 lg:border-b lg:border-line lg:pb-10">
              <Breadcrumbs crumbs={crumbs} />
              <p className={g.quick ? 'eyebrow mt-5 sm:mt-10' : 'eyebrow mt-10'}>{g.quick ? g.quick.service : 'Guide'}</p>
              <h1 className={`${g.quick ? 'mt-3 text-4xl sm:mt-4 sm:text-5xl' : 'mt-4 text-5xl'} text-ink`}>{g.title}</h1>
              <p className={`${g.quick ? 'mt-3 sm:mt-5' : 'mt-5'} text-sm text-ink-3`}>
                By {person ? <Link href={`/about#founder-${(g.authorIndex ?? 0) + 1}`} className="font-medium text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink">{person.name}</Link> : g.author}{person ? `, ${g.authorRole ?? person.role}, Social ScaleX` : ''} · Updated <time dateTime={g.updated}>{fmt(g.updated)}</time> · {Math.max(1, Math.round(words / 220))} min read
              </p>
          </header>

          <div className={`min-w-0 border-b border-line pb-12 lg:col-start-2 lg:row-start-2 lg:pt-10 ${g.quick ? 'pt-5 sm:pt-8' : 'pt-8'}`}>
              <div className={`p-6 rounded-card border-l-4 border-coral bg-surface ring-1 ring-line`}>
                <p id="short-answer" className="scroll-mt-28 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">The short answer</p>
                <p className={`mt-2 text-ink ${g.quick ? 'text-base sm:text-lg' : 'text-lg'}`}>{g.summary}</p>
                {g.keyPoints?.length ? (
                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {g.keyPoints.map((k) => (
                      <li key={k} className="flex gap-2.5 text-base text-ink-2">
                        <Check className="mt-1 size-4 flex-none text-positive" aria-hidden="true" />
                        <span><Rich text={k} /></span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {g.quick ? (
                <ul aria-label="Platforms we run for you" className="mt-5 flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-9">
                  {PLATFORM_LOGOS.map((n) => <li key={n} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink sm:gap-2.5 sm:text-base [&>:first-child]:size-7 sm:[&>:first-child]:size-9"><PlatformLogo name={n} size={34} />{n}</li>)}
                </ul>
              ) : null}
              {g.quick ? <QuickForm q={g.quick} /> : null}
              {g.hero ? (
                <GuideImage img={g.hero} priority sizes="(min-width: 1024px) 48rem, calc(100vw - 2rem)" className="mt-8 h-auto w-full rounded-card border border-line" />
              ) : null}
          </div>

            <nav aria-label="On this page" className="hidden pb-12 pt-10 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:block">
              <div className="sticky top-28">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-3">On this page</p>
                <div className="relative mt-4 max-h-[calc(100vh-10rem)] overflow-y-auto overscroll-contain pr-1">
                  <TocSpy items={toc} />
                </div>
              </div>
            </nav>
            <div className="min-w-0 py-12 lg:col-start-2 lg:row-start-3">
            <details className="mb-10 rounded-card border border-line bg-surface px-6 py-2 lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold text-ink [&::-webkit-details-marker]:hidden">On this page <ChevronDown className="size-5 text-ink-3" aria-hidden="true" /></summary>
              <ol className="mt-2 text-base">
                {toc.map((h) => (
                  <li key={h.id}><a href={`#${h.id}`} className="flex min-h-12 items-center border-t border-line py-2 leading-snug text-ink-2 hover:text-ink">{h.text}</a></li>
                ))}
              </ol>
            </details>
            <div className="prose-site">
              {g.blocks.map((b, i) => <BlockView key={i} b={b} />)}

              {g.faqs?.length ? (
                <>
                  <h2 id="faq">Frequently asked questions</h2>
                  <div className="not-prose text-base"><FaqList faqs={g.faqs} /></div>
                </>
              ) : null}

              <h2 id="sources">Sources</h2>
              <ol className="text-base">
                {g.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                ))}
              </ol>
              <p className="text-sm text-ink-3">Sources checked on {fmt(g.updated)}. Platform rules change; if something here is out of date, tell us and we’ll fix it.</p>
            </div>
            </div>
          </div>
        </article>

        {services.length ? (
          <section aria-labelledby="help-title" className="border-t border-line bg-paper-2 py-section">
            <div className="wrap">
              <h2 id="help-title" className="text-4xl text-ink">Want us to handle this for you?</h2>
              <ul className="mt-10 grid gap-5 md:grid-cols-3">
                {services.map((s) => <li key={s.slug}><ServiceCard s={s} /></li>)}
              </ul>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="more-title" className="border-t border-line py-section">
          <div className="wrap">
            <h2 id="more-title" className="text-3xl text-ink">More guides</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/guides/${o.slug}`} className="card card-link block h-full p-6">
                    <span className="font-display text-2xl text-ink">{o.title}</span>
                    <span className="mt-2 block text-ink-2">{o.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <LeadSection />
      </SiteShell>
    </>
  );
}
