'use client';
import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, Minus, Phone, Plus, X } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';

type L = { href: string; label: string };

interface Group { title: string; hint: string; links: L[] }

export function MobileNav({ groups, nav, phone, phoneLabel, whatsapp, account }: { groups: Group[]; nav: L[]; phone: string; phoneLabel: string; whatsapp: string; account: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // One group is open at a time; it starts on the group the reader is in.
  const here = Math.max(0, groups.findIndex((g) => g.links.some((l) => l.href === pathname)));
  const [group, setGroup] = useState(here);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); setGroup(here); }, [pathname, here]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="grid size-11 place-items-center rounded-full border border-line-strong bg-surface text-ink"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      </button>
      <div
        id={id}
        hidden={!open}
        data-lenis-prevent
        className="fixed inset-x-0 bottom-0 top-[4.25rem] z-50 flex flex-col border-t border-line bg-paper"
      >
        <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6">
          <p className="wrap feel pb-3 pt-5 text-xl text-ink-3">What can we take off your mind?</p>
          <ul>
            {groups.map((g, i) => {
              const on = i === group;
              return (
                <li key={g.title} className={on ? 'bg-night text-on-night' : 'text-ink'}>
                  <div className="wrap">
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`${id}-${i}`}
                      onClick={() => setGroup(on ? -1 : i)}
                      className={`flex min-h-[3.75rem] w-full items-center gap-3 text-left ${on || i === 0 || i - 1 === group ? '' : 'border-t border-line'}`}
                    >
                      <span className="whitespace-nowrap font-display text-2xl leading-none">{g.title}</span>
                      <span className={`ml-auto text-right text-xs ${on ? 'text-on-night-2' : 'text-ink-3'}`}>{g.hint}</span>
                      {on ? <Minus className="size-5 flex-none text-coral-on-night" aria-hidden="true" /> : <Plus className="size-5 flex-none text-coral-text" aria-hidden="true" />}
                    </button>
                    <ul id={`${id}-${i}`} hidden={!on} className="pb-3">
                      {g.links.map((l) => (
                        <li key={l.href} className="border-t border-on-night/15">
                          <Link href={l.href} aria-current={l.href === pathname ? 'page' : undefined} className="flex min-h-12 items-center justify-between gap-3 text-base text-on-night">
                            {l.label} <ArrowUpRight className="size-4 flex-none text-coral-on-night" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="wrap">
            <ul className="flex flex-wrap justify-between gap-x-4 border-t border-line pt-2">
              {[...nav, { href: account, label: 'Sign in' }].map((n) => (
                <li key={n.href}>
                  {n.href.startsWith('/')
                    ? <Link href={n.href} className="flex min-h-12 min-w-11 items-center text-sm font-semibold text-ink">{n.label}</Link>
                    : <a href={n.href} rel="nofollow" className="flex min-h-12 min-w-11 items-center text-sm font-semibold text-ink">{n.label}</a>}
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="border-t border-line bg-paper pb-[env(safe-area-inset-bottom)]">
          <div className="wrap flex items-center gap-2.5 py-3">
            <a href={`tel:${phone}`} aria-label={`Call ${phoneLabel}`} className="grid size-[3.25rem] flex-none place-items-center rounded-full border border-line-strong text-ink"><Phone className="size-5" aria-hidden="true" /></a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className="grid size-[3.25rem] flex-none place-items-center rounded-full border border-line-strong text-ink"><WhatsappIcon size={21} /></a>
            <Link href="/contact" className="btn btn-primary btn-lg flex-1">Book a free call</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
