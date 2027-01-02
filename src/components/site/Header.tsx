import React from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';
import { AUTOMATION_LINKS, CREATOR_LINKS, GOAL_LINKS, NAV, SERVICE_MENU } from './nav';
import { PLAN_99 } from '@/lib/automation';
import { ACCOUNT_URL, PRIMARY_PHONE, WHATSAPP_URL } from '@/lib/site';

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-3 xl:gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm font-medium text-ink-2">
            <li className="menu">
              <Link href="/services" className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 hover:text-ink xl:px-2.5">
                Services <ChevronDown className="size-3.5" aria-hidden="true" />
              </Link>
              <div className="menu-panel">
                <div className="card grid grid-cols-2 gap-1 p-3 shadow-lift">
                  {SERVICE_MENU.map((g) => (
                    <div key={g.title} className="px-3 pb-3 pt-2">
                      <p className="border-b border-line pb-2 font-display text-xl text-ink">{g.title}</p>
                      <ul className="mt-1">
                        {g.links.map((s) => <li key={s.href}><Link href={s.href} className="-mx-3 block rounded-xl px-3 py-2 font-medium text-ink-2 hover:bg-paper hover:text-coral-text">{s.label}</Link></li>)}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-2 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line px-3 pt-3 text-sm">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">By goal</span>
                    {GOAL_LINKS.map((g) => (
                      <Link key={g.href} href={g.href} className="font-medium text-ink hover:text-coral-text">{g.label}</Link>
                    ))}
                  </div>
                  <Link href="/services" className="col-span-2 inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-coral-text hover:bg-paper">
                    All services <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </li>
            <li className="menu">
              <Link href="/automation" className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 hover:text-ink xl:px-2.5">
                Automation <span className="rounded-full bg-coral-tint px-1.5 py-0.5 text-xs font-semibold text-coral-text">₹99</span> <ChevronDown className="size-3.5" aria-hidden="true" />
              </Link>
              <div className="menu-panel">
                <div className="card grid grid-cols-2 gap-1 p-3 shadow-lift">
                  {AUTOMATION_LINKS.map((s) => (
                    <Link key={s.href} href={s.href} className="rounded-xl p-3 hover:bg-paper">
                      <span className="block font-semibold text-ink">{s.label}</span>
                      <span className="mt-0.5 line-clamp-2 block text-xs font-normal text-ink-3">{s.outcome}</span>
                    </Link>
                  ))}
                  <Link href="/guides/free-instagram-comment-to-dm-automation" className="rounded-xl bg-paper-2 p-3 hover:bg-paper">
                    <span className="block font-semibold text-ink">Free comment-to-DM guide</span>
                    <span className="mt-0.5 block text-xs font-normal text-ink-3">Set it up yourself, step by step.</span>
                  </Link>
                  <Link href="/automation" className="col-span-2 inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-coral-text hover:bg-paper">
                    All automation <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </li>
            <li className="menu">
              <Link href="/creators" className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 hover:text-ink xl:px-2.5">
                For Creators <span className="hidden rounded-full bg-coral-tint px-1.5 py-0.5 text-xs font-semibold text-coral-text 2xl:inline">Get paid</span> <ChevronDown className="size-3.5" aria-hidden="true" />
              </Link>
              <div className="menu-panel">
                <div className="card grid w-[22rem] gap-1 p-3 shadow-lift">
                  {CREATOR_LINKS.map((s) => (
                    <Link key={s.href} href={s.href} className="rounded-xl p-3 hover:bg-paper">
                      <span className="block font-semibold text-ink">{s.label}</span>
                      <span className="mt-0.5 block text-xs font-normal text-ink-3">{s.outcome}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            {NAV.slice(0, 3).map((n, i) => (
              <li key={n.href} className={i === 2 ? 'hidden xl:list-item' : undefined}>
                <Link href={n.href} className="whitespace-nowrap rounded-full px-2 py-2 hover:text-ink xl:px-2.5">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={ACCOUNT_URL} rel="nofollow" className="hidden whitespace-nowrap rounded-full px-2 py-2 text-sm font-medium text-ink-2 hover:text-ink sm:inline-flex xl:px-2.5">Sign in</a>
          <Link href="/contact" className="btn btn-primary hidden whitespace-nowrap sm:inline-flex">Free strategy call</Link>
          <MobileNav
            groups={[
              ...SERVICE_MENU.map((g) => ({ title: g.title, hint: g.hint, links: g.links.map(({ href, label }) => ({ href, label })) })),
              { title: 'Automation', hint: `Comment-to-DM, ₹${PLAN_99.price}`, links: [...AUTOMATION_LINKS.map(({ href, label }) => ({ href, label })), { href: '/automation', label: 'All automation' }] },
              { title: 'For creators', hint: 'Paid briefs and jobs', links: CREATOR_LINKS.map(({ href, label }) => ({ href, label })) },
            ]}
            nav={[...NAV]}
            phone={PRIMARY_PHONE.phone}
            phoneLabel={PRIMARY_PHONE.display}
            whatsapp={WHATSAPP_URL}
            account={ACCOUNT_URL}
          />
        </div>
      </div>
    </header>
  );
}
