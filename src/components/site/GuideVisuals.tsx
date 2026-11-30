'use client';
import React, { useEffect, useId, useRef, useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, ArrowUpRight, Check, X, Clock } from 'lucide-react';
import { Rich } from '@/components/site/Rich';
import type { DmFlowBlock, ReplyWindowBlock } from '@/lib/guides';
import { AUTO_DM_COSTS, fmtInr, fmtUsd, inr, manychatFor } from '@/lib/auto-dm-costs';

// Guide visuals for the auto-DM cost guide. Everything is in the server HTML and fully visible without JavaScript;
// motion only plays once JS confirms the reader allows it, and only transforms and opacity move.

const motionOk = () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `is-playing` while the element is on screen (motion allowed only). */
function usePlayInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOk() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-playing', Boolean(e?.isIntersecting)), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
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

const STOPS = [25, 100, 250, 500, 1000, 2500, 5000] as const;
const LAST = STOPS[STOPS.length - 1] ?? 5000;

/** Monthly cost of each option for a chosen number of commenters. */
export function CostCalc({ label, note }: { label: string; note: string }) {
  const id = useId();
  const [i, setI] = useState(3);
  const people: number = STOPS[i] ?? 500;
  const m = manychatFor(people);
  const cards = [
    { name: 'Meta Business Suite', price: '₹0', sub: 'Free, made by Meta', who: 'You set it up on a computer and add every keyword yourself.', tone: 'plain' },
    { name: 'ManyChat', price: fmtInr(inr(m.usd)), sub: `${m.plan} plan, ${fmtUsd(m.usd)} a month`, who: m.plan === 'Free' ? 'You build it yourself. The first message says “Powered by Manychat”.' : 'You build it yourself. Billed in US dollars; the bill grows with your audience.', tone: 'plain' },
    { name: 'Social ScaleX', price: `₹${AUTO_DM_COSTS.ours}`, sub: 'Done for you, one account', who: 'We set it up, test it and keep it running. Free with AI Reels or Instagram management.', tone: 'ours' },
  ];
  return (
    <section aria-labelledby={`${id}-t`} className="costcalc not-prose my-10 rounded-card border border-line bg-paper-2 p-5 sm:p-8">
      <h3 id={`${id}-t`} className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{label}</h3>
      <label htmlFor={`${id}-r`} className="mt-4 block text-base text-ink">
        People who comment your word each month: <output htmlFor={`${id}-r`} className="font-display text-2xl tabular-nums text-ink">{people.toLocaleString('en-IN')}</output>
      </label>
      <input
        id={`${id}-r`} type="range" min={0} max={STOPS.length - 1} step={1} value={i}
        onChange={(e) => setI(Number(e.currentTarget.value))}
        aria-valuetext={`${people.toLocaleString('en-IN')} people a month`}
        className="costcalc-range mt-4 w-full"
      />
      <div className="mt-1 flex justify-between text-[0.75rem] tabular-nums text-ink-3" aria-hidden="true">
        <span>{STOPS[0]}</span><span>{LAST.toLocaleString('en-IN')}</span>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3" aria-live="polite">
        {cards.map((c) => (
          <li key={c.name} className={`costcard ${c.tone === 'ours' ? 'costcard-ours' : ''}`}>
            <p className="text-sm font-semibold">{c.name}</p>
            <p className="mt-2 font-display text-4xl leading-none tabular-nums sm:text-3xl lg:text-4xl">{c.price}</p>
            <p className="mt-1 text-[0.75rem] opacity-70">a month</p>
            <p className="mt-1.5 text-[0.8125rem] opacity-80">{c.sub}</p>
            <p className="mt-4 border-t border-current/15 pt-3 text-sm leading-snug opacity-90">{c.who}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[0.8125rem] leading-relaxed text-ink-3">{note}</p>
    </section>
  );
}
