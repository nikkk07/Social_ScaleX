'use client';
import React, { useEffect, useRef } from 'react';
import { Check, X, Clock } from 'lucide-react';
import { Rich } from '@/components/site/Rich';
import { isPlatform, PlatformLogo } from '@/components/icons/PlatformIcons';
import type { AllInOneBlock, DmFlowBlock, ReplyWindowBlock } from '@/lib/guides';
import { AUTO_DM_COSTS, fmtInr, RIVALS, rivalInr, type Rival } from '@/lib/auto-dm-costs';

// Guide visuals for the auto-DM cost guide. Everything is in the server HTML and fully visible without JavaScript;
// motion only plays once JS confirms the reader allows it, and only transforms and opacity move.

const motionOk = () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `is-playing` while the element is on screen (motion allowed only). */
function usePlayInView<T extends HTMLElement>(once = false) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOk() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      const on = Boolean(e?.isIntersecting);
      if (once) { if (on) { el.classList.add('is-playing'); io.disconnect(); } } else el.classList.toggle('is-playing', on);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return ref;
}

const Clock12 = ({ at, className }: { at: [string, string]; className: string }) => (
  <p className={`font-display font-light leading-none tracking-[-0.03em] ${className}`}>{at[0]} <span className="feel text-[0.36em] tracking-normal">{at[1]}</span></p>
);

