// When the CRM's intake can't be reached (paused, deploying, down), the application is not lost: the page saves the
// same answers in Supabase (intake_backup, insert-only for the public key) and the CRM worker files each one through
// the same checks as soon as it is back. The visitor still gets an honest "received". A CV file can't travel this
// way (the row holds text only), so the success screen says so and we ask for it on WhatsApp.

type Form = 'careers' | 'creators';

/** True when the intake gave no usable answer: no response at all, a page that isn't the intake's JSON, or a server
 *  error (5xx: the CRM or its database is down, 11 Dec 2026). A 4xx answer is the intake judging the form, and is shown. */
export function unanswered(r: Response | null): boolean {
  return !r || r.status >= 500 || !(r.headers.get('content-type') ?? '').includes('application/json');
}

export async function saveBackup(form: Form, payload: Record<string, unknown>, cvDropped = false): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return false;
  const clean = { ...payload };
  for (const k of ['cf-turnstile-response', 'website', 'return', 'cv']) delete clean[k];
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/intake_backup`, {
      method: 'POST',
      headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', prefer: 'return=minimal' },
      body: JSON.stringify({ form, payload: clean, cv_dropped: cvDropped }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

/** The job form's FormData as the intake reads it: repeated keys become lists (skills may also be comma-separated). */
export function careersInput(fd: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of new Set(fd.keys())) {
    if (k === 'cv') continue;
    const vals = fd.getAll(k).filter((v): v is string => typeof v === 'string').map((v) => v.trim()).filter(Boolean);
    if (k === 'skills') out[k] = vals.flatMap((v) => v.split(',')).map((v) => v.trim()).filter(Boolean);
    else if (k === 'languages') out[k] = vals;
    else out[k] = vals[0] ?? '';
  }
  return out;
}
