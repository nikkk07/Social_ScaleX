'use client';
import React, { useEffect, useRef } from 'react';
import { Heart, MessageCircle, Send, Bookmark, ArrowUpRight, Check, X, Clock } from 'lucide-react';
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

/** Pointer tilt for mouse users: sets --rx/--ry on the element, at most one write per frame. */
function useTilt<T extends HTMLElement>(max = 7) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOk() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0, x = 0, y = 0;
    const apply = () => { raf = 0; el.style.setProperty('--ry', `${x * max}deg`); el.style.setProperty('--rx', `${-y * max}deg`); };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5; y = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => { x = 0; y = 0; if (!raf) raf = requestAnimationFrame(apply); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, [max]);
  return ref;
}

/** A phone in 3D: a keyword comment under a Reel, the DM that answers it, and the tap. */
export function DmFlow({ b }: { b: DmFlowBlock }) {
  const play = usePlayInView<HTMLElement>();
  const tilt = useTilt<HTMLDivElement>();
  return (
    <figure ref={play} className="dmflow not-prose my-10 overflow-hidden rounded-card bg-night text-on-night shadow-lift">
      <div className="relative grid items-center gap-8 px-5 py-8 sm:px-10 sm:py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div aria-hidden="true" className="dmflow-glow" />
        <div ref={tilt} className="dmflow-stage relative mx-auto w-full max-w-[19rem]" role="img" aria-label={`Example: @${b.commenter} comments “${b.comment}” under a post by @${b.account}, and gets the DM “${b.dm}” with a “${b.button}” button.`}>
          <div className="dmflow-phone">
            <div className="dmflow-screen">
              <div className="dmflow-reel">
                <div className="flex items-center gap-2 px-3 pt-3 text-[0.75rem] font-semibold text-white">
                  <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-[#F07A5E] to-[#B8361F] text-[0.625rem]">YS</span>
                  {b.account}
                </div>
                <div className="dmflow-actions">
                  <Heart className="size-5" /><MessageCircle className="size-5" /><Send className="size-5" /><Bookmark className="size-5" />
                </div>
                <p className="absolute inset-x-3 bottom-6 pr-10 text-[0.75rem] leading-snug text-white/95">{b.caption}</p>
              </div>
              <div className="dmflow-comments">
                <p className="text-center text-[0.6875rem] font-semibold text-ink-3">Comments</p>
                <div className="dmflow-comment mt-2 flex items-start gap-2">
                  <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-paper-2 text-[0.625rem] font-bold text-ink-2">RK</span>
                  <span className="text-[0.75rem] leading-snug text-ink"><b className="font-semibold">{b.commenter}</b> {b.comment}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="dmflow-dm">
            <p className="flex items-center gap-1.5 text-[0.6875rem] font-semibold text-ink-3"><Send className="size-3" /> Message from {b.account}</p>
            <p className="mt-2 rounded-2xl rounded-tl-md bg-paper-2 px-3 py-2 text-[0.8125rem] leading-snug text-ink">{b.dm}</p>
            <span className="dmflow-btn mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-ink px-3 py-2 text-[0.8125rem] font-semibold text-paper">
              {b.button} <ArrowUpRight className="size-3.5" />
              <span className="dmflow-tap" />
            </span>
          </div>
        </div>
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-on-night-2">{b.label}</p>
          <ol className="mt-5 space-y-3">
            {b.steps.map((s, i) => (
              <li key={s.title} className="dmflow-step flex gap-3.5 rounded-2xl p-3" style={{ '--i': i } as React.CSSProperties}>
                <span className="grid size-8 flex-none place-items-center rounded-full bg-coral text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
                <span>
                  <span className="block font-semibold leading-snug text-on-night">{s.title}</span>
                  <span className="mt-1 block text-sm leading-snug text-on-night-2">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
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

/** Five separate helpers flow into one team, which posts to three platforms. */
export function AllInOne({ b }: { b: AllInOneBlock }) {
  const play = usePlayInView<HTMLElement>();
  const n = b.before.items.length;
  return (
    <figure ref={play} aria-label={b.label} className="aio not-prose my-10 overflow-hidden rounded-card bg-night px-6 py-8 text-on-night shadow-lift">
      <p className="text-center text-xs font-bold uppercase tracking-[0.14em] text-on-night-2">{b.before.title}</p>
      <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:grid sm:grid-cols-5">
        {b.before.items.map((t) => <li key={t} className="aio-chip rounded-xl border border-dashed border-on-night/35 px-3 py-2.5 text-center text-sm leading-tight text-on-night">{t}</li>)}
      </ul>
      <p className="mt-3 text-center text-sm text-on-night-2">{b.before.note}</p>
      <svg aria-hidden="true" viewBox="0 0 500 70" preserveAspectRatio="none" className="aio-lines mt-3 h-12 w-full sm:h-16">
        {b.before.items.map((t, i) => { const x = (500 / n) * (i + 0.5); return <path key={t} d={`M${x} 0 C ${x} 42, 250 28, 250 70`} pathLength={1} style={{ animationDelay: `${i * 0.18}s` }} />; })}
      </svg>
      <div className="aio-core mx-auto max-w-lg rounded-2xl bg-paper px-3 py-5 sm:px-5 text-center text-ink">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-coral-text">{b.after.title}</p>
        <p className="mt-1 font-display text-3xl leading-tight">One team</p>
        <p className="mt-1 text-base text-ink-2">{b.after.note}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2 text-sm font-semibold max-sm:flex-nowrap sm:gap-3">
          {b.after.items.map((t) => <li key={t} className="inline-flex items-center gap-2 rounded-full bg-paper-2 py-2 pl-2 pr-3 max-sm:flex-col max-sm:justify-end max-sm:gap-1 max-sm:rounded-xl max-sm:px-3 max-sm:text-xs">{isPlatform(t) ? <PlatformLogo name={t} size={20} /> : <Check className="size-3.5 text-positive" aria-hidden="true" />}{t}</li>)}
        </ul>
      </div>
    </figure>
  );
}
