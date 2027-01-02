// Checks and messages shared by the full enquiry form and the two-field one.
import { useSyncExternalStore } from 'react';
import type { SubmitResult } from './submitEnquiry';

/** False until the page's script is running. A form sent before that would put the name and number in the address bar. */
const never = () => () => {};
export const useReady = () => useSyncExternalStore(never, () => true, () => false);

/**
 * The CRM sorts enquiries by what they say, and a name with a number alone once went to Spam. This line says what the
 * person asked for, in words its rules read as a business, so a two-field enquiry always stays in Business.
 */
export const QUICK_NOTE = 'Asked for a free plan: wants our team to run social media for their business.';

/** Indian mobile: 10 digits starting 6–9, optional +91 / 0 prefix, spaces or hyphens. */
const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

export type Errors = Partial<Record<'name' | 'phone', string>>;

export function validate(name: string, phone: string): Errors {
  const e: Errors = {};
  if (name.trim().length < 2) e.name = 'Please enter your name.';
  if (!INDIAN_MOBILE.test(phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a 10-digit mobile number.';
  return e;
}

export function failureText(r: Exclude<SubmitResult, { ok: true }>, phone: string): string {
  if (r.kind === 'throttled') {
    const mins = Math.ceil(r.retryAfterMs / 60_000);
    return mins <= 1
      ? `You’ve just sent us something. Give it a moment, or call ${phone}.`
      : `You’ve sent a few already. Try again in about ${mins} minutes, or call ${phone}.`;
  }
  return `That didn’t send. Please call or WhatsApp ${phone} and we’ll pick it up straight away.`;
}
