// What Instagram comment-to-DM costs a month, for the cost guide's calculator and table.
// ManyChat figures are from ManyChat's Help Center plan pages, checked on `asOf`: monthly billing, in US dollars, for
// accounts created on or after 2 March 2026 ("availability varies by region"). An Active Contact is "a contact who has
// interacted with you through Manychat during your current billing month", so one commenter counts once a month.
// Rupees use the RBI reference rate of `asOf.rate`, before any bank or card foreign-currency charge.
import { PLAN_99 } from './automation';

export const AUTO_DM_COSTS = {
  asOf: '2026-11-30',
  usdInr: { rate: 92.9139, date: '27 November 2026' },
  manychat: {
    free: { contacts: 25 },
    plans: [
      { name: 'Essential', usd: 17, yearlyUsd: 14, contacts: 250, extraUsd: 0.1 },
      { name: 'Pro', usd: 39, yearlyUsd: 29, contacts: 2500, extraUsd: 0.05 },
    ],
  },
  ours: PLAN_99.price,
} as const;

export const inr = (usd: number) => Math.round(usd * AUTO_DM_COSTS.usdInr.rate);
export const fmtInr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const fmtUsd = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/** The cheapest ManyChat plan on monthly billing for this many people a month, with overage. */
export function manychatFor(people: number): { plan: string; usd: number; extra: number } {
  const { free, plans } = AUTO_DM_COSTS.manychat;
  if (people <= free.contacts) return { plan: 'Free', usd: 0, extra: 0 };
  return plans
    .map((p) => { const extra = Math.max(0, people - p.contacts); return { plan: p.name, usd: Math.round((p.usd + extra * p.extraUsd) * 100) / 100, extra }; })
    .reduce((a, b) => (b.usd < a.usd ? b : a));
}

/**
 * The paid plan each market leader asks you to buy for story replies and lead capture (email/phone in the DM),
 * billed monthly, as published on each company's own site and checked on `asOf`. ManyChat's plan depends on how
 * many people you message (see manychatFor). All of them are do-it-yourself apps.
 */
export interface Rival {
  name: string;
  plan: string;
  /** Monthly price in rupees, or US dollars when `usd` is set (converted with the RBI rate). */
  inr?: number;
  usd?: number;
  note?: string;
  billed: '₹' | 'US$';
  bestFor: string;
  source: { label: string; url: string };
}

export const RIVALS: Rival[] = [
  { name: 'ManyChat', plan: 'Pro', usd: 39, billed: 'US$', note: 'up to 2,500 people a month', bestFor: 'Detailed custom chat flows across many channels', source: { label: 'ManyChat Help Center: Pro plan', url: 'https://help.manychat.com/hc/en-us/articles/25800228332572' } },
  { name: 'LinkDM', plan: 'Pro', usd: 19, billed: 'US$', note: 'up to 3 accounts', bestFor: 'Running up to 3 accounts yourself', source: { label: 'LinkDM pricing', url: 'https://linkdm.com/pricing' } },
  { name: 'InstantDM', plan: 'Legend Pro', inr: 999, billed: '₹', note: '₹833 a month billed yearly', bestFor: 'Hands-on users who want lots of settings', source: { label: 'InstantDM: which plan do I need', url: 'https://instantdm.com/how-to/which-plan-do-i-need' } },
  { name: 'SuperProfile', plan: 'Creator', inr: 499, billed: '₹', note: '₹99 for the first month', bestFor: 'Creators who also sell from one link-in-bio page', source: { label: 'SuperProfile pricing (India)', url: 'https://superprofile.bio/in/pricing' } },
];

export const rivalInr = (r: Rival) => r.inr ?? inr(r.usd ?? 0);
