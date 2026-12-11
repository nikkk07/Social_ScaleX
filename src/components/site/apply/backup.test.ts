// When a form saves to the Supabase backup instead of showing "something went wrong" (11 Dec 2026: a CRM 500 showed
// the error to a creator). Run with: npm run test:unit
import { unanswered } from './backup';

declare const process: { exit(code: number): never };

let failures = 0;
function check(name: string, cond: boolean): void {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}`);
  if (!cond) failures++;
}
const res = (status: number, type = 'application/json') => new Response('{}', { status, headers: { 'content-type': type } });

check('no response → backup', unanswered(null));
check('an HTML page → backup', unanswered(res(200, 'text/html')));
check('500 → backup', unanswered(res(500)));
check('503 → backup', unanswered(res(503)));
check('200 JSON → shown', !unanswered(res(200)));
check('400 JSON (form mistake) → shown', !unanswered(res(400)));
check('429 JSON (too many tries) → shown', !unanswered(res(429)));

if (failures) process.exit(1);
