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
