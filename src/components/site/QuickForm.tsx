'use client';
import React, { useId, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';
import { PRIMARY_PHONE, whatsappLink } from '@/lib/site';
import { trackLead } from '@/lib/track';
import { failureText, QUICK_NOTE, useReady, validate, type Errors } from './leadRules';
import { submitEnquiry } from './submitEnquiry';

/** The fastest way to ask for a call: a name and a number, right under the short answer. Same storage and limits as the full form. */
export function QuickForm({ q }: { q: { title: string; button: string; service: string } }) {
  const uid = useId(), path = usePathname();
  const [errors, setErrors] = useState<Errors>({});
  const ready = useReady(), [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  const [sent, setSent] = useState('');
  const wa = whatsappLink(`Hi Social ScaleX, I want ${q.service.toLowerCase()} for my business.`);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget, fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? '').trim();
    const name = get('name'), phone = get('phone'), found = validate(name, phone);
    setErrors(found); setFailure('');
    if (found.name || found.phone) { form.querySelector<HTMLInputElement>(`[name="${found.name ? 'name' : 'phone'}"]`)?.focus(); return; }
    if (get('company')) { setFailure(`We couldn’t verify that. Please call or WhatsApp ${PRIMARY_PHONE.display}.`); return; }
    setBusy(true);
    const r = await submitEnquiry({ kind: 'callback', name, phone, best_time: null, message: `Service: ${q.service}\nPage: ${path}\n\n${QUICK_NOTE}` });
    setBusy(false);
    if (r.ok) { trackLead(); setSent(name.split(' ')[0] ?? name); } else setFailure(failureText(r, PRIMARY_PHONE.display));
  }

  const input = (k: 'name' | 'phone', label: string, extra: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="mb-1 block text-sm font-semibold text-ink">{label}</label>
      <input id={`${uid}-${k}`} name={k} required className="field" aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined} {...extra} />
      {errors[k] ? <p id={`${uid}-${k}-err`} className="mt-1 text-sm text-critical">{errors[k]}</p> : null}
    </div>
  );
  return (
    <section id="start" aria-labelledby={`${uid}-t`} className="relative mt-6 scroll-mt-24 rounded-card bg-coral-tint p-5 ring-1 ring-coral/30 sm:p-6">
      {sent ? (
        <div role="status" className="flex gap-3">
          <CheckCircle2 className="mt-1 size-7 flex-none text-positive" aria-hidden="true" />
          <div><p className="font-display text-2xl text-ink">Thanks, {sent}. We’ll call you.</p>
            <p className="mt-1 text-ink-2">Usually within a few hours, during business hours. <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-coral-text underline underline-offset-4">Can’t wait? WhatsApp us</a></p></div>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <p id={`${uid}-t`} className="font-display text-2xl text-ink">{q.title}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {input('name', 'Your name', { autoComplete: 'name', maxLength: 80 })}
            {input('phone', 'Mobile number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '98765 43210', maxLength: 18 })}
          </div>
          <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true"><label>Company<input type="text" name="company" tabIndex={-1} autoComplete="off" /></label></div>
          <div role="status" aria-live="polite">{failure ? <p className="mt-4 rounded-xl bg-surface px-4 py-3 text-sm text-ink">{failure}</p> : null}</div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" disabled={busy || !ready} className="btn btn-primary btn-lg">{busy ? 'Sending…' : q.button}</button>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg"><WhatsappIcon size={18} /> WhatsApp us</a>
          </div>
          <p className="mt-3 text-xs text-ink-2">Free call. We only use your number to call you back.</p>
        </form>
      )}
    </section>
  );
}
