export const KINDS = ['audit', 'checklist', 'checklist-footer', 'contact', 'book', 'home', 'guides', 'plan', 'setup', 'trends', 'project'] as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Clean =
  | { ok: false; status: number; error: string }
  | { ok: true; spam: boolean; payload: Record<string, string> };

export function cleanLead(body: unknown): Clean {
  if (!body || typeof body !== 'object') return { ok: false, status: 400, error: 'bad_body' };
  const b = body as { kind?: unknown; page?: unknown; fields?: unknown };
  const kind = typeof b.kind === 'string' && (KINDS as readonly string[]).includes(b.kind) ? b.kind : 'other';
  const page = typeof b.page === 'string' ? b.page.slice(0, 120) : '';
  if (!b.fields || typeof b.fields !== 'object' || Array.isArray(b.fields)) return { ok: false, status: 400, error: 'no_fields' };
  const fields: Record<string, string> = {};
  let n = 0;
  for (const [k, v] of Object.entries(b.fields as Record<string, unknown>)) {
    if (typeof v !== 'string' || ++n > 30) continue;
    fields[k.slice(0, 60)] = v.slice(0, 2000);
  }
  const spam = !!fields['company_site'];
  delete fields['company_site'];
  const email = Object.values(fields).find(v => EMAIL.test(v.trim()));
  if (!email) return { ok: false, status: 422, error: 'email_required' };
  return { ok: true, spam, payload: { _subject: `New ${kind} request from 4700gfx.org`, form: kind, page, email: email.trim(), ...fields } };
}
