// ─────────────────────────────────────────────────────────────────────
// Conversion events for GA4 and the Meta Pixel.
//
// Both scripts load only when their production IDs are set (tracking.ts),
// so every call here is a silent no-op until then. Events carry the contact
// method and the page path, never the phone number, the email address or
// anything typed into the form.
//
//   GA4:  contact_click { method, page_path }    generate_lead { method: 'website_form', page_path }
//   Meta: Contact { content_category: method }   Lead
// ─────────────────────────────────────────────────────────────────────

export type ContactMethod = 'whatsapp' | 'phone' | 'email';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/** Which contact route a link opens, or null for an ordinary link. Pure, so it is unit-tested. */
export function contactMethod(href: string): ContactMethod | null {
  const h = href.trim().toLowerCase();
  if (h.startsWith('tel:')) return 'phone';
  if (h.startsWith('mailto:')) return 'email';
  if (h.startsWith('whatsapp:')) return 'whatsapp';
  try {
    const host = new URL(h).hostname;
    if (host === 'wa.me' || host === 'api.whatsapp.com' || host === 'web.whatsapp.com') return 'whatsapp';
  } catch {
    // Relative or malformed href: not a contact link.
  }
  return null;
}

function pagePath(): string {
  return typeof window === 'undefined' ? '' : window.location.pathname;
}

export function trackContact(method: ContactMethod): void {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'contact_click', { method, page_path: pagePath() });
  window.fbq?.('track', 'Contact', { content_category: method });
}

/** A link to the Studio, where a business signs up by itself. */
export const isStudioLink = (href: string) => /^https:\/\/studio\.socialscalex\.in\//i.test(href.trim());

export function trackStudio(): void {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'studio_click', { page_path: pagePath() });
}

/** Call only after the enquiry was actually stored. */
export function trackLead(): void {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'generate_lead', { method: 'website_form', page_path: pagePath() });
  window.fbq?.('track', 'Lead');
}

/** A creator applied to a brief or joined the network. Not a sales lead, so it never fires generate_lead or Meta Lead. */
export function trackCreatorApply(kind: 'brief' | 'network'): void {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'creator_apply', { kind, page_path: pagePath() });
}

/** Someone applied for a job or sent their profile. Not a sales lead, so it never fires generate_lead or Meta Lead. */
export function trackJobApply(kind: 'opening' | 'profile'): void {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'job_apply', { kind, page_path: pagePath() });
}