/** A question at night and its two endings: no reply, or the DM that answers by itself. */
export function DmFlow({ b }: { b: DmFlowBlock }) {
  const play = usePlayInView<HTMLElement>(true);
  return (
    <figure ref={play} className="ends not-prose my-8">
      <div className="overflow-hidden rounded-card">
        <div className="relative grid gap-6 bg-night px-6 pb-8 pt-10 text-on-night sm:grid-cols-[1fr_auto] sm:items-end sm:p-10">
          <svg viewBox="0 0 54 54" aria-hidden="true" className="absolute right-6 top-8 size-12 sm:right-10 sm:top-10"><path d="M36 6a22 22 0 1 0 12 34A19 19 0 0 1 36 6z" fill="currentColor" /></svg>
          <div>
            <Clock12 at={b.asked} className="text-[5.25rem] sm:text-[6.5rem] [&>span]:text-coral-on-night" />
            <p className="mt-4 text-lg leading-snug text-on-night-2">{b.scene.map((l) => <span key={l} className="block">{l}</span>)}</p>
          </div>
          <div className="ends-ask w-max rounded-[1.4rem] rounded-bl-[0.25rem] bg-paper px-5 py-3 text-ink">
            <p className="font-display text-3xl leading-tight">{b.comment}</p>
            <p className="text-sm text-ink-3">{b.from}</p>
          </div>
        </div>
        <div className="grid grid-cols-2">
          <div className="flex flex-col bg-paper-2 p-5 text-ink-3 sm:p-8">
            <p className="text-sm font-semibold">{b.late.title}</p>
            <Clock12 at={b.late.at} className="mt-3 text-[2.75rem] text-ink-2 sm:text-6xl" />
            <p className="mb-5 mt-4 text-base leading-snug text-ink-2">{b.late.text}</p>
            <p className="feel mt-auto border-t border-line-strong pt-4 text-xl leading-tight text-ink-2">{b.late.feel}</p>
          </div>
          <div className="ends-win flex flex-col bg-cta p-5 text-white sm:p-8">
            <p className="text-sm font-semibold">{b.now.title}</p>
            <Clock12 at={b.asked} className="mt-3 text-[2.75rem] sm:text-6xl" />
            <p className="mb-5 mt-4 text-base font-medium leading-snug">{b.now.text}</p>
            <p className="feel mt-auto border-t border-white/40 pt-4 text-xl leading-tight">{b.now.feel}</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-ink-3">{b.label}</figcaption>
      {b.steps?.length ? (
        <ol className="mt-6 grid gap-x-8 sm:grid-cols-3">
          {b.steps.map((s, i) => (
            <li key={s.title} className="border-t border-line-strong py-4">
              <p className="font-display text-xl leading-snug text-ink"><span className="mr-2 text-coral-text">{i + 1}</span>{s.title}</p>
              <p className="mt-1 text-base text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      ) : null}
    </figure>
  );
}

/** Meta's private-reply window: day 0 to 7 open, after that closed. */
export function ReplyWindow({ b }: { b: ReplyWindowBlock }) {
  const play = usePlayInView<HTMLElement>();
  const days = Array.from({ length: 8 }, (_, d) => d);
  return (
    <figure ref={play} className="replywin not-prose my-10 rounded-card border border-line bg-surface p-5 shadow-lift sm:p-8">
      <figcaption className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{b.label}</figcaption>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 sm:gap-4">
        <ol className="replywin-track" aria-label={b.open}>
          {days.map((d) => (
            <li key={d} className="replywin-day" style={{ '--d': d } as React.CSSProperties}>
              <span className="replywin-bar" aria-hidden="true" />
              <span className="mt-2 block text-center text-[0.75rem] font-semibold tabular-nums text-ink-2"><span className="hidden sm:inline">{d === 0 ? 'Comment' : 'Day '}</span>{d === 0 ? <span className="sm:hidden">0</span> : d}</span>
            </li>
          ))}
        </ol>
        <div className="replywin-closed" aria-label={b.closed}>
          <span className="replywin-lock" aria-hidden="true"><X className="size-5" /></span>
          <span className="mt-2 block text-center text-[0.75rem] font-semibold text-critical"><span className="hidden sm:inline">Day </span>8+</span>
        </div>
      </div>
      <p className="mt-2 text-[0.75rem] text-ink-3 sm:hidden">Days after the comment</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <p className="flex gap-2.5 rounded-2xl bg-positive/10 p-4 text-sm text-ink"><Check className="mt-0.5 size-4 flex-none text-positive" aria-hidden="true" />{b.open}</p>
        <p className="flex gap-2.5 rounded-2xl bg-critical/10 p-4 text-sm text-ink"><Clock className="mt-0.5 size-4 flex-none text-critical" aria-hidden="true" />{b.closed}</p>
      </div>
      <ul className="mt-4 space-y-2 border-t border-line pt-4">
        {b.rules.map((r) => (
          <li key={r} className="flex gap-2.5 text-sm text-ink-2"><span className="mt-2 size-1.5 flex-none rounded-full bg-coral" aria-hidden="true" /><Rich text={r} /></li>
        ))}
      </ul>
    </figure>
  );
}

const RACE = [...RIVALS].sort((a, b) => rivalInr(b) - rivalInr(a));
const TOP = rivalInr(RACE[0] ?? RIVALS[0]!);
const SAVE_MIN = Math.min(...RIVALS.map(rivalInr)) - AUTO_DM_COSTS.ours;
const SAVE_MAX = TOP - AUTO_DM_COSTS.ours;
const price = (r: Rival) => fmtInr(rivalInr(r));

/** Our done-for-you price in a spotlight card, beside the do-it-yourself apps' prices as muted bars. */
export function PriceRace({ label, title, note }: { label: string; title: string; note: string }) {
  const ref = usePlayInView<HTMLElement>(true);
  return (
    <figure ref={ref} className="pricerace not-prose relative my-10 overflow-hidden rounded-card bg-night p-4 text-on-night shadow-lift sm:p-7">
      <div aria-hidden="true" className="dmflow-glow" />
      <figcaption className="relative px-1">
        <span className="block text-xs font-bold uppercase tracking-[0.14em] text-on-night-2">{label}</span>
        <span className="mt-1.5 block font-display text-xl leading-tight sm:text-2xl">{title}</span>
      </figcaption>
      <div className="relative mt-5 grid gap-5 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-center">
        <div className="spot">
          <div className="spot-inner">
            <p className="flex items-center justify-between gap-2 text-[0.75rem] font-bold uppercase tracking-[0.12em]">
              <span className="text-[#F7B19F]">Social ScaleX</span>
              <span className="rounded-full bg-cta px-2.5 py-1 tracking-[0.08em] text-white">Done for you</span>
            </p>
            <p className="mt-4 flex items-end gap-2">
              <span className="spot-price font-display tabular-nums">₹{AUTO_DM_COSTS.ours}</span>
              <span className="mb-2 text-sm text-on-night-2">a month</span>
            </p>
            <p className="mt-2 text-[0.9375rem] leading-snug text-on-night">We set it up, write the DM and keep it running. You just post.</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {['Story replies and lead capture', 'No tool branding in your DMs', 'One fixed price, in rupees', 'Free with AI Reels or Instagram management'].map((t) => (
                <li key={t} className="flex items-start gap-2"><span className="mt-0.5 grid size-4.5 flex-none place-items-center rounded-full bg-[#2E9E6B] text-white" aria-hidden="true"><Check className="size-3" /></span>{t}</li>
              ))}
            </ul>
            <p className="race-save mt-5 rounded-2xl px-3.5 py-3 text-sm">
              <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.1em] opacity-80">You keep</span>
              <span className="font-display text-2xl tabular-nums">{fmtInr(SAVE_MIN)} to {fmtInr(SAVE_MAX)}</span> <span className="opacity-90">more every month</span>
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-white/[0.035] p-4 ring-1 ring-white/10 sm:p-5">
          <p className="flex items-center justify-between text-[0.75rem] font-bold uppercase tracking-[0.12em] text-on-night-2">
            <span>Do-it-yourself apps</span><span className="font-medium normal-case tracking-normal">You set it up</span>
          </p>
          <ol className="mt-4 space-y-3.5">
            {RACE.map((r, i) => (
              <li key={r.name} className="race-row" style={{ '--i': i } as React.CSSProperties}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span><span className="font-semibold text-on-night">{r.name}</span> <span className="text-on-night-2">{r.plan}</span></span>
                  <span className="tabular-nums text-on-night">{price(r)}</span>
                </div>
                <span className="race-track mt-1.5" aria-hidden="true"><span className="race-bar" style={{ '--w': rivalInr(r) / TOP } as React.CSSProperties} /></span>
                <span className="mt-1 block text-[0.6875rem] text-on-night-2">Billed in {r.billed === '₹' ? 'rupees' : 'US dollars'}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="relative mt-5 px-1 text-[0.75rem] leading-relaxed text-on-night-2">{note}</p>
    </figure>
  );
}

/** The market leaders and us, side by side: a table on wide screens, one card per tool on phones. */
export function RivalsTable({ caption }: { caption: string }) {
  const ref = usePlayInView<HTMLDivElement>(true);
  const rows = [
    { name: 'Social ScaleX', plan: 'Comment-to-DM', price: `₹${AUTO_DM_COSTS.ours}`, priceNote: 'free with AI Reels or Instagram management', billed: 'Rupees', setup: true, bestFor: 'Business owners who want it done for them', ours: true },
    ...RIVALS.map((r) => ({ name: r.name, plan: r.plan, price: price(r), priceNote: r.usd ? `$${r.usd} a month${r.note ? `, ${r.note}` : ''}` : r.note ?? '', billed: r.billed === '₹' ? 'Rupees' : 'US dollars', setup: false, bestFor: r.bestFor, ours: false })),
  ];
  return (
    <div ref={ref} className="rivals not-prose my-10">
      <table className="rivals-table w-full text-left text-sm">
        <caption className="mb-3 text-left text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{caption}</caption>
        <thead>
          <tr><th scope="col">Tool</th><th scope="col">Price a month</th><th scope="col">Billed in</th><th scope="col">Who sets it up</th><th scope="col">Best for</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.name} className={r.ours ? 'rivals-ours' : ''} style={{ '--i': i } as React.CSSProperties}>
              <th scope="row" data-label="Tool"><span className="block font-semibold">{r.name}</span><span className="block text-[0.75rem] font-normal opacity-75">{r.plan}</span></th>
              <td data-label="Price a month"><span className="font-display text-2xl tabular-nums">{r.price}</span>{r.priceNote ? <span className="block text-[0.75rem] opacity-75">{r.priceNote}</span> : null}</td>
              <td data-label="Billed in">{r.billed}</td>
              <td data-label="Who sets it up">
                {r.setup
                  ? <span className="inline-flex items-center gap-1.5 font-semibold text-positive"><Check className="size-4" aria-hidden="true" /> We do it for you</span>
                  : <span className="inline-flex items-center gap-1.5"><X className="size-4 opacity-60" aria-hidden="true" /> You do it</span>}
              </td>
              <td data-label="Best for">{r.bestFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[0.75rem] text-ink-3">All five include story replies and lead capture. Prices are each company’s own, billed monthly, checked on 1 December 2026.</p>
    </div>
  );
}

/** The same owner, before and after: five people to chase, then one team and one tap. */
export function AllInOne({ b }: { b: AllInOneBlock }) {
  return (
    <figure aria-label={b.label} className="not-prose my-8 overflow-hidden rounded-card border border-line sm:grid sm:grid-cols-2">
      <div className="flex flex-col bg-night px-6 py-8 text-on-night sm:p-8">
        <p className="text-sm font-semibold text-coral-on-night">{b.before.title}</p>
        <p className="mt-2 max-w-[9ch] font-display text-[2.6rem] leading-[1.04] tracking-[-0.025em]">{b.before.heading}</p>
        <ul className="aio-list mb-6 mt-5">
          {b.before.items.map((m, i) => (
            <li key={m.who} style={{ '--i': i } as React.CSSProperties} className="flex items-baseline justify-between gap-3 border-t border-on-night/15 py-2.5 text-sm">
              <span className="font-semibold">{m.who}</span><span className="text-right">{m.says}</span>
            </li>
          ))}
        </ul>
        <p className="feel mt-auto text-xl">{b.before.feel}</p>
      </div>
      <div className="flex flex-col bg-paper px-6 py-8 text-ink sm:p-8">
        <p className="text-sm font-semibold text-coral-text">{b.after.title}</p>
        <p className="mt-2 font-display text-[2.6rem] leading-[1.04] tracking-[-0.025em]">{b.after.heading}</p>
        <div className="my-6 rounded-card border border-line bg-surface p-5 sm:my-auto">
          <p className="text-lg font-semibold">{b.after.ready}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {b.after.items.map((t) => <li key={t} className="inline-flex items-center gap-2 text-sm font-medium">{isPlatform(t) ? <PlatformLogo name={t} size={24} /> : null}<span className="sr-only">{t}</span></li>)}
          </ul>
          <p aria-hidden="true" className="mt-4 rounded-full bg-cta py-3 text-center text-base font-semibold text-white">{b.after.button}</p>
        </div>
        <p className="feel text-xl">{b.after.feel}</p>
      </div>
    </figure>
  );
}
